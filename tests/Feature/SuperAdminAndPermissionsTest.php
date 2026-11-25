<?php

namespace Tests\Feature;

use App\Models\Registration;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SuperAdminAndPermissionsTest extends TestCase
{
    use RefreshDatabase;

    public function test_super_admin_has_unrestricted_access_to_all_modules(): void
    {
        $superAdmin = User::factory()->create([
            'role' => 'SUPER ADMIN',
            'permissions' => null,
        ]);

        $this->actingAs($superAdmin)->get(route('admin.dashboard'))->assertStatus(200);
        $this->actingAs($superAdmin)->get(route('admin.registrations'))->assertStatus(200);
        $this->actingAs($superAdmin)->get(route('admin.pages'))->assertStatus(200);
        $this->actingAs($superAdmin)->get(route('admin.speakers'))->assertStatus(200);
        $this->actingAs($superAdmin)->get(route('admin.advisory_board'))->assertStatus(200);
        $this->actingAs($superAdmin)->get(route('admin.sponsors'))->assertStatus(200);
        $this->actingAs($superAdmin)->get(route('admin.settings'))->assertStatus(200);
    }

    public function test_restricted_user_is_forbidden_from_unpermitted_modules(): void
    {
        // Staff user with only dashboard permission
        $editor = User::factory()->create([
            'role' => 'EDITOR',
            'permissions' => ['dashboard'],
        ]);

        // Dashboard is permitted
        $this->actingAs($editor)->get(route('admin.dashboard'))->assertStatus(200);

        // Registrations, Pages, and Sponsors are forbidden (403)
        $this->actingAs($editor)->get(route('admin.registrations'))->assertStatus(403);
        $this->actingAs($editor)->get(route('admin.pages'))->assertStatus(403);
        $this->actingAs($editor)->get(route('admin.sponsors'))->assertStatus(403);
        $this->actingAs($editor)->get(route('admin.speakers'))->assertStatus(403);
        $this->actingAs($editor)->get(route('admin.advisory_board'))->assertStatus(403);
    }

    public function test_super_admin_can_update_user_role_and_permissions(): void
    {
        $superAdmin = User::factory()->create([
            'role' => 'SUPER ADMIN',
        ]);

        $staffUser = User::factory()->create([
            'role' => 'EDITOR',
            'permissions' => ['dashboard'],
        ]);

        $response = $this->actingAs($superAdmin)->put(route('admin.settings.users.permissions', $staffUser), [
            'role' => 'EDITOR',
            'permissions' => ['dashboard', 'registrations', 'speakers'],
        ]);

        $response->assertSessionHasNoErrors();
        $response->assertRedirect();

        $staffUser->refresh();
        $this->assertEquals(['dashboard', 'registrations', 'speakers'], $staffUser->permissions);

        // Now the user can access registrations and speakers, but still cannot access sponsors
        $this->actingAs($staffUser)->get(route('admin.registrations'))->assertStatus(200);
        $this->actingAs($staffUser)->get(route('admin.speakers'))->assertStatus(200);
        $this->actingAs($staffUser)->get(route('admin.sponsors'))->assertStatus(403);
    }

    public function test_non_super_admin_cannot_update_user_permissions(): void
    {
        $editor = User::factory()->create([
            'role' => 'EDITOR',
            'permissions' => ['dashboard', 'settings.users'],
        ]);

        $targetUser = User::factory()->create([
            'role' => 'EDITOR',
        ]);

        $response = $this->actingAs($editor)->put(route('admin.settings.users.permissions', $targetUser), [
            'role' => 'SUPER ADMIN',
            'permissions' => ['dashboard'],
        ]);

        $response->assertSessionHasErrors('error');
        $targetUser->refresh();
        $this->assertNotEquals('SUPER ADMIN', $targetUser->role);
    }

    public function test_super_admin_cannot_revoke_own_super_admin_privileges(): void
    {
        $superAdmin = User::factory()->create([
            'role' => 'SUPER ADMIN',
        ]);

        $response = $this->actingAs($superAdmin)->put(route('admin.settings.users.permissions', $superAdmin), [
            'role' => 'EDITOR',
            'permissions' => ['dashboard'],
        ]);

        $response->assertSessionHasErrors('error');
        $superAdmin->refresh();
        $this->assertEquals('SUPER ADMIN', $superAdmin->role);
    }

    public function test_user_without_delete_permission_cannot_delete_registration(): void
    {
        $staffUser = User::factory()->create([
            'role' => 'EDITOR',
            'permissions' => ['dashboard', 'registrations'], // Notice: 'registrations.delete' is omitted
        ]);

        $registration = Registration::create([
            'type' => 'delegate',
            'full_name' => 'Protected Attendee',
            'email' => 'protected@marports.org',
            'organization' => 'Port Authority',
            'pass_tier' => 'VIP Executive Pass',
            'status' => 'confirmed',
        ]);

        $response = $this->actingAs($staffUser)->delete(route('admin.registrations.destroy', $registration));

        $response->assertStatus(403);
        $this->assertDatabaseHas('registrations', ['id' => $registration->id]);

        // A Super Admin can delete it
        $superAdmin = User::factory()->create(['role' => 'SUPER ADMIN']);
        $this->actingAs($superAdmin)->delete(route('admin.registrations.destroy', $registration))->assertRedirect();
        $this->assertDatabaseMissing('registrations', ['id' => $registration->id]);
    }
}
