<?php

namespace App\Services;

use App\Models\GalleryImage;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Log;

class GallerySyncService
{
    public const DEFAULT_SHORT_URL = 'https://photos.app.goo.gl/LBQ1mfHM4yxfqn4F6';

    public const DIRECT_SHARE_URL = 'https://photos.google.com/share/AF1QipMhY7TptXq-UDNPuMG0PFulsfWvKGVd6U637gwyVvf7fi3NkrS6plwwNQTw7ZXmDA?key=VUtDUnhENDNjVHBPS0FpMXdxUVdsSmVWNTBkM1d3';

    /**
     * Sync photos from Google Photos album.
     *
     * @param  int|null  $limit  Max photos to download (null = all)
     * @param  string|null  $albumUrl  Custom album URL or default
     * @param  callable|null  $logger  Callback for logging messages
     * @return array<string, mixed>
     */
    public function sync(?int $limit = null, ?string $albumUrl = null, ?callable $logger = null): array
    {
        $log = function (string $message) use ($logger) {
            if ($logger) {
                $logger($message);
            }
            Log::info("[GallerySync] {$message}");
        };

        $albumUrl = $albumUrl ?: self::DEFAULT_SHORT_URL;
        $log("Starting gallery sync from: {$albumUrl}");

        $html = $this->fetchAlbumHtml($albumUrl, $log);

        if (empty($html)) {
            $log('Failed to fetch album HTML. Trying direct share URL fallback...');
            $html = $this->fetchDirectHtml(self::DIRECT_SHARE_URL);
        }

        if (empty($html)) {
            $errorMsg = 'Could not fetch Google Photos album content from short URL or direct share URL.';
            $log("ERROR: {$errorMsg}");

            return [
                'success' => false,
                'message' => $errorMsg,
                'downloaded' => 0,
                'total_found' => 0,
            ];
        }

        // Extract photo keys: https://lh3.googleusercontent.com/pw/...
        $photoKeys = $this->extractPhotoKeys($html);
        $totalFound = count($photoKeys);
        $log("Found {$totalFound} photos in album.");

        if ($totalFound === 0) {
            return [
                'success' => false,
                'message' => 'No photos found in the Google Photos album HTML.',
                'downloaded' => 0,
                'total_found' => 0,
            ];
        }

        // Apply limit if specified
        $keysToDownload = $limit && $limit > 0 ? array_slice($photoKeys, 0, $limit) : $photoKeys;
        $countToDownload = count($keysToDownload);
        $log("Downloading {$countToDownload} photo(s) (Limit: ".($limit ?: 'ALL').')...');

        $galleryDir = public_path('images/gallery');
        if (! File::exists($galleryDir)) {
            File::makeDirectory($galleryDir, 0755, true);
        }

        $downloadedCount = 0;
        $savedRecords = [];

        foreach ($keysToDownload as $i => $key) {
            $photoIndex = $i + 1;
            $fileName = sprintf('gallery_%03d.jpg', $photoIndex);
            $filePath = $galleryDir.DIRECTORY_SEPARATOR.$fileName;
            $relativeUrl = "/images/gallery/{$fileName}";

            $photoDownloadUrl = "https://lh3.googleusercontent.com/pw/{$key}=w1600";
            $log("Downloading [{$photoIndex}/{$countToDownload}] {$fileName}...");

            $imageData = $this->downloadImage($photoDownloadUrl);

            if ($imageData && strlen($imageData) > 1000) {
                File::put($filePath, $imageData);
                $downloadedCount++;

                try {
                    $record = GalleryImage::updateOrCreate(
                        ['source_key' => $key],
                        [
                            'image_path' => $relativeUrl,
                            'thumbnail_path' => $relativeUrl,
                            'title' => "MARPORTS GLOBAL Photo {$photoIndex}",
                            'category' => 'MARPORTS GLOBAL 2026',
                            'sort_order' => $photoIndex,
                            'is_active' => true,
                        ]
                    );
                    $savedRecords[] = $record->toArray();
                } catch (\Throwable $e) {
                    $log("Database save warning: {$e->getMessage()}");
                    $savedRecords[] = [
                        'id' => $photoIndex,
                        'image_path' => $relativeUrl,
                        'title' => "MARPORTS GLOBAL Photo {$photoIndex}",
                        'category' => 'MARPORTS GLOBAL 2026',
                        'sort_order' => $photoIndex,
                    ];
                }
            } else {
                $log("Failed to download photo {$photoIndex} (key: {$key})");
            }
        }

        // Save JSON manifest as backup
        try {
            File::put(
                $galleryDir.DIRECTORY_SEPARATOR.'manifest.json',
                json_encode($savedRecords, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES)
            );
        } catch (\Throwable $e) {
            // Ignore manifest write errors
        }

        $log("Sync completed. Successfully downloaded and stored {$downloadedCount} photo(s).");

        return [
            'success' => true,
            'message' => "Successfully synced {$downloadedCount} photos.",
            'total_found' => $totalFound,
            'downloaded' => $downloadedCount,
            'images' => $savedRecords,
        ];
    }

    /**
     * Fetch the album HTML following redirects.
     */
    protected function fetchAlbumHtml(string $url, callable $log): ?string
    {
        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
        curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
        curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, false);
        curl_setopt($ch, CURLOPT_TIMEOUT, 30);
        curl_setopt($ch, CURLOPT_USERAGENT, 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');

        // If photos.app.goo.gl, supply Google DNS IP resolution in case of ISP DNS poisoning (e.g. Reliance Jio)
        if (str_contains($url, 'photos.app.goo.gl')) {
            curl_setopt($ch, CURLOPT_RESOLVE, ['photos.app.goo.gl:443:142.250.66.14']);
        }

        $html = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        if ($httpCode >= 200 && $httpCode < 400 && ! empty($html)) {
            return $html;
        }

        return null;
    }

    /**
     * Fetch direct share URL HTML directly.
     */
    protected function fetchDirectHtml(string $url): ?string
    {
        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
        curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
        curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, false);
        curl_setopt($ch, CURLOPT_TIMEOUT, 30);
        curl_setopt($ch, CURLOPT_USERAGENT, 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');

        $html = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        if ($httpCode >= 200 && $httpCode < 400 && ! empty($html)) {
            return $html;
        }

        return null;
    }

    /**
     * Extract unique photo keys from Google Photos HTML.
     *
     * @return list<string>
     */
    protected function extractPhotoKeys(string $html): array
    {
        preg_match_all('/https:\\/\\/lh3\\.googleusercontent\\.com\\/pw\\/([a-zA-Z0-9_\-]+)/', $html, $matches);

        if (empty($matches[1])) {
            return [];
        }

        // Deduplicate while preserving order
        return array_values(array_unique($matches[1]));
    }

    /**
     * Download photo bytes from lh3.googleusercontent.com.
     */
    protected function downloadImage(string $url): ?string
    {
        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
        curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
        curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, false);
        curl_setopt($ch, CURLOPT_TIMEOUT, 45);
        curl_setopt($ch, CURLOPT_USERAGENT, 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');

        $data = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        if ($httpCode === 200 && ! empty($data)) {
            return $data;
        }

        return null;
    }
}
