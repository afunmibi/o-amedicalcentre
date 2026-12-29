<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('service_prices')) {
            Schema::create('service_prices', function (Blueprint $table) {
                $table->id();
                $table->string('service_key')->unique();
                $table->string('name');
                $table->string('price');
                $table->timestamps();
            });
        }

        $services = [
            ['service_key' => 'general-consultation', 'name' => 'General Consultation (OPD)', 'price' => '₦5,000'],
            ['service_key' => 'laboratory', 'name' => 'Laboratory Services', 'price' => '₦2,000 - ₦15,000'],
            ['service_key' => 'pharmacy', 'name' => 'Pharmacy', 'price' => 'Varies by medication'],
            ['service_key' => 'imaging', 'name' => 'Imaging & Ultrasound', 'price' => '₦8,000 - ₦25,000'],
            ['service_key' => 'antenatal', 'name' => 'Antenatal Care', 'price' => '₦3,000 / visit'],
            ['service_key' => 'postnatal', 'name' => 'Postnatal Care', 'price' => '₦3,000 / visit'],
            ['service_key' => 'gynaecology', 'name' => 'Gynaecological Services', 'price' => '₦5,000 - ₦10,000'],
            ['service_key' => 'emergency', 'name' => 'Emergency Services', 'price' => 'Varies by case'],
            ['service_key' => 'screening', 'name' => 'Health Screening', 'price' => '₦15,000 - ₦50,000'],
            ['service_key' => 'immunization', 'name' => 'Immunization', 'price' => '₦1,500 - ₦5,000'],
            ['service_key' => 'maternity', 'name' => 'Maternity Packages', 'price' => 'From ₦80,000'],
            ['service_key' => 'specialist', 'name' => 'Specialist Consultations', 'price' => '₦5,000'],
        ];

        foreach ($services as $svc) {
            DB::table('service_prices')->updateOrInsert(
                ['service_key' => $svc['service_key']],
                $svc
            );
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('service_prices');
    }
};