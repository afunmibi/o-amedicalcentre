import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, AlertCircle, X } from "lucide-react";

export default function Toast({ show, type = "success", message, onClose, duration = 4000 }) {
  if (!show) return null;
  setTimeout(() => onClose?.(), duration);
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg text-sm font-medium ${
          type === "success" ? "bg-success/10 text-success border border-success/20" : "bg-red-50 text-red-600 border border-red-200"
        }`}
      >
        {type === "success" ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
        {message}
        <button onClick={onClose} className="ml-2 hover:opacity-70"><X size={16} /></button>
      </motion.div>
    </AnimatePresence>
  );
}
