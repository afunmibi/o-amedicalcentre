<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ContactInquiry extends Model
{
    protected $fillable = [
        'name',
        'email',
        'phone',
        'subject',
        'message',
        'preferred_contact',
        'page',
        'referrer',
        'referrer_domain',
        'source',
        'ip',
        'country',
        'city',
        'device',
    ];
}
