import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { SEO } from "../utils/constants";
import { useSiteContent } from "../context/SiteContentContext";
import HeroSection from "../components/Hero/HeroSection";
import StatsSection from "../components/Sections/StatsSection";
import ServiceGrid from "../components/Services/ServiceGrid";
import WhyChooseUs from "../components/Sections/WhyChooseUs";
import DoctorCarousel from "../components/Doctors/DoctorCarousel";
import DepartmentCard from "../components/Departments/DepartmentCard";
import TestimonialCarousel from "../components/Testimonials/TestimonialCarousel";
import BlogSection from "../components/Sections/BlogSection";
import AccreditationsSection from "../components/Sections/AccreditationsSection";
import NewsSection from "../components/Sections/NewsSection";
import CTASection from "../components/Sections/CTASection";

export default function Home() {
  const { getSEO } = useSiteContent();
  const seo = getSEO();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Helmet>
        <title>{seo?.title || SEO.home.title}</title>
        <meta name="description" content={seo?.description || SEO.home.description} />
      </Helmet>
      <HeroSection />
      <StatsSection />
      <ServiceGrid limit={4} />
      <WhyChooseUs />
      <DoctorCarousel />
      <DepartmentCard />
      <TestimonialCarousel />
      <BlogSection />
      <AccreditationsSection />
      <NewsSection />
      <CTASection />
    </motion.div>
  );
}
