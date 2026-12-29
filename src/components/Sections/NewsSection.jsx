import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import fallbackNews from "../../data/news";
import { useSiteContent } from "../../context/SiteContentContext";

export default function NewsSection() {
  const { getNews } = useSiteContent();
  const news = getNews() || fallbackNews;

  if (!news.length) return null;

  return (
    <section className="py-20 bg-light/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Latest Updates
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal mt-2 mb-4">
            News & Updates
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Stay informed about the latest developments, health tips, and community initiatives
            at O & A Medical Centre.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {news.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 card-shadow hover:shadow-xl transition-all group cursor-pointer"
            >
              <span className="text-xs font-semibold text-primary bg-primary/5 px-3 py-1 rounded-full">
                {item.category}
              </span>
              <h3 className="text-lg font-display font-bold text-charcoal mt-3 mb-2 group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{item.excerpt}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400">{item.date}</span>
                <span className="inline-flex items-center gap-1 text-primary text-sm font-medium group/link">
                  Read More <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
