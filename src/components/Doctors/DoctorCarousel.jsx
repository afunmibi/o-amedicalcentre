import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, BadgeCheck, UserRound } from "lucide-react";
import { useSiteContent } from "../../context/SiteContentContext";
import resolveIcon from "../../utils/iconMap";
import Button from "../Common/Button";

export default function DoctorCarousel() {
  const { getDoctors } = useSiteContent();
  const visibleDoctors = getDoctors() || [];
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % Math.ceil(visibleDoctors.length / 3));
  }, [visibleDoctors.length]);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + Math.ceil(visibleDoctors.length / 3)) % Math.ceil(visibleDoctors.length / 3));
  }, [visibleDoctors.length]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [isPaused, next]);

  const slides = [];
  for (let i = 0; i < visibleDoctors.length; i += 3) {
    slides.push(visibleDoctors.slice(i, i + 3));
  }

  const variants = {
    enter: (d) => ({ x: d > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d) => ({ x: d > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <section className="py-20 bg-gradient-to-b from-light to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Our Team
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal mt-2 mb-4">
            Meet Our Expert Doctors
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our team of experienced, compassionate medical professionals is dedicated to providing
            you with the highest quality healthcare.
          </p>
        </div>

        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div>
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {slides[current]?.map((doctor, i) => {
                  const Icon = doctor.icon ? (typeof doctor.icon === "string" ? resolveIcon(doctor.icon) : doctor.icon) : UserRound;
                  return (
                    <motion.div
                      key={doctor.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-white rounded-2xl p-6 card-shadow hover:shadow-xl transition-all duration-300 group"
                    >
                      <div className="flex flex-col items-center text-center">
                        <div className="relative mb-4">
                          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center ring-4 ring-primary/10 group-hover:ring-primary/30 transition-all">
                            <Icon size={44} className="text-primary group-hover:scale-110 transition-transform duration-500" />
                          </div>
                          <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5">
                            <BadgeCheck size="18" className="text-primary" />
                          </div>
                        </div>
                        <h3 className="text-lg font-display font-bold text-charcoal">
                          {doctor.name}
                        </h3>
                        <p className="text-accent text-sm font-medium mb-1">{doctor.title}</p>
                        <p className="text-gray-500 text-sm mb-3">{doctor.specialization}</p>
                        <div className="flex items-center gap-1 mb-3">
                          <Star size="14" className="text-warm fill-warm" />
                          <span className="text-sm font-medium text-charcoal">{doctor.rating}</span>
                          <span className="text-sm text-gray-400">({doctor.reviews})</span>
                        </div>
                        <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">
                          {doctor.bio}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-charcoal hover:text-primary hover:shadow-xl transition-all hidden md:flex"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-charcoal hover:text-primary hover:shadow-xl transition-all hidden md:flex"
          >
            <ChevronRight size={24} />
          </button>

          <div className="flex justify-center gap-2 mt-8">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === current ? "bg-primary w-8" : "bg-light-gray hover:bg-primary/50"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-10">
          <Button variant="primary" to="/doctors">
            View All Doctors
          </Button>
        </div>
      </div>
    </section>
  );
}
