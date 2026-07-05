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
        'slug',
        'subtitle',
        'deskripsi_singkat',
        'deskripsi_detail',
        'tags',
        'hardware_spec',
        'software_spec',
        'ml_spec',
        'awards',
        'timproject',
        'thumbnail_url',
        'demo_url',
        'dokumentasi_url',
        'repository_url',
        'contact_email',
        'contact_phone',
        'lokasi_riset',
        'jumlah_dilihat',
        'jumlah_bookmark',
        'is_published'
    ];

    public function members()
    {
        return $this->hasMany(ProjectMember::class, 'project_id', 'project_id');
    }

    public function supervisors()
    {
        return $this->hasMany(ProjectSupervisor::class, 'project_id', 'project_id');
    }

    public function kategori()
    {
        return $this->belongsTo(Kategori::class, 'kategori_id', 'kategori_id');
    }

    public function politeknikProdi()
    {
        return $this->belongsTo(PoliteknikProdi::class, 'politeknik_prodi_id', 'politeknik_prodi_id');
    }

    public function kaprodi()
    {
        return $this->hasOne(User::class, 'politeknik_prodi_id', 'politeknik_prodi_id')->where('role_id', 3);
    }
}
