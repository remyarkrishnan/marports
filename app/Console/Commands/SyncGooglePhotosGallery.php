<?php

namespace App\Console\Commands;

use App\Services\GallerySyncService;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

#[Signature('gallery:sync {--limit= : Limit number of photos to download (e.g. 2)} {--all : Force downloading all photos} {--url= : Google Photos album URL}')]
#[Description('Download and sync photos from Google Photos shared album into public/images/gallery/')]
class SyncGooglePhotosGallery extends Command
{
    /**
     * Execute the console command.
     */
    public function handle(GallerySyncService $syncService): int
    {
        $rawLimit = $this->option('limit');
        $forceAll = $this->option('all');
        $albumUrl = $this->option('url');

        $limit = null;
        if ($rawLimit !== null && $rawLimit !== '') {
            $limit = (int) $rawLimit;
        } elseif ($forceAll) {
            $limit = null;
        } elseif (app()->isLocal()) {
            // Default to 2 photos on local for testing
            $limit = 2;
        }

        $this->info('Starting Google Photos Gallery Sync...');
        $this->info('Target Album: '.($albumUrl ?: GallerySyncService::DEFAULT_SHORT_URL));
        $this->info('Download Limit: '.($limit !== null ? "{$limit} photos" : 'ALL photos'));

        $result = $syncService->sync($limit, $albumUrl, function (string $message) {
            $this->line("  > {$message}");
        });

        if (! empty($result['success'])) {
            $this->newLine();
            $this->info('✔ Gallery sync completed successfully!');
            $this->table(
                ['Metric', 'Value'],
                [
                    ['Total Photos Found in Album', $result['total_found']],
                    ['Photos Downloaded & Stored', $result['downloaded']],
                    ['Storage Directory', public_path('images/gallery')],
                ]
            );

            return self::SUCCESS;
        }

        $this->error('Gallery sync failed: '.($result['message'] ?? 'Unknown error'));

        return self::FAILURE;
    }
}
