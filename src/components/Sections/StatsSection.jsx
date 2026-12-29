import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useSiteContent } from "../../context/SiteContentContext";
import resolveIcon from "../../utils/iconMap";

const defaultStats = [
  { icon: "Users", value: "500+", label: "Patients Served Monthly" },
  { icon: "Calendar", value: "10+", label: "Years of Experience" },
  { icon: "Award", value: "10+", label: "Expert Doctors" },
  { icon: "Star", value: "98%", label: "Patient Satisfaction" },
];

function Counter({ target, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const numTarget = parseInt(target);
          const duration = 2000;
          const steps = 30;
          const increment = numTarget / steps;
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= numTarget) {
              setCount(numTarget);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-display font-bold gradient-text">
      {count}{suffix}
    </span>
  );
}

export default function StatsSection() {
  const { getStats } = useSiteContent();
  const stats = getStats()?.items?.length ? getStats().items : defaultStats;

  return (
    <section className="py-20 bg-light/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon && typeof stat.icon !== "string" ? stat.icon : resolveIcon(stat.icon);
            const value = String(stat.value ?? "");
            const isPercent = value.includes("%");
            const hasPlus = value.includes("+");
            const cleanValue = value.replace(/[+%]/g, "");

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 gradient-bg rounded-2xl flex items-center justify-center">
                  <Icon size="32" className="text-white" />
                </div>
                <Counter target={cleanValue} suffix={isPercent ? "%" : hasPlus ? "+" : ""} />
                <p className="text-gray-600 font-medium mt-2">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
