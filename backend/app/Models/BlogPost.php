<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BlogPost extends Model
{
    protected $table = 'blog_posts';

    protected $fillable = [
        'title', 'slug', 'excerpt', 'content', 'author', 'author_role',
        'category', 'image', 'source_url', 'source_name',
        'read_time', 'tags', 'published', 'is_auto_generated', 'created_by'
    ];

    protected function casts(): array
    {
        return [
            'tags' => 'array',
            'published' => 'boolean',
            'is_auto_generated' => 'boolean',
        ];
    }

    public function authorUser()
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}
