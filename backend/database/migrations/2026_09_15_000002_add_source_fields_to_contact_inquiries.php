<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        if (!Schema::hasTable('contact_inquiries')) return;

        Schema::table('contact_inquiries', function (Blueprint $table) {
            if (!Schema::hasColumn('contact_inquiries', 'page')) {
                $table->string('page', 255)->nullable()->after('preferred_contact');
            }
            if (!Schema::hasColumn('contact_inquiries', 'referrer')) {
                $table->string('referrer', 2048)->nullable()->after('page');
            }
            if (!Schema::hasColumn('contact_inquiries', 'referrer_domain')) {
                $table->string('referrer_domain', 255)->nullable()->after('referrer');
            }
            if (!Schema::hasColumn('contact_inquiries', 'source')) {
                $table->string('source', 50)->nullable()->after('referrer_domain');
            }
            if (!Schema::hasColumn('contact_inquiries', 'ip')) {
                $table->string('ip', 45)->nullable()->after('source');
            }
            if (!Schema::hasColumn('contact_inquiries', 'country')) {
                $table->string('country', 120)->nullable()->after('ip');
            }
            if (!Schema::hasColumn('contact_inquiries', 'city')) {
                $table->string('city', 120)->nullable()->after('country');
            }
            if (!Schema::hasColumn('contact_inquiries', 'device')) {
                $table->string('device', 20)->nullable()->after('city');
            }
        });
    }

    public function down()
    {
        if (!Schema::hasTable('contact_inquiries')) return;

        Schema::table('contact_inquiries', function (Blueprint $table) {
            $columns = ['page','referrer','referrer_domain','source','ip','country','city','device'];
            foreach ($columns as $col) {
                if (Schema::hasColumn('contact_inquiries', $col)) {
                    $table->dropColumn($col);
                }
            }
        });
    }
};