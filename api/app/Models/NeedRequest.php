<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class NeedRequest extends Model
{
    use HasFactory;
     protected $table = 'need_requests';
    protected $primaryKey = 'need_request_id';

    protected $fillable = [
        'nama_pengirim',
        'email_pengirim',
        'nomor_telepon_pengirim',
        'instansi',
        'deskripsi_masalah',
        'ekspektasi_solusi',
        'timeline',
        'ringkasan_ai',
        'status',
    ];
}
