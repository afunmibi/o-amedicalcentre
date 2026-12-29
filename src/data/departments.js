import { Stethoscope, Heart, Baby, Microscope, Scan, Bone, Ear, Activity, Pill, Brain, Zap, BabyIcon } from "lucide-react";

const departments = [
  {
    id: "opd",
    name: "Outpatient Department (OPD)",
    shortName: "OPD",
    icon: Stethoscope,
    description: "Our Outpatient Department is the first point of contact for patients seeking medical care. We provide comprehensive primary healthcare services including general consultations, health screenings, and management of chronic conditions.",
    fullDescription: "The Outpatient Department at O&A Medical Centre serves as the primary care hub for our community. Staffed by experienced general practitioners, nurses, and support staff, our OPD is equipped to handle a wide range of medical concerns. From routine checkups to the management of chronic diseases such as hypertension and diabetes, we provide comprehensive, patient-centered care.",
    image: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&q=80",
    services: [
      "General medical consultations",
      "Chronic disease management (hypertension, diabetes, asthma)",
      "Health screenings and checkups",
      "Minor procedures and wound care",
      "Immunizations for adults and children",
      "Referral coordination to specialists",
      "Health education and counseling",
      "Prescription and medication management"
    ],
    doctors: [3, 5, 6],
    operatingHours: "24/7 Services",
    emergencyHours: "24/7 Emergency Services Available",
    flow: [
      "Arrival & Registration at the front desk",
      "Vital signs check by nursing staff",
      "Consultation with a physician",
      "Diagnostic tests (if needed) at our lab/imaging center",
      "Pharmacy for prescription medications",
      "Follow-up appointment scheduling"
    ],
    slug: "outpatient-department"
  },
  {
    id: "obs-gynae",
    name: "O&G",
    shortName: "O&G",
    icon: Heart,
    description: "Our O&G department provides comprehensive women's health services including maternity care, from antenatal booking through delivery and postnatal support.",
    fullDescription: "Our team of dedicated specialists offers comprehensive women's health services including routine pelvic exams, antenatal care, delivery services, contraceptive counseling, and management of fibroids, endometriosis, and high-risk pregnancies.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80",
    services: [
      "Antenatal booking and regular monitoring",
      "Normal delivery and cesarean section",
      "Routine gynecological examinations",
      "Contraceptive counseling and family planning",
      "Infertility assessment and treatment",
      "Fibroid management (medical and surgical)",
      "Cancer screening (Pap smear, HPV testing)",
      "Postnatal care and breastfeeding support"
    ],
    doctors: [1, 2, 4],
    operatingHours: "24/7 Maternity Services",
    emergencyHours: "24/7 Emergency Obstetric Care",
    flow: [
      "Appointment booking (walk-ins also welcome)",
      "Registration and history taking",
      "Consultation with specialist",
      "Diagnostic investigations (ultrasound, lab tests)",
      "Treatment plan discussion",
      "Follow-up and monitoring"
    ],
    slug: "obs-gynae"
  },
  {
    id: "paediatrics",
    name: "Paediatrics",
    shortName: "Paediatrics",
    icon: BabyIcon,
    description: "Our Paediatrics department provides comprehensive healthcare for infants, children, and adolescents in a child-friendly environment.",
    fullDescription: "The Paediatrics department at O&A Medical Centre is dedicated to the health and well-being of children from birth through adolescence. Our paediatricians provide preventive care, diagnosis, and treatment for a wide range of childhood illnesses and developmental conditions.",
    image: "https://images.unsplash.com/photo-1516627145497-ae6968895b40?w=800&q=80",
    services: [
      "Well-child checkups and immunizations",
      "Management of childhood illnesses",
      "Growth and development monitoring",
      "Newborn care",
      "Nutritional counseling",
      "Asthma and allergy management",
      "Adolescent health services"
    ],
    doctors: [],
    operatingHours: "24/7 Services",
    emergencyHours: "24/7 Emergency Paediatric Care",
    flow: [
      "Appointment booking",
      "Registration and vital signs",
      "Consultation with paediatrician",
      "Diagnostic tests (if needed)",
      "Treatment plan",
      "Follow-up scheduling"
    ],
    slug: "paediatrics"
  },
  {
    id: "cardiology",
    name: "Cardiology",
    shortName: "Cardiology",
    icon: Activity,
    description: "Our Cardiology department provides expert diagnosis and management of heart conditions and cardiovascular diseases.",
    fullDescription: "The Cardiology department at O&A Medical Centre offers comprehensive cardiac care including diagnostic testing, medical management, and preventive cardiology services.",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80",
    services: [
      "Cardiac consultations",
      "ECG and stress testing",
      "Echocardiography",
      "Hypertension management",
      "Heart failure management",
      "Preventive cardiology"
    ],
    doctors: [],
    operatingHours: "By Appointment",
    emergencyHours: "24/7 Cardiac Emergency Care",
    flow: [
      "Appointment booking",
      "Registration and history taking",
      "Cardiac evaluation and testing",
      "Treatment plan discussion",
      "Follow-up monitoring"
    ],
    slug: "cardiology"
  },
  {
    id: "ent",
    name: "Ear, Nose & Throat (ENT)",
    shortName: "ENT",
    icon: Ear,
    description: "Our ENT department specializes in diagnosis and treatment of conditions affecting the ears, nose, throat, head, and neck.",
    fullDescription: "The ENT department at O&A Medical Centre provides expert care for a wide range of conditions affecting the ear, nose, throat, and related structures of the head and neck.",
    image: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&q=80",
    services: [
      "Ear infections and hearing assessment",
      "Sinusitis and nasal disorders",
      "Tonsil and adenoid conditions",
      "Thyroid and neck masses",
      "Voice and swallowing disorders",
      "Allergy testing and management"
    ],
    doctors: [],
    operatingHours: "By Appointment",
    emergencyHours: "24/7 Emergency ENT Care",
    flow: [
      "Appointment booking",
      "Registration and history taking",
      "ENT examination and diagnosis",
      "Treatment plan",
      "Follow-up"
    ],
    slug: "ent"
  },
  {
    id: "orthopaedics",
    name: "Orthopaedics",
    shortName: "Orthopaedics",
    icon: Bone,
    description: "Our Orthopaedics department provides expert care for musculoskeletal conditions including bones, joints, ligaments, tendons, and muscles.",
    fullDescription: "The Orthopaedics department at O&A Medical Centre offers comprehensive diagnosis and treatment for a wide range of musculoskeletal conditions, from fractures and sports injuries to chronic joint problems.",
    image: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&q=80",
    services: [
      "Fracture management and casting",
      "Joint pain assessment and treatment",
      "Sports injury management",
      "Arthritis care",
      "Back and neck pain treatment",
      "Rehabilitation and physiotherapy"
    ],
    doctors: [],
    operatingHours: "By Appointment",
    emergencyHours: "24/7 Orthopaedic Emergency Care",
    flow: [
      "Appointment booking",
      "Registration and assessment",
      "X-ray and diagnostic imaging",
      "Consultation with orthopaedic specialist",
      "Treatment plan",
      "Follow-up and rehabilitation"
    ],
    slug: "orthopaedics"
  },
  {
    id: "neurology",
    name: "Neurology",
    shortName: "Neurology",
    icon: Brain,
    description: "Our Neurology department specializes in diagnosis and treatment of disorders affecting the brain, spinal cord, and nervous system.",
    fullDescription: "The Neurology department at O&A Medical Centre provides expert care for patients with neurological conditions, offering comprehensive diagnostic services and treatment plans.",
    image: "https://images.unsplash.com/photo-1559757147-5c350d5d9c1b?w=800&q=80",
    services: [
      "Neurological consultations",
      "Headache and migraine management",
      "Stroke prevention and care",
      "Epilepsy management",
      "Neuropathy assessment",
      "Memory and cognitive disorders"
    ],
    doctors: [],
    operatingHours: "By Appointment",
    emergencyHours: "24/7 Neurological Emergency Care",
    flow: [
      "Appointment booking",
      "Registration and history taking",
      "Neurological examination",
      "Diagnostic testing (if needed)",
      "Treatment plan discussion",
      "Follow-up monitoring"
    ],
    slug: "neurology"
  },
  {
    id: "dentistry",
    name: "Dentistry",
    shortName: "Dentistry",
    icon: Zap,
    description: "Our Dentistry department provides comprehensive oral healthcare services including preventive, restorative, and cosmetic dentistry.",
    fullDescription: "The Dentistry department at O&A Medical Centre offers a full range of dental services to help patients maintain healthy smiles. From routine cleanings to complex restorative procedures.",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80",
    services: [
      "Dental checkups and cleanings",
      "Fillings and restorations",
      "Tooth extractions",
      "Root canal treatment",
      "Gum disease management",
      "Pediatric dentistry"
    ],
    doctors: [],
    operatingHours: "By Appointment",
    emergencyHours: "24/7 Dental Emergency Care",
    flow: [
      "Appointment booking",
      "Registration and history taking",
      "Dental examination and X-rays",
      "Treatment plan discussion",
      "Procedure or treatment",
      "Follow-up"
    ],
    slug: "dentistry"
  },
  {
    id: "endocrinology",
    name: "Endocrinology",
    shortName: "Endocrinology",
    icon: Activity,
    description: "Our Endocrinology department specializes in diagnosis and treatment of hormonal and metabolic disorders.",
    fullDescription: "The Endocrinology department at O&A Medical Centre provides comprehensive care for patients with diabetes, thyroid disorders, and other hormonal conditions.",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80",
    services: [
      "Diabetes management and education",
      "Thyroid disorder diagnosis and treatment",
      "Hormonal imbalance assessment",
      "Metabolic disorder management",
      "Weight management",
      "Osteoporosis care"
    ],
    doctors: [],
    operatingHours: "By Appointment",
    emergencyHours: "24/7 Emergency Care",
    flow: [
      "Appointment booking",
      "Registration and history taking",
      "Laboratory testing",
      "Consultation with endocrinologist",
      "Treatment plan",
      "Follow-up monitoring"
    ],
    slug: "endocrinology"
  },
  {
    id: "pharmacology",
    name: "Pharmacology",
    shortName: "Pharmacy",
    icon: Pill,
    description: "Our Pharmacology department ensures safe and effective medication management for all patients.",
    fullDescription: "The Pharmacology department at O&A Medical Centre provides comprehensive pharmaceutical services including medication dispensing, drug information, and medication therapy management.",
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&q=80",
    services: [
      "Prescription dispensing",
      "Medication counseling",
      "Drug interaction checking",
      "Chronic medication management",
      "Immunizations",
      "Health screenings"
    ],
    doctors: [],
    operatingHours: "24/7 Pharmacy Services",
    emergencyHours: "24/7 Emergency Pharmacy",
    flow: [
      "Prescription from doctor",
      "Pharmacy verification",
      "Medication dispensing",
      "Patient counseling",
      "Follow-up"
    ],
    slug: "pharmacology"
  },
  {
    id: "laboratory",
    name: "Laboratory",
    shortName: "Lab",
    icon: Microscope,
    description: "Our Laboratory department provides accurate and timely diagnostic testing services to support patient care.",
    fullDescription: "The Laboratory at O&A Medical Centre is equipped with modern diagnostic equipment and staffed by experienced medical laboratory scientists. We offer a comprehensive range of clinical tests.",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&q=80",
    services: [
      "Blood tests and chemistry panels",
      "Complete blood count",
      "Urinalysis",
      "Microbiology and culture tests",
      "Hormonal assays",
      "Rapid diagnostic tests"
    ],
    doctors: [],
    operatingHours: "24/7 Laboratory Services",
    emergencyHours: "24/7 Emergency Lab Services",
    flow: [
      "Doctor's request",
      "Sample collection",
      "Laboratory analysis",
      "Result verification",
      "Result delivery to doctor"
    ],
    slug: "laboratory"
  },
  {
    id: "radiology",
    name: "Radiology",
    shortName: "Radiology",
    icon: Scan,
    description: "Our Radiology department offers advanced medical imaging services for accurate diagnosis.",
    fullDescription: "The Radiology department at O&A Medical Centre provides state-of-the-art imaging services including X-ray, ultrasound, and other diagnostic imaging modalities to support accurate diagnosis and treatment planning.",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&q=80",
    services: [
      "X-ray imaging",
      "Obstetric and gynecological ultrasound",
      "Abdominal ultrasound",
      "Soft tissue imaging",
      "Chest imaging",
      "Bone and joint imaging"
    ],
    doctors: [],
    operatingHours: "24/7 Radiology Services",
    emergencyHours: "24/7 Emergency Radiology",
    flow: [
      "Doctor's request",
      "Appointment scheduling",
      "Imaging procedure",
      "Radiologist interpretation",
      "Report delivery to doctor"
    ],
    slug: "radiology"
  }
];

export default departments;
