<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProjectEmbedding extends Model
{
    use HasFactory;
    protected $table = 'project_embeddings';
    protected $primaryKey = 'embedding_id';

    protected $fillable = [
        'project_id',
        'nama_model',
        'embedding',
        'dimensi',
        'content_hash',
    ];
}
