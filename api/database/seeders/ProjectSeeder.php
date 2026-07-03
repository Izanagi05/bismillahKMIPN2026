<?php

namespace Database\Seeders;

use App\Models\PoliteknikProdi;
use App\Models\Prodi;
use App\Models\Project;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
      $file = database_path('seeders/data/datadummylabeledpart.csv');

        if (!file_exists($file)) {
            $this->command->error("File CSV tidak ditemukan");
            return;
        }

        $handle = fopen($file, 'r');

        $header = fgetcsv($handle);

        while (($row = fgetcsv($handle)) !== false) {

            $data = array_combine($header, $row);

            $prodi = Prodi::where(
                'nama',
                trim($data['prodi'])
            )->first();

            if (!$prodi) {
                continue;
            }

            $politeknikProdi = PoliteknikProdi::where(
                'prodi_id',
                $prodi->prodi_id
            )->first();

            if (!$politeknikProdi) {
                continue;
            }
$kategoriId = (int) $data['kategori_id'];

if (
    $kategoriId < 1 ||
    $kategoriId > 14
) {
    continue;
}
            Project::create([
                'politeknik_prodi_id' => $politeknikProdi->politeknik_prodi_id,

                'kategori_id' => $kategoriId,

                'judul' => $data['judul'],

                'deskripsi_singkat' => $data['deskripsi'],

                'deskripsi_detail' =>
                    "Tingkat Proyek : {$data['tingkat_proyek']}\n\n" .
                    "Tahun : {$data['tahun']}\n\n" .
                    "Jumlah Anggota : {$data['jumlah_anggota']}\n\n" .
                    "Teknologi : {$data['teknologi']}\n\n" .
                    "Fitur Utama : {$data['fitur_utama']}\n\n" .
                    "Studi Kasus : {$data['studi_kasus']}\n\n" .
                    "Status : {$data['status_proyek']}",

                'thumbnail_url' => null,
                'demo_url' => null,
                'dokumentasi_url' => null,
                'repository_url' => null,

                'jumlah_dilihat' => rand(0, 500),
                'jumlah_bookmark' => rand(0, 100),

                'is_published' => true,
            ]);
        }

        fclose($handle);
    }
}
