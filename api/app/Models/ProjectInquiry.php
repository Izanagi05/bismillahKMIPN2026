<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProjectInquiry extends Model
{
    use HasFactory;

    protected $table = 'project_inquiries';
    protected $primaryKey = 'inquiry_id';

    protected $fillable = [
        'project_id',
        'nama_pengirim',
        'email_pengirim',
        'nomor_telepon_pengirim',
        'instansi',
        'pesan',
        'status',
        'reply_message',
        'replied_by',
        'replied_at'
    ];

    public function project()
    {
        return $this->belongsTo(Project::class, 'project_id', 'project_id');
    }
}

