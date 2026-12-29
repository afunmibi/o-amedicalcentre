<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('blog_posts')) {
            $exists = DB::selectOne(
                "SELECT COUNT(*) AS c FROM information_schema.STATISTICS
                 WHERE TABLE_SCHEMA = DATABASE()
                   AND TABLE_NAME = 'blog_posts'
                   AND INDEX_NAME = 'blog_posts_title_excerpt_content_fulltext'"
            );

            if ($exists->c === 0) {
                DB::statement(
                    'ALTER TABLE blog_posts ADD FULLTEXT INDEX blog_posts_title_excerpt_content_fulltext (title, excerpt, content)'
                );
            }
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('blog_posts')) {
            DB::statement('ALTER TABLE blog_posts DROP INDEX blog_posts_title_excerpt_content_fulltext');
        }
    }
};