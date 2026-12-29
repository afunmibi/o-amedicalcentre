<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('vitals')) {
            Schema::create('vitals', function (Blueprint $table) {
                $table->id();
                $table->foreignId('appointment_id')->constrained()->onDelete('cascade');
                $table->foreignId('patient_id')->constrained()->onDelete('cascade');
                $table->foreignId('recorded_by')->constrained('users');
                $table->string('blood_pressure')->nullable();
                $table->string('temperature')->nullable();
                $table->string('pulse')->nullable();
                $table->string('respiration')->nullable();
                $table->string('oxygen_saturation')->nullable();
                $table->string('weight')->nullable();
                $table->string('height')->nullable();
                $table->text('notes')->nullable();
                $table->timestamps();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('vitals');
    }
};
