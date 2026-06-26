<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Politeknik extends Model
{
    use HasFactory;
      protected $table = 'politekniks';
    protected $primaryKey = 'politeknik_id';

    protected $fillable = [
        // 'provinsi_id',
        'nama',
        'singkatan',
        'akreditasi',
        'logo_url',
        'website_url',
        'nomor_telepon',
        'email',
        'status_kemitraan',
    ];

    public function prodis()
    {
        return $this->belongsToMany(
            Prodi::class,
            'politeknik_prodis',
            'politeknik_id',
            'prodi_id'
        );
    }
}
