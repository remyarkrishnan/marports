<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        if (Schema::hasTable('sponsors')) {
            // Update sponsor types
            DB::table('sponsors')
                ->where('type', 'like', '%Sponsor%')
                ->update([
                    'type' => DB::raw("REPLACE(type, 'Sponsor', 'Partner')"),
                ]);

            // Update sponsor descriptions
            DB::table('sponsors')
                ->where('description', 'like', '%Sponsor%')
                ->update([
                    'description' => DB::raw("REPLACE(description, 'Sponsor', 'Partner')"),
                ]);

            // Update specific names containing Sponsor
            DB::table('sponsors')
                ->where('name', 'like', '%Sponsor%')
                ->update([
                    'name' => DB::raw("REPLACE(name, 'Sponsor', 'Partner')"),
                ]);
        }

        if (Schema::hasTable('sponsor_categories')) {
            DB::table('sponsor_categories')
                ->where('name', 'like', '%Sponsor%')
                ->update([
                    'name' => DB::raw("REPLACE(name, 'Sponsor', 'Partner')"),
                ]);

            DB::table('sponsor_categories')
                ->where('description', 'like', '%Sponsor%')
                ->update([
                    'description' => DB::raw("REPLACE(description, 'Sponsor', 'Partner')"),
                ]);
        }

        if (Schema::hasTable('registrations')) {
            DB::table('registrations')
                ->where('pass_tier', 'like', '%Sponsor%')
                ->update([
                    'pass_tier' => DB::raw("REPLACE(pass_tier, 'Sponsor', 'Partner')"),
                ]);
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (Schema::hasTable('sponsors')) {
            DB::table('sponsors')
                ->where('type', 'like', '%Partner%')
                ->update([
                    'type' => DB::raw("REPLACE(type, 'Partner', 'Sponsor')"),
                ]);
        }
    }
};
