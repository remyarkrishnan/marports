<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // 1. Dedicated Super Administrator with full unrestricted access
        User::updateOrCreate(
            ['email' => 'superadmin@marportsglobal.com'],
            [
                'name' => 'Super Administrator',
                'first_name' => 'Super',
                'last_name' => 'Admin',
                'email' => 'superadmin@marportsglobal.com',
                'password' => Hash::make('SuperAdmin2027!'),
                'phone' => '+91 9633958465',
                'role' => 'SUPER ADMIN',
                'status' => 'active',
                'permissions' => null,
                'email_verified_at' => now(),
            ]
        );

        // 2. Existing Administrator (Kept strictly as SYSTEM ADMIN, not Super Admin)
        User::updateOrCreate(
            ['email' => 'admin@marportsglobal.com'],
            [
                'name' => 'System Admin',
                'first_name' => 'System',
                'last_name' => 'Admin',
                'email' => 'admin@marportsglobal.com',
                'password' => Hash::make('Admin12345'),
                'phone' => '+91 9633958465',
                'role' => 'SYSTEM ADMIN',
                'status' => 'active',
                'permissions' => null,
                'email_verified_at' => now(),
            ]
        );

        // 3. Secondary Staff User (Content Editor with standard module permissions)
        User::updateOrCreate(
            ['email' => 'editor@marportsglobal.com'],
            [
                'name' => 'Content Editor',
                'first_name' => 'Content',
                'last_name' => 'Editor',
                'email' => 'editor@marportsglobal.com',
                'password' => Hash::make('Editor12345'),
                'phone' => '+91 9876543210',
                'role' => 'EDITOR',
                'status' => 'active',
                'permissions' => [
                    'dashboard',
                    'registrations',
                    'pages',
                    'speakers',
                    'advisory_board',
                    'sponsors',
                ],
                'email_verified_at' => now(),
            ]
        );
    }
}
