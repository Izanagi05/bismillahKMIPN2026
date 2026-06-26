<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class NeedRequestCampus extends Model
{
    use HasFactory;
    protected $table = 'need_request_campuses';
    protected $primaryKey = 'need_request_campuses_id';

    protected $fillable = [
        'need_request_id',
        'politeknik_id',
        'status',
        'assigned_at',
    ];
}
