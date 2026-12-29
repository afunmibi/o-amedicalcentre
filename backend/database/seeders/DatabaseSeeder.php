<?php

namespace Database\Seeders;

use App\Models\Appointment;
use App\Models\Department;
use App\Models\Patient;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::firstOrCreate(
            ['email' => 'admin@oandamedicalcentre.com'],
            [
                'name' => 'Admin User',
                'password' => bcrypt('password'),
                'phone' => '+234 803 456 7890',
                'role' => 'admin',
                'title' => 'Hospital Administrator',
            ]
        );

        $doctor1 = User::firstOrCreate(
            ['email' => 'md@oandamedicalcentre.com'],
            [
                'name' => 'Dr. Oladele Akin',
                'password' => bcrypt('password'),
                'phone' => '+234 803 111 2222',
                'role' => 'doctor',
                'specialization' => '',
                'title' => '',
                'bio' => '',
            ]
        );

        $doctor2 = User::firstOrCreate(
            ['email' => 'yetunde.bello@oandamedicalcentre.com'],
            [
                'name' => 'Dr. Yetunde Bello',
                'password' => bcrypt('password'),
                'phone' => '+234 803 333 4444',
                'role' => 'doctor',
                'specialization' => '',
                'title' => '',
                'bio' => '',
            ]
        );

        $doctor3 = User::firstOrCreate(
            ['email' => 'adewale.ogunbiyi@oandamedicalcentre.com'],
            [
                'name' => 'Dr. Adewale Ogunbiyi',
                'password' => bcrypt('password'),
                'phone' => '+234 803 555 6666',
                'role' => 'doctor',
                'specialization' => '',
                'title' => '',
                'bio' => '',
            ]
        );

        $doctor4 = User::firstOrCreate(
            ['email' => 'folashade.adeyemi@oandamedicalcentre.com'],
            [
                'name' => 'Dr. Folashade Adeyemi',
                'password' => bcrypt('password'),
                'phone' => '+234 803 777 8888',
                'role' => 'doctor',
                'specialization' => '',
                'title' => '',
                'bio' => '',
            ]
        );

        $doctor5 = User::firstOrCreate(
            ['email' => 'kunle.martins@oandamedicalcentre.com'],
            [
                'name' => 'Dr. Kunle Martins',
                'password' => bcrypt('password'),
                'phone' => '+234 803 999 0000',
                'role' => 'doctor',
                'specialization' => '',
                'title' => '',
                'bio' => '',
            ]
        );

        $nurse = User::firstOrCreate(
            ['email' => 'nurse@oandamedicalcentre.com'],
            [
                'name' => 'Nurse Grace Bello',
                'password' => bcrypt('password'),
                'phone' => '+234 803 222 3333',
                'role' => 'nurse',
                'specialization' => 'General Nursing',
                'title' => 'Senior Nurse',
            ]
        );

        User::firstOrCreate(
            ['email' => 'pharmacy@oandamedicalcentre.com'],
            [
                'name' => 'Pharm. Chidi Obi',
                'password' => bcrypt('password'),
                'phone' => '+234 803 444 5555',
                'role' => 'pharmacy',
                'specialization' => 'Pharmacy',
                'title' => 'Pharmacist',
            ]
        );

        User::firstOrCreate(
            ['email' => 'lab@oandamedicalcentre.com'],
            [
                'name' => 'Lab. Tech. Funke Adewale',
                'password' => bcrypt('password'),
                'phone' => '+234 803 666 7777',
                'role' => 'lab',
                'specialization' => 'Medical Laboratory',
                'title' => 'Lab Scientist',
            ]
        );

        User::firstOrCreate(
            ['email' => 'radiology@oandamedicalcentre.com'],
            [
                'name' => 'Dr. Yemi Sonoiki',
                'password' => bcrypt('password'),
                'phone' => '+234 803 888 9999',
                'role' => 'radiology',
                'specialization' => 'Radiology & Imaging',
                'title' => 'Radiologist',
            ]
        );

        User::firstOrCreate(
            ['email' => 'finance@oandamedicalcentre.com'],
            [
                'name' => 'Accountant Bisi Okeowo',
                'password' => bcrypt('password'),
                'phone' => '+234 803 111 0000',
                'role' => 'finance',
                'specialization' => 'Finance & Accounts',
                'title' => 'Accountant',
            ]
        );

        $doctors = [$doctor1, $doctor2, $doctor3, $doctor4, $doctor5];

        $departments = [];
        $deptData = [
            ['name' => 'Outpatient Department (OPD)', 'slug' => 'opd', 'icon' => 'Stethoscope', 'color' => '#0EA5E9'],
            ['name' => 'Gynaecology', 'slug' => 'gynaecology', 'icon' => 'Heart', 'color' => '#EC4899'],
            ['name' => 'Obstetrics', 'slug' => 'obstetrics', 'icon' => 'Baby', 'color' => '#10B981'],
        ];

        foreach ($deptData as $d) {
            $departments[] = Department::firstOrCreate(['slug' => $d['slug']], $d);
        }

        $patientData = [
            ['patient_id' => 'P-0001', 'name' => 'Fatima Adeyemi', 'age' => 28, 'gender' => 'F', 'phone' => '+234 801 111 1111', 'blood_group' => 'O+'],
            ['patient_id' => 'P-0002', 'name' => 'Segun Oluwaseun', 'age' => 45, 'gender' => 'M', 'phone' => '+234 802 222 2222', 'blood_group' => 'A+'],
            ['patient_id' => 'P-0003', 'name' => 'Amara Okafor', 'age' => 34, 'gender' => 'F', 'phone' => '+234 803 333 3333', 'blood_group' => 'B+'],
            ['patient_id' => 'P-0004', 'name' => 'Chief Bayo Alabi', 'age' => 67, 'gender' => 'M', 'phone' => '+234 804 444 4444', 'blood_group' => 'AB+'],
            ['patient_id' => 'P-0005', 'name' => 'Ruth Ajayi', 'age' => 31, 'gender' => 'F', 'phone' => '+234 805 555 5555', 'blood_group' => 'O-'],
            ['patient_id' => 'P-0006', 'name' => 'Emeka Nwosu', 'age' => 52, 'gender' => 'M', 'phone' => '+234 806 666 6666', 'blood_group' => 'A-'],
            ['patient_id' => 'P-0007', 'name' => 'Grace Kolade', 'age' => 26, 'gender' => 'F', 'phone' => '+234 807 777 7777', 'blood_group' => 'B-'],
        ];

        $patients = [];
        foreach ($patientData as $p) {
            $patients[] = Patient::firstOrCreate(
                ['patient_id' => $p['patient_id']],
                array_merge($p, ['created_by' => $admin->id])
            );
        }

        $today = Carbon::today();
        $timeSlots = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00'];
        $statuses = ['scheduled', 'checked-in', 'waiting', 'completed'];

        foreach ($patients as $i => $patient) {
            Appointment::firstOrCreate(
                [
                    'patient_id' => $patient->id,
                    'appointment_date' => $today->copy()->addDays($i % 3),
                    'appointment_time' => $timeSlots[$i % count($timeSlots)],
                ],
                [
                    'doctor_id' => $doctors[$i % count($doctors)]->id,
                    'department_id' => $departments[$i % count($departments)]->id,
                    'status' => $statuses[$i % count($statuses)],
                    'reason' => ['General Checkup', 'Antenatal Visit', 'Follow-up', 'Lab Results', 'Consultation', 'Vaccination', 'Emergency'][$i],
                    'created_by' => $admin->id,
                ]
            );
        }

        $this->call([
            BlogPostSeeder::class,
            ProductionDataSeeder::class,
        ]);

        $this->command->info('Database seeded successfully!');
        $this->command->info('MD / Admin: admin@oandamedicalcentre.com / password');
        $this->command->info('Doctor: md@oandamedicalcentre.com / password');
        $this->command->info('Nurse: nurse@oandamedicalcentre.com / password');
        $this->command->info('Pharmacy: pharmacy@oandamedicalcentre.com / password');
        $this->command->info('Lab: lab@oandamedicalcentre.com / password');
        $this->command->info('Radiology: radiology@oandamedicalcentre.com / password');
        $this->command->info('Finance: finance@oandamedicalcentre.com / password');
    }
}
