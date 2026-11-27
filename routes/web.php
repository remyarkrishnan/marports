<?php

use App\Http\Controllers\Admin\AdminAdvisoryBoardController;
use App\Http\Controllers\Admin\AdminAuthController;
use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\Admin\AdminPageController;
use App\Http\Controllers\Admin\AdminRegistrationController;
use App\Http\Controllers\Admin\AdminSettingController;
use App\Http\Controllers\Admin\AdminSpeakerController;
use App\Http\Controllers\Admin\AdminSponsorController;
use App\Http\Controllers\SummitController;
use App\Services\GallerySyncService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Route;

// Public Summit Pages
Route::get('/', [SummitController::class, 'index'])->name('home');
Route::get('/conference-topics/speakers', [SummitController::class, 'speakers'])->name('speakers');
Route::get('/conference-topics', fn () => redirect()->to(url('/#topics')))->name('conference.topics');
Route::get('/conference-topics/agenda', fn () => redirect()->to(url('/#panels')))->name('conference.agenda');
Route::get('/conference-topics/advisory-board', fn () => redirect()->to(url('/#advisory-board')))->name('conference.advisory');
Route::get('/speaker-bio/{id}', [SummitController::class, 'speakerBio'])->name('speaker.bio');
Route::get('/panel-chair-bio/{id}', [SummitController::class, 'panelChairBio'])->name('panel_chair.bio');
Route::get('/gallery', [SummitController::class, 'gallery'])->name('gallery');
Route::post('/register', [SummitController::class, 'register'])->name('register');

// CMS Authentication
Route::get('/cms/login', [AdminAuthController::class, 'showLogin'])->name('admin.login');
Route::post('/cms/login', [AdminAuthController::class, 'login'])->name('admin.login.submit');
Route::post('/cms/logout', [AdminAuthController::class, 'logout'])->name('admin.logout');

// Aliases for /admin and standard /login
Route::redirect('/admin', '/cms');
Route::redirect('/admin/login', '/cms/login');
Route::get('/login', fn () => redirect()->route('admin.login'))->name('login');

// CMS Protected Routes
Route::middleware('auth')->prefix('cms')->name('admin.')->group(function () {
    // Dashboard Overview
    Route::get('/', [AdminDashboardController::class, 'index'])->middleware('permission:dashboard')->name('dashboard');

    // Registrations Management
    Route::middleware('permission:registrations')->group(function () {
        Route::get('/registrations', [AdminRegistrationController::class, 'index'])->name('registrations');
        Route::get('/registrations/delegates', [AdminRegistrationController::class, 'delegates'])->name('registrations.delegates');
        Route::get('/registrations/partners', [AdminRegistrationController::class, 'partners'])->name('registrations.partners');
        Route::get('/registrations/awards', [AdminRegistrationController::class, 'awards'])->name('registrations.awards');
        Route::post('/registrations', [AdminRegistrationController::class, 'store'])->name('registrations.store');
        Route::put('/registrations/{registration}/status', [AdminRegistrationController::class, 'updateStatus'])->name('registrations.status');
        Route::delete('/registrations/{registration}', [AdminRegistrationController::class, 'destroy'])->middleware('permission:registrations.delete')->name('registrations.destroy');
        Route::get('/registrations-export', [AdminRegistrationController::class, 'export'])->name('registrations.export');
    });

    // Website Pages & Studio
    Route::middleware('permission:pages')->group(function () {
        Route::get('/pages', [AdminPageController::class, 'index'])->name('pages');
        Route::put('/pages/{page}', [AdminPageController::class, 'update'])->name('pages.update');
        Route::post('/pages/{page}/toggle-status', [AdminPageController::class, 'toggleStatus'])->name('pages.toggle_status');
        Route::get('/studio/{page}', [AdminPageController::class, 'studio'])->name('pages.studio');
        Route::post('/studio/{page}', [AdminPageController::class, 'saveStudio'])->name('pages.studio.save');
    });

    // Sponsors & Partners
    Route::middleware('permission:sponsors')->group(function () {
        Route::get('/sponsors', [AdminSponsorController::class, 'index'])->name('sponsors');
        Route::post('/sponsors', [AdminSponsorController::class, 'store'])->name('sponsors.store');
        Route::post('/sponsors/categories', [AdminSponsorController::class, 'storeCategory'])->name('sponsors.categories.store');
        Route::put('/sponsors/categories/{category}', [AdminSponsorController::class, 'updateCategory'])->name('sponsors.categories.update');
        Route::delete('/sponsors/categories/{category}', [AdminSponsorController::class, 'destroyCategory'])->name('sponsors.categories.destroy');
        Route::post('/sponsors/{sponsor}', [AdminSponsorController::class, 'update'])->name('sponsors.update');
        Route::post('/sponsors/{sponsor}/toggle-active', [AdminSponsorController::class, 'toggleActive'])->name('sponsors.toggle_active');
        Route::delete('/sponsors/{sponsor}', [AdminSponsorController::class, 'destroy'])->name('sponsors.destroy');
    });

    // Industry Thought Leaders / Panel Members & Speakers
    Route::middleware('permission:speakers')->group(function () {
        Route::get('/panel-members', [AdminSpeakerController::class, 'index'])->name('speakers');
        Route::get('/speakers', fn () => redirect()->route('admin.speakers'));
        Route::post('/panel-members', [AdminSpeakerController::class, 'store'])->name('speakers.store');
        Route::post('/panel-members/{speaker}', [AdminSpeakerController::class, 'update'])->name('speakers.update');
        Route::post('/panel-members/{speaker}/toggle-active', [AdminSpeakerController::class, 'toggleActive'])->name('speakers.toggle_active');
        Route::delete('/panel-members/{speaker}', [AdminSpeakerController::class, 'destroy'])->name('speakers.destroy');
    });

    // Advisory Board 2027 Members
    Route::middleware('permission:advisory_board')->group(function () {
        Route::get('/advisory-board', [AdminAdvisoryBoardController::class, 'index'])->name('advisory_board');
        Route::post('/advisory-board', [AdminAdvisoryBoardController::class, 'store'])->name('advisory_board.store');
        Route::post('/advisory-board/{member}', [AdminAdvisoryBoardController::class, 'update'])->name('advisory_board.update');
        Route::post('/advisory-board/{member}/toggle-active', [AdminAdvisoryBoardController::class, 'toggleActive'])->name('advisory_board.toggle_active');
        Route::delete('/advisory-board/{member}', [AdminAdvisoryBoardController::class, 'destroy'])->name('advisory_board.destroy');
    });

    // System Settings & Profile
    Route::get('/settings', [AdminSettingController::class, 'index'])->name('settings');
    Route::put('/settings/profile', [AdminSettingController::class, 'updateProfile'])->name('settings.profile');
    Route::put('/settings/password', [AdminSettingController::class, 'updatePassword'])->name('settings.password');
    Route::put('/settings/event', [AdminSettingController::class, 'updateEventSettings'])->middleware('permission:settings.event')->name('settings.event');

    // Super Admin Staff Management & Permissions
    Route::middleware('permission:settings.users')->group(function () {
        Route::post('/settings/users', [AdminSettingController::class, 'storeStaffUser'])->name('settings.users.store');
        Route::put('/settings/users/{user}/permissions', [AdminSettingController::class, 'updateUserPermissions'])->name('settings.users.permissions');
        Route::delete('/settings/users/{user}', [AdminSettingController::class, 'destroyStaffUser'])->name('settings.users.destroy');
    });
});

// Route aliases for /new/ sub-directory compatibility
Route::post('/new/cms/sponsors/{sponsor}', [AdminSponsorController::class, 'update'])->middleware('auth');
Route::post('/new/cms/sponsors/categories', [AdminSponsorController::class, 'storeCategory'])->middleware('auth');
Route::put('/new/cms/sponsors/categories/{category}', [AdminSponsorController::class, 'updateCategory'])->middleware('auth');
Route::delete('/new/cms/sponsors/categories/{category}', [AdminSponsorController::class, 'destroyCategory'])->middleware('auth');
Route::post('/new/cms/panel-members/{speaker}', [AdminSpeakerController::class, 'update'])->middleware('auth');
Route::post('/new/cms/advisory-board/{member}', [AdminAdvisoryBoardController::class, 'update'])->middleware('auth');

Route::get('/run-optimize-clear', function () {
    try {
        Artisan::call('optimize:clear');

        return '<h3>Optimization Cleared Successfully:</h3><pre>'.Artisan::output().'</pre>';
    } catch (Exception $e) {
        return '<h3>Error:</h3>'.$e->getMessage();
    }
});

Route::get('/run-artisan-migration', function () {
    try {
        Artisan::call('migrate', ['--force' => true]);

        return '<h3>Migration Result:</h3><pre>'.Artisan::output().'</pre>';
    } catch (Exception $e) {
        return '<h3>Error:</h3>'.$e->getMessage();
    }
});

Route::get('/run-seeders', function () {
    try {
        $seeders = [
            'SponsorsSeeder',
            'BadgeAndLanyardSponsorSeeder',
            'SpeakersSeeder',
        ];

        $output = '';
        foreach ($seeders as $seeder) {
            Artisan::call('db:seed', [
                '--class' => $seeder,
                '--force' => true,
            ]);
            $output .= "<b>{$seeder}:</b><br><pre>".Artisan::output().'</pre><hr>';
        }

        return '<h3>Seeders Executed Successfully:</h3>'.$output;
    } catch (Exception $e) {
        return '<h3>Error running seeders:</h3>'.$e->getMessage();
    }
});

Route::get('/seed-badge-sponsor', function () {
    try {
        Artisan::call('db:seed', [
            '--class' => 'BadgeAndLanyardSponsorSeeder',
            '--force' => true,
        ]);

        return '<h3>Badge & Lanyard Sponsor Seeded Successfully:</h3><pre>'.Artisan::output().'</pre>';
    } catch (Exception $e) {
        return '<h3>Error running seeder:</h3>'.$e->getMessage();
    }
});

Route::get('/run-gallery-sync', function (Request $request, GallerySyncService $syncService) {
    try {
        $limit = $request->query('limit');
        $limitVal = $limit !== null && $limit !== '' ? (int) $limit : null;
        $url = $request->query('url');

        $output = [];
        $result = $syncService->sync($limitVal, $url, function ($msg) use (&$output) {
            $output[] = htmlspecialchars($msg);
        });

        $statusColor = $result['success'] ? 'green' : 'red';
        $statusText = $result['success'] ? 'SUCCESS' : 'FAILED';

        $html = '<div style="font-family:sans-serif;max-width:800px;margin:30px auto;padding:24px;border:1px solid #e2e8f0;border-radius:12px;background:#ffffff;box-shadow:0 4px 6px -1px rgba(0,0,0,0.1);">';
        $html .= '<h2 style="color:#0A1E3F;margin-top:0;">Google Photos Gallery Sync</h2>';
        $html .= '<p><b>Status:</b> <span style="color:'.$statusColor.';font-weight:bold;">'.$statusText.'</span></p>';
        $html .= '<p><b>Total Photos in Album:</b> '.($result['total_found'] ?? 0).'</p>';
        $html .= '<p><b>Downloaded & Stored:</b> '.($result['downloaded'] ?? 0).'</p>';
        $html .= '<h3>Execution Log:</h3><pre style="background:#f8fafc;padding:12px;border:1px solid #cbd5e1;border-radius:8px;overflow-x:auto;font-size:13px;line-height:1.5;">'.implode("\n", $output).'</pre>';
        $html .= '<p style="margin-top:20px;"><a href="'.url('/#gallery').'" style="display:inline-block;padding:10px 18px;background:#0A1E3F;color:#ffffff;text-decoration:none;border-radius:8px;font-weight:bold;">View Gallery on Website &rarr;</a></p>';
        $html .= '</div>';

        return $html;
    } catch (Throwable $e) {
        return '<h3>Error running gallery sync:</h3><p style="color:red">'.htmlspecialchars($e->getMessage()).'</p>';
    }
});
