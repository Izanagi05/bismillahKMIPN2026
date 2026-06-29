<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // role_id 1 = Superadmin, 2 = Campus Admin, 3 = Kaprodi
        $users = [
            [
                'role_id'              => 1,
                'politeknik_id'        => null,
                'politeknik_prodi_id'  => null,
                'nama'                 => 'Super Admin',
                'email'                => 'superadmin@innoforge.id',
                'password'             => Hash::make('password123'),
                'no_telp'              => '-',
                'foto_profil'          => null,
                'is_active'            => true,
            ],
            [
                'role_id'              => 2,
                'politeknik_id'        => 12, // POLBAN
                'politeknik_prodi_id'  => null,
                'nama'                 => 'Admin Polban',
                'email'                => 'admin@polban.ac.id',
                'password'             => Hash::make('password123'),
                'no_telp'              => '-',
                'foto_profil'          => null,
                'is_active'            => true,
            ],
            [
                'role_id'              => 3,
                'politeknik_id'        => 12, // POLBAN
                'politeknik_prodi_id'  => 210,
                'nama'                 => 'Kaprodi Polban',
                'email'                => 'kaprodi@polban.ac.id',
                'password'             => Hash::make('password123'),
                'no_telp'              => '-',
                'foto_profil'          => null,
                'is_active'            => true,
            ],
        ];

        foreach ($users as $userData) {
            User::updateOrCreate(
                ['email' => $userData['email']],
                $userData
            );
        }
    }
}
