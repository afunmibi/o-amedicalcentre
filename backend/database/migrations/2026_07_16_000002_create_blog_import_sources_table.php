<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('blog_import_sources')) {
            Schema::create('blog_import_sources', function (Blueprint $table) {
                $table->id();
                $table->string('name');
                $table->string('feed_url');
                $table->string('site_url')->nullable();
                $table->string('category')->default('General Health');
                $table->boolean('active')->default(true);
                $table->timestamps();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('blog_import_sources');
    }
};
