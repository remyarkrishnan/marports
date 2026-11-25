<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

#[Fillable(['name', 'first_name', 'last_name', 'email', 'phone', 'role', 'status', 'password', 'permissions'])]
#[Hidden(['password', 'remember_token'])]
class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable;

    /**
     * Master list of customizable CMS permissions.
     */
    public const PERMISSIONS = [
        'dashboard' => [
            'key' => 'dashboard',
            'name' => 'Dashboard Overview',
            'description' => 'View executive dashboard KPIs and metrics',
            'group' => 'General',
        ],
        'registrations' => [
            'key' => 'registrations',
            'name' => 'Registrations Management',
            'description' => 'View, create, approve, and export summit registrations',
            'group' => 'Delegates & Registrations',
        ],
        'registrations.delete' => [
            'key' => 'registrations.delete',
            'name' => 'Delete Registrations',
            'description' => 'Permanently delete attendee registration records',
            'group' => 'Delegates & Registrations',
        ],
        'pages' => [
            'key' => 'pages',
            'name' => 'Website Pages & Studio',
            'description' => 'Edit public website sections, hero texts, and page layouts',
            'group' => 'Content Management',
        ],
        'speakers' => [
            'key' => 'speakers',
            'name' => 'Speakers & Panelists',
            'description' => 'Manage speaker bios, photos, topics, and visibility',
            'group' => 'Content Management',
        ],
        'advisory_board' => [
            'key' => 'advisory_board',
            'name' => 'Advisory Board 2027',
            'description' => 'Manage advisory board members, designations, and profiles',
            'group' => 'Content Management',
        ],
        'sponsors' => [
            'key' => 'sponsors',
            'name' => 'Sponsors & Partners',
            'description' => 'Manage sponsor categories, logos, and partner tiers',
            'group' => 'Commercial & Partners',
        ],
        'settings.event' => [
            'key' => 'settings.event',
            'name' => 'Summit Event Settings',
            'description' => 'Update venue, dates, secretariat contact emails, and organizer info',
            'group' => 'System & Settings',
        ],
        'settings.users' => [
            'key' => 'settings.users',
            'name' => 'Manage Staff & Permissions',
            'description' => 'Add staff accounts and configure role permissions (Super Admin only)',
            'group' => 'System & Settings',
        ],
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'permissions' => 'array',
        ];
    }

    /**
     * Determine if the user has unrestricted Super Admin privileges.
     */
    public function isSuperAdmin(): bool
    {
        return strtoupper(trim($this->role ?? '')) === 'SUPER ADMIN';
    }

    /**
     * Determine if user has System Admin or Super Admin privileges.
     */
    public function isSystemAdmin(): bool
    {
        return in_array(strtoupper(trim($this->role ?? '')), ['SUPER ADMIN', 'SYSTEM ADMIN'], true);
    }

    /**
     * Check if user has a specific granular permission.
     */
    public function hasPermission(string $permission): bool
    {
        if ($this->isSuperAdmin()) {
            return true;
        }

        $all = $this->getAllPermissions();

        return in_array($permission, $all, true);
    }

    /**
     * Get the resolved active permissions for this user.
     *
     * @return array<int, string>
     */
    public function getAllPermissions(): array
    {
        if ($this->isSuperAdmin()) {
            return array_keys(self::PERMISSIONS);
        }

        if (is_array($this->permissions)) {
            return $this->permissions;
        }

        if (strtoupper(trim($this->role ?? '')) === 'SYSTEM ADMIN') {
            return array_keys(self::PERMISSIONS);
        }

        // Default EDITOR permissions
        return [
            'dashboard',
            'registrations',
            'pages',
            'speakers',
            'advisory_board',
            'sponsors',
        ];
    }
}
