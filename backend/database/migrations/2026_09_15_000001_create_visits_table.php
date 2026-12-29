<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        if (!Schema::hasTable('visits')) {
            Schema::create('visits', function (Blueprint $table) {
                $table->id();
                $table->string('page', 255);
                $table->string('referrer', 2048)->nullable();
                $table->string('referrer_domain', 255)->nullable();
                $table->string('source', 50)->nullable();
                $table->string('ip', 45)->nullable();
                $table->string('country', 120)->nullable();
                $table->string('city', 120)->nullable();
                $table->string('user_agent', 255)->nullable();
                $table->string('device', 20)->nullable();
                $table->timestamps();
                $table->index('created_at');
                $table->index('source');
                $table->index('country');
            });
        }
    }

    public function down()
    {
        Schema::dropIfExists('visits');
    }
};