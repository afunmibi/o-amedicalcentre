<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('site_contents')) {
            Schema::create('site_contents', function (Blueprint $table) {
                $table->id();
                $table->string('section')->unique();
                $table->json('content');
                $table->timestamps();
            });
        }

        $defaults = [
            'hero' => [
                'slides' => [
                    ['image' => '/images/hero-1.jpg', 'title' => 'Your Health, Our Priority', 'subtitle' => 'Compassionate care for every stage of life'],
                    ['image' => '/images/hero-2.jpg', 'title' => 'Expert Medical Team', 'subtitle' => 'Skilled professionals dedicated to your well-being'],
                ],
                'tagline' => 'Quality healthcare in Abeokuta',
            ],
            'about' => [
                'mission' => 'To provide accessible, affordable, and quality healthcare services to our community.',
                'vision' => 'To be the leading healthcare provider in Abeokuta, known for excellence and compassion.',
                'history' => 'O&A Medical Centre has been serving the Abeokuta community with dedication and excellence.',
                'coreValues' => ['Compassion', 'Excellence', 'Integrity', 'Innovation', 'Teamwork'],
            ],
            'contact' => [
                'phone' => '08033460998',
                'phone2' => '08107984580',
                'email' => 'info@oandamedicalcentre.com',
                'address' => 'HN D2, Asero Estate, Abeokuta, Ogun State',
                'hours' => ['Mon-Fri: 8:00 AM - 6:00 PM', 'Sat: 9:00 AM - 4:00 PM', 'Sun: Emergency only'],
            ],
            'social' => [
                'facebook' => 'https://www.facebook.com/share/15bNs1Nkym/',
                'instagram' => 'https://www.instagram.com/oandamedicalcentre?igsh=MTBpYmt5MnZ6ZjVvNg==',
                'twitter' => 'https://x.com/oandamedical',
                'linkedin' => 'https://www.linkedin.com/company/o-a-medical-centre/',
                'youtube' => 'https://www.youtube.com/@oandamedicalcentre',
                'tiktok' => 'https://www.tiktok.com/@oandamedicalcentre',
            ],
            'seo' => [
                'title' => 'O&A Medical Centre - Quality Healthcare in Abeokuta',
                'description' => 'O&A Medical Centre provides compassionate, quality healthcare services in Abeokuta, Ogun State. Expert doctors, modern facilities.',
                'keywords' => 'hospital, medical centre, Abeokuta, healthcare, Ogun State, clinic',
            ],
            'testimonials' => [],
            'partners' => [],
        ];

        foreach ($defaults as $section => $content) {
            DB::table('site_contents')->updateOrInsert(
                ['section' => $section],
                [
                    'content' => json_encode($content),
                    'updated_at' => now(),
                ]
            );
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('site_contents');
    }
};
