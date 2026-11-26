<?php

namespace Tests\Feature;

use App\Models\Registration;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class RegistrationCategoriesTest extends TestCase
{
    use RefreshDatabase;

    private User $adminUser;

    protected function setUp(): void
    {
        parent::setUp();

        $this->adminUser = User::factory()->create([
            'role' => 'SUPER ADMIN',
            'permissions' => null,
        ]);
    }

    private function createRegistration(array $attributes = []): Registration
    {
        static $counter = 1;

        return Registration::create(array_merge([
            'full_name' => 'Attendee '.$counter,
            'email' => 'attendee'.$counter.'@marports-test.com',
            'phone' => '+91 9876543210',
            'organization' => 'Port Authority',
            'designation' => 'Executive',
            'pass_tier' => 'Standard Delegate Pass',
            'status' => 'pending',
            'type' => 'delegate',
        ], $attributes));
    }

    public function test_guest_is_redirected_from_all_category_routes(): void
    {
        $this->get(route('admin.registrations'))->assertRedirect(route('admin.login'));
        $this->get(route('admin.registrations.delegates'))->assertRedirect(route('admin.login'));
        $this->get(route('admin.registrations.partners'))->assertRedirect(route('admin.login'));
        $this->get(route('admin.registrations.awards'))->assertRedirect(route('admin.login'));
    }

    public function test_user_without_permission_is_forbidden(): void
    {
        $staffUser = User::factory()->create([
            'role' => 'STAFF',
            'permissions' => ['dashboard'],
        ]);

        $this->actingAs($staffUser)->get(route('admin.registrations'))->assertStatus(403);
        $this->actingAs($staffUser)->get(route('admin.registrations.delegates'))->assertStatus(403);
        $this->actingAs($staffUser)->get(route('admin.registrations.partners'))->assertStatus(403);
        $this->actingAs($staffUser)->get(route('admin.registrations.awards'))->assertStatus(403);
    }

    public function test_delegates_endpoint_returns_only_delegates(): void
    {
        $this->createRegistration([
            'full_name' => 'John Delegate',
            'type' => 'delegate',
        ]);
        $this->createRegistration([
            'full_name' => 'Alice Speaker',
            'type' => 'speaker',
        ]);
        $this->createRegistration([
            'full_name' => 'Standard Attendee',
            'type' => 'delegate',
        ]);
        $this->createRegistration([
            'full_name' => 'Partner Corp',
            'type' => 'partner',
        ]);
        $this->createRegistration([
            'full_name' => 'Award Nominee',
            'type' => 'awards',
        ]);

        $response = $this->actingAs($this->adminUser)->get(route('admin.registrations.delegates'));

        $response->assertStatus(200);
        $response->assertInertia(fn (Assert $page) => $page
            ->component('Admin/Registrations')
            ->where('currentType', 'delegate')
            ->has('registrations.data', 3)
            ->where('metrics.count_delegates', 3)
            ->where('metrics.count_partners', 1)
            ->where('metrics.count_awards', 1)
        );
    }

    public function test_partners_endpoint_returns_only_partners_and_sponsors(): void
    {
        $this->createRegistration([
            'full_name' => 'John Delegate',
            'type' => 'delegate',
        ]);
        $this->createRegistration([
            'full_name' => 'Tech Partner Inc',
            'type' => 'partner',
        ]);
        $this->createRegistration([
            'full_name' => 'Legacy Sponsor LLC',
            'type' => 'sponsor',
        ]);
        $this->createRegistration([
            'full_name' => 'Award Nominee',
            'type' => 'awards',
        ]);

        $response = $this->actingAs($this->adminUser)->get(route('admin.registrations.partners'));

        $response->assertStatus(200);
        $response->assertInertia(fn (Assert $page) => $page
            ->component('Admin/Registrations')
            ->where('currentType', 'partner')
            ->has('registrations.data', 2)
            ->where('metrics.count_partners', 2)
        );
    }

    public function test_awards_endpoint_returns_only_awards_nominees(): void
    {
        $this->createRegistration([
            'full_name' => 'John Delegate',
            'type' => 'delegate',
        ]);
        $this->createRegistration([
            'full_name' => 'Tech Partner Inc',
            'type' => 'partner',
        ]);
        $this->createRegistration([
            'full_name' => 'Award Winner 1',
            'type' => 'awards',
        ]);
        $this->createRegistration([
            'full_name' => 'Award Winner 2',
            'type' => 'award',
        ]);

        $response = $this->actingAs($this->adminUser)->get(route('admin.registrations.awards'));

        $response->assertStatus(200);
        $response->assertInertia(fn (Assert $page) => $page
            ->component('Admin/Registrations')
            ->where('currentType', 'awards')
            ->has('registrations.data', 2)
            ->where('metrics.count_awards', 2)
        );
    }

    public function test_export_filters_by_category_type(): void
    {
        $this->createRegistration([
            'full_name' => 'John Delegate',
            'type' => 'delegate',
        ]);
        $this->createRegistration([
            'full_name' => 'Partner Corp',
            'type' => 'partner',
        ]);

        $response = $this->actingAs($this->adminUser)->get(route('admin.registrations.export', ['type' => 'partner']));

        $response->assertStatus(200);
        $this->assertStringContainsString('marports_partners_registrations_', (string) $response->headers->get('content-disposition'));
    }

    public function test_only_delegates_allow_status_update_accept_or_reject(): void
    {
        $delegate = $this->createRegistration([
            'full_name' => 'John Delegate',
            'type' => 'delegate',
            'status' => 'pending',
        ]);

        $response = $this->actingAs($this->adminUser)->put(route('admin.registrations.status', $delegate), [
            'status' => 'approved',
        ]);

        $response->assertSessionHas('success');
        $delegate->refresh();
        $this->assertEquals('approved', $delegate->status);
    }

    public function test_partner_and_award_registrations_reject_status_updates(): void
    {
        $partner = $this->createRegistration([
            'full_name' => 'Partner Corp',
            'type' => 'partner',
            'status' => 'pending',
        ]);

        $response = $this->actingAs($this->adminUser)->put(route('admin.registrations.status', $partner), [
            'status' => 'approved',
        ]);

        $response->assertSessionHas('error');
        $partner->refresh();
        $this->assertEquals('pending', $partner->status);

        $award = $this->createRegistration([
            'full_name' => 'Award Nominee',
            'type' => 'awards',
            'status' => 'pending',
        ]);

        $response = $this->actingAs($this->adminUser)->put(route('admin.registrations.status', $award), [
            'status' => 'approved',
        ]);

        $response->assertSessionHas('error');
        $award->refresh();
        $this->assertEquals('pending', $award->status);
    }
}
