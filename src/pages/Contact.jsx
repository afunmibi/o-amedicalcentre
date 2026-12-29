import { motion } from "framer-motion";
import BreadcrumbHero from "../components/Hero/BreadcrumbHero";
import ContactSection from "../components/Contact/ContactSection";
import LocationMap from "../components/Contact/LocationMap";
import HoursSection from "../components/Contact/HoursSection";
import { useSiteContent } from "../context/SiteContentContext";

export default function Contact() {
  const { getBreadcrumbs } = useSiteContent();
  const crumb = getBreadcrumbs().contact || {};

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <BreadcrumbHero
        title={crumb.title || "Contact Us"}
        subtitle={crumb.subtitle || "We're here to help. Reach out for appointments, inquiries, or emergencies."}
        breadcrumbs={[{ name: "Contact" }]}
      />

      <ContactSection />
      <LocationMap />
      
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <HoursSection />
        </div>
      </section>
    </motion.div>
  );
}
