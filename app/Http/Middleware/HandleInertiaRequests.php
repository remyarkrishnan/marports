<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user() ? [
                    'id' => $request->user()->id,
                    'name' => $request->user()->name,
                    'first_name' => $request->user()->first_name,
                    'last_name' => $request->user()->last_name,
                    'email' => $request->user()->email,
                    'role' => $request->user()->role,
                    'phone' => $request->user()->phone,
                    'is_super_admin' => $request->user()->isSuperAdmin(),
                    'permissions' => $request->user()->getAllPermissions(),
                ] : null,
            ],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
            'siteLogo' => '/new/images/logo.png',
            'adminUrls' => [
                'base' => url('/cms'),
                'login' => route('admin.login'),
                'loginSubmit' => route('admin.login.submit'),
                'logout' => route('admin.logout'),
                'dashboard' => route('admin.dashboard'),
                'registrations' => route('admin.registrations'),
                'registrationsDelegates' => route('admin.registrations.delegates'),
                'registrationsPartners' => route('admin.registrations.partners'),
                'registrationsAwards' => route('admin.registrations.awards'),
                'registrationsStore' => route('admin.registrations.store'),
                'registrationsExport' => route('admin.registrations.export'),
                'pages' => route('admin.pages'),
                'speakers' => route('admin.speakers'),
                'speakersStore' => route('admin.speakers.store'),
                'advisory_board' => route('admin.advisory_board'),
                'advisoryBoardStore' => route('admin.advisory_board.store'),
                'sponsors' => route('admin.sponsors'),
                'settings' => route('admin.settings'),
                'settingsProfile' => route('admin.settings.profile'),
                'settingsPassword' => route('admin.settings.password'),
                'settingsUsersStore' => route('admin.settings.users.store'),
                'settingsEvent' => route('admin.settings.event'),
            ],
        ];
    }
}
