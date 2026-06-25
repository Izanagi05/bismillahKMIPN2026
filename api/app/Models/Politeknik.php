<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Politeknik extends Model
{
    use HasFactory;
    protected $primaryKey = 'politeknik_id';

    protected $fillable = [
        'nama',
        'logo_url',
        'website_url'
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
