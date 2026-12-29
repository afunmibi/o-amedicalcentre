import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import Button from "../Common/Button";
import { CONTACT } from "../../utils/constants";
import { useSiteContent } from "../../context/SiteContentContext";

export default function CTASection() {
  const { getCTA } = useSiteContent();
  const cta = getCTA() || {};

  const title = cta.title || "Ready to Experience Exceptional Healthcare?";
  const subtitle = cta.subtitle || "Book an appointment today and discover why thousands of patients trust O & A Medical Centre for their healthcare needs.";
  const buttonText = cta.buttonText || "Book Appointment";
  const showPhone = cta.showPhone !== false;

  return (
    <section className="relative py-24 hero-gradient overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 to-charcoal/30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] lg:w-[800px] lg:h-[800px] bg-primary/10 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-display font-bold text-white leading-tight mb-6"
        >
          {title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-lg text-white/70 mb-10 max-w-2xl mx-auto"
        >
          {subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button variant="primary" size="lg" href={`tel:${CONTACT.phone}`}>
            <ArrowRight size={20} />
            {buttonText}
          </Button>
          {showPhone && (
            <Button variant="outline" size="lg" href={`tel:${CONTACT.phone}`}>
              <Phone size={20} />
              {CONTACT.phone}
            </Button>
          )}
        </motion.div>
      </div>
    </section>
  );
}
