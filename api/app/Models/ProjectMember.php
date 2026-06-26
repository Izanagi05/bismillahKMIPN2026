<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProjectMember extends Model
{
    use HasFactory;
     protected $table = 'project_members';
    protected $primaryKey = 'member_id';

    protected $fillable = ['project_id', 'nama', 'peran', 'tanggung_jawab'];
}
