<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PoliteknikProdi extends Model
{
    use HasFactory;
    protected $table = 'politeknik_prodis';
    protected $primaryKey = 'politeknik_prodi_id';

    protected $fillable = ['politeknik_prodi_id','politeknik_id', 'prodi_id'];

    public function politeknik()
    {
        return $this->belongsTo(Politeknik::class, 'politeknik_id', 'politeknik_id');
    }

    public function prodi()
    {
        return $this->belongsTo(Prodi::class, 'prodi_id', 'prodi_id');
    }
}
