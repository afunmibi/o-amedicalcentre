import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import fallbackTestimonials from "../../data/testimonials";
import { useSiteContent } from "../../context/SiteContentContext";

function getInitials(name) {
  if (!name) return "PA";
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

function normalize(item) {
  return {
    patientName: item.name || item.patientName || "Anonymous",
    quote: item.text || item.quote || item.review || "",
    rating: Number(item.rating) || 5,
    department: item.department || "",
    avatar: item.avatar || "",
  };
}

export default function TestimonialCarousel() {
  const { getTestimonials } = useSiteContent();
  const items = useMemo(() => {
    const dynamic = getTestimonials();
    const source = dynamic && dynamic.length ? dynamic : fallbackTestimonials;
    return source.map(normalize);
  }, [getTestimonials]);

  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const index = items.length ? current % items.length : 0;

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % items.length);
  }, [items.length]);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [isPaused, next]);

  if (!items.length) return null;

  const t = items[index];

  const variants = {
    enter: (d) => ({ x: d > 0 ? 200 : -200, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d) => ({ x: d > 0 ? -200 : 200, opacity: 0 }),
  };

  return (
    <section className="py-20 bg-light/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal mt-2 mb-4">
            What Our Patients Say
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Hear from the thousands of patients who have entrusted us with their healthcare journey.
          </p>
        </div>

        <div
          className="relative bg-white rounded-3xl p-8 md:p-12 card-shadow"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <Quote size={48} className="absolute top-6 left-6 text-primary/5" />

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="text-center"
            >
              <div className="flex justify-center mb-6">
                {t.avatar ? (
                  <img
                    src={t.avatar}
                    alt={t.patientName}
                    className="w-20 h-20 rounded-full object-cover ring-4 ring-primary/10"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full gradient-bg flex items-center justify-center text-white text-2xl font-display font-bold ring-4 ring-primary/10">
                    {getInitials(t.patientName)}
                  </div>
                )}
              </div>

              <div className="flex justify-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={20}
                    className={star <= t.rating ? "text-warm fill-warm" : "text-light-gray"}
                  />
                ))}
              </div>

              <blockquote className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6 font-medium italic">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div>
                <h4 className="font-display font-bold text-charcoal text-lg">
                  {t.patientName}
                </h4>
                <span className="text-primary font-medium text-sm">{t.department}</span>
              </div>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-charcoal hover:text-primary transition-all hover:shadow-xl"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-charcoal hover:text-primary transition-all hover:shadow-xl"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-6">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > index ? 1 : -1); setCurrent(i); }}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                i === index ? "bg-primary w-8" : "bg-light-gray hover:bg-primary/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
