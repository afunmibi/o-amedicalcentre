import { motion } from "framer-motion";
import { Building2 } from "lucide-react";
import fallbackPartners from "../../data/partners";
import { useSiteContent } from "../../context/SiteContentContext";

export default function PartnershipsSection() {
  const { getPartners } = useSiteContent();
  const partners = getPartners() || fallbackPartners;
  return (
    <section className="py-20 bg-light/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Partners
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal mt-2 mb-4">
            Our HMO & Corporate Partners
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We are proud to be partnered with leading health insurance providers to make quality
            healthcare accessible to more people.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {partners.map((partner, i) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl p-6 border border-light-gray hover:border-primary/30 hover:shadow-lg transition-all duration-300 text-center group"
            >
              <div className="w-16 h-16 mx-auto mb-3 rounded-2xl gradient-bg flex items-center justify-center group-hover:scale-110 transition-transform overflow-hidden">
                {partner.logo ? (
                  <img src={partner.logo} alt={partner.name} className="w-full h-full object-cover" />
                ) : (
                  <Building2 size={28} className="text-white" />
                )}
              </div>
              <h3 className="font-display font-bold text-charcoal text-sm">{partner.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{partner.type || "Partner"}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
