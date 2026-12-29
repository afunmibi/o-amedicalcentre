<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Visit extends Model
{
    protected $fillable = [
        'page',
        'referrer',
        'referrer_domain',
        'source',
        'ip',
        'country',
        'city',
        'user_agent',
        'device',
    ];
}