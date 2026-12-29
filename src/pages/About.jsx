import { motion } from "framer-motion";
import { Calendar, Award, Heart, Building2, Users } from "lucide-react";
import BreadcrumbHero from "../components/Hero/BreadcrumbHero";
import MissionVision from "../components/About/MissionVision";
import CTASection from "../components/Sections/CTASection";
import { useSiteContent } from "../context/SiteContentContext";
import resolveIcon from "../utils/iconMap";

const defaultTimeline = [
  { year: "2014", title: "Foundation", desc: "O&A Medical Centre was established with a mission to provide quality and affordable healthcare." },
  { year: "2015", title: "NHIS Accreditation", desc: "Received official accreditation from the National Health Insurance Scheme." },
  { year: "2018", title: "Expansion", desc: "Expanded facilities to accommodate growing patient needs and added new departments." },
  { year: "2021", title: "Modernization", desc: "Invested in state-of-the-art diagnostic equipment and digital health records." },
  { year: "2023", title: "Comprehensive Care", desc: "Launched full-service OPD, Gynaecology, and Obstetrics departments." },
  { year: "2024", title: "Community Leader", desc: "Recognized as a leading healthcare provider in Ogun State with 500+ monthly patients." },
];

export default function About() {
  const { getAbout, getBreadcrumbs } = useSiteContent();
  const crumb = getBreadcrumbs().about || {};
  const cmsAbout = getAbout();

  const timeline = cmsAbout?.timeline?.length ? cmsAbout.timeline : defaultTimeline;
  const achievements = cmsAbout?.achievements?.length
    ? cmsAbout.achievements
    : [
        { icon: Award, title: "Excellence in Healthcare Award", year: "2023" },
        { icon: Users, title: "500+ Monthly Patients", year: "2024" },
        { icon: Building2, title: "NHIS Accredited Facility", year: "2015" },
        { icon: Heart, title: "Community Health Champion", year: "2022" },
      ];

  const storyParagraphs = cmsAbout?.story?.length
    ? cmsAbout.story
    : [
        "O & A Medical Centre was established in 2014 with a simple but powerful mission: to bring quality, affordable healthcare to the people of Abeokuta and surrounding communities. We are a multi-specialty, international standard setting, qualitative, multi-disciplinary healthcare service provider.",
        "Located at HN D2, Asero Estate, Asero, Abeokuta, our facility has been established with the best of international, evidence-based, humanitarian, and patient-centred healthcare service approach, with a commitment to providing low or zero mortality rate healthcare services.",
        "Our team of dedicated doctors, nurses, and support staff work tirelessly to ensure every patient receives personalized, compassionate, and evidence-based care. We are proud to be NHIA and OGSHIA accredited, as well as registered with the Ogun State Ministry of Health.",
      ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <BreadcrumbHero
        title={crumb.title || "About O & A Medical Centre"}
        subtitle={crumb.subtitle || "A legacy of compassionate care, clinical excellence, and community service spanning over 15 years."}
        breadcrumbs={[{ name: "About" }]}
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-semibold text-sm tracking-wider uppercase">
                Our Story
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal mt-2 mb-6">
                A Commitment to <span className="gradient-text">Excellence</span> Since 2014
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                {storyParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-6 border border-primary/10 italic">
                  <p className="text-gray-700 text-base leading-relaxed">
                    &ldquo;{cmsAbout?.quote || "We appreciate all our clients, their relatives, and our Facebook friends for your patronage, love and support. We pray that the good Lord will uphold you."}&rdquo;
                  </p>
                  <p className="text-primary font-semibold text-sm mt-3 not-italic">&mdash; {cmsAbout?.quoteAuthor || "Management, O & A Medical Centre"}</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative flex items-center justify-center"
            >
              <div className="w-48 h-48 rounded-full gradient-bg flex items-center justify-center shadow-xl">
                <Heart size={80} className="text-white" />
              </div>
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 md:-translate-x-0 md:left-0 md:-translate-x-0 md:-left-6 bg-white rounded-2xl p-6 shadow-xl">
                <p className="text-3xl font-display font-bold gradient-text">15+</p>
                <p className="text-gray-600 text-sm">Years of Service</p>
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {achievements.map((a, i) => {
              const Icon = a.icon && typeof a.icon !== "string" ? a.icon : resolveIcon(a.icon);
              return (
                <motion.div
                  key={a.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center p-6 rounded-2xl bg-light/50"
                >
                  <Icon size={32} className="text-primary mx-auto mb-3" />
                  <p className="font-display font-bold text-charcoal text-sm">{a.title}</p>
                  <p className="text-xs text-primary mt-1">{a.year}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="mb-20">
            <div className="text-center mb-12">
              <span className="text-primary font-semibold text-sm tracking-wider uppercase">
                Our Journey
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal mt-2">
                Hospital Timeline
              </h2>
            </div>
            <div className="relative">
              <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-light-gray hidden md:block" />
              <div className="space-y-8">
                {timeline.map((item, i) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className={`relative flex flex-col md:flex-row items-start gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                  >
                    <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                      <div className="bg-white rounded-2xl p-6 card-shadow">
                        <span className="text-primary font-display font-bold text-lg">{item.year}</span>
                        <h3 className="text-lg font-display font-bold text-charcoal mt-1">{item.title}</h3>
                        <p className="text-gray-600 text-sm mt-2">{item.desc}</p>
                      </div>
                    </div>
                    <div className="hidden md:flex w-8 h-8 rounded-full gradient-bg items-center justify-center shrink-0 z-10">
                      <Calendar size={16} className="text-white" />
                    </div>
                    <div className="flex-1 hidden md:block" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <MissionVision />
      <CTASection />
    </motion.div>
  );
}
