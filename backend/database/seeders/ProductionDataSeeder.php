<?php

namespace Database\Seeders;

use App\Models\BlogImportSource;
use App\Models\BlogPost;
use App\Models\Department;
use App\Models\SiteContent;
use Illuminate\Database\Seeder;

class ProductionDataSeeder extends Seeder
{
    public function run(): void
    {

        BlogImportSource::firstOrCreate(
            ['feed_url' => 'https://www.sciencedaily.com/rss/health_medicine.xml'],
            [
                'name' => 'ScienceDaily Health',
                'feed_url' => 'https://www.sciencedaily.com/rss/health_medicine.xml',
                'site_url' => 'https://www.sciencedaily.com',
                'category' => 'General Health',
                'active' => true,
                'max_per_import' => 2,
            ]
        );
        BlogImportSource::firstOrCreate(
            ['feed_url' => 'https://www.news-medical.net/syndication.axd?format=rss'],
            [
                'name' => 'News-Medical',
                'feed_url' => 'https://www.news-medical.net/syndication.axd?format=rss',
                'site_url' => 'https://www.news-medical.net',
                'category' => 'General Health',
                'active' => true,
                'max_per_import' => 2,
            ]
        );

        Department::firstOrCreate(
            ['slug' => 'opd'],
            [
                'name' => 'Outpatient Department (OPD)',
                'description' => '',
                'icon' => 'Stethoscope',
                'color' => '#0EA5E9',
            ]
        );

        Department::firstOrCreate(
            ['slug' => 'gynaecology'],
            [
                'name' => 'Gynaecology',
                'description' => '',
                'icon' => 'Heart',
                'color' => '#EC4899',
            ]
        );

        Department::firstOrCreate(
            ['slug' => 'obstetrics'],
            [
                'name' => 'Obstetrics',
                'description' => '',
                'icon' => 'Baby',
                'color' => '#10B981',
            ]
        );

        $siteContentDefaults = [
            'hero' => [
                'slides' => [
                    ['image' => '/images/caroysel/badge_carousel.jpeg', 'title' => '', 'subtitle' => ''],
                    ['image' => '/images/caroysel/compound_of_the_hospital.webp', 'title' => '', 'subtitle' => ''],
                    ['image' => '/images/caroysel/emergency_unit.webp', 'title' => '', 'subtitle' => ''],
                    ['image' => '/images/caroysel/front_of_the_hospital.webp', 'title' => '', 'subtitle' => ''],
                    ['image' => '/images/caroysel/Front_view.webp', 'title' => '', 'subtitle' => ''],
                    ['image' => '/images/caroysel/Front_view2.webp', 'title' => '', 'subtitle' => ''],
                    ['image' => '/images/caroysel/hospital_compound.webp', 'title' => '', 'subtitle' => ''],
                    ['image' => '/images/caroysel/Nursing_on_duty.webp', 'title' => '', 'subtitle' => ''],
                    ['image' => '/images/caroysel/one_of_our+wards.webp', 'title' => '', 'subtitle' => ''],
                    ['image' => '/images/caroysel/One_of_the_buildings.webp', 'title' => '', 'subtitle' => ''],
                    ['image' => '/images/caroysel/sectional_view.webp', 'title' => '', 'subtitle' => ''],
                    ['image' => '/images/caroysel/sign_post.webp', 'title' => '', 'subtitle' => ''],
                    ['image' => '/images/caroysel/surgical_lab.jpeg', 'title' => '', 'subtitle' => ''],
                    ['image' => '/images/caroysel/surgical_lab2.jpeg', 'title' => '', 'subtitle' => ''],
                    ['image' => '/images/caroysel/ward.webp', 'title' => '', 'subtitle' => ''],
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

        foreach ($siteContentDefaults as $section => $content) {
            SiteContent::updateOrInsert(
                ['section' => $section],
                ['content' => json_encode($content, JSON_UNESCAPED_SLASHES), 'updated_at' => now()]
            );
        }

        BlogPost::firstOrCreate(
            ['slug' => 'understanding-antenatal-care-why-regular-checkups-matter-LfS3'],
            [
                'title' => 'Understanding Antenatal Care: Why Regular Checkups Matter',
                'excerpt' => 'Regular antenatal care is crucial for monitoring the health of both mother and baby throughout pregnancy.',
                'content' => 'Antenatal care is the care you receive from healthcare professionals during your pregnancy. It\'s an essential part of ensuring a healthy pregnancy and a safe delivery.

At O & A Medical Centre, we provide comprehensive antenatal care services designed to monitor your health and your baby\'s development throughout your pregnancy journey.

Why is antenatal care important? Regular checkups allow your healthcare provider to detect and manage any potential complications early, monitor your baby\'s growth and development, provide essential screenings and tests, offer guidance on nutrition and exercise, and prepare you for labor and delivery.

Our antenatal care package includes regular blood pressure monitoring, urine tests, ultrasound scans, blood tests, weight monitoring, and fetal heartbeat monitoring.',
                'author' => 'Dr. Adebayo Ogunlesi',
                'author_role' => 'Consultant Obstetrician & Gynecologist',
                'category' => 'Maternal Health',
                'image' => 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=800&q=85',
                'source_url' => null,
                'source_name' => null,
                'read_time' => '5 min read',
                'tags' => ["antenatal", "pregnancy", "maternal health", "checkups"],
                'published' => true,
                'is_auto_generated' => false,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:15:22.000000Z',
                'updated_at' => '2026-07-16T11:15:22.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'complete-immunization-schedule-for-children-in-nigeria-Xg11'],
            [
                'title' => 'Complete Immunization Schedule for Children in Nigeria',
                'excerpt' => 'Stay on track with your child\'s immunizations. Here\'s a comprehensive guide to the recommended vaccination schedule.',
                'content' => 'Immunization is one of the most effective ways to protect your child from preventable diseases.

The recommended schedule includes: BCG at birth, Oral Polio Vaccine at birth and multiple boosters, Pentavalent vaccine at 6, 10, and 14 weeks, Pneumococcal vaccine at 6 and 10 weeks with a booster, Rotavirus vaccine at 6 and 10 weeks, Measles vaccine at 9 months, and Yellow Fever vaccine at 9 months.

It\'s important to keep a record of all vaccinations and bring it to each appointment. Missing or delaying vaccines can leave your child vulnerable to serious diseases.',
                'author' => 'Nurse Grace Okonkwo',
                'author_role' => 'Head of Nursing',
                'category' => 'Child Health',
                'image' => 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=800&q=85',
                'source_url' => null,
                'source_name' => null,
                'read_time' => '6 min read',
                'tags' => ["immunization", "children", "vaccination", "pediatrics"],
                'published' => true,
                'is_auto_generated' => false,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:15:22.000000Z',
                'updated_at' => '2026-07-16T11:15:22.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'managing-hypertension-simple-lifestyle-changes-that-work-Fk9w'],
            [
                'title' => 'Managing Hypertension: Simple Lifestyle Changes That Work',
                'excerpt' => 'Hypertension affects millions of Nigerians. Discover practical lifestyle modifications that can help manage your blood pressure.',
                'content' => 'Hypertension, or high blood pressure, is often called the \"silent killer\" because it frequently has no symptoms.

Key lifestyle changes that can help manage hypertension include reducing salt intake, maintaining a healthy weight, regular physical activity (at least 30 minutes daily), limiting alcohol consumption, quitting smoking, managing stress through relaxation techniques, and eating a diet rich in fruits, vegetables, and whole grains.

Medication prescribed by your doctor should be taken consistently, even when you feel well.',
                'author' => 'Dr. Femi Adeyemi',
                'author_role' => 'General Practitioner',
                'category' => 'General Health',
                'image' => 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=85',
                'source_url' => null,
                'source_name' => null,
                'read_time' => '4 min read',
                'tags' => ["hypertension", "blood pressure", "lifestyle", "heart health"],
                'published' => true,
                'is_auto_generated' => false,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:15:22.000000Z',
                'updated_at' => '2026-07-16T11:15:22.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'family-planning-understanding-your-options-M46I'],
            [
                'title' => 'Family Planning: Understanding Your Options',
                'excerpt' => 'Making informed decisions about family planning is important for your reproductive health.',
                'content' => 'Family planning allows individuals and couples to decide when and how many children to have.

Available methods include oral contraceptive pills, injectable contraceptives, intrauterine devices (IUDs), implants, condoms (male and female), fertility awareness methods, and permanent methods like sterilization.

Our healthcare providers can help you choose the method that best suits your health status, lifestyle, and family goals.',
                'author' => 'Dr. Funmi Lawson',
                'author_role' => 'Consultant Gynecologist',
                'category' => 'Maternal Health',
                'image' => 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=85',
                'source_url' => null,
                'source_name' => null,
                'read_time' => '5 min read',
                'tags' => ["family planning", "contraception", "reproductive health"],
                'published' => true,
                'is_auto_generated' => false,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:15:22.000000Z',
                'updated_at' => '2026-07-16T11:15:22.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'nhis-benefits-a-complete-guide-to-enrollment-and-coverage-wBHy'],
            [
                'title' => 'NHIS Benefits: A Complete Guide to Enrollment and Coverage',
                'excerpt' => 'Understanding the National Health Insurance Scheme can help you access quality healthcare at reduced costs.',
                'content' => 'The National Health Insurance Scheme (NHIS) was established to provide affordable healthcare to Nigerians.

NHIS enrollment can be done through your employer (formal sector) or through community-based programs (informal sector). Beneficiaries are entitled to outpatient care, inpatient care, maternity services, pharmaceutical services, diagnostic tests, and emergency care.

To access NHIS services at our facility, bring your valid NHIS ID card to each visit.',
                'author' => 'O & A Medical Centre Team',
                'author_role' => 'Administration',
                'category' => 'Health Insurance',
                'image' => 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=85',
                'source_url' => null,
                'source_name' => null,
                'read_time' => '7 min read',
                'tags' => ["NHIS", "health insurance", "enrollment", "coverage"],
                'published' => true,
                'is_auto_generated' => false,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:15:22.000000Z',
                'updated_at' => '2026-07-16T11:15:22.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'signs-of-labor-when-to-go-to-the-hospital-8rGG'],
            [
                'title' => 'Signs of Labor: When to Go to the Hospital',
                'excerpt' => 'Recognizing the signs of labor can help reduce anxiety and ensure you arrive at the hospital at the right time.',
                'content' => 'As your due date approaches, knowing the signs of labor will help you feel more prepared and confident.

Key signs include regular and increasingly strong contractions, lower back pain or pressure, your water breaking (rupture of membranes), bloody show (mucus plug discharge), and the baby \"dropping\" lower into the pelvis.

When you experience regular contractions (every 5 minutes for at least an hour), your water breaks, or you have heavy bleeding, it\'s time to head to O & A Medical Centre immediately.',
                'author' => 'Dr. Adebayo Ogunlesi',
                'author_role' => 'Consultant Obstetrician & Gynecologist',
                'category' => 'Maternal Health',
                'image' => 'https://images.unsplash.com/photo-1559757147-5c350d5d9c1b?w=800&q=85',
                'source_url' => null,
                'source_name' => null,
                'read_time' => '4 min read',
                'tags' => ["labor", "pregnancy", "delivery", "emergency"],
                'published' => true,
                'is_auto_generated' => false,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:15:22.000000Z',
                'updated_at' => '2026-07-16T11:15:22.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'malaria-prevention-effective-strategies-for-your-family-GgMZ'],
            [
                'title' => 'Malaria Prevention: Effective Strategies for Your Family',
                'excerpt' => 'Malaria remains a major health concern in Nigeria. Learn about the most effective prevention strategies.',
                'content' => 'Malaria is a preventable and treatable disease that continues to affect millions of Nigerians.

Effective prevention strategies include sleeping under insecticide-treated bed nets (ITNs), using indoor residual spraying, applying mosquito repellents, wearing protective clothing especially during evening hours, installing window screens, and eliminating standing water where mosquitoes breed.

If you experience symptoms like fever, chills, headache, or body aches, visit our facility immediately for prompt diagnosis and treatment.',
                'author' => 'Dr. Emeka Nwosu',
                'author_role' => 'Medical Officer',
                'category' => 'General Health',
                'image' => 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=85',
                'source_url' => null,
                'source_name' => null,
                'read_time' => '5 min read',
                'tags' => ["malaria", "prevention", "mosquito", "family health"],
                'published' => true,
                'is_auto_generated' => false,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:15:22.000000Z',
                'updated_at' => '2026-07-16T11:15:22.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'why-regular-medical-checkups-are-essential-for-everyone-aExF'],
            [
                'title' => 'Why Regular Medical Checkups Are Essential for Everyone',
                'excerpt' => 'Annual medical checkups can detect health issues early when they\'re most treatable.',
                'content' => 'Regular medical checkups are a cornerstone of preventive healthcare.

At O & A Medical Centre, we recommend annual checkups for adults, which typically include blood pressure measurement, blood glucose screening, cholesterol profile, body mass index calculation, vision and hearing screening, and immunization reviews.

Investing in regular checkups is investing in your long-term health and well-being.',
                'author' => 'Dr. Femi Adeyemi',
                'author_role' => 'General Practitioner',
                'category' => 'General Health',
                'image' => 'https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=800&q=85',
                'source_url' => null,
                'source_name' => null,
                'read_time' => '4 min read',
                'tags' => ["checkups", "preventive care", "health screening", "wellness"],
                'published' => true,
                'is_auto_generated' => false,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:15:22.000000Z',
                'updated_at' => '2026-07-16T11:15:22.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'more-than-400-sick-as-cdc-searches-for-the-source-of-a-mystery-outbreak-Zayt'],
            [
                'title' => 'More than 400 sick as CDC searches for the source of a mystery outbreak',
                'excerpt' => 'A growing Cyclospora outbreak has sickened more than 400 people in four states, and investigators are still searching for the contaminated food responsible. The CDC warns the actual number of cases is likely much higher and urges anyone with symptoms to seek medical care.',
                'content' => 'A growing Cyclospora outbreak has sickened more than 400 people in four states, and investigators are still searching for the contaminated food responsible. The CDC warns the actual number of cases is likely much higher and urges anyone with symptoms to seek medical care.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260715083530.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:00.000000Z',
                'updated_at' => '2026-07-16T11:18:00.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'the-hidden-skeleton-gatekeeper-inside-brain-cells-could-help-fight-alzheimers-T5Ra'],
            [
                'title' => 'The hidden skeleton “gatekeeper” inside brain cells could help fight Alzheimer\'s',
                'excerpt' => 'Researchers have discovered that a microscopic skeleton inside neurons does much more than hold cells together. It acts as a gatekeeper that controls what brain cells absorb and when they absorb it. When this protective structure weakens, neurons rapidly take in harmful proteins associated with Alzheimer\'s disease, suggesting that stabilizing it could become a promising new strategy for preventing brain cell damage.',
                'content' => 'Researchers have discovered that a microscopic skeleton inside neurons does much more than hold cells together. It acts as a gatekeeper that controls what brain cells absorb and when they absorb it. When this protective structure weakens, neurons rapidly take in harmful proteins associated with Alzheimer\'s disease, suggesting that stabilizing it could become a promising new strategy for preventing brain cell damage.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260714225542.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:00.000000Z',
                'updated_at' => '2026-07-16T11:18:00.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'going-to-museums-movies-and-theater-may-help-your-body-stay-younger-JIbE'],
            [
                'title' => 'Going to museums, movies, and theater may help your body stay younger',
                'excerpt' => 'Going to the cinema, visiting museums, or attending concerts may do more than entertain. Researchers found that older adults who regularly participated in cultural activities tended to have bodies that functioned like those of people about three years younger. They believe stronger social ties, better mental health, and healthier habits could help explain the link, although more research is needed to determine whether cultural activities directly slow aging.',
                'content' => 'Going to the cinema, visiting museums, or attending concerts may do more than entertain. Researchers found that older adults who regularly participated in cultural activities tended to have bodies that functioned like those of people about three years younger. They believe stronger social ties, better mental health, and healthier habits could help explain the link, although more research is needed to determine whether cultural activities directly slow aging.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260714225526.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:00.000000Z',
                'updated_at' => '2026-07-16T11:18:00.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'this-pet-gecko-could-help-scientists-unlock-the-secrets-of-cancer-EZPB'],
            [
                'title' => 'This pet gecko could help scientists unlock the secrets of cancer',
                'excerpt' => 'An unusual leopard gecko that naturally develops aggressive tumors may become an important new model for cancer research. Scientists found its tumors share key genetic changes with human cancers, offering a rare opportunity to study the disease as it develops naturally.',
                'content' => 'An unusual leopard gecko that naturally develops aggressive tumors may become an important new model for cancer research. Scientists found its tumors share key genetic changes with human cancers, offering a rare opportunity to study the disease as it develops naturally.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260714225525.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:00.000000Z',
                'updated_at' => '2026-07-16T11:18:00.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'scientists-finally-solved-why-some-frogs-survive-a-deadly-fungus-pKZK'],
            [
                'title' => 'Scientists finally solved why some frogs survive a deadly fungus',
                'excerpt' => 'A deadly fungus has wiped out amphibian populations around the globe, yet some mysteriously recover. Researchers discovered that survivors develop powerful immune defenses while they are still tadpoles, giving them a head start before the fungus can attack after metamorphosis. The study also uncovered a vast collection of previously unknown antimicrobial peptides that could someday inspire new drugs to fight infections.',
                'content' => 'A deadly fungus has wiped out amphibian populations around the globe, yet some mysteriously recover. Researchers discovered that survivors develop powerful immune defenses while they are still tadpoles, giving them a head start before the fungus can attack after metamorphosis. The study also uncovered a vast collection of previously unknown antimicrobial peptides that could someday inspire new drugs to fight infections.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260714225523.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'eating-chili-peppers-may-raise-the-risk-of-one-deadly-cancer-yCgp'],
            [
                'title' => 'Eating chili peppers may raise the risk of one deadly cancer',
                'excerpt' => 'A major review found that people who consumed the most chili peppers had a substantially higher risk of esophageal cancer, though the evidence was less clear for stomach and colorectal cancers. Researchers emphasize that the findings show an association, not proof of cause and effect, and that more research is needed to determine whether moderate consumption carries similar risks.',
                'content' => 'A major review found that people who consumed the most chili peppers had a substantially higher risk of esophageal cancer, though the evidence was less clear for stomach and colorectal cancers. Researchers emphasize that the findings show an association, not proof of cause and effect, and that more research is needed to determine whether moderate consumption carries similar risks.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260713084921.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'scientists-finally-solved-how-a-common-gut-bacterium-triggers-colon-cancer-pIw6'],
            [
                'title' => 'Scientists finally solved how a common gut bacterium triggers colon cancer',
                'excerpt' => 'Researchers solved a long-standing mystery behind how a bacterial toxin associated with colorectal cancer damages the colon. The toxin first binds to a receptor called claudin-4, giving it access to attack the cells\' protective barrier. After identifying this weak point, the team designed a decoy protein that successfully blocked the toxin in mice. The discovery could pave the way for new therapies to prevent inflammation and colon tumors.',
                'content' => 'Researchers solved a long-standing mystery behind how a bacterial toxin associated with colorectal cancer damages the colon. The toxin first binds to a receptor called claudin-4, giving it access to attack the cells\' protective barrier. After identifying this weak point, the team designed a decoy protein that successfully blocked the toxin in mice. The discovery could pave the way for new therapies to prevent inflammation and colon tumors.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260713084910.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'popular-weight-loss-drugs-ozempic-and-wegovy-may-slow-biological-aging-oERu'],
            [
                'title' => 'Popular weight-loss drugs Ozempic and Wegovy may slow biological aging',
                'excerpt' => 'Researchers found that semaglutide, the active ingredient in Ozempic and Wegovy, slowed biological aging markers in adults with HIV, marking the first clinical evidence that the drug may influence human aging. Although the findings are encouraging, scientists say larger studies are needed before concluding that the medication can help people age more slowly.',
                'content' => 'Researchers found that semaglutide, the active ingredient in Ozempic and Wegovy, slowed biological aging markers in adults with HIV, marking the first clinical evidence that the drug may influence human aging. Although the findings are encouraging, scientists say larger studies are needed before concluding that the medication can help people age more slowly.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260713084907.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'chewing-bubble-gum-after-beetroot-may-help-lower-blood-pressure-tPep'],
            [
                'title' => 'Chewing bubble gum after beetroot may help lower blood pressure',
                'excerpt' => 'A new study found that chewing sugary gum after eating nitrate-rich vegetables or drinking beetroot juice helped the body produce more beneficial nitrite, leading to a temporary drop in blood pressure. Researchers hope the discovery will lead to healthier ways to enhance the cardiovascular and performance benefits of dietary nitrate without relying on sugar.',
                'content' => 'A new study found that chewing sugary gum after eating nitrate-rich vegetables or drinking beetroot juice helped the body produce more beneficial nitrite, leading to a temporary drop in blood pressure. Researchers hope the discovery will lead to healthier ways to enhance the cardiovascular and performance benefits of dietary nitrate without relying on sugar.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260713084904.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'yale-scientists-found-a-hidden-network-inside-the-eye-6jEz'],
            [
                'title' => 'Yale scientists found a hidden network inside the eye',
                'excerpt' => 'Researchers have discovered that the retina uses an unexpected communication network that lets separate visual pathways cooperate instead of working alone. A newly identified \"commander\" cell appears to coordinate this system, helping the eye detect faint details that might otherwise be missed.',
                'content' => 'Researchers have discovered that the retina uses an unexpected communication network that lets separate visual pathways cooperate instead of working alone. A newly identified \"commander\" cell appears to coordinate this system, helping the eye detect faint details that might otherwise be missed.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260713000804.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'losing-just-80-minutes-of-sleep-a-night-could-make-you-gain-weight-jCAc'],
            [
                'title' => 'Losing just 80 minutes of sleep a night could make you gain weight',
                'excerpt' => 'Sleeping about an hour and 20 minutes less each night for six weeks caused participants to gain weight and spend more time inactive. Researchers found that even mild, realistic sleep loss, similar to what many adults experience, had measurable effects. They warn that if this pattern continues over months or years, the health consequences could become much more significant, including a higher risk of diabetes and heart disease.',
                'content' => 'Sleeping about an hour and 20 minutes less each night for six weeks caused participants to gain weight and spend more time inactive. Researchers found that even mild, realistic sleep loss, similar to what many adults experience, had measurable effects. They warn that if this pattern continues over months or years, the health consequences could become much more significant, including a higher risk of diabetes and heart disease.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260713000800.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'where-you-live-could-shape-your-dementia-risk-massive-study-finds-vo4F'],
            [
                'title' => 'Where you live could shape your dementia risk, massive study finds',
                'excerpt' => 'Researchers analyzing data from more than 214,000 people found that dementia risk factors differ widely across countries, challenging the idea of a one-size-fits-all prevention strategy. At the same time, they uncovered surprisingly consistent patterns that could help shape smarter, more targeted public health efforts.',
                'content' => 'Researchers analyzing data from more than 214,000 people found that dementia risk factors differ widely across countries, challenging the idea of a one-size-fits-all prevention strategy. At the same time, they uncovered surprisingly consistent patterns that could help shape smarter, more targeted public health efforts.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260713000753.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'scientists-discover-a-hidden-heart-valve-risk-linked-to-gum-disease-4X2H'],
            [
                'title' => 'Scientists discover a hidden heart valve risk linked to gum disease',
                'excerpt' => 'Researchers found that bacteria linked to gum disease may help drive the development of calcific aortic valve stenosis by triggering inflammation and calcium buildup in the heart valve. The early findings suggest that keeping gums healthy could play a role in reducing the risk of this serious heart condition.',
                'content' => 'Researchers found that bacteria linked to gum disease may help drive the development of calcific aortic valve stenosis by triggering inflammation and calcium buildup in the heart valve. The early findings suggest that keeping gums healthy could play a role in reducing the risk of this serious heart condition.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260713000751.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'why-are-healthy-young-non-smokers-developing-lung-cancer-Pnm9'],
            [
                'title' => 'Why are healthy young non-smokers developing lung cancer?',
                'excerpt' => 'An unexpected study found that young non-smokers with healthier diets had higher rates of lung cancer, raising questions about whether pesticide exposure from conventionally grown produce could play a role. Researchers stress that the findings are preliminary and require further studies before any conclusions can be drawn.',
                'content' => 'An unexpected study found that young non-smokers with healthier diets had higher rates of lung cancer, raising questions about whether pesticide exposure from conventionally grown produce could play a role. Researchers stress that the findings are preliminary and require further studies before any conclusions can be drawn.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260712011758.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'exercise-doesnt-just-strengthen-the-heart-it-rewires-it-XcC4'],
            [
                'title' => 'Exercise doesn\'t just strengthen the heart. It rewires it',
                'excerpt' => 'Exercise doesn\'t just make the heart stronger. It also rewires the nerves that regulate it, a discovery that could pave the way for more personalized treatments for common heart conditions such as arrhythmias and angina.',
                'content' => 'Exercise doesn\'t just make the heart stronger. It also rewires the nerves that regulate it, a discovery that could pave the way for more personalized treatments for common heart conditions such as arrhythmias and angina.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260712011755.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'common-constipation-drug-may-help-clear-depression-brain-fog-VkE8'],
            [
                'title' => 'Common constipation drug may help clear depression brain fog',
                'excerpt' => 'An existing constipation drug may have an unexpected new use: helping clear the \"brain fog\" that often lingers after depression. In a small clinical trial, people with a history of depression who took the medication prucalopride for about a week performed better on tests of memory, attention, and thinking speed than those who received a placebo. The drug targets a serotonin receptor found in both the gut and the brain, and researchers saw no significant side effects.',
                'content' => 'An existing constipation drug may have an unexpected new use: helping clear the \"brain fog\" that often lingers after depression. In a small clinical trial, people with a history of depression who took the medication prucalopride for about a week performed better on tests of memory, attention, and thinking speed than those who received a placebo. The drug targets a serotonin receptor found in both the gut and the brain, and researchers saw no significant side effects.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260712011751.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'scientists-discover-why-peach-fuzz-can-suddenly-make-you-itch-l3FB'],
            [
                'title' => 'Scientists discover why peach fuzz can suddenly make you itch',
                'excerpt' => 'A newly discovered network of fine hairs and specialized nerve cells appears to form a dedicated system for sensing mechanical itch, offering fresh insight into why chronic itching occurs. Because humans show signs of having the same pathway, the research could pave the way for more effective treatments for conditions such as eczema.',
                'content' => 'A newly discovered network of fine hairs and specialized nerve cells appears to form a dedicated system for sensing mechanical itch, offering fresh insight into why chronic itching occurs. Because humans show signs of having the same pathway, the research could pave the way for more effective treatments for conditions such as eczema.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260712011740.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'columbia-scientists-discover-surprising-link-between-serotonin-and-heart-valve-disease-dpxt'],
            [
                'title' => 'Columbia scientists discover surprising link between serotonin and heart valve disease',
                'excerpt' => 'Scientists have uncovered evidence that serotonin, the chemical best known for regulating mood, may also speed the progression of a common heart valve disease in some people. The research suggests that patients with degenerative mitral regurgitation who take SSRI antidepressants and carry a specific genetic variant may develop severe valve damage sooner, potentially requiring surgery at a younger age.',
                'content' => 'Scientists have uncovered evidence that serotonin, the chemical best known for regulating mood, may also speed the progression of a common heart valve disease in some people. The research suggests that patients with degenerative mitral regurgitation who take SSRI antidepressants and carry a specific genetic variant may develop severe valve damage sooner, potentially requiring surgery at a younger age.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260711010131.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'second-pregnancy-changes-the-brain-in-surprising-new-ways-wJhg'],
            [
                'title' => 'Second pregnancy changes the brain in surprising new ways',
                'excerpt' => 'Researchers found that every pregnancy rewires the brain in its own way, with a second pregnancy bringing a different pattern of changes than the first. The discoveries could lead to better ways to recognize and treat maternal mental health challenges, including peripartum depression.',
                'content' => 'Researchers found that every pregnancy rewires the brain in its own way, with a second pregnancy bringing a different pattern of changes than the first. The discoveries could lead to better ways to recognize and treat maternal mental health challenges, including peripartum depression.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260711010125.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'experimental-drug-reverses-severe-fatty-liver-disease-by-repairing-the-gut-gMyh'],
            [
                'title' => 'Experimental drug reverses severe fatty liver disease by repairing the gut',
                'excerpt' => 'An experimental drug called DT-109 reversed severe fatty liver disease in animal studies by repairing the gut and preventing harmful toxins from damaging the liver. The discovery could open the door to a new class of treatments for MASH and potentially other diseases tied to gut health.',
                'content' => 'An experimental drug called DT-109 reversed severe fatty liver disease in animal studies by repairing the gut and preventing harmful toxins from damaging the liver. The discovery could open the door to a new class of treatments for MASH and potentially other diseases tied to gut health.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260711010116.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'alzheimers-tau-protein-has-a-surprising-secret-role-in-memory-F5tc'],
            [
                'title' => 'Alzheimer\'s tau protein has a surprising secret role in memory',
                'excerpt' => 'Researchers found that tau is essential for turning new experiences into lasting memories by helping organize the brain\'s memory-storing cells. The mouse study also revealed how abnormal tau may contribute to Alzheimer\'s by disrupting both the formation of new memories and the recall of existing ones.',
                'content' => 'Researchers found that tau is essential for turning new experiences into lasting memories by helping organize the brain\'s memory-storing cells. The mouse study also revealed how abnormal tau may contribute to Alzheimer\'s by disrupting both the formation of new memories and the recall of existing ones.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260710003535.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'yale-scientists-may-have-found-how-parkinsons-disease-spreads-through-the-brain-v0vk'],
            [
                'title' => 'Yale scientists may have found how Parkinson\'s disease spreads through the brain',
                'excerpt' => 'Yale scientists discovered two neuron surface proteins that appear to help spread the toxic protein linked to Parkinson’s disease. Blocking these proteins in mice dramatically reduced disease progression, offering a potential new target for future therapies.',
                'content' => 'Yale scientists discovered two neuron surface proteins that appear to help spread the toxic protein linked to Parkinson’s disease. Blocking these proteins in mice dramatically reduced disease progression, offering a potential new target for future therapies.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260710003529.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'this-ultrasound-treatment-may-help-stop-arthritis-before-it-starts-4Cdy'],
            [
                'title' => 'This ultrasound treatment may help stop arthritis before it starts',
                'excerpt' => 'A simple, non-invasive ultrasound treatment could one day help injured joints heal instead of remaining trapped in a cycle of damaging inflammation. Researchers at The University of Alabama in Huntsville found that continuous low-intensity ultrasound encouraged key immune cells called macrophages to shift from an inflammatory state toward one that supports tissue repair.',
                'content' => 'A simple, non-invasive ultrasound treatment could one day help injured joints heal instead of remaining trapped in a cycle of damaging inflammation. Researchers at The University of Alabama in Huntsville found that continuous low-intensity ultrasound encouraged key immune cells called macrophages to shift from an inflammatory state toward one that supports tissue repair.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260710003521.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'this-frog-bacterium-wiped-out-cancer-tumors-in-mice-with-a-single-dose-vIAO'],
            [
                'title' => 'This frog bacterium wiped out cancer tumors in mice with a single dose',
                'excerpt' => 'A naturally occurring bacterium from amphibian intestines completely eliminated colorectal tumors in mice with a single treatment by both attacking cancer cells and activating the immune system. The findings point to a promising new type of cancer therapy that could one day work against many solid tumors.',
                'content' => 'A naturally occurring bacterium from amphibian intestines completely eliminated colorectal tumors in mice with a single treatment by both attacking cancer cells and activating the immune system. The findings point to a promising new type of cancer therapy that could one day work against many solid tumors.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260709160655.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'common-blood-pressure-drug-could-make-cancer-therapy-far-more-powerful-XcUg'],
            [
                'title' => 'Common blood pressure drug could make cancer therapy far more powerful',
                'excerpt' => 'Researchers found that the common blood pressure drug telmisartan can significantly improve the performance of the cancer drug olaparib, potentially expanding its benefits beyond patients with BRCA-related tumors. The combination is already being tested in human clinical trials after showing strong immune-boosting and anticancer effects in preclinical studies.',
                'content' => 'Researchers found that the common blood pressure drug telmisartan can significantly improve the performance of the cancer drug olaparib, potentially expanding its benefits beyond patients with BRCA-related tumors. The combination is already being tested in human clinical trials after showing strong immune-boosting and anticancer effects in preclinical studies.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260709160648.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'why-the-human-body-has-so-many-design-flaws-aD41'],
            [
                'title' => 'Why the human body has so many design flaws',
                'excerpt' => 'Many of the body\'s biggest flaws are the result of evolution building on old designs instead of starting over. Our spine, eyes, teeth, pelvis, and even certain nerves all reveal compromises that worked well enough for survival but still leave us prone to pain, injury, and disease. Structures like the appendix and ear muscles also remain because they were never harmful enough for evolution to eliminate. Together, these features tell the story of a body shaped by history rather than perfection.',
                'content' => 'Many of the body\'s biggest flaws are the result of evolution building on old designs instead of starting over. Our spine, eyes, teeth, pelvis, and even certain nerves all reveal compromises that worked well enough for survival but still leave us prone to pain, injury, and disease. Structures like the appendix and ear muscles also remain because they were never harmful enough for evolution to eliminate. Together, these features tell the story of a body shaped by history rather than perfection.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260709160641.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'heavy-marijuana-smoking-may-increase-cancer-risk-researchers-warn-sWfu'],
            [
                'title' => 'Heavy marijuana smoking may increase cancer risk, researchers warn',
                'excerpt' => 'Heavy marijuana smoking may raise the risk of lung cancer and several head and neck cancers, according to growing research, but many important questions remain unanswered. Scientists are still trying to determine how much marijuana use is enough to significantly increase cancer risk. Edibles have not been linked to lung cancer so far, while the long-term effects of vaping marijuana and secondhand marijuana smoke are still being investigated.',
                'content' => 'Heavy marijuana smoking may raise the risk of lung cancer and several head and neck cancers, according to growing research, but many important questions remain unanswered. Scientists are still trying to determine how much marijuana use is enough to significantly increase cancer risk. Edibles have not been linked to lung cancer so far, while the long-term effects of vaping marijuana and secondhand marijuana smoke are still being investigated.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260708022217.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'a-vitamin-a-discovery-is-changing-what-scientists-know-about-vision-gq5b'],
            [
                'title' => 'A vitamin A discovery is changing what scientists know about vision',
                'excerpt' => 'A surprising discovery is reshaping scientists\' understanding of how humans develop sharp central vision before birth. Instead of blue cone cells migrating away from the retina\'s center, the study found they transform into red and green cones under the influence of vitamin A-related signals and thyroid hormones. The findings could improve lab-grown retinal tissue and lay the groundwork for future cell therapies to restore vision lost to age-related eye diseases.',
                'content' => 'A surprising discovery is reshaping scientists\' understanding of how humans develop sharp central vision before birth. Instead of blue cone cells migrating away from the retina\'s center, the study found they transform into red and green cones under the influence of vitamin A-related signals and thyroid hormones. The findings could improve lab-grown retinal tissue and lay the groundwork for future cell therapies to restore vision lost to age-related eye diseases.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260708022214.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'a-hidden-immune-backup-system-could-supercharge-mrna-cancer-vaccines-JalJ'],
            [
                'title' => 'A hidden immune backup system could supercharge mRNA cancer vaccines',
                'excerpt' => 'Researchers found that mRNA cancer vaccines can recruit an unexpected immune cell to launch powerful tumor-fighting responses, overturning a long-held assumption about how the vaccines work. The discovery could lead to more effective cancer vaccines and help scientists tailor treatments for better patient outcomes.',
                'content' => 'Researchers found that mRNA cancer vaccines can recruit an unexpected immune cell to launch powerful tumor-fighting responses, overturning a long-held assumption about how the vaccines work. The discovery could lead to more effective cancer vaccines and help scientists tailor treatments for better patient outcomes.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260708022212.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'scientists-found-a-longevity-diet-that-helped-mice-eat-more-and-lose-fat-mmiJ'],
            [
                'title' => 'Scientists found a longevity diet that helped mice eat more and lose fat',
                'excerpt' => 'Scientists found that a modified Mediterranean-style diet with low protein and just enough methionine helped mice live healthier lives while reducing body fat and frailty. Human data also linked lower animal protein intake to lower rates of obesity and Type 2 diabetes, suggesting the approach could benefit people as well.',
                'content' => 'Scientists found that a modified Mediterranean-style diet with low protein and just enough methionine helped mice live healthier lives while reducing body fat and frailty. Human data also linked lower animal protein intake to lower rates of obesity and Type 2 diabetes, suggesting the approach could benefit people as well.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260708022206.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'the-ozempic-and-wegovy-mistake-sending-thousands-to-poison-control-qyKq'],
            [
                'title' => 'The Ozempic and Wegovy mistake sending thousands to poison control',
                'excerpt' => 'Poison control calls involving semaglutide (Ozempic and Wegovy) soared after the drug was approved for weight management, with researchers linking the increase to accidental dosing mistakes rather than intentional misuse. Simple education about proper weekly dosing and gradual dose increases could help prevent many of these avoidable incidents.',
                'content' => 'Poison control calls involving semaglutide (Ozempic and Wegovy) soared after the drug was approved for weight management, with researchers linking the increase to accidental dosing mistakes rather than intentional misuse. Simple education about proper weekly dosing and gradual dose increases could help prevent many of these avoidable incidents.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260708022204.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'harvard-scientists-turn-a-silicon-chip-into-a-dna-writing-machine-JFrD'],
            [
                'title' => 'Harvard scientists turn a silicon chip into a DNA writing machine',
                'excerpt' => 'Scientists have created a silicon chip that can write dozens of DNA sequences simultaneously using electricity and water-based enzymes, offering a cleaner alternative to conventional DNA manufacturing. The breakthrough could eventually support portable DNA-writing devices and even massive DNA data storage, although new chemistry will be needed to scale the technology further.',
                'content' => 'Scientists have created a silicon chip that can write dozens of DNA sequences simultaneously using electricity and water-based enzymes, offering a cleaner alternative to conventional DNA manufacturing. The breakthrough could eventually support portable DNA-writing devices and even massive DNA data storage, although new chemistry will be needed to scale the technology further.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260708022202.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'tiny-silica-particles-wiped-out-aggressive-prostate-cancer-in-mice-1bHm'],
            [
                'title' => 'Tiny silica particles wiped out aggressive prostate cancer in mice',
                'excerpt' => 'Tiny silica nanoparticles engineered to seek out prostate cancer caused tumor cells to self-destruct and supercharged the immune system in preclinical mouse studies. Combined with immunotherapy, the treatment produced complete remissions in multiple mice, raising hopes for a powerful new approach to prostate cancer.',
                'content' => 'Tiny silica nanoparticles engineered to seek out prostate cancer caused tumor cells to self-destruct and supercharged the immune system in preclinical mouse studies. Combined with immunotherapy, the treatment produced complete remissions in multiple mice, raising hopes for a powerful new approach to prostate cancer.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260708022158.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'scientists-just-debunked-a-dangerous-baby-rattlesnake-myth-Ku7Q'],
            [
                'title' => 'Scientists just debunked a dangerous baby rattlesnake myth',
                'excerpt' => 'A new study debunks the long-standing claim that baby rattlesnakes are more dangerous than adults. Researchers found that young rattlesnakes can control their venom just like adults, while adult snakes usually inject much more venom and cause more serious bites. The team also uncovered how the myth spread through decades of inaccurate news reports and misleading quotes from trusted sources.',
                'content' => 'A new study debunks the long-standing claim that baby rattlesnakes are more dangerous than adults. Researchers found that young rattlesnakes can control their venom just like adults, while adult snakes usually inject much more venom and cause more serious bites. The team also uncovered how the myth spread through decades of inaccurate news reports and misleading quotes from trusted sources.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260707054123.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'scientists-discover-the-one-nutrient-beneficial-parasites-cant-live-without-w6sD'],
            [
                'title' => 'Scientists discover the one nutrient beneficial parasites can\'t live without',
                'excerpt' => 'A new study found that dietary fiber can determine whether beneficial intestinal worms help reduce inflammation or become essentially inactive. With plenty of fiber, the worms remained healthy and supported an anti-inflammatory response, while a low-fiber diet pushed them into a hibernation-like state that eliminated those benefits. Researchers also found that fiber-rich diets promoted healthier gut bacteria, whereas Western-style diets reduced microbial diversity and encouraged less desirable m...',
                'content' => 'A new study found that dietary fiber can determine whether beneficial intestinal worms help reduce inflammation or become essentially inactive. With plenty of fiber, the worms remained healthy and supported an anti-inflammatory response, while a low-fiber diet pushed them into a hibernation-like state that eliminated those benefits. Researchers also found that fiber-rich diets promoted healthier gut bacteria, whereas Western-style diets reduced microbial diversity and encouraged less desirable m...',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260707054114.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'new-weight-loss-pill-beats-oral-ozempic-in-major-trial-VtcG'],
            [
                'title' => 'New weight loss pill beats oral Ozempic in major trial',
                'excerpt' => 'A new once-daily weight-loss pill called orforglipron delivered better weight loss and blood sugar improvements for people with type 2 diabetes than the leading oral semaglutide in a major clinical trial. The tablet could offer a more convenient alternative to injectable drugs like Ozempic and Wegovy because it doesn\'t require refrigeration or special timing with meals. It\'s also cheaper to manufacture, which could expand access globally.',
                'content' => 'A new once-daily weight-loss pill called orforglipron delivered better weight loss and blood sugar improvements for people with type 2 diabetes than the leading oral semaglutide in a major clinical trial. The tablet could offer a more convenient alternative to injectable drugs like Ozempic and Wegovy because it doesn\'t require refrigeration or special timing with meals. It\'s also cheaper to manufacture, which could expand access globally.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260707054111.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'scientists-finally-crack-natures-secret-for-building-better-cancer-drugs-QCIE'],
            [
                'title' => 'Scientists finally crack nature\'s secret for building better cancer drugs',
                'excerpt' => 'Researchers have cracked the code behind bacteria\'s ability to naturally manufacture multiple versions of powerful anti-cancer drugs. The discovery could make it much easier to engineer new cancer treatments inspired by nature, including improved versions of existing medicines.',
                'content' => 'Researchers have cracked the code behind bacteria\'s ability to naturally manufacture multiple versions of powerful anti-cancer drugs. The discovery could make it much easier to engineer new cancer treatments inspired by nature, including improved versions of existing medicines.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260701205001.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'cant-stick-to-a-diet-intermittent-fasting-may-be-easier-than-counting-calories-for-weight-loss-phYX'],
            [
                'title' => 'Can\'t stick to a diet? Intermittent fasting may be easier than counting calories for weight loss',
                'excerpt' => 'Intermittent fasting helped people lose as much weight as calorie restriction, but without the same feeling of constantly controlling their food intake. Researchers say that difference could make fasting a more sustainable option for people who struggle with traditional diets.',
                'content' => 'Intermittent fasting helped people lose as much weight as calorie restriction, but without the same feeling of constantly controlling their food intake. Researchers say that difference could make fasting a more sustainable option for people who struggle with traditional diets.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260701015247.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'creatine-doesnt-just-build-muscle-it-may-also-help-fight-cancer-cKpa'],
            [
                'title' => 'Creatine doesn\'t just build muscle. It may also help fight cancer',
                'excerpt' => 'Scientists have discovered that creatine may strengthen one of the immune system\'s most important cancer-fighting pathways by energizing dendritic cells that activate killer T cells. The promising results could eventually help make immunotherapy more effective, but they have not yet been tested in human patients.',
                'content' => 'Scientists have discovered that creatine may strengthen one of the immune system\'s most important cancer-fighting pathways by energizing dendritic cells that activate killer T cells. The promising results could eventually help make immunotherapy more effective, but they have not yet been tested in human patients.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/07/260701015237.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'new-calculator-reveals-whether-you-should-really-worry-about-statin-side-effects-1BMP'],
            [
                'title' => 'New calculator reveals whether you should really worry about statin side effects',
                'excerpt' => 'Scientists at the University of Oxford have created a calculator that predicts a person\'s individual risk of serious muscle disorders from statin medications. Their analysis found that more than 98% of people who qualify for statins are at low risk for these rare complications, despite widespread concerns about side effects. The study also revealed that most eligible patients are not taking statins, potentially missing important protection against heart attacks and strokes.',
                'content' => 'Scientists at the University of Oxford have created a calculator that predicts a person\'s individual risk of serious muscle disorders from statin medications. Their analysis found that more than 98% of people who qualify for statins are at low risk for these rare complications, despite widespread concerns about side effects. The study also revealed that most eligible patients are not taking statins, potentially missing important protection against heart attacks and strokes.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/06/260630020549.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'scientists-discover-a-completely-different-way-to-fight-viruses-mNVh'],
            [
                'title' => 'Scientists discover a completely different way to fight viruses',
                'excerpt' => 'Researchers have uncovered an unexpected antiviral defense system in sea anemones that works very differently from the one humans use. The discovery suggests evolution developed multiple ways to combat viruses, challenging long-held ideas about how animal immune systems evolved.',
                'content' => 'Researchers have uncovered an unexpected antiviral defense system in sea anemones that works very differently from the one humans use. The discovery suggests evolution developed multiple ways to combat viruses, challenging long-held ideas about how animal immune systems evolved.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/06/260630020534.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'scientists-may-have-finally-found-how-alzheimers-spreads-through-the-brain-ynH7'],
            [
                'title' => 'Scientists may have finally found how Alzheimer\'s spreads through the brain',
                'excerpt' => 'A common brain protein may be giving Alzheimer’s disease an unexpected way to spread, carrying toxic Tau proteins from damaged neurons into healthy ones. By blocking these harmful protein packages before they reach new cells, researchers believe it may one day be possible to slow the disease\'s relentless progression.',
                'content' => 'A common brain protein may be giving Alzheimer’s disease an unexpected way to spread, carrying toxic Tau proteins from damaged neurons into healthy ones. By blocking these harmful protein packages before they reach new cells, researchers believe it may one day be possible to slow the disease\'s relentless progression.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/06/260630020521.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'scientists-say-creatine-may-help-fight-depression-tvp9'],
            [
                'title' => 'Scientists say creatine may help fight depression',
                'excerpt' => 'Creatine is best known as a muscle-building supplement, but scientists are now investigating whether it could also help treat depression by boosting the brain\'s energy supply. A new review examined five randomized clinical trials involving 238 participants and found mixed results. Two studies, both involving women with major depressive disorder, reported that adding creatine to standard treatment improved symptoms, while three others found no meaningful benefit.',
                'content' => 'Creatine is best known as a muscle-building supplement, but scientists are now investigating whether it could also help treat depression by boosting the brain\'s energy supply. A new review examined five randomized clinical trials involving 238 participants and found mixed results. Two studies, both involving women with major depressive disorder, reported that adding creatine to standard treatment improved symptoms, while three others found no meaningful benefit.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/06/260630020231.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'millions-may-be-getting-the-wrong-cholesterol-test-0oOw'],
            [
                'title' => 'Millions may be getting the wrong cholesterol test',
                'excerpt' => 'A new study suggests that apoB, a blood test that measures harmful cholesterol particles, is better than standard LDL cholesterol testing for deciding who needs more intensive treatment. Researchers found it could prevent more heart attacks and strokes while remaining cost-effective for the U.S. healthcare system.',
                'content' => 'A new study suggests that apoB, a blood test that measures harmful cholesterol particles, is better than standard LDL cholesterol testing for deciding who needs more intensive treatment. Researchers found it could prevent more heart attacks and strokes while remaining cost-effective for the U.S. healthcare system.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/06/260626125714.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'new-mri-breakthrough-reveals-the-brain-and-eye-like-never-before-hxXj'],
            [
                'title' => 'New MRI breakthrough reveals the brain and eye like never before',
                'excerpt' => 'Scientists have redesigned a key piece of MRI hardware using metamaterials, allowing existing scanners to produce clearer images of difficult-to-see parts of the body in less time. The breakthrough could improve diagnoses, make scans more comfortable, and open the door to new medical imaging and treatment applications.',
                'content' => 'Scientists have redesigned a key piece of MRI hardware using metamaterials, allowing existing scanners to produce clearer images of difficult-to-see parts of the body in less time. The breakthrough could improve diagnoses, make scans more comfortable, and open the door to new medical imaging and treatment applications.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/06/260626125712.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'scientists-discover-why-some-brains-resist-alzheimers-TEV0'],
            [
                'title' => 'Scientists discover why some brains resist Alzheimer\'s',
                'excerpt' => 'Some brains appear to fight back against Alzheimer\'s by helping immature brain cells survive damage instead of succumbing to it. Understanding this natural resilience could point researchers toward entirely new ways to protect memory and slow dementia.',
                'content' => 'Some brains appear to fight back against Alzheimer\'s by helping immature brain cells survive damage instead of succumbing to it. Understanding this natural resilience could point researchers toward entirely new ways to protect memory and slow dementia.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/06/260626125709.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'scientists-may-have-finally-found-how-alzheimers-kills-brain-cells-OQVX'],
            [
                'title' => 'Scientists may have finally found how Alzheimer\'s kills brain cells',
                'excerpt' => 'Researchers have identified a previously overlooked mechanism of brain cell death that appears to play a major role in Alzheimer\'s disease and frontotemporal dementia. The finding could lead to new treatments aimed at slowing neuron loss by interrupting the process before cells are destroyed.',
                'content' => 'Researchers have identified a previously overlooked mechanism of brain cell death that appears to play a major role in Alzheimer\'s disease and frontotemporal dementia. The finding could lead to new treatments aimed at slowing neuron loss by interrupting the process before cells are destroyed.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/06/260626124701.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'drinking-to-cope-with-stress-may-permanently-rewire-your-brain-WzxD'],
            [
                'title' => 'Drinking to cope with stress may permanently rewire your brain',
                'excerpt' => 'Using alcohol to cope with stress when young may permanently alter the brain, making it harder to adapt to challenges and increasing the risk of returning to drinking later in life. Researchers also found signs of brain damage associated with early dementia, suggesting the effects can linger long after alcohol use has stopped.',
                'content' => 'Using alcohol to cope with stress when young may permanently alter the brain, making it harder to adapt to challenges and increasing the risk of returning to drinking later in life. Researchers also found signs of brain damage associated with early dementia, suggesting the effects can linger long after alcohol use has stopped.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/06/260626030437.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'scientists-discover-the-deep-sleep-circuit-that-builds-muscle-burns-fat-and-boosts-the-brain-tZ48'],
            [
                'title' => 'Scientists discover the deep sleep circuit that builds muscle, burns fat, and boosts the brain',
                'excerpt' => 'Researchers have identified the brain circuitry that links deep sleep with the release of growth hormone, revealing how the two regulate each other. The newly discovered feedback loop helps explain why poor sleep can interfere with growth, muscle repair, fat metabolism, and brain function. Understanding this system could pave the way for new therapies for sleep disorders and diseases tied to metabolism and the brain, including Alzheimer\'s and Parkinson\'s.',
                'content' => 'Researchers have identified the brain circuitry that links deep sleep with the release of growth hormone, revealing how the two regulate each other. The newly discovered feedback loop helps explain why poor sleep can interfere with growth, muscle repair, fat metabolism, and brain function. Understanding this system could pave the way for new therapies for sleep disorders and diseases tied to metabolism and the brain, including Alzheimer\'s and Parkinson\'s.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/06/260626030433.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'a-hidden-weakness-in-deadly-cancers-could-lead-to-powerful-new-treatments-qnX4'],
            [
                'title' => 'A hidden weakness in deadly cancers could lead to powerful new treatments',
                'excerpt' => 'A UCLA study has identified a hidden Achilles\' heel in aggressive small cell cancers that have resisted new treatments for decades. Scientists found that tumors lacking the RB gene become critically dependent on the protein E2F3 for survival. Blocking E2F3 shut down tumor growth in laboratory models, and existing FDA-approved drugs may be able to exploit this vulnerability. The discovery could pave the way for faster development of more effective therapies.',
                'content' => 'A UCLA study has identified a hidden Achilles\' heel in aggressive small cell cancers that have resisted new treatments for decades. Scientists found that tumors lacking the RB gene become critically dependent on the protein E2F3 for survival. Blocking E2F3 shut down tumor growth in laboratory models, and existing FDA-approved drugs may be able to exploit this vulnerability. The discovery could pave the way for faster development of more effective therapies.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/06/260626030430.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'scientists-discover-a-surprising-link-between-vitamin-c-and-brain-health-Iyby'],
            [
                'title' => 'Scientists discover a surprising link between vitamin C and brain health',
                'excerpt' => 'Could something as simple as vitamin C help support a healthier aging brain? In a study of more than 2,000 older adults in Japan, researchers found that people with lower vitamin C levels in their blood also tended to have less gray matter and weaker connections in a key brain network involved in memory, attention, and other cognitive functions.',
                'content' => 'Could something as simple as vitamin C help support a healthier aging brain? In a study of more than 2,000 older adults in Japan, researchers found that people with lower vitamin C levels in their blood also tended to have less gray matter and weaker connections in a key brain network involved in memory, attention, and other cognitive functions.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/06/260626030428.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'takeaway-meals-contain-more-salt-than-advertised-study-finds-XOhF'],
            [
                'title' => 'Takeaway meals contain more salt than advertised, study finds',
                'excerpt' => 'Almost half of the takeaway meals tested contained more salt than advertised, with some dishes delivering nearly twice the recommended daily limit in a single serving. Surprisingly, classic fish and chips ranked among the lowest-salt options, while pasta, pizza, and curries were often the saltiest.',
                'content' => 'Almost half of the takeaway meals tested contained more salt than advertised, with some dishes delivering nearly twice the recommended daily limit in a single serving. Surprisingly, classic fish and chips ranked among the lowest-salt options, while pasta, pizza, and curries were often the saltiest.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/06/260625060218.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'the-secret-to-healthy-aging-may-be-hidden-in-your-blood-PpXy'],
            [
                'title' => 'The secret to healthy aging may be hidden in your blood',
                'excerpt' => 'Some people live past 100 with remarkable health, and researchers may have uncovered one reason why. A new study found that centenarians have a unique chemical \"fingerprint\" in their blood that sets them apart from normal aging, including unusual patterns of bile acids and steroids linked to longer survival.',
                'content' => 'Some people live past 100 with remarkable health, and researchers may have uncovered one reason why. A new study found that centenarians have a unique chemical \"fingerprint\" in their blood that sets them apart from normal aging, including unusual patterns of bile acids and steroids linked to longer survival.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/06/260625060212.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'they-knew-the-pill-was-fake-but-their-memory-still-improved-WA1x'],
            [
                'title' => 'They knew the pill was fake but their memory still improved',
                'excerpt' => 'Healthy older adults experienced measurable improvements in memory, physical performance, and stress after taking placebo pills for just three weeks. The most surprising finding was that the placebo often worked even when participants knew the pills were completely inactive.',
                'content' => 'Healthy older adults experienced measurable improvements in memory, physical performance, and stress after taking placebo pills for just three weeks. The most surprising finding was that the placebo often worked even when participants knew the pills were completely inactive.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/06/260625060159.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'scientists-solve-a-30-year-rye-pollen-mystery-that-could-transform-cancer-research-gufm'],
            [
                'title' => 'Scientists solve a 30-year rye pollen mystery that could transform cancer research',
                'excerpt' => 'Scientists have finally solved a nearly 30-year-old mystery surrounding two unusual molecules found in rye pollen that once showed an intriguing ability to help animals fight tumors. By determining their exact 3D structures, researchers have unlocked the blueprint needed to investigate how these natural compounds interact with the immune system and which parts may be responsible for their cancer-fighting effects.',
                'content' => 'Scientists have finally solved a nearly 30-year-old mystery surrounding two unusual molecules found in rye pollen that once showed an intriguing ability to help animals fight tumors. By determining their exact 3D structures, researchers have unlocked the blueprint needed to investigate how these natural compounds interact with the immune system and which parts may be responsible for their cancer-fighting effects.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/06/260625014838.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'this-spray-on-powder-can-stop-life-threatening-bleeding-in-1-second-Ya8C'],
            [
                'title' => 'This spray-on powder can stop life-threatening bleeding in 1 second',
                'excerpt' => 'A new spray-on powder developed by KAIST can stop life-threatening bleeding in about one second by instantly forming a strong gel over a wound. It works on deep and irregular injuries where conventional hemostatic products often struggle and remains effective even after years of storage in harsh conditions. Originally created for the battlefield, the technology could also transform emergency care in disasters, ambulances, and hospitals.',
                'content' => 'A new spray-on powder developed by KAIST can stop life-threatening bleeding in about one second by instantly forming a strong gel over a wound. It works on deep and irregular injuries where conventional hemostatic products often struggle and remains effective even after years of storage in harsh conditions. Originally created for the battlefield, the technology could also transform emergency care in disasters, ambulances, and hospitals.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/06/260625014835.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'melanomas-secret-to-cheating-death-has-finally-been-revealed-VOL5'],
            [
                'title' => 'Melanoma\'s secret to cheating death has finally been revealed',
                'excerpt' => 'Scientists have solved a long-standing mystery by discovering the missing genetic ingredient that helps melanoma cells become effectively immortal. The breakthrough could open the door to new treatments aimed at disrupting one of cancer\'s most important survival strategies.',
                'content' => 'Scientists have solved a long-standing mystery by discovering the missing genetic ingredient that helps melanoma cells become effectively immortal. The breakthrough could open the door to new treatments aimed at disrupting one of cancer\'s most important survival strategies.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/06/260625014833.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'modern-neuroscience-is-rediscovering-an-idea-freud-had-130-years-ago-bcA7'],
            [
                'title' => 'Modern neuroscience is rediscovering an idea Freud had 130 years ago',
                'excerpt' => 'What if Sigmund Freud was onto something that modern neuroscience is only now beginning to explain? A new paper argues that today\'s leading theory of the brain—as a prediction machine constantly anticipating the world—closely mirrors ideas psychoanalysis has explored for more than a century.',
                'content' => 'What if Sigmund Freud was onto something that modern neuroscience is only now beginning to explain? A new paper argues that today\'s leading theory of the brain—as a prediction machine constantly anticipating the world—closely mirrors ideas psychoanalysis has explored for more than a century.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/06/260625014811.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'scientists-discover-a-protein-switch-that-burns-fat-and-blocks-new-fat-cells-YeKY'],
            [
                'title' => 'Scientists discover a protein switch that burns fat and blocks new fat cells',
                'excerpt' => 'A protein called “Mitch” may hold the key to a new generation of obesity treatments. Researchers found that disabling it in human cells boosts fat burning, increases energy use, and makes it harder for new fat cells to develop. The findings help explain why mice lacking Mitch were leaner, more athletic, and resistant to obesity.',
                'content' => 'A protein called “Mitch” may hold the key to a new generation of obesity treatments. Researchers found that disabling it in human cells boosts fat burning, increases energy use, and makes it harder for new fat cells to develop. The findings help explain why mice lacking Mitch were leaner, more athletic, and resistant to obesity.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/06/260624115324.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'scientists-discover-what-triggers-belly-fat-as-we-age-AVvt'],
            [
                'title' => 'Scientists discover what triggers belly fat as we age',
                'excerpt' => 'Aging may trigger the appearance of specialized stem cells that supercharge the body\'s ability to create new belly fat. The discovery reveals a potential biological driver of middle-age weight gain and a promising target for future anti-obesity treatments.',
                'content' => 'Aging may trigger the appearance of specialized stem cells that supercharge the body\'s ability to create new belly fat. The discovery reveals a potential biological driver of middle-age weight gain and a promising target for future anti-obesity treatments.',
                'author' => 'ScienceDaily Health',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => null,
                'source_url' => 'https://www.sciencedaily.com/releases/2026/06/260624115133.htm',
                'source_name' => 'ScienceDaily Health',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:01.000000Z',
                'updated_at' => '2026-07-16T11:18:01.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'who-updates-guidelines-to-reduce-risk-of-dementia-worldwide-KevF'],
            [
                'title' => 'WHO updates guidelines to reduce risk of dementia worldwide',
                'excerpt' => 'The World Health Organization (WHO) today released updated guidelines on reducing the risk of cognitive decline and dementia, providing countries with evidence-based recommendations to help prevent or delay the onset of dementia across the life course.',
                'content' => 'The World Health Organization (WHO) today released updated guidelines on reducing the risk of cognitive decline and dementia, providing countries with evidence-based recommendations to help prevent or delay the onset of dementia across the life course.',
                'author' => 'News-Medical',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => 'https://www.news-medical.net/images/tags/TagImage-1241-45296008423622681466-620x480.jpg',
                'source_url' => 'https://www.news-medical.net/news/20260716/WHO-updates-guidelines-to-reduce-risk-of-dementia-worldwide.aspx',
                'source_name' => 'News-Medical',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:02.000000Z',
                'updated_at' => '2026-07-16T11:18:02.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'evening-chronotype-links-later-eating-with-higher-body-fat-NIvU'],
            [
                'title' => 'Evening chronotype links later eating with higher body fat',
                'excerpt' => 'Research shows evening chronotypes in women consume more energy later, leading to higher body fat and metabolic issues, highlighting chrono-nutrition\'s role.',
                'content' => 'Research shows evening chronotypes in women consume more energy later, leading to higher body fat and metabolic issues, highlighting chrono-nutrition\'s role.',
                'author' => 'News-Medical',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => 'https://www.news-medical.net/images/news/ImageForNews_842634_17841948250544670.jpg',
                'source_url' => 'https://www.news-medical.net/news/20260716/Evening-chronotype-links-later-eating-with-higher-body-fat.aspx',
                'source_name' => 'News-Medical',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:02.000000Z',
                'updated_at' => '2026-07-16T11:18:02.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'blood-ketone-threshold-may-help-predict-weight-loss-success-bRdS'],
            [
                'title' => 'Blood ketone threshold may help predict weight loss success',
                'excerpt' => 'Achieving and sustaining a blood ketone level of 0.5 mmol/L is crucial for weight loss in ketogenic diets, offering a new approach to dietary monitoring.',
                'content' => 'Achieving and sustaining a blood ketone level of 0.5 mmol/L is crucial for weight loss in ketogenic diets, offering a new approach to dietary monitoring.',
                'author' => 'News-Medical',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => 'https://www.news-medical.net/images/news/ImageForNews_842629_17841905822212241.jpg',
                'source_url' => 'https://www.news-medical.net/news/20260716/Blood-ketone-threshold-may-help-predict-weight-loss-success.aspx',
                'source_name' => 'News-Medical',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:02.000000Z',
                'updated_at' => '2026-07-16T11:18:02.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'new-body-mass-index-could-overcome-limitations-of-bmi-jWR4'],
            [
                'title' => 'New body mass index could overcome limitations of BMI',
                'excerpt' => 'The Consistent Body Mass Index (CBMI) offers a promising alternative to traditional BMI, aligning with waist-to-height ratio for better body size assessment.',
                'content' => 'The Consistent Body Mass Index (CBMI) offers a promising alternative to traditional BMI, aligning with waist-to-height ratio for better body size assessment.',
                'author' => 'News-Medical',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => 'https://www.news-medical.net/images/news/ImageForNews_842626_17841886113262322.jpg',
                'source_url' => 'https://www.news-medical.net/news/20260716/New-body-mass-index-could-overcome-limitations-of-BMI.aspx',
                'source_name' => 'News-Medical',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:02.000000Z',
                'updated_at' => '2026-07-16T11:18:02.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'hamilton-dissolved-oxygen-sensors-achieve-north-american-ex-approval-for-hazardous-environments-9dWX'],
            [
                'title' => 'Hamilton dissolved oxygen sensors achieve North American Ex approval for hazardous environments',
                'excerpt' => 'Hamilton today announced that its VisiFerm mA and VisiTrace mA dissolved oxygen sensors have received North American Ex approval, enabling safe operation in hazardous and explosive environments across the United States and Canada.',
                'content' => 'Hamilton today announced that its VisiFerm mA and VisiTrace mA dissolved oxygen sensors have received North American Ex approval, enabling safe operation in hazardous and explosive environments across the United States and Canada.',
                'author' => 'News-Medical',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => 'https://www.news-medical.net/image-handler/picture/2018/7/By_Gorodenkoff_571684e159074a84992c0edbe24d0030-620x480.jpg',
                'source_url' => 'https://www.news-medical.net/news/20260716/Hamilton-dissolved-oxygen-sensors-achieve-North-American-Ex-approval-for-hazardous-environments.aspx',
                'source_name' => 'News-Medical',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:02.000000Z',
                'updated_at' => '2026-07-16T11:18:02.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'hamilton-is-accredited-as-a-manufacturer-of-certified-reference-materials-in-accordance-with-iso-17034-wcJM'],
            [
                'title' => 'Hamilton is accredited as a manufacturer of certified reference materials in accordance with ISO 17034',
                'excerpt' => 'Hamilton was recently accredited as a manufacturer of certified reference materials in accordance with ISO 17034.',
                'content' => 'Hamilton was recently accredited as a manufacturer of certified reference materials in accordance with ISO 17034.',
                'author' => 'News-Medical',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => 'https://www.news-medical.net/image-handler/picture/2018/7/shutterstock_1016603317_913529de2164475183968b0534c69347-620x480.jpg',
                'source_url' => 'https://www.news-medical.net/news/20260716/Hamilton-is-accredited-as-a-manufacturer-of-certified-reference-materials-in-accordance-with-ISO-17034.aspx',
                'source_name' => 'News-Medical',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:02.000000Z',
                'updated_at' => '2026-07-16T11:18:02.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'fractyl-health-reports-positive-randomized-data-from-remain-1-midpoint-cohort-demonstrating-durable-weight-maintenance-one-year-after-glp-1-discontinuation-cyDA'],
            [
                'title' => 'Fractyl Health reports positive randomized data from REMAIN-1 Midpoint Cohort demonstrating durable weight maintenance one year after GLP-1 discontinuation',
                'excerpt' => 'Fractyl Health, Inc. (Fractyl), a clinical-stage metabolic therapeutics company focused on pioneering novel approaches to treat obesity and type 2 diabetes (T2D), today announced positive one-year results from its REMAIN-1 Midpoint Cohort (“Midpoint Cohort”).',
                'content' => 'Fractyl Health, Inc. (Fractyl), a clinical-stage metabolic therapeutics company focused on pioneering novel approaches to treat obesity and type 2 diabetes (T2D), today announced positive one-year results from its REMAIN-1 Midpoint Cohort (“Midpoint Cohort”).',
                'author' => 'News-Medical',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => 'https://www.news-medical.net/images/news/ImageForNews_842621_17841841744713912.png',
                'source_url' => 'https://www.news-medical.net/news/20260716/Fractyl-Health-reports-positive-randomized-data-from-REMAIN-1-Midpoint-Cohort-demonstrating-durable-weight-maintenance-one-year-after-GLP-1-discontinuation.aspx',
                'source_name' => 'News-Medical',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:02.000000Z',
                'updated_at' => '2026-07-16T11:18:02.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'limited-attention-can-make-rare-events-seem-more-likely-over-time-9dxY'],
            [
                'title' => 'Limited attention can make rare events seem more likely over time',
                'excerpt' => 'Researchers developed a theoretical model showing how attention to unusually positive or negative experiences can systematically distort long-term beliefs about probability. The model suggests that rare events may remain overweighted even after extensive learning, while ordinary observations receive less influence.',
                'content' => 'Researchers developed a theoretical model showing how attention to unusually positive or negative experiences can systematically distort long-term beliefs about probability. The model suggests that rare events may remain overweighted even after extensive learning, while ordinary observations receive less influence.',
                'author' => 'News-Medical',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => 'https://www.news-medical.net/images/news/ImageForNews_842619_17841747896254364.jpg',
                'source_url' => 'https://www.news-medical.net/news/20260716/Limited-attention-can-make-rare-events-seem-more-likely-over-time.aspx',
                'source_name' => 'News-Medical',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:02.000000Z',
                'updated_at' => '2026-07-16T11:18:02.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'extended-myeloma-maintenance-therapy-shows-no-additional-survival-benefit-eWt4'],
            [
                'title' => 'Extended myeloma maintenance therapy shows no additional survival benefit',
                'excerpt' => 'A major national cooperative group clinical trial led by Mayo Clinic researchers found that continuing maintenance therapy with lenalidomide beyond two years after initial treatment for standard-risk multiple myeloma did not improve overall survival compared with stopping treatment after two years.',
                'content' => 'A major national cooperative group clinical trial led by Mayo Clinic researchers found that continuing maintenance therapy with lenalidomide beyond two years after initial treatment for standard-risk multiple myeloma did not improve overall survival compared with stopping treatment after two years.',
                'author' => 'News-Medical',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => 'https://www.news-medical.net/image-handler/picture/2014/7/174318220-620x480.jpg',
                'source_url' => 'https://www.news-medical.net/news/20260715/Extended-myeloma-maintenance-therapy-shows-no-additional-survival-benefit.aspx',
                'source_name' => 'News-Medical',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:02.000000Z',
                'updated_at' => '2026-07-16T11:18:02.000000Z',
            ]
        );

        BlogPost::firstOrCreate(
            ['slug' => 'sleeping-longer-may-signal-early-alzheimers-related-brain-changes-FdHr'],
            [
                'title' => 'Sleeping longer may signal early Alzheimer\'s-related brain changes',
                'excerpt' => 'Regularly sleeping long hours each night is associated with higher levels of an Alzheimer\'s-related protein in the blood, even accounting for other health factors, suggests a new study from UT Health San Antonio, the academic health center of The University of Texas at San Antonio.',
                'content' => 'Regularly sleeping long hours each night is associated with higher levels of an Alzheimer\'s-related protein in the blood, even accounting for other health factors, suggests a new study from UT Health San Antonio, the academic health center of The University of Texas at San Antonio.',
                'author' => 'News-Medical',
                'author_role' => 'Health Source',
                'category' => 'General Health',
                'image' => 'https://www.news-medical.net/image-handler/picture/2014/7/Protein-620x480.jpg',
                'source_url' => 'https://www.news-medical.net/news/20260715/Sleeping-longer-may-signal-early-Alzheimers-related-brain-changes.aspx',
                'source_name' => 'News-Medical',
                'read_time' => '3 min read',
                'tags' => [],
                'published' => true,
                'is_auto_generated' => true,
                'created_by' => 1,
                'created_at' => '2026-07-16T11:18:02.000000Z',
                'updated_at' => '2026-07-16T11:18:02.000000Z',
            ]
        );
    }
}
