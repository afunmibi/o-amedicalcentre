import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight, Phone } from "lucide-react";
import HeroAnimation from "./HeroAnimation";
import Button from "../Common/Button";
import { CONTACT } from "../../utils/constants";
import { useSiteContent } from "../../context/SiteContentContext";

const DEFAULT_BG_IMAGES = [
  "/images/caroysel/badge_carousel.jpeg",
  "/images/caroysel/compound_of_the_hospital.webp",
  "/images/caroysel/emergency_unit.webp",
  "/images/caroysel/front_of_the_hospital.webp",
  "/images/caroysel/Front_view.webp",
  "/images/caroysel/Front_view2.webp",
  "/images/caroysel/hospital_compound.webp",
  "/images/caroysel/Nursing_on_duty.webp",
  "/images/caroysel/one_of_our+wards.webp",
  "/images/caroysel/One_of_the_buildings.webp",
  "/images/caroysel/sectional_view.webp",
  "/images/caroysel/sign_post.webp",
  "/images/caroysel/surgical_lab.jpeg",
  "/images/caroysel/surgical_lab2.jpeg",
  "/images/caroysel/ward.webp",
];

const PLACEHOLDER_SLIDES = ["/images/hero-1.jpg", "/images/hero-2.jpg"];

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const fadeItem = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function HeroSection() {
  const { getHero } = useSiteContent();
  const hero = getHero();
  const fetchedSlides = Array.isArray(hero?.slides) ? hero.slides : [];
  const usesPlaceholders = fetchedSlides.some((s) => !s?.image || PLACEHOLDER_SLIDES.includes(s.image));
  const bgImages =
    fetchedSlides.length && !usesPlaceholders
      ? fetchedSlides.map((s) => s.image)
      : DEFAULT_BG_IMAGES;

  const [current, setCurrent] = useState(0);
  const index = bgImages.length ? current % bgImages.length : 0;

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % bgImages.length);
  }, [bgImages.length]);

  useEffect(() => {
    const timer = setInterval(next, 10000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative min-h-screen flex items-center hero-gradient overflow-hidden">
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            className="w-full h-full bg-contain bg-center bg-no-repeat bg-charcoal"
            style={{ backgroundImage: `url(${bgImages[index]})` }}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />
        </AnimatePresence>
      </div>
      <HeroAnimation />

      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/60 to-charcoal/40" />

      <div className="absolute bottom-32 right-8 flex flex-col gap-2 z-10">
        {bgImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              i === index ? "bg-white h-6" : "bg-white/40 hover:bg-white/60"
            }`}
          />
        ))}
      </div>

      <motion.div
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40 w-full"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-3xl">
          <motion.div variants={fadeItem} className="mb-4">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white/90 text-sm font-medium">
              <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
              NHIS Accredited | Ogun State Ministry of Health
            </span>
          </motion.div>

          <motion.h1
            variants={fadeItem}
            className="text-3xl sm:text-5xl lg:text-7xl xl:text-8xl font-display font-black leading-tight mb-2"
          >
            <span className="text-white">O&A</span>
            <span className="gradient-text"> Medical Centre</span>
          </motion.h1>

          <motion.p
            variants={fadeItem}
            className="text-lg sm:text-xl text-white/90 max-w-2xl mb-2 leading-relaxed"
          >
            <span className="italic text-primary font-medium">"With God all things are possible"</span>
          </motion.p>

          <motion.p
            variants={fadeItem}
            className="text-base sm:text-lg text-white/60 max-w-2xl mb-8 leading-relaxed"
          >
            {hero?.tagline ||
              "Excellence in Healthcare, Trusted by Thousands. Established in 2014. Providing compassionate, world-class medical services at Asero Estate, Abeokuta."}
          </motion.p>

          <motion.div
            variants={fadeItem}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button variant="primary" size="lg" to="/services">
              Learn More
              <ArrowRight size={20} />
            </Button>
            <Button variant="outline" size="lg" href={`tel:${CONTACT.phone}`}>
              <Phone size={20} />
              {CONTACT.phone}
            </Button>
          </motion.div>

          <motion.div
            variants={fadeItem}
            className="flex flex-wrap items-center gap-8 mt-12 pt-8 border-t border-white/10"
          >
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-12 h-12 rounded-full border-2 border-white bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm"
                >
                  {["FA", "SO", "TA", "EA"][i - 1]}
                </div>
              ))}
              <div className="w-12 h-12 rounded-full border-2 border-white bg-white/10 backdrop-blur-sm flex items-center justify-center text-white text-xs font-medium">
                +500
              </div>
            </div>
            <div className="text-white/60 text-sm">
              <span className="text-white font-semibold">500+</span> Happy patients
              <br />
              every month
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown size={28} className="text-white/50" />
      </motion.div>
    </section>
  );
}
