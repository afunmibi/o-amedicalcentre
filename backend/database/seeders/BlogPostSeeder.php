<?php

namespace Database\Seeders;

use App\Models\BlogPost;
use App\Models\User;
use Illuminate\Database\Seeder;

class BlogPostSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::where('email', 'admin@oandamedicalcentre.com')->first();

        $posts = [
            [
                'title' => 'Understanding Antenatal Care: Why Regular Checkups Matter',
                'excerpt' => 'Regular antenatal care is crucial for monitoring the health of both mother and baby throughout pregnancy.',
                'content' => "Antenatal care is the care you receive from healthcare professionals during your pregnancy. It's an essential part of ensuring a healthy pregnancy and a safe delivery.\n\nAt O & A Medical Centre, we provide comprehensive antenatal care services designed to monitor your health and your baby's development throughout your pregnancy journey.\n\nWhy is antenatal care important? Regular checkups allow your healthcare provider to detect and manage any potential complications early, monitor your baby's growth and development, provide essential screenings and tests, offer guidance on nutrition and exercise, and prepare you for labor and delivery.\n\nOur antenatal care package includes regular blood pressure monitoring, urine tests, ultrasound scans, blood tests, weight monitoring, and fetal heartbeat monitoring.",
                'author' => 'Dr. Adebayo Ogunlesi',
                'author_role' => 'Consultant Obstetrician & Gynecologist',
                'category' => 'Maternal Health',
                'image' => 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=800&q=85',
                'read_time' => '5 min read',
                'tags' => ['antenatal', 'pregnancy', 'maternal health', 'checkups'],
                'published' => true,
            ],
            [
                'title' => 'Complete Immunization Schedule for Children in Nigeria',
                'excerpt' => 'Stay on track with your child\'s immunizations. Here\'s a comprehensive guide to the recommended vaccination schedule.',
                'content' => "Immunization is one of the most effective ways to protect your child from preventable diseases.\n\nThe recommended schedule includes: BCG at birth, Oral Polio Vaccine at birth and multiple boosters, Pentavalent vaccine at 6, 10, and 14 weeks, Pneumococcal vaccine at 6 and 10 weeks with a booster, Rotavirus vaccine at 6 and 10 weeks, Measles vaccine at 9 months, and Yellow Fever vaccine at 9 months.\n\nIt's important to keep a record of all vaccinations and bring it to each appointment. Missing or delaying vaccines can leave your child vulnerable to serious diseases.",
                'author' => 'Nurse Grace Okonkwo',
                'author_role' => 'Head of Nursing',
                'category' => 'Child Health',
                'image' => 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=800&q=85',
                'read_time' => '6 min read',
                'tags' => ['immunization', 'children', 'vaccination', 'pediatrics'],
                'published' => true,
            ],
            [
                'title' => 'Managing Hypertension: Simple Lifestyle Changes That Work',
                'excerpt' => 'Hypertension affects millions of Nigerians. Discover practical lifestyle modifications that can help manage your blood pressure.',
                'content' => "Hypertension, or high blood pressure, is often called the \"silent killer\" because it frequently has no symptoms.\n\nKey lifestyle changes that can help manage hypertension include reducing salt intake, maintaining a healthy weight, regular physical activity (at least 30 minutes daily), limiting alcohol consumption, quitting smoking, managing stress through relaxation techniques, and eating a diet rich in fruits, vegetables, and whole grains.\n\nMedication prescribed by your doctor should be taken consistently, even when you feel well.",
                'author' => 'Dr. Femi Adeyemi',
                'author_role' => 'General Practitioner',
                'category' => 'General Health',
                'image' => 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=85',
                'read_time' => '4 min read',
                'tags' => ['hypertension', 'blood pressure', 'lifestyle', 'heart health'],
                'published' => true,
            ],
            [
                'title' => 'Family Planning: Understanding Your Options',
                'excerpt' => 'Making informed decisions about family planning is important for your reproductive health.',
                'content' => "Family planning allows individuals and couples to decide when and how many children to have.\n\nAvailable methods include oral contraceptive pills, injectable contraceptives, intrauterine devices (IUDs), implants, condoms (male and female), fertility awareness methods, and permanent methods like sterilization.\n\nOur healthcare providers can help you choose the method that best suits your health status, lifestyle, and family goals.",
                'author' => 'Dr. Funmi Lawson',
                'author_role' => 'Consultant Gynecologist',
                'category' => 'Maternal Health',
                'image' => 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=85',
                'read_time' => '5 min read',
                'tags' => ['family planning', 'contraception', 'reproductive health'],
                'published' => true,
            ],
            [
                'title' => 'NHIS Benefits: A Complete Guide to Enrollment and Coverage',
                'excerpt' => 'Understanding the National Health Insurance Scheme can help you access quality healthcare at reduced costs.',
                'content' => "The National Health Insurance Scheme (NHIS) was established to provide affordable healthcare to Nigerians.\n\nNHIS enrollment can be done through your employer (formal sector) or through community-based programs (informal sector). Beneficiaries are entitled to outpatient care, inpatient care, maternity services, pharmaceutical services, diagnostic tests, and emergency care.\n\nTo access NHIS services at our facility, bring your valid NHIS ID card to each visit.",
                'author' => 'O & A Medical Centre Team',
                'author_role' => 'Administration',
                'category' => 'Health Insurance',
                'image' => 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=85',
                'read_time' => '7 min read',
                'tags' => ['NHIS', 'health insurance', 'enrollment', 'coverage'],
                'published' => true,
            ],
            [
                'title' => 'Signs of Labor: When to Go to the Hospital',
                'excerpt' => 'Recognizing the signs of labor can help reduce anxiety and ensure you arrive at the hospital at the right time.',
                'content' => "As your due date approaches, knowing the signs of labor will help you feel more prepared and confident.\n\nKey signs include regular and increasingly strong contractions, lower back pain or pressure, your water breaking (rupture of membranes), bloody show (mucus plug discharge), and the baby \"dropping\" lower into the pelvis.\n\nWhen you experience regular contractions (every 5 minutes for at least an hour), your water breaks, or you have heavy bleeding, it's time to head to O & A Medical Centre immediately.",
                'author' => 'Dr. Adebayo Ogunlesi',
                'author_role' => 'Consultant Obstetrician & Gynecologist',
                'category' => 'Maternal Health',
                'image' => 'https://images.unsplash.com/photo-1559757147-5c350d5d9c1b?w=800&q=85',
                'read_time' => '4 min read',
                'tags' => ['labor', 'pregnancy', 'delivery', 'emergency'],
                'published' => true,
            ],
            [
                'title' => 'Malaria Prevention: Effective Strategies for Your Family',
                'excerpt' => 'Malaria remains a major health concern in Nigeria. Learn about the most effective prevention strategies.',
                'content' => "Malaria is a preventable and treatable disease that continues to affect millions of Nigerians.\n\nEffective prevention strategies include sleeping under insecticide-treated bed nets (ITNs), using indoor residual spraying, applying mosquito repellents, wearing protective clothing especially during evening hours, installing window screens, and eliminating standing water where mosquitoes breed.\n\nIf you experience symptoms like fever, chills, headache, or body aches, visit our facility immediately for prompt diagnosis and treatment.",
                'author' => 'Dr. Emeka Nwosu',
                'author_role' => 'Medical Officer',
                'category' => 'General Health',
                'image' => 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=85',
                'read_time' => '5 min read',
                'tags' => ['malaria', 'prevention', 'mosquito', 'family health'],
                'published' => true,
            ],
            [
                'title' => 'Why Regular Medical Checkups Are Essential for Everyone',
                'excerpt' => 'Annual medical checkups can detect health issues early when they\'re most treatable.',
                'content' => "Regular medical checkups are a cornerstone of preventive healthcare.\n\nAt O & A Medical Centre, we recommend annual checkups for adults, which typically include blood pressure measurement, blood glucose screening, cholesterol profile, body mass index calculation, vision and hearing screening, and immunization reviews.\n\nInvesting in regular checkups is investing in your long-term health and well-being.",
                'author' => 'Dr. Femi Adeyemi',
                'author_role' => 'General Practitioner',
                'category' => 'General Health',
                'image' => 'https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=800&q=85',
                'read_time' => '4 min read',
                'tags' => ['checkups', 'preventive care', 'health screening', 'wellness'],
                'published' => true,
            ],
        ];

        foreach ($posts as $data) {
            $data['slug'] = \Illuminate\Support\Str::slug($data['title']) . '-' . \Illuminate\Support\Str::random(4);

            $data['created_by'] = $admin ? $admin->id : 1;
            BlogPost::create($data);
        }

        $this->command->info('Blog posts seeded successfully!');
    }
}
