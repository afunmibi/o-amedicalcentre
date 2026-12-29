<?php

namespace Database\Seeders;

use App\Models\CommunityService;
use Illuminate\Database\Seeder;

/**
 * Copies the static community-services content into the database so it can
 * be managed from the dashboard (including the outreach gallery and videos).
 *
 * Uses firstOrCreate on the title, so re-running it never overwrites edits
 * made in the dashboard.
 */
class CommunityServiceSeeder extends Seeder
{
    public function run(): void
    {
        $events = [
            [
                'title' => 'Free Medical Outreach with NHIA',
                'category' => 'Medical Outreach',
                'description' => 'O & A Medical Centre, in conjunction with NHIA, hosted a free medical outreach from Monday 5th to Saturday 10th October 2026, starting at 9:00 AM daily. Services included free medical consultations, laboratory investigations, retroviral screening (RVS), hepatitis and urinalysis tests, blood sugar and blood pressure checks, and malaria parasite testing.',
                'date' => '5th – 10th October 2026',
                'location' => 'HND2/3 Asero Housing Estate, Abeokuta',
                'image' => '/images/community-services/free-medical-outreach-october-2026.jpeg',
                'gallery_images' => [
                    '/images/community-services/free-medical-outreach-october-2026.jpeg',
                    '/images/community-services/IMG_7278.jpeg',
                    '/images/community-services/WhatsApp Image 2026-10-021 at 12.18.007.jpeg',
                    '/images/community-services/WhatsApp Image 2026-10-05 at 10.01.366tgg8.jpeg',
                    '/images/community-services/WhatsApp Image 2026-10-05 at 10.01.37.jpeg',
                    '/images/community-services/WhatsApp Image 2026-10-05 at 10.01554fg.37.jpeg',
                    '/images/community-services/WhatsApp Image 2026-10-05 at 10.01ffff.38.jpeg',
                    '/images/community-services/WhatsApp Image 2026-10-21 at 12.108.06.jpeg',
                    '/images/community-services/WhatsApp Image 2026-10-21 at 12.18.007.jpeg',
                    '/images/community-services/WhatsApp Image 2026-10-21 at 12.18.0448.jpeg',
                    '/images/community-services/WhatsApp Image 2026-10-21 at 12.18.05558.jpeg',
                    '/images/community-services/WhatsApp Image 2026-10-21 at 12.18.0558.jpeg',
                    '/images/community-services/WhatsApp Image 2026-10-21 at 12.18.06.jpeg',
                    '/images/community-services/WhatsApp Image 2026-10-21 at 12.18.07.jpeg',
                    '/images/community-services/WhatsApp Image 2026-10-21 at 12.18.087.jpeg',
                    '/images/community-services/WhatsApp Image 2026-10-21 at 12.183663.08.jpeg',
                    '/images/community-services/WhatsApp Image 2026-10-21 at 12.1855.07.jpeg',
                    '/images/community-services/WhatsApp Image 2026-10-21 at 12.1855.08.jpeg',
                    '/images/community-services/WhatsApp Image 2026-10-21 at 12.18555.08.jpeg',
                    '/images/community-services/WhatsApp Image 2026-10-21 at 12.189.07.jpeg',
                    '/images/community-services/WhatsApp Image 2026-10-21 at 128.18.087.jpeg',
                    '/images/community-services/WhatsApp Image 2026-10-21 at 1552.18.08.jpeg',
                    '/images/community-services/WhatsApp Image 2026-10-255551 at 12.18.08.jpeg',
                    '/images/community-services/WhatsApp Image 2026-10-2r51 at 12.18.05558.jpeg',
                ],
                'gallery_videos' => [
                    '/images/community-services/videos/compressed/IMG_7327.mp4',
                    '/images/community-services/videos/compressed/IMG_7328.mp4',
                    '/images/community-services/videos/compressed/IMG_7353.mp4',
                    '/images/community-services/videos/compressed/IMG_7434.mp4',
                    '/images/community-services/testimony/testimony.mp4',
                ],
            ],
            [
                'title' => 'School Health Programme',
                'category' => 'Health Education',
                'description' => 'Health education, first aid training, and free health screenings for students in local schools.',
                'date' => '2024',
                'location' => 'Various Schools, Abeokuta',
                'image' => null,
            ],
            [
                'title' => 'Antenatal Support Initiative',
                'category' => 'Maternal Health',
                'description' => 'Free antenatal classes, nutritional support, and wellness checks for expectant mothers in our community.',
                'date' => '2024',
                'location' => 'Asero Estate',
                'image' => null,
            ],
            [
                'title' => 'Immunization Drive',
                'category' => 'Child Health',
                'description' => 'Free vaccination campaigns for children under five, protecting them against preventable diseases.',
                'date' => '2024',
                'location' => 'Abeokuta, Ogun State',
                'image' => null,
            ],
            [
                'title' => 'Malaria Prevention Campaign',
                'category' => 'Disease Prevention',
                'description' => 'Distribution of insecticide-treated mosquito nets, malaria testing, and treatment in high-risk communities.',
                'date' => '2024',
                'location' => 'Obantoko, Abeokuta',
                'image' => null,
            ],
            [
                'title' => 'Blood Donation Drive',
                'category' => 'Medical Outreach',
                'description' => 'Regular blood donation exercises to maintain adequate blood supply for emergencies and scheduled surgeries.',
                'date' => '2024',
                'location' => 'O&A Medical Centre',
                'image' => null,
            ],
            [
                'title' => 'Health Awareness Walk',
                'category' => 'Health Education',
                'description' => 'Annual health awareness walks to promote physical fitness, healthy living, and disease prevention in the community.',
                'date' => '2024',
                'location' => 'Asero, Abeokuta',
                'image' => null,
            ],
            [
                'title' => 'Community Health Seminars',
                'category' => 'Health Education',
                'description' => 'Educational seminars on diabetes management, hypertension, nutrition, and other common health concerns.',
                'date' => '2024',
                'location' => 'O&A Medical Centre',
                'image' => null,
            ],
            [
                'title' => 'Free Eye Screening',
                'category' => 'Medical Outreach',
                'description' => 'Comprehensive eye examinations, glaucoma screening, and distribution of reading glasses to elderly community members.',
                'date' => '2024',
                'location' => 'Eleweran, Abeokuta',
                'image' => null,
            ],
            [
                'title' => 'Maternal & Child Health Week',
                'category' => 'Maternal Health',
                'description' => 'A week-long program focused on maternal nutrition, breastfeeding education, and newborn care best practices.',
                'date' => '2024',
                'location' => 'Asero Estate',
                'image' => null,
            ],
            [
                'title' => 'Emergency Response Training',
                'category' => 'Health Education',
                'description' => 'First aid and emergency response training for community members, teachers, and local first responders.',
                'date' => '2024',
                'location' => 'Abeokuta, Ogun State',
                'image' => null,
            ],
            [
                'title' => "Men's Health Outreach",
                'category' => 'Medical Outreach',
                'description' => "Health screenings focusing on men's health issues including prostate health, hypertension, and diabetes management.",
                'date' => '2024',
                'location' => 'Oke Aregba, Abeokuta',
                'image' => null,
            ],
        ];

        foreach ($events as $index => $event) {
            CommunityService::firstOrCreate(
                ['title' => $event['title']],
                array_merge($event, [
                    'sort_order' => $index,
                    'published' => true,
                ])
            );
        }

        $this->command?->info('Community services seeded/verified: '.count($events));
    }
}
