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
            'AgriTech',
            'Teknologi Bisnis',
            'Manufaktur',
            'Kesehatan',
            'Lingkungan',
            'Energi Terbarukan',
            'Teknologi Pertanian',
            'Teknologi Budaya',
        ];

        foreach ($categories as $index => $category) {
            DB::table('kategoris')->updateOrInsert(
                ['kategori_id' => $index + 1],
                [
                    'nama' => $category,
                    'updated_at' => now(),
                    'created_at' => now()
                ]
            );
        }
    }
}
