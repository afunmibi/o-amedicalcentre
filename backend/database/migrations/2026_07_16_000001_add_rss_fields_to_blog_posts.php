<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasColumn('blog_posts', 'source_url')) {
            Schema::table('blog_posts', function (Blueprint $table) {
                $table->string('source_url')->nullable()->after('image');
                $table->string('source_name')->nullable()->after('source_url');
                $table->boolean('is_auto_generated')->default(false)->after('published');
            });
        }

        try {
            DB::statement('ALTER TABLE blog_posts ADD FULLTEXT INDEX blog_search_fulltext (title, excerpt, content)');
        } catch (\Exception $e) {
            // index already exists
        }
    }

    public function down(): void
    {
        Schema::table('blog_posts', function (Blueprint $table) {
            $table->dropColumn(['source_url', 'source_name', 'is_auto_generated']);
        });

        try {
            DB::statement('ALTER TABLE blog_posts DROP INDEX blog_search_fulltext');
        } catch (\Exception $e) {
            //
        }
    }
};
