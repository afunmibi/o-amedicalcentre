import { motion } from "framer-motion";
import resolveIcon from "../../utils/iconMap";

export default function FeatureHighlight({ features = [] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {features.map((feature, i) => {
        const Icon = feature.icon && typeof feature.icon !== "string" ? feature.icon : resolveIcon(feature.icon);
        return (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center p-6 rounded-2xl bg-white border border-light-gray hover:border-primary/30 hover:shadow-lg transition-all duration-300 group"
          >
            <div className="w-14 h-14 mx-auto mb-4 gradient-bg rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Icon size={28} className="text-white" />
            </div>
            <h3 className="text-lg font-display font-bold text-charcoal mb-2">{feature.title}</h3>
            <p className="text-gray-600 text-sm">{feature.description}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
