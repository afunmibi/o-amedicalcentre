const blogPosts = [
  {
    id: 1,
    slug: "understanding-antenatal-care-importance",
    title: "Understanding Antenatal Care: Why Regular Checkups Matter",
    excerpt: "Regular antenatal care is crucial for monitoring the health of both mother and baby throughout pregnancy. Learn what to expect during your visits.",
    content: `Antenatal care is the care you receive from healthcare professionals during your pregnancy. It's an essential part of ensuring a healthy pregnancy and a safe delivery.

At O & A Medical Centre, we provide comprehensive antenatal care services designed to monitor your health and your baby's development throughout your pregnancy journey.

Why is antenatal care important? Regular checkups allow your healthcare provider to detect and manage any potential complications early, monitor your baby's growth and development, provide essential screenings and tests, offer guidance on nutrition and exercise, and prepare you for labor and delivery.

Our antenatal care package includes regular blood pressure monitoring, urine tests, ultrasound scans, blood tests to check for anemia and infections, weight monitoring, and fetal heartbeat monitoring.

We recommend scheduling your first antenatal visit as soon as you know you're pregnant, with regular follow-up appointments throughout your pregnancy.`,
    author: "Dr. Adebayo Ogunlesi",
    authorRole: "Consultant Obstetrician & Gynecologist",
    category: "Maternal Health",
    image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=800&q=85",
    date: "2025-12-15",
    readTime: "5 min read",
    tags: ["antenatal", "pregnancy", "maternal health", "checkups"]
  },
  {
    id: 2,
    slug: "immunization-schedule-children-nigeria",
    title: "Complete Immunization Schedule for Children in Nigeria",
    excerpt: "Stay on track with your child's immunizations. Here's a comprehensive guide to the recommended vaccination schedule in Nigeria.",
    content: `Immunization is one of the most effective ways to protect your child from preventable diseases. The Nigerian government recommends a specific vaccination schedule to ensure children receive protection at the right ages.

At O & A Medical Centre, we follow the National Primary Health Care Development Agency (NPHCDA) guidelines for childhood immunizations.

The recommended schedule includes: BCG at birth, Oral Polio Vaccine at birth and multiple boosters, Pentavalent vaccine at 6, 10, and 14 weeks, Pneumococcal vaccine at 6 and 10 weeks with a booster, Rotavirus vaccine at 6 and 10 weeks, Measles vaccine at 9 months, and Yellow Fever vaccine at 9 months.

It's important to keep a record of all vaccinations and bring it to each appointment. Missing or delaying vaccines can leave your child vulnerable to serious diseases.`,
    author: "Nurse Grace Okonkwo",
    authorRole: "Head of Nursing",
    category: "Child Health",
    image: "https://images.unsplash.com/photo-1585435557343-3b092031a831?w=800&q=85",
    date: "2025-11-28",
    readTime: "6 min read",
    tags: ["immunization", "children", "vaccination", "pediatrics"]
  },
  {
    id: 3,
    slug: "managing-hypertension-lifestyle-tips",
    title: "Managing Hypertension: Simple Lifestyle Changes That Work",
    excerpt: "Hypertension affects millions of Nigerians. Discover practical lifestyle modifications that can help you manage your blood pressure effectively.",
    content: `Hypertension, or high blood pressure, is often called the "silent killer" because it frequently has no symptoms. Yet it significantly increases the risk of heart disease, stroke, and kidney problems.

Regular blood pressure monitoring is essential. At O & A Medical Centre, we recommend adults check their blood pressure at least once a year, and more frequently if you have risk factors.

Key lifestyle changes that can help manage hypertension include reducing salt intake, maintaining a healthy weight, regular physical activity (at least 30 minutes daily), limiting alcohol consumption, quitting smoking, managing stress through relaxation techniques, and eating a diet rich in fruits, vegetables, and whole grains.

Medication prescribed by your doctor should be taken consistently, even when you feel well. Never adjust or stop medication without consulting your healthcare provider.`,
    author: "Dr. Femi Adeyemi",
    authorRole: "General Practitioner",
    category: "General Health",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=85",
    date: "2025-11-10",
    readTime: "4 min read",
    tags: ["hypertension", "blood pressure", "lifestyle", "heart health"]
  },
  {
    id: 4,
    slug: "family-planning-options-available",
    title: "Family Planning: Understanding Your Options",
    excerpt: "Making informed decisions about family planning is important for your reproductive health. Explore the various contraceptive methods available.",
    content: `Family planning allows individuals and couples to decide when and how many children to have. At O & A Medical Centre, we offer counseling and a range of contraceptive options to suit your needs.

Available methods include oral contraceptive pills, injectable contraceptives, intrauterine devices (IUDs), implants, condoms (male and female), fertility awareness methods, and permanent methods like sterilization.

Our healthcare providers can help you choose the method that best suits your health status, lifestyle, and family goals. We provide comprehensive counseling on the benefits, side effects, and effectiveness of each method.

Family planning services are confidential and available to all individuals of reproductive age, regardless of marital status.`,
    author: "Dr. Funmi Lawson",
    authorRole: "Consultant Gynecologist",
    category: "Maternal Health",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=85",
    date: "2025-10-22",
    readTime: "5 min read",
    tags: ["family planning", "contraception", "reproductive health", "counseling"]
  },
  {
    id: 5,
    slug: "nhis-benefits-enrollment-guide",
    title: "NHIS Benefits: A Complete Guide to Enrollment and Coverage",
    excerpt: "Understanding the National Health Insurance Scheme can help you access quality healthcare at reduced costs. Here's everything you need to know.",
    content: `The National Health Insurance Scheme (NHIS) was established to provide affordable healthcare to Nigerians. As an NHIS-accredited facility, O & A Medical Centre accepts NHIS enrollees for a wide range of services.

NHIS enrollment can be done through your employer (formal sector) or through community-based programs (informal sector). Beneficiaries are entitled to outpatient care, inpatient care, maternity services, pharmaceutical services, diagnostic tests, and emergency care.

To access NHIS services at our facility, bring your valid NHIS ID card to each visit. Our staff will assist you with the registration and claims process.

We encourage all eligible individuals to enroll in NHIS for financial protection against the cost of healthcare.`,
    author: "O & A Medical Centre Team",
    authorRole: "Administration",
    category: "Health Insurance",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=85",
    date: "2025-10-05",
    readTime: "7 min read",
    tags: ["NHIS", "health insurance", "enrollment", "coverage"]
  },
  {
    id: 6,
    slug: "signs-labor-when-go-hospital",
    title: "Signs of Labor: When to Go to the Hospital",
    excerpt: "Recognizing the signs of labor can help reduce anxiety and ensure you arrive at the hospital at the right time. Know what to look for.",
    content: `As your due date approaches, knowing the signs of labor will help you feel more prepared and confident. Every labor is unique, but there are common signs to watch for.

Key signs include regular and increasingly strong contractions, lower back pain or pressure, your water breaking (rupture of membranes), bloody show (mucus plug discharge), and the baby "dropping" lower into the pelvis.

When you experience regular contractions (every 5 minutes for at least an hour), your water breaks, or you have heavy bleeding, it's time to head to O & A Medical Centre immediately.

Our maternity team is available 24/7 to provide emergency obstetric care. Don't hesitate to call us.`,
    author: "Dr. Adebayo Ogunlesi",
    authorRole: "Consultant Obstetrician & Gynecologist",
    category: "Maternal Health",
    image: "https://images.unsplash.com/photo-1559757147-5c350d5d9c1b?w=800&q=85",
    date: "2025-09-18",
    readTime: "4 min read",
    tags: ["labor", "pregnancy", "delivery", "emergency"]
  },
  {
    id: 7,
    slug: "malaria-prevention-strategies",
    title: "Malaria Prevention: Effective Strategies for Your Family",
    excerpt: "Malaria remains a major health concern in Nigeria. Learn about the most effective prevention strategies to protect your family.",
    content: `Malaria is a preventable and treatable disease that continues to affect millions of Nigerians. At O & A Medical Centre, we emphasize prevention as the first line of defense.

Effective prevention strategies include sleeping under insecticide-treated bed nets (ITNs), using indoor residual spraying, applying mosquito repellents, wearing protective clothing, especially during evening hours, installing window screens and door nets, and eliminating standing water where mosquitoes breed.

For pregnant women, intermittent preventive treatment (IPTp) is recommended during antenatal visits. Children under five are particularly vulnerable and should be protected with bed nets and prompt treatment of fevers.

If you experience symptoms like fever, chills, headache, or body aches, visit our facility immediately for prompt diagnosis and treatment.`,
    author: "Dr. Emeka Nwosu",
    authorRole: "Medical Officer",
    category: "General Health",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=85",
    date: "2025-08-30",
    readTime: "5 min read",
    tags: ["malaria", "prevention", "mosquito", "family health"]
  },
  {
    id: 8,
    slug: "importance-regular-medical-checkups",
    title: "Why Regular Medical Checkups Are Essential for Everyone",
    excerpt: "Annual medical checkups can detect health issues early when they're most treatable. Here's why you should make them a priority.",
    content: `Regular medical checkups are a cornerstone of preventive healthcare. They allow your healthcare provider to assess your overall health status and identify potential issues before they become serious.

At O & A Medical Centre, we recommend annual checkups for adults, which typically include blood pressure measurement, blood glucose screening, cholesterol profile, body mass index calculation, vision and hearing screening, and immunization reviews.

For women, additional screenings may include pap smears and breast examinations. For men, prostate health assessments may be recommended based on age and risk factors.

Children should have regular well-child visits to monitor growth and development, receive immunizations, and address any health concerns.

Investing in regular checkups is investing in your long-term health and well-being.`,
    author: "Dr. Femi Adeyemi",
    authorRole: "General Practitioner",
    category: "General Health",
    image: "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=800&q=85",
    date: "2025-08-12",
    readTime: "4 min read",
    tags: ["checkups", "preventive care", "health screening", "wellness"]
  }
];

export const blogCategories = [
  "Maternal Health",
  "Child Health",
  "General Health",
  "Health Insurance"
];

export default blogPosts;
