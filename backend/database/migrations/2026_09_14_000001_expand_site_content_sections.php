<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        $defaults = [
            'services' => [
                ['id' => 1, 'name' => 'General Consultation (OPD)', 'description' => 'Comprehensive health assessment and treatment for all ages. Our experienced physicians provide thorough consultations.', 'icon' => 'Stethoscope', 'category' => 'opd', 'price' => '₦5,000', 'details' => 'Routine checkups, diagnosis and treatment of common illnesses, chronic disease management, health education and counseling.', 'image' => 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80'],
                ['id' => 2, 'name' => 'Laboratory Services', 'description' => 'State-of-the-art diagnostic lab with accurate and timely results for all medical tests.', 'icon' => 'FlaskRoundIcon', 'category' => 'diagnostics', 'price' => '₦2,000 - ₦15,000', 'details' => 'Blood tests, urine analysis, microbiology, histopathology, hormonal assays, and specialized diagnostic panels.', 'image' => 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=600&q=80'],
                ['id' => 3, 'name' => 'Pharmacy', 'description' => 'Well-stocked pharmacy with quality-assured medications at affordable prices.', 'icon' => 'Pill', 'category' => 'pharmacy', 'price' => 'Varies by medication', 'details' => 'Prescription medications, over-the-counter drugs, health supplements, medication counseling, and home delivery.', 'image' => 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=600&q=80'],
                ['id' => 4, 'name' => 'Imaging & Ultrasound', 'description' => 'Modern imaging services including ultrasound scans and diagnostic imaging for accurate diagnosis.', 'icon' => 'Scan', 'category' => 'diagnostics', 'price' => '₦8,000 - ₦25,000', 'details' => 'Obstetric ultrasound, abdominal scans, pelvic scans, Doppler studies, and X-ray services.', 'image' => 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80'],
                ['id' => 5, 'name' => 'Antenatal Care', 'description' => 'Comprehensive prenatal care for expecting mothers, ensuring healthy pregnancy and safe delivery.', 'icon' => 'Baby', 'category' => 'obstetrics', 'price' => '₦3,000 / visit', 'details' => 'Regular checkups, ultrasound monitoring, nutritional guidance, prenatal vitamins, birth planning, and parent education.', 'image' => 'https://images.unsplash.com/photo-1516627145497-ae6968895b40?w=600&q=80'],
                ['id' => 6, 'name' => 'Postnatal Care', 'description' => 'Dedicated care for mothers and newborns after delivery, supporting recovery and early development.', 'icon' => 'Heart', 'category' => 'obstetrics', 'price' => '₦3,000 / visit', 'details' => 'Post-delivery recovery monitoring, breastfeeding support, newborn screening, immunization, and family planning advice.', 'image' => 'https://images.unsplash.com/photo-1544725121-be3bf52e2dc8?w=600&q=80'],
                ['id' => 7, 'name' => 'Gynaecological Services', 'description' => 'Specialized women\'s health services covering all stages of life with compassion and expertise.', 'icon' => 'Activity', 'category' => 'gynaecology', 'price' => '₦5,000 - ₦10,000', 'details' => 'Routine gynecological exams, contraceptive counseling, infertility assessment, STI screening, fibroid management, and cancer screening.', 'image' => 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80'],
                ['id' => 8, 'name' => 'Emergency Services', 'description' => '24/7 emergency care with rapid response, fully equipped to handle medical emergencies.', 'icon' => 'Ambulance', 'category' => 'emergency', 'price' => 'Varies by case', 'details' => 'Accident and emergency care, resuscitation, stabilization, emergency surgery referral, and ambulance services.', 'image' => 'https://images.unsplash.com/photo-1587745416684-47953f16fdd1?w=600&q=80'],
                ['id' => 9, 'name' => 'Health Screening', 'description' => 'Comprehensive health screening packages for early detection and prevention of diseases.', 'icon' => 'Shield', 'category' => 'preventive', 'price' => '₦15,000 - ₦50,000', 'details' => 'Executive health check, annual physicals, cardiovascular screening, diabetes screening, cancer screening packages.', 'image' => 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80'],
                ['id' => 10, 'name' => 'Immunization', 'description' => 'Complete vaccination services for children and adults following the national immunization schedule.', 'icon' => 'Syringe', 'category' => 'preventive', 'price' => '₦1,500 - ₦5,000', 'details' => 'Childhood vaccinations, adult boosters, travel vaccines, COVID-19 vaccination, and immunization record management.', 'image' => 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=600&q=80'],
                ['id' => 11, 'name' => 'Maternity Packages', 'description' => 'Affordable and comprehensive maternity packages covering antenatal, delivery, and postnatal care.', 'icon' => 'CalendarCheck', 'category' => 'obstetrics', 'price' => 'From ₦80,000', 'details' => 'Standard, premium, and deluxe maternity packages. Includes consultations, scans, delivery, and postnatal follow-up.', 'image' => 'https://images.unsplash.com/photo-1551884831-bbf3cdc6469e?w=600&q=80'],
                ['id' => 12, 'name' => 'Specialist Consultations', 'description' => 'Access to experienced specialists for complex medical conditions requiring expert care.', 'icon' => 'UserCheck', 'category' => 'specialist', 'price' => '₦5,000', 'details' => 'Referral to specialist physicians, second opinion services, multidisciplinary care coordination, and follow-up management.', 'image' => 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&q=80'],
            ],
            'departments' => [
                ['id' => 'opd', 'name' => 'Outpatient Department (OPD)', 'shortName' => 'OPD', 'icon' => 'Stethoscope', 'description' => 'Our Outpatient Department is the first point of contact for patients seeking medical care. We provide comprehensive primary healthcare services including general consultations, health screenings, and management of chronic conditions.', 'fullDescription' => 'The Outpatient Department at O&A Medical Centre serves as the primary care hub for our community. Staffed by experienced general practitioners, nurses, and support staff, our OPD is equipped to handle a wide range of medical concerns. From routine checkups to the management of chronic diseases such as hypertension and diabetes, we provide comprehensive, patient-centered care.', 'image' => 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&q=80', 'services' => ['General medical consultations', 'Chronic disease management (hypertension, diabetes, asthma)', 'Health screenings and checkups', 'Minor procedures and wound care', 'Immunizations for adults and children', 'Referral coordination to specialists', 'Health education and counseling', 'Prescription and medication management'], 'doctors' => [3, 5, 6], 'operatingHours' => '24/7 Services', 'emergencyHours' => '24/7 Emergency Services Available', 'flow' => ['Arrival & Registration at the front desk', 'Vital signs check by nursing staff', 'Consultation with a physician', 'Diagnostic tests (if needed) at our lab/imaging center', 'Pharmacy for prescription medications', 'Follow-up appointment scheduling'], 'slug' => 'outpatient-department'],
                ['id' => 'obs-gynae', 'name' => 'O&G', 'shortName' => 'O&G', 'icon' => 'Heart', 'description' => 'Our O&G department provides comprehensive women\'s health services including maternity care, from antenatal booking through delivery and postnatal support.', 'fullDescription' => 'Our team of dedicated specialists offers comprehensive women\'s health services including routine pelvic exams, antenatal care, delivery services, contraceptive counseling, and management of fibroids, endometriosis, and high-risk pregnancies.', 'image' => 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80', 'services' => ['Antenatal booking and regular monitoring', 'Normal delivery and cesarean section', 'Routine gynecological examinations', 'Contraceptive counseling and family planning', 'Infertility assessment and treatment', 'Fibroid management (medical and surgical)', 'Cancer screening (Pap smear, HPV testing)', 'Postnatal care and breastfeeding support'], 'doctors' => [1, 2, 4], 'operatingHours' => '24/7 Maternity Services', 'emergencyHours' => '24/7 Emergency Obstetric Care', 'flow' => ['Appointment booking (walk-ins also welcome)', 'Registration and history taking', 'Consultation with specialist', 'Diagnostic investigations (ultrasound, lab tests)', 'Treatment plan discussion', 'Follow-up and monitoring'], 'slug' => 'obs-gynae'],
                ['id' => 'paediatrics', 'name' => 'Paediatrics', 'shortName' => 'Paediatrics', 'icon' => 'Baby', 'description' => 'Our Paediatrics department provides comprehensive healthcare for infants, children, and adolescents in a child-friendly environment.', 'fullDescription' => 'The Paediatrics department at O&A Medical Centre is dedicated to the health and well-being of children from birth through adolescence. Our paediatricians provide preventive care, diagnosis, and treatment for a wide range of childhood illnesses and developmental conditions.', 'image' => 'https://images.unsplash.com/photo-1516627145497-ae6968895b40?w=800&q=80', 'services' => ['Well-child checkups and immunizations', 'Management of childhood illnesses', 'Growth and development monitoring', 'Newborn care', 'Nutritional counseling', 'Asthma and allergy management', 'Adolescent health services'], 'doctors' => [], 'operatingHours' => '24/7 Services', 'emergencyHours' => '24/7 Emergency Paediatric Care', 'flow' => ['Appointment booking', 'Registration and vital signs', 'Consultation with paediatrician', 'Diagnostic tests (if needed)', 'Treatment plan', 'Follow-up scheduling'], 'slug' => 'paediatrics'],
                ['id' => 'cardiology', 'name' => 'Cardiology', 'shortName' => 'Cardiology', 'icon' => 'HeartPulse', 'description' => 'Our Cardiology department provides expert diagnosis and management of heart conditions and cardiovascular diseases.', 'fullDescription' => 'The Cardiology department at O&A Medical Centre offers comprehensive cardiac care including diagnostic testing, medical management, and preventive cardiology services.', 'image' => 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80', 'services' => ['Cardiac consultations', 'ECG and stress testing', 'Echocardiography', 'Hypertension management', 'Heart failure management', 'Preventive cardiology'], 'doctors' => [], 'operatingHours' => 'By Appointment', 'emergencyHours' => '24/7 Cardiac Emergency Care', 'flow' => ['Appointment booking', 'Registration and history taking', 'Cardiac evaluation and testing', 'Treatment plan discussion', 'Follow-up monitoring'], 'slug' => 'cardiology'],
                ['id' => 'ent', 'name' => 'Ear, Nose & Throat (ENT)', 'shortName' => 'ENT', 'icon' => 'Ear', 'description' => 'Our ENT department specializes in diagnosis and treatment of conditions affecting the ears, nose, throat, head, and neck.', 'fullDescription' => 'The ENT department at O&A Medical Centre provides expert care for a wide range of conditions affecting the ear, nose, throat, and related structures of the head and neck.', 'image' => 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&q=80', 'services' => ['Ear infections and hearing assessment', 'Sinusitis and nasal disorders', 'Tonsil and adenoid conditions', 'Thyroid and neck masses', 'Voice and swallowing disorders', 'Allergy testing and management'], 'doctors' => [], 'operatingHours' => 'By Appointment', 'emergencyHours' => '24/7 Emergency ENT Care', 'flow' => ['Appointment booking', 'Registration and history taking', 'ENT examination and diagnosis', 'Treatment plan', 'Follow-up'], 'slug' => 'ent'],
                ['id' => 'orthopaedics', 'name' => 'Orthopaedics', 'shortName' => 'Orthopaedics', 'icon' => 'Bone', 'description' => 'Our Orthopaedics department provides expert care for musculoskeletal conditions including bones, joints, ligaments, tendons, and muscles.', 'fullDescription' => 'The Orthopaedics department at O&A Medical Centre offers comprehensive diagnosis and treatment for a wide range of musculoskeletal conditions, from fractures and sports injuries to chronic joint problems.', 'image' => 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&q=80', 'services' => ['Fracture management and casting', 'Joint pain assessment and treatment', 'Sports injury management', 'Arthritis care', 'Back and neck pain treatment', 'Rehabilitation and physiotherapy'], 'doctors' => [], 'operatingHours' => 'By Appointment', 'emergencyHours' => '24/7 Orthopaedic Emergency Care', 'flow' => ['Appointment booking', 'Registration and assessment', 'X-ray and diagnostic imaging', 'Consultation with orthopaedic specialist', 'Treatment plan', 'Follow-up and rehabilitation'], 'slug' => 'orthopaedics'],
                ['id' => 'neurology', 'name' => 'Neurology', 'shortName' => 'Neurology', 'icon' => 'Brain', 'description' => 'Our Neurology department specializes in diagnosis and treatment of disorders affecting the brain, spinal cord, and nervous system.', 'fullDescription' => 'The Neurology department at O&A Medical Centre provides expert care for patients with neurological conditions, offering comprehensive diagnostic services and treatment plans.', 'image' => 'https://images.unsplash.com/photo-1559757147-5c350d5d9c1b?w=800&q=80', 'services' => ['Neurological consultations', 'Headache and migraine management', 'Stroke prevention and care', 'Epilepsy management', 'Neuropathy assessment', 'Memory and cognitive disorders'], 'doctors' => [], 'operatingHours' => 'By Appointment', 'emergencyHours' => '24/7 Neurological Emergency Care', 'flow' => ['Appointment booking', 'Registration and history taking', 'Neurological examination', 'Diagnostic testing (if needed)', 'Treatment plan discussion', 'Follow-up monitoring'], 'slug' => 'neurology'],
                ['id' => 'dentistry', 'name' => 'Dentistry', 'shortName' => 'Dentistry', 'icon' => 'Zap', 'description' => 'Our Dentistry department provides comprehensive oral healthcare services including preventive, restorative, and cosmetic dentistry.', 'fullDescription' => 'The Dentistry department at O&A Medical Centre offers a full range of dental services to help patients maintain healthy smiles. From routine cleanings to complex restorative procedures.', 'image' => 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80', 'services' => ['Dental checkups and cleanings', 'Fillings and restorations', 'Tooth extractions', 'Root canal treatment', 'Gum disease management', 'Pediatric dentistry'], 'doctors' => [], 'operatingHours' => 'By Appointment', 'emergencyHours' => '24/7 Dental Emergency Care', 'flow' => ['Appointment booking', 'Registration and history taking', 'Dental examination and X-rays', 'Treatment plan discussion', 'Procedure or treatment', 'Follow-up'], 'slug' => 'dentistry'],
                ['id' => 'endocrinology', 'name' => 'Endocrinology', 'shortName' => 'Endocrinology', 'icon' => 'Activity', 'description' => 'Our Endocrinology department specializes in diagnosis and treatment of hormonal and metabolic disorders.', 'fullDescription' => 'The Endocrinology department at O&A Medical Centre provides comprehensive care for patients with diabetes, thyroid disorders, and other hormonal conditions.', 'image' => 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80', 'services' => ['Diabetes management and education', 'Thyroid disorder diagnosis and treatment', 'Hormonal imbalance assessment', 'Metabolic disorder management', 'Weight management', 'Osteoporosis care'], 'doctors' => [], 'operatingHours' => 'By Appointment', 'emergencyHours' => '24/7 Emergency Care', 'flow' => ['Appointment booking', 'Registration and history taking', 'Laboratory testing', 'Consultation with endocrinologist', 'Treatment plan', 'Follow-up monitoring'], 'slug' => 'endocrinology'],
                ['id' => 'pharmacology', 'name' => 'Pharmacology', 'shortName' => 'Pharmacy', 'icon' => 'Pill', 'description' => 'Our Pharmacology department ensures safe and effective medication management for all patients.', 'fullDescription' => 'The Pharmacology department at O&A Medical Centre provides comprehensive pharmaceutical services including medication dispensing, drug information, and medication therapy management.', 'image' => 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&q=80', 'services' => ['Prescription dispensing', 'Medication counseling', 'Drug interaction checking', 'Chronic medication management', 'Immunizations', 'Health screenings'], 'doctors' => [], 'operatingHours' => '24/7 Pharmacy Services', 'emergencyHours' => '24/7 Emergency Pharmacy', 'flow' => ['Prescription from doctor', 'Pharmacy verification', 'Medication dispensing', 'Patient counseling', 'Follow-up'], 'slug' => 'pharmacology'],
                ['id' => 'laboratory', 'name' => 'Laboratory', 'shortName' => 'Lab', 'icon' => 'Microscope', 'description' => 'Our Laboratory department provides accurate and timely diagnostic testing services to support patient care.', 'fullDescription' => 'The Laboratory at O&A Medical Centre is equipped with modern diagnostic equipment and staffed by experienced medical laboratory scientists. We offer a comprehensive range of clinical tests.', 'image' => 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&q=80', 'services' => ['Blood tests and chemistry panels', 'Complete blood count', 'Urinalysis', 'Microbiology and culture tests', 'Hormonal assays', 'Rapid diagnostic tests'], 'doctors' => [], 'operatingHours' => '24/7 Laboratory Services', 'emergencyHours' => '24/7 Emergency Lab Services', 'flow' => ['Doctor\'s request', 'Sample collection', 'Laboratory analysis', 'Result verification', 'Result delivery to doctor'], 'slug' => 'laboratory'],
                ['id' => 'radiology', 'name' => 'Radiology', 'shortName' => 'Radiology', 'icon' => 'Scan', 'description' => 'Our Radiology department offers advanced medical imaging services for accurate diagnosis.', 'fullDescription' => 'The Radiology department at O&A Medical Centre provides state-of-the-art imaging services including X-ray, ultrasound, and other diagnostic imaging modalities to support accurate diagnosis and treatment planning.', 'image' => 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&q=80', 'services' => ['X-ray imaging', 'Obstetric and gynecological ultrasound', 'Abdominal ultrasound', 'Soft tissue imaging', 'Chest imaging', 'Bone and joint imaging'], 'doctors' => [], 'operatingHours' => '24/7 Radiology Services', 'emergencyHours' => '24/7 Emergency Radiology', 'flow' => ['Doctor\'s request', 'Appointment scheduling', 'Imaging procedure', 'Radiologist interpretation', 'Report delivery to doctor'], 'slug' => 'radiology'],
            ],
            'doctors' => [
                ['id' => 1, 'name' => 'Dr. O.T. Adeyemi', 'title' => 'Consultant', 'specialization' => 'General Practitioner', 'department' => 'opd', 'bio' => 'Experienced general practitioner focused on comprehensive patient-centered care.', 'fullBio' => 'Dr. O.T. Adeyemi is a seasoned medical practitioner dedicated to providing comprehensive, compassionate primary healthcare to the Abeokuta community.', 'avatar' => '', 'qualifications' => ['MBBS', 'FHWS'], 'yearsOfExperience' => 15, 'rating' => 5, 'reviews' => 0, 'slug' => 'dr-ot-adeyemi', 'languages' => ['English', 'Yoruba'], 'education' => [['degree' => 'Bachelor of Medicine, Bachelor of Surgery (MBBS)', 'institution' => 'College of Medicine', 'year' => '2005']], 'officeHours' => 'Mon - Fri: 8:00 AM - 5:00 PM', 'available' => true, 'testimonials' => []],
                ['id' => 2, 'name' => 'Dr. Ogundele', 'title' => 'Consultant', 'specialization' => 'Obstetrician & Gynaecologist', 'department' => 'obs-gynae', 'bio' => 'Specialist in obstetrics and gynaecology with a passion for maternal health.', 'fullBio' => 'Dr. Ogundele specializes in obstetrics and gynaecology, providing expert care for women across all stages of life.', 'avatar' => '', 'qualifications' => ['MBBS', 'FWACS'], 'yearsOfExperience' => 12, 'rating' => 5, 'reviews' => 0, 'slug' => 'dr-ogundele', 'languages' => ['English', 'Yoruba'], 'education' => [['degree' => 'Bachelor of Medicine, Bachelor of Surgery (MBBS)', 'institution' => 'College of Medicine', 'year' => '2008']], 'officeHours' => 'Mon - Sat: 9:00 AM - 4:00 PM', 'available' => true, 'testimonials' => []],
                ['id' => 3, 'name' => 'Dr. O. Adedayo', 'title' => 'Medical Officer', 'specialization' => 'General Medicine', 'department' => 'opd', 'bio' => 'Dedicated medical officer committed to quality patient care.', 'fullBio' => 'Dr. O. Adedayo is a dedicated medical officer committed to delivering quality, evidence-based healthcare to patients.', 'avatar' => '', 'qualifications' => ['MBBS', 'MPH'], 'yearsOfExperience' => 8, 'rating' => 5, 'reviews' => 0, 'slug' => 'dr-o-adedayo', 'languages' => ['English', 'Yoruba'], 'education' => [['degree' => 'Bachelor of Medicine, Bachelor of Surgery (MBBS)', 'institution' => 'College of Medicine', 'year' => '2012']], 'officeHours' => 'Mon - Fri: 8:00 AM - 5:00 PM', 'available' => true, 'testimonials' => []],
            ],
            'gallery' => [
                ['src' => '/images/equipment_images/lab_equipment.jpeg', 'label' => 'Lab Equipment', 'category' => 'equipment'],
                ['src' => '/images/equipment_images/lab_equipment2.jpeg', 'label' => 'Lab Equipment 2', 'category' => 'equipment'],
                ['src' => '/images/equipment_images/lab_equipment3.jpeg', 'label' => 'Lab Equipment 3', 'category' => 'equipment'],
                ['src' => '/images/equipment_images/lab_equipment4.jpeg', 'label' => 'Lab Equipment 4', 'category' => 'equipment'],
                ['src' => '/images/equipment_images/lab_equipment5.jpeg', 'label' => 'Lab Equipment 5', 'category' => 'equipment'],
                ['src' => '/images/equipment_images/chemistry_laboratory.jpeg', 'label' => 'Chemistry Laboratory', 'category' => 'equipment'],
                ['src' => '/images/equipment_images/pharmacy_shef.jpeg', 'label' => 'Pharmacy Shelf', 'category' => 'facility'],
                ['src' => '/images/equipment_images/Reception.jpeg', 'label' => 'Reception', 'category' => 'facility'],
                ['src' => '/images/surgical_lab.jpeg', 'label' => 'Surgical Lab', 'category' => 'equipment'],
                ['src' => '/images/ward.webp', 'label' => 'Ward', 'category' => 'facility'],
                ['src' => '/images/Nursing_on_duty.webp', 'label' => 'Nursing on Duty', 'category' => 'staff'],
                ['src' => '/images/one_of_our+wards.webp', 'label' => 'One of Our Wards', 'category' => 'facility'],
                ['src' => '/images/sectional_view.webp', 'label' => 'Sectional View', 'category' => 'facility'],
            ],
            'accreditations' => [
                'regulatoryAccreditations' => [
                    'National Health Insurance Authority (NHIA) - Reg No: OG/0258/P',
                    'Ogun State Ministry of Health - Licensed Medical Facility',
                    'Ogun State Health Insurance Agency (OGSHIA) - Accredited Provider',
                    'Medical Laboratory Science Council of Nigeria - Certified Lab',
                ],
                'certifications' => [
                    ['name' => 'NHIA Accredited', 'issuer' => 'National Health Insurance Authority', 'year' => '2024'],
                    ['name' => 'OGSHIA Accredited', 'issuer' => 'Ogun State Health Insurance Agency', 'year' => '2024'],
                    ['name' => 'Ministry of Health Registered', 'issuer' => 'Ogun State Ministry of Health', 'year' => '2024'],
                    ['name' => 'Medical Laboratory Certified', 'issuer' => 'Medical Laboratory Science Council of Nigeria', 'year' => '2024'],
                    ['name' => 'Pharmacy License', 'issuer' => 'Pharmacists Council of Nigeria', 'year' => '2024'],
                    ['name' => 'Infection Control Certified', 'issuer' => 'Nigeria Centre for Disease Control', 'year' => '2024'],
                ],
                'accreditationDetails' => [
                    ['title' => 'NHIA Accreditation', 'desc' => 'Our NHIA accreditation allows patients enrolled in the National Health Insurance Scheme to access quality healthcare with reduced out-of-pocket expenses.'],
                    ['title' => 'Ministry of Health License', 'desc' => 'We are fully licensed by the Ogun State Ministry of Health, complying with all state healthcare regulations and standards.'],
                    ['title' => 'OGSHIA Provider', 'desc' => 'As an OGSHIA-accredited provider, we serve enrollees of the Ogun State Health Insurance Agency with comprehensive care.'],
                ],
                'qualityAssurance' => [
                    ['title' => 'Patient Safety', 'desc' => 'Rigorous infection control protocols, regular staff training, and safety audits.'],
                    ['title' => 'Data Protection', 'desc' => 'Secure handling of patient records in compliance with data privacy regulations.'],
                    ['title' => 'Regulatory Compliance', 'desc' => 'Full compliance with all applicable healthcare regulations and standards.'],
                ],
                'homeCards' => [
                    ['title' => 'Ministry of Health Registered', 'desc' => 'Licensed and registered by the Ogun State Ministry of Health'],
                    ['title' => 'OGSHIA Accredited', 'desc' => 'Accredited by the Ogun State Health Insurance Agency for quality healthcare delivery'],
                ],
            ],
            'stats' => [
                'items' => [
                    ['value' => '500+', 'label' => 'Patients Served Monthly', 'icon' => 'Users'],
                    ['value' => '15+', 'label' => 'Years of Experience', 'icon' => 'Calendar'],
                    ['value' => '20+', 'label' => 'Expert Doctors', 'icon' => 'Award'],
                    ['value' => '98%', 'label' => 'Patient Satisfaction', 'icon' => 'Star'],
                ],
            ],
            'cta' => [
                'title' => 'Ready to Experience Exceptional Healthcare?',
                'subtitle' => 'Book an appointment today and discover why thousands of patients trust O & A Medical Centre for their healthcare needs.',
                'buttonText' => 'Book Appointment',
                'showPhone' => true,
            ],
            'navigation' => [
                ['name' => 'Home', 'path' => '/'],
                ['name' => 'Services', 'path' => '/services'],
                ['name' => 'Departments', 'path' => '/departments'],
                ['name' => 'Doctors', 'path' => '/doctors'],
                ['name' => 'Community', 'path' => '/community-services'],
                ['name' => 'Gallery', 'path' => '/gallery'],
                ['name' => 'About', 'path' => '/about'],
                ['name' => 'Accreditations', 'path' => '/accreditations'],
                ['name' => 'Blog', 'path' => '/blog'],
                ['name' => 'Contact', 'path' => '/contact'],
            ],
            'whyChooseUs' => [
                'heading' => 'Why O & A Medical Centre?',
                'description' => 'We are dedicated to providing exceptional healthcare that makes a difference in our community. Here\'s why patients trust us with their health.',
                'reasons' => [
                    ['title' => 'NHIS Accredited', 'description' => 'Recognized and verified by the National Health Insurance Scheme.', 'icon' => 'Shield'],
                    ['title' => '24/7 Emergency Care', 'description' => 'Round-the-clock emergency services with rapid response times.', 'icon' => 'Clock'],
                    ['title' => 'Compassionate Care', 'description' => 'Patient-centered approach with respect and dignity for all.', 'icon' => 'HeartHandshake'],
                    ['title' => 'Experienced Doctors', 'description' => 'Highly qualified specialists with years of expertise.', 'icon' => 'BadgeCheck'],
                    ['title' => '500+ Monthly Patients', 'description' => 'Trusted by thousands of patients every single month.', 'icon' => 'Users'],
                    ['title' => 'Modern Facilities', 'description' => 'State-of-the-art diagnostic and treatment equipment.', 'icon' => 'Stethoscope'],
                ],
            ],
            'breadcrumbs' => [
                'services' => ['title' => 'Our Comprehensive Services', 'subtitle' => 'From routine checkups to specialized treatments, we offer a full spectrum of healthcare services designed to meet your needs.'],
                'departments' => ['title' => 'Our Departments', 'subtitle' => 'Three specialized departments working together to provide comprehensive, coordinated care for every patient.'],
                'doctors' => ['title' => 'Meet Our Expert Medical Team', 'subtitle' => 'Our team of experienced, compassionate medical professionals is dedicated to providing you with the highest quality healthcare.'],
                'about' => ['title' => 'About O & A Medical Centre', 'subtitle' => 'A legacy of compassionate care, clinical excellence, and community service spanning over 15 years.'],
                'accreditations' => ['title' => 'Accreditations & Certifications', 'subtitle' => 'We maintain the highest standards of healthcare quality through rigorous certifications and regulatory compliance.'],
                'gallery' => ['title' => 'Our Gallery', 'subtitle' => 'Explore our facilities, equipment, and team'],
                'contact' => ['title' => 'Contact Us', 'subtitle' => 'We\'re here to help. Reach out for appointments, inquiries, or emergencies.'],
                'communityServices' => ['title' => 'Community Services', 'subtitle' => 'Giving back through health outreach, education, and compassionate service to our community'],
                'blog' => ['title' => 'Health Blog', 'subtitle' => 'Health tips, news, and insights from O & A Medical Centre.'],
                'privacy' => ['title' => 'Privacy Policy', 'subtitle' => 'How we collect, use, and safeguard your personal and medical information.'],
                'terms' => ['title' => 'Terms of Service', 'subtitle' => 'The terms and conditions governing use of our website and services.'],
            ],
            'privacyPolicy' => [
                'title' => 'Privacy Policy',
                'lastUpdated' => 'June 2026',
                'intro' => 'O&A Medical Centre is committed to protecting your privacy. This policy explains how we collect, use, and safeguard your personal and medical information.',
                'sections' => [
                    ['heading' => 'Information We Collect', 'content' => 'We collect information you provide directly to us, including:'],
                    ['heading' => 'How We Use Your Information', 'content' => 'Your information is used to provide medical care, schedule and manage appointments, process insurance claims, communicate about care, comply with legal requirements, and improve our services.'],
                    ['heading' => 'Information Sharing', 'content' => 'We do not sell, trade, or rent your personal information. We may share information only with your consent, with providers involved in your treatment, with insurers for claims, when required by law, or to protect safety.'],
                    ['heading' => 'Data Security', 'content' => 'We implement robust physical, electronic, and administrative safeguards to protect your information, including encrypted storage, access controls, and regular security audits.'],
                    ['heading' => 'Your Rights', 'content' => 'Under the Nigeria Data Protection Regulation (NDPR), you have the right to access your records, request corrections, request deletion, withdraw consent, and lodge complaints with the Nigeria Data Protection Commission.'],
                    ['heading' => 'Retention of Records', 'content' => 'We retain medical records for the period required by Nigerian law and professional guidelines, after which they are securely destroyed.'],
                    ['heading' => 'Contact', 'content' => 'For questions, requests, or complaints regarding your data privacy, please contact us via the details on our contact page.'],
                ],
            ],
            'termsOfService' => [
                'title' => 'Terms of Service',
                'lastUpdated' => 'June 2026',
                'intro' => 'Please read these terms carefully before using the O&A Medical Centre website and services.',
                'sections' => [
                    ['heading' => 'Acceptance of Terms', 'content' => 'By accessing this website, you agree to be bound by these terms of service and all applicable laws and regulations.'],
                    ['heading' => 'Use of Services', 'content' => 'Information on this website is provided for general health information purposes only and is not a substitute for professional medical advice, diagnosis, or treatment.'],
                    ['heading' => 'Appointments & Medical Care', 'content' => 'Appointments can be booked through our contact page or by phone. Medical services are provided subject to our clinical assessment and professional judgment.'],
                    ['heading' => 'Medical Disclaimer', 'content' => 'Always seek the advice of your physician or other qualified health provider with any questions regarding a medical condition. Never disregard professional medical advice because of something you have read on this website.'],
                    ['heading' => 'Intellectual Property', 'content' => 'All content on this website, including text, graphics, logos, and images, is the property of O&A Medical Centre and is protected by applicable copyright laws.'],
                    ['heading' => 'Limitation of Liability', 'content' => 'O&A Medical Centre shall not be liable for any damages arising from the use of, or inability to use, this website or its services.'],
                    ['heading' => 'Governing Law', 'content' => 'These terms are governed by the laws of the Federal Republic of Nigeria.'],
                    ['heading' => 'Contact', 'content' => 'For questions about these terms, please contact us via the details on our contact page.'],
                ],
            ],
        ];

        foreach ($defaults as $section => $content) {
            DB::table('site_contents')->updateOrInsert(
                ['section' => $section],
                [
                    'content' => json_encode($content, JSON_UNESCAPED_SLASHES),
                    'updated_at' => now(),
                ]
            );
        }
    }

    public function down(): void
    {
        $sections = ['services', 'departments', 'doctors', 'gallery', 'accreditations', 'stats', 'cta', 'navigation', 'whyChooseUs', 'breadcrumbs', 'privacyPolicy', 'termsOfService'];
        DB::table('site_contents')->whereIn('section', $sections)->delete();
    }
};