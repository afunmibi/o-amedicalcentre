import { Stethoscope, FlaskRoundIcon as Flask, Pill, Scan, Baby, Heart, Activity, Ambulance, Shield, Syringe, CalendarCheck, UserCheck } from "lucide-react";

const services = [
  {
    id: 1,
    name: "General Consultation (OPD)",
    description: "Comprehensive health assessment and treatment for all ages. Our experienced physicians provide thorough consultations.",
    icon: Stethoscope,
    category: "opd",
    price: "₦5,000",
    details: "Routine checkups, diagnosis and treatment of common illnesses, chronic disease management, health education and counseling.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80"
  },
  {
    id: 2,
    name: "Laboratory Services",
    description: "State-of-the-art diagnostic lab with accurate and timely results for all medical tests.",
    icon: Flask,
    category: "diagnostics",
    price: "₦2,000 - ₦15,000",
    details: "Blood tests, urine analysis, microbiology, histopathology, hormonal assays, and specialized diagnostic panels.",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=600&q=80"
  },
  {
    id: 3,
    name: "Pharmacy",
    description: "Well-stocked pharmacy with quality-assured medications at affordable prices.",
    icon: Pill,
    category: "pharmacy",
    price: "Varies by medication",
    details: "Prescription medications, over-the-counter drugs, health supplements, medication counseling, and home delivery.",
    image: "https://images.unsplash.com/photo-1585435557343-3b092031a831?w=600&q=80"
  },
  {
    id: 4,
    name: "Imaging & Ultrasound",
    description: "Modern imaging services including ultrasound scans and diagnostic imaging for accurate diagnosis.",
    icon: Scan,
    category: "diagnostics",
    price: "₦8,000 - ₦25,000",
    details: "Obstetric ultrasound, abdominal scans, pelvic scans, Doppler studies, and X-ray services.",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80"
  },
  {
    id: 5,
    name: "Antenatal Care",
    description: "Comprehensive prenatal care for expecting mothers, ensuring healthy pregnancy and safe delivery.",
    icon: Baby,
    category: "obstetrics",
    price: "₦3,000 / visit",
    details: "Regular checkups, ultrasound monitoring, nutritional guidance, prenatal vitamins, birth planning, and parent education.",
    image: "https://images.unsplash.com/photo-1516627145497-ae6968895b40?w=600&q=80"
  },
  {
    id: 6,
    name: "Postnatal Care",
    description: "Dedicated care for mothers and newborns after delivery, supporting recovery and early development.",
    icon: Heart,
    category: "obstetrics",
    price: "₦3,000 / visit",
    details: "Post-delivery recovery monitoring, breastfeeding support, newborn screening, immunization, and family planning advice.",
    image: "https://images.unsplash.com/photo-1544725121-be3bf52e2dc8?w=600&q=80"
  },
  {
    id: 7,
    name: "Gynaecological Services",
    description: "Specialized women's health services covering all stages of life with compassion and expertise.",
    icon: Activity,
    category: "gynaecology",
    price: "₦5,000 - ₦10,000",
    details: "Routine gynecological exams, contraceptive counseling, infertility assessment, STI screening, fibroid management, and cancer screening.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80"
  },
  {
    id: 8,
    name: "Emergency Services",
    description: "24/7 emergency care with rapid response, fully equipped to handle medical emergencies.",
    icon: Ambulance,
    category: "emergency",
    price: "Varies by case",
    details: "Accident and emergency care, resuscitation, stabilization, emergency surgery referral, and ambulance services.",
    image: "https://images.unsplash.com/photo-1587745416684-47953f16fdd1?w=600&q=80"
  },
  {
    id: 9,
    name: "Health Screening",
    description: "Comprehensive health screening packages for early detection and prevention of diseases.",
    icon: Shield,
    category: "preventive",
    price: "₦15,000 - ₦50,000",
    details: "Executive health check, annual physicals, cardiovascular screening, diabetes screening, cancer screening packages.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80"
  },
  {
    id: 10,
    name: "Immunization",
    description: "Complete vaccination services for children and adults following the national immunization schedule.",
    icon: Syringe,
    category: "preventive",
    price: "₦1,500 - ₦5,000",
    details: "Childhood vaccinations, adult boosters, travel vaccines, COVID-19 vaccination, and immunization record management.",
    image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=600&q=80"
  },
  {
    id: 11,
    name: "Maternity Packages",
    description: "Affordable and comprehensive maternity packages covering antenatal, delivery, and postnatal care.",
    icon: CalendarCheck,
    category: "obstetrics",
    price: "From ₦80,000",
    details: "Standard, premium, and deluxe maternity packages. Includes consultations, scans, delivery, and postnatal follow-up.",
    image: "https://images.unsplash.com/photo-1551884831-bbf3cdc6469e?w=600&q=80"
  },
  {
    id: 12,
    name: "Specialist Consultations",
    description: "Access to experienced specialists for complex medical conditions requiring expert care.",
    icon: UserCheck,
    category: "specialist",
    price: "₦5,000",
    details: "Referral to specialist physicians, second opinion services, multidisciplinary care coordination, and follow-up management.",
    image: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&q=80"
  }
];

export default services;
