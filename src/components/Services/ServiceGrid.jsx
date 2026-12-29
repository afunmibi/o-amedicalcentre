import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Card from "../Common/Card";
import { useSiteContent } from "../../context/SiteContentContext";
import resolveIcon from "../../utils/iconMap";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function ServiceGrid({ limit }) {
  const { getServices } = useSiteContent();
  const allServices = getServices() || [];
  const [activeCategory, setActiveCategory] = useState("all");
  const [hoveredId, setHoveredId] = useState(null);

  const categories = [
    { id: "all", name: "All Services" },
    ...[...new Set(allServices.map((s) => s.category).filter(Boolean))].map((cat) => ({
      id: cat,
      name: cat.charAt(0).toUpperCase() + cat.slice(1),
    })),
  ];

  const filtered = allServices.filter(
    (s) => activeCategory === "all" || s.category === activeCategory
  );
  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section className="py-20 bg-light/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal mt-2 mb-4">
            Comprehensive Healthcare Services
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From routine checkups to specialized care, we offer a full range of medical services
            to meet your healthcare needs.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? "gradient-bg text-white shadow-lg shadow-primary/30"
                  : "bg-white text-charcoal/70 hover:text-primary border border-light-gray hover:border-primary/30"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          key={activeCategory}
        >
          <AnimatePresence mode="popLayout">
            {displayed.map((service) => {
              const Icon = service.icon && typeof service.icon !== "string" ? service.icon : resolveIcon(service.icon);
              return (
                <motion.div
                  key={service.id}
                  variants={cardVariants}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  onMouseEnter={() => setHoveredId(service.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <Card className="h-full flex flex-col group relative overflow-hidden">
                    <div
                      className={`absolute inset-0 gradient-bg opacity-0 transition-opacity duration-300 ${hoveredId === service.id ? "opacity-5" : ""}`}
                    />
                    <div className="relative">
                      <div className="w-14 h-14 rounded-2xl gradient-bg flex items-center justify-center mb-5 shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform duration-300">
                        <Icon size="28" className="text-white" />
                      </div>
                      <h3 className="text-lg font-display font-bold text-charcoal mb-3 group-hover:text-primary transition-colors">
                        {service.name}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1">
                        {service.description}
                      </p>
                      <Link
                        to="/services"
                        className="inline-flex items-center gap-2 text-primary font-medium text-sm group/link"
                      >
                        Learn More
                        <ArrowRight
                          size={16}
                          className="group-hover/link:translate-x-1 transition-transform"
                        />
                      </Link>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {limit && allServices.length > limit && (
          <div className="text-center mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-8 py-3 gradient-bg text-white rounded-xl font-semibold shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:scale-105 transition-all duration-300"
            >
              View All Services
              <ArrowRight size={20} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
