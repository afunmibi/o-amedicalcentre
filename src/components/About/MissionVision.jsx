import { motion } from "framer-motion";
import { Target, Eye, Star } from "lucide-react";
import { useSiteContent } from "../../context/SiteContentContext";
import resolveIcon from "../../utils/iconMap";

const defaultValues = [
  { icon: "Heart", title: "Compassion", desc: "We treat every patient with empathy, respect, and genuine care." },
  { icon: "Shield", title: "Integrity", desc: "Right attitude to work, high value for human life, no room for negligence on duty." },
  { icon: "Award", title: "Excellence", desc: "Evidence-based best practices and the highest standards in every aspect of healthcare delivery." },
  { icon: "Lightbulb", title: "Innovation", desc: "We embrace modern medical practices and technology for better patient outcomes." },
];

export default function MissionVision() {
  const { getAbout } = useSiteContent();
  const cmsAbout = getAbout();

  const values = cmsAbout?.coreValues?.length ? cmsAbout.coreValues : defaultValues;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-light to-white rounded-3xl p-8 md:p-10 border border-primary/10"
          >
            <div className="w-12 h-12 gradient-bg rounded-2xl flex items-center justify-center mb-6">
              <Target size={24} className="text-white" />
            </div>
            <h3 className="text-2xl font-display font-bold text-charcoal mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              {cmsAbout?.mission || "To deliver the very best healthcare in a safe, serene and compassionate environment, and to advance care through innovative integrated clinical practice and education."}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-light to-white rounded-3xl p-8 md:p-10 border border-primary/10"
          >
            <div className="w-12 h-12 gradient-bg rounded-2xl flex items-center justify-center mb-6">
              <Eye size={24} className="text-white" />
            </div>
            <h3 className="text-2xl font-display font-bold text-charcoal mb-4">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              {cmsAbout?.vision || "To be a leader in the healthcare industry by providing qualitative services with zero mortality due to preventable causes."}
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl p-8 md:p-10 border border-primary/10 text-center mb-16"
        >
          <div className="w-12 h-12 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Star size={24} className="text-white" />
          </div>
          <h3 className="text-2xl font-display font-bold text-charcoal mb-3">Our Primary Value</h3>
          <p className="text-xl text-primary font-display font-bold italic">
            &ldquo;The need of the patient comes first.&rdquo;
          </p>
        </motion.div>

        <div className="text-center mb-10">
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Core Values
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal mt-2">
            What Guides Us
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => {
            const Icon = v.icon && typeof v.icon !== "string" ? v.icon : resolveIcon(v.icon);
            return (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-2xl bg-light/50 hover:bg-light transition-colors"
              >
                <div className="w-14 h-14 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon size={28} className="text-white" />
                </div>
                <h3 className="text-lg font-display font-bold text-charcoal mb-2">{v.title}</h3>
                <p className="text-gray-600 text-sm">{v.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
