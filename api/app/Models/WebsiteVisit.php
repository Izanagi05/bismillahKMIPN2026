<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class WebsiteVisit extends Model
{
    use HasFactory;

    protected $table = 'website_visits';
    
    protected $fillable = [
        'session_token',
        'ip_address'
    ];
}
