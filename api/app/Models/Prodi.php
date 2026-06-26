<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Prodi extends Model
{
    use HasFactory;
    protected $table = 'prodis';
    protected $primaryKey = 'prodi_id';

    protected $fillable = ['nama'];

    public function politekniks()
    {
        return $this->belongsToMany(
            Politeknik::class,
            'politeknik_prodis',
            'prodi_id',
            'politeknik_id'
        );
    }
}
