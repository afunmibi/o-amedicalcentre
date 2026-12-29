import { motion } from "framer-motion";
import { CONTACT } from "../../utils/constants";

export default function LegalPage({ data, defaultTitle }) {
  const title = data?.title || defaultTitle;
  const lastUpdated = data?.lastUpdated || "June 2026";
  const intro = data?.intro || "";
  const sections = data?.sections?.length ? data.sections : [];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <section className="pt-32 pb-20 hero-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white">{title}</h1>
          <p className="text-white/70 mt-4">Last updated: {lastUpdated}</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose max-w-none text-gray-700 leading-relaxed space-y-6">
            <p className="text-lg font-medium text-charcoal">{intro}</p>

            {sections.map((s, i) => (
              <div key={i}>
                <h2 className="text-xl font-display font-bold text-charcoal mt-10 mb-3">
                  {s.heading}
                </h2>
                <p className="whitespace-pre-line">
                  {s.content}
                </p>
              </div>
            ))}

            <div className="bg-light/50 rounded-xl p-4 mt-2">
              <strong>O&A Medical Centre</strong><br />
              {CONTACT.address}<br />
              Phone: {CONTACT.phone} / {CONTACT.phone2}<br />
              Email: {CONTACT.email}
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}