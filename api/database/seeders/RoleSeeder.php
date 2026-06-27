<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('roles')->truncate();
        DB::table('roles')->insert([
            ['role_id' => 1, 'nama' => 'Superadmin'],
            ['role_id' => 2, 'nama' => 'Campus Admin'],
            ['role_id' => 3, 'nama' => 'Kaprodi'],
        ]);
    }
}
