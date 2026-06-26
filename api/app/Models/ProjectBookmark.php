<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProjectBookmark extends Model
{
    use HasFactory;
     protected $table = 'project_bookmarks';
    protected $primaryKey = 'bookmark_id';
    public $timestamps = false;

    protected $fillable = ['project_id', 'visitor_token'];
}
