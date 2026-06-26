<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    use HasFactory;

    protected $table = 'projects';
    protected $primaryKey = 'project_id';

    protected $fillable = [
        'politeknik_prodi_id',
        'kategori_id',
        'judul',
        'deskripsi_singkat',
        'deskripsi_detail',
        'thumbnail_url',
        'demo_url',
        'dokumentasi_url',
        'repository_url',
        'jumlah_dilihat',
        'jumlah_bookmark',
        'is_published',
    ];
}
