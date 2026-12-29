<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasColumn('service_prices', 'category')) {
            Schema::table('service_prices', function (Blueprint $table) {
                $table->string('category')->default('service')->after('service_key');
            });
        }

        $drugs = [
            ['service_key' => 'paracetamol', 'name' => 'Paracetamol 500mg', 'price' => '₦500', 'category' => 'drug'],
            ['service_key' => 'amoxicillin', 'name' => 'Amoxicillin 500mg', 'price' => '₦1,500', 'category' => 'drug'],
            ['service_key' => 'metronidazole', 'name' => 'Metronidazole 400mg', 'price' => '₦800', 'category' => 'drug'],
            ['service_key' => 'ibuprofen', 'name' => 'Ibuprofen 400mg', 'price' => '₦600', 'category' => 'drug'],
            ['service_key' => 'artemether-lumefantrine', 'name' => 'Artemether/Lumefantrine (ACT)', 'price' => '₦3,000', 'category' => 'drug'],
            ['service_key' => 'vitamin-c', 'name' => 'Vitamin C 100mg', 'price' => '₦400', 'category' => 'drug'],
            ['service_key' => 'iron-supplement', 'name' => 'Iron Supplement (Ferrous Sulphate)', 'price' => '₦700', 'category' => 'drug'],
            ['service_key' => 'folic-acid', 'name' => 'Folic Acid 5mg', 'price' => '₦300', 'category' => 'drug'],
            ['service_key' => 'antimalarial', 'name' => 'Antimalarial Injection', 'price' => '₦2,500', 'category' => 'drug'],
            ['service_key' => 'blood-pressure', 'name' => 'BP Medication (Amlodipine 5mg)', 'price' => '₦1,200', 'category' => 'drug'],
            ['service_key' => 'diabetes-med', 'name' => 'Diabetes Medication (Metformin 500mg)', 'price' => '₦1,000', 'category' => 'drug'],
            ['service_key' => 'antibiotics-injection', 'name' => 'Antibiotics Injection (Ceftriaxone)', 'price' => '₦3,500', 'category' => 'drug'],
            ['service_key' => 'pain-relief-injection', 'name' => 'Pain Relief Injection (Diclo)', 'price' => '₦1,800', 'category' => 'drug'],
            ['service_key' => 'multivitamin', 'name' => 'Multivitamin Syrup', 'price' => '₦1,200', 'category' => 'drug'],
            ['service_key' => 'malaria-test', 'name' => 'Malaria RDT Test Kit', 'price' => '₦1,500', 'category' => 'drug'],
            ['service_key' => 'ecg', 'name' => 'ECG (Electrocardiogram)', 'price' => '₦5,000', 'category' => 'service'],
            ['service_key' => 'c-section', 'name' => 'Caesarean Section Delivery', 'price' => '₦250,000', 'category' => 'service'],
            ['service_key' => 'normal-delivery', 'name' => 'Normal Delivery Package', 'price' => '₦80,000', 'category' => 'service'],
            ['service_key' => 'hysterectomy', 'name' => 'Hysterectomy Surgery', 'price' => '₦350,000', 'category' => 'service'],
            ['service_key' => 'myomectomy', 'name' => 'Myomectomy Surgery', 'price' => '₦400,000', 'category' => 'service'],
        ];

        foreach ($drugs as $item) {
            DB::table('service_prices')->updateOrInsert(
                ['service_key' => $item['service_key']],
                $item
            );
        }

        DB::table('service_prices')
            ->whereNull('category')
            ->orWhere('category', '')
            ->update(['category' => 'service']);
    }

    public function down(): void
    {
        Schema::table('service_prices', function (Blueprint $table) {
            $table->dropColumn('category');
        });
    }
};
