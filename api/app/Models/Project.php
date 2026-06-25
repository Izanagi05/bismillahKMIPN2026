<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    use HasFactory;
       protected $primaryKey = 'project_id';

    protected $fillable = [
        'politeknik_prodi_id',
        'kategori_id',
        'judul',
        'deskripsi',
        'nama_author',
        'nama_pembimbing',
        'thumbnail_url',
        'demo_url',
        'dokumentasi_url',
        'repository_url',
        'view_count',
        'bookmark_count',
        'is_published'
    ];
}
