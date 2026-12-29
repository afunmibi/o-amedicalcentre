import { motion } from "framer-motion";
import { useSiteContent } from "../../context/SiteContentContext";
import resolveIcon from "../../utils/iconMap";
import NHISBadge from "../Accreditation/NHISBadge";

const defaultHomeCards = [
  { icon: "Building2", title: "Ministry of Health Registered", desc: "Licensed and registered by the Ogun State Ministry of Health" },
  { icon: "Shield", title: "OGSHIA Accredited", desc: "Accredited by the Ogun State Health Insurance Agency for quality healthcare delivery" },
];

export default function AccreditationsSection() {
  const { getAccreditations } = useSiteContent();
  const acc = getAccreditations() || {};
  const homeCards = acc.homeCards?.length ? acc.homeCards : defaultHomeCards;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Accreditations
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal mt-2 mb-4">
            Recognized & Accredited
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our commitment to quality healthcare is backed by official accreditations and
            recognition from regulatory bodies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <NHISBadge />

          {homeCards.map((item, i) => {
            const Icon = item.icon && typeof item.icon !== "string" ? item.icon : resolveIcon(item.icon);
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-light/50 rounded-2xl p-8 border border-light-gray hover:border-primary/30 transition-all group"
              >
                <div className="w-14 h-14 rounded-2xl gradient-bg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Icon size="28" className="text-white" />
                </div>
                <h3 className="text-lg font-display font-bold text-charcoal mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
