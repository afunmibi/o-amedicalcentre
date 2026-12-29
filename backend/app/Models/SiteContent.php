<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SiteContent extends Model
{
    protected $table = 'site_contents';

    protected $fillable = ['section', 'content'];

    protected function casts(): array
    {
        return [
            'content' => 'array',
        ];
    }
}
