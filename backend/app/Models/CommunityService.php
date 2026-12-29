<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CommunityService extends Model
{
    protected $table = 'community_services';

    protected $fillable = [
        'title', 'description', 'category', 'image', 'gallery_images', 'gallery_videos',
        'date', 'location', 'sort_order', 'published'
    ];

    protected function casts(): array
    {
        return [
            'published' => 'boolean',
            'gallery_images' => 'array',
            'gallery_videos' => 'array',
        ];
    }
}
