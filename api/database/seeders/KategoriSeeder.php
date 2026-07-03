<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class KategoriSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [

            1 => 'Teknologi Bisnis',
            2 => 'Kesehatan',
            3 => 'Lingkungan',
            4 => 'Energi Terbarukan',
            5 => 'Pertanian & AgriTech',
            6 => 'Manufaktur & Industri',
            7 => 'Budaya & Pariwisata',
            8 => 'Pendidikan',
            9 => 'Smart City & Government',
            10 => 'Transportasi & Logistik',
            11 => 'IoT & Embedded System',
            12 => 'Keamanan & Keselamatan',
            13 => 'UMKM & Ekonomi Kreatif',
            14 => 'Sosial & Pemberdayaan Masyarakat',
        ];

        foreach ($categories as $id => $name) {

            DB::table('kategoris')->updateOrInsert(
                [
                    'kategori_id' => $id
                ],
                [
                    'nama' => $name,
                    'created_at' => now(),
                    'updated_at' => now()
                ]
            );
        }
    }
}
