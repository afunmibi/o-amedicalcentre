import { motion } from "framer-motion";
import BreadcrumbHero from "../components/Hero/BreadcrumbHero";
import ServiceGrid from "../components/Services/ServiceGrid";
import CTASection from "../components/Sections/CTASection";
import WhyChooseUs from "../components/Sections/WhyChooseUs";
import { useSiteContent } from "../context/SiteContentContext";

export default function Services() {
  const { getBreadcrumbs } = useSiteContent();
  const crumb = getBreadcrumbs().services || {};

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <BreadcrumbHero
        title={crumb.title || "Our Comprehensive Services"}
        subtitle={crumb.subtitle || "From routine checkups to specialized treatments, we offer a full spectrum of healthcare services designed to meet your needs."}
        breadcrumbs={[{ name: "Services" }]}
      />
      <ServiceGrid />
      <WhyChooseUs />
      <CTASection />
    </motion.div>
  );
}
