<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BlogImportSource extends Model
{
    protected $fillable = [
        'name', 'feed_url', 'site_url', 'category', 'active', 'max_per_import',
    ];

    protected function casts(): array
    {
        return [
            'active' => 'boolean',
            'max_per_import' => 'integer',
        ];
    }
}
