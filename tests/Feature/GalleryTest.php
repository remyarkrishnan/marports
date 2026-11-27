<?php

namespace Tests\Feature;

use App\Models\GalleryImage;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class GalleryTest extends TestCase
{
    use RefreshDatabase;

    public function test_homepage_includes_gallery_images(): void
    {
        GalleryImage::create([
            'image_path' => '/images/gallery/test_photo.jpg',
            'title' => 'Test Summit Photo',
            'category' => 'MARPORTS GLOBAL 2026',
            'sort_order' => 1,
            'is_active' => true,
        ]);

        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Home')
            ->has('galleryImages')
        );
    }

    public function test_gallery_page_renders_successfully(): void
    {
        GalleryImage::create([
            'image_path' => '/images/gallery/test_photo.jpg',
            'title' => 'Test Summit Photo',
            'category' => 'MARPORTS GLOBAL 2026',
            'sort_order' => 1,
            'is_active' => true,
        ]);

        $response = $this->get('/gallery');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Gallery')
            ->has('galleryImages', 1)
        );
    }

    public function test_gallery_sync_web_endpoint(): void
    {
        $response = $this->get('/run-gallery-sync?limit=2');

        $response->assertStatus(200);
        $response->assertSee('Google Photos Gallery Sync');
    }
}
