<?php

namespace Database\Seeders;

use App\Models\Politeknik;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class PoliteknikSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $data = [[1, 1, 'Politeknik Negeri Lhokseumawe', 'PNL', 'Baik'], [2, 2, 'Politeknik Negeri Medan', 'POLMED', 'Baik'], [3, 10, 'Politeknik Negeri Batam', 'POLIBATAM', 'Baik'], [4, 5, 'Politeknik Negeri Bengkalis', 'POLBENG', 'Baik'], [5, 4, 'Politeknik Negeri Padang', 'PNP', 'Baik'], [6, 4, 'Politeknik Pertanian Negeri Payakumbuh', 'PPNP', 'Baik'], [7, 8, 'Politeknik Negeri Sriwijaya', 'POLSRI', 'Baik'], [8, 7, 'Politeknik Manufaktur Negeri Bangka Belitung', 'POLMANBABEL', 'Baik'], [9, 9, 'Politeknik Negeri Lampung', 'POLINELA', 'Baik'], [10, 11, 'Politeknik Negeri Jakarta', 'PNJ', 'Unggul'], [11, 11, 'Politeknik Negeri Media Kreatif', 'POLIMEDIA', 'Baik'], [12, 12, 'Politeknik Negeri Bandung', 'POLBAN', 'Unggul'], [13, 12, 'Politeknik Manufaktur Bandung', 'POLMAN', 'Baik'], [14, 12, 'Politeknik Negeri Indramayu', 'POLINDRA', 'Baik'], [15, 12, 'Politeknik Negeri Subang', 'POLSUB', 'Baik'], [16, 13, 'Politeknik Negeri Semarang', 'POLINES', 'Unggul'], [17, 13, 'Politeknik Negeri Cilacap', 'PNC', 'Baik'], [18, 13, 'Politeknik Maritim Negeri Indonesia', 'POLIMARIN', 'Baik'], [19, 14, 'Politeknik Negeri Banyuwangi', 'POLIWANGI', 'Baik'], [20, 14, 'Politeknik Negeri Jember', 'POLIJE', 'Unggul'], [21, 14, 'Politeknik Negeri Madiun', 'PNM', 'Baik'], [22, 14, 'Politeknik Negeri Malang', 'POLINEMA', 'Unggul'], [23, 14, 'Politeknik Perkapalan Negeri Surabaya', 'PPNS', 'A'], [24, 14, 'Politeknik Elektronika Negeri Surabaya', 'PENS', 'Unggul'], [25, 14, 'Politeknik Negeri Madura', 'POLTERA', 'B'], [26, 15, 'Politeknik Negeri Pontianak', 'POLNEP', 'B'], [27, 15, 'Politeknik Negeri Ketapang', 'POLITAP', 'Baik'], [28, 15, 'Politeknik Negeri Sambas', 'POLTESA', 'Baik Sekali'], [29, 16, 'Politeknik Negeri Banjarmasin', 'POLIBAN', 'B'], [30, 16, 'Politeknik Negeri Tanah Laut', 'POLITALA', 'B'], [31, 17, 'Politeknik Negeri Nunukan', 'PNN', 'Baik'], [32, 18, 'Politeknik Pertanian Negeri Samarinda', 'PPNS', 'Baik Sekali'], [33, 18, 'Politeknik Negeri Samarinda', 'POLNES', 'B'], [34, 18, 'Politeknik Negeri Balikpapan', 'POLTEKBA', 'C'], [35, 19, 'Politeknik Negeri Bali', 'PNB', 'B'], [36, 20, 'Politeknik Negeri Kupang', 'PNK', 'Baik'], [37, 20, 'Politeknik Pertanian Negeri Kupang', 'PPNK', 'B'], [38, 21, 'Politeknik Negeri Ujung Pandang', 'PNUP', 'B'], [39, 21, 'Politeknik Pertanian Negeri Pangkajene Kepulauan', 'PPNP', 'B'], [40, 22, 'Politeknik Negeri Manado', 'POLIMDO', 'B'], [41, 22, 'Politeknik Negeri Nusa Utara', 'POLNUSTAR', 'Baik Sekali'], [42, 23, 'Politeknik Negeri Ambon', 'POLNAM', 'B'], [43, 23, 'Politeknik Perikanan Negeri Tual', 'POLIKANT', 'A'], [44, 24, 'Politeknik Negeri Fakfak', 'POLINEF', 'B'],];
        foreach ($data as $item) {
            Politeknik::create(['politeknik_id' => $item[0],
            // 'provinsi_id' => $item[1],
            'nama' => $item[2],
            'singkatan' => $item[3],
            'akreditasi' => $item[4],
            'logo_url' => null,
            'website_url' => null,
            'nomor_telepon' => '-',
            'email' => strtolower(str_replace(' ',
            '',
            $item[3])) . '@kampus.ac.id',
            'status_kemitraan' => false,
            'created_at' => now(),
            'updated_at' => now(),]);
        }
    }
}
