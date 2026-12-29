import { motion } from "framer-motion";

export default function Card({
  children,
  className = "",
  hover = true,
  glass = false,
  padding = true,
  onClick,
}) {
  return (
    <motion.div
      className={`rounded-2xl transition-all duration-300 ${
        glass
          ? "glass card-shadow"
          : "bg-white card-shadow border border-light-gray/50"
      } ${padding ? "p-6" : ""} ${hover ? "hover:-translate-y-2 hover:border-primary/30" : ""} ${onClick ? "cursor-pointer" : ""} ${className}`}
      whileHover={hover ? { y: -8 } : undefined}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}
