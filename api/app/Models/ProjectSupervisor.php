<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProjectSupervisor extends Model
{
    use HasFactory;
    protected $table = 'project_supervisors';
    protected $primaryKey = 'supervisor_id';

    protected $fillable = ['project_id', 'nama_dosen', 'spesialisasi'];
}
