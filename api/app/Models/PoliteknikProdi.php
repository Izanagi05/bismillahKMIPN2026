<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PoliteknikProdi extends Model
{
    use HasFactory;
    protected $table = 'politeknik_prodis';
    protected $primaryKey = 'politeknik_prodi_id';

    protected $fillable = ['politeknik_id', 'prodi_id'];
}
