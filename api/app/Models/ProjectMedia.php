<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProjectMedia extends Model
{
    use HasFactory;
    protected $table = 'project_media';
    protected $primaryKey = 'media_id';
    public $timestamps = false;

    protected $fillable = ['project_id', 'jenis_media', 'media_url'];
}
