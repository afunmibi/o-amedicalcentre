import { motion } from "framer-motion";
import { Shield, CheckCircle, ExternalLink } from "lucide-react";
import { NHIS } from "../../utils/constants";

export default function NHISBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="bg-gradient-to-br from-light to-white rounded-2xl p-8 border border-primary/20 text-center relative overflow-hidden group cursor-pointer"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative">
        <div className="w-20 h-20 mx-auto mb-4 gradient-bg rounded-2xl flex items-center justify-center shadow-lg shadow-primary/30 animate-pulse-glow">
          <Shield size={40} className="text-white" />
        </div>
        <h3 className="text-xl font-display font-bold text-charcoal mb-2">
          NHIA Accredited
        </h3>
        <div className="flex items-center justify-center gap-2 text-success mb-3">
          <CheckCircle size={16} />
          <span className="text-sm font-medium">Verified & Active</span>
        </div>
        <p className="text-gray-500 text-sm mb-1">
          NHIA Reg No: {NHIS.nhiaRegNo}
        </p>
        <p className="text-gray-500 text-sm mb-1">
          Accredited by the National Health Insurance Authority
        </p>
        <p className="text-gray-400 text-xs">Valid from January 2024</p>
        <div className="mt-4 inline-flex items-center gap-1.5 text-primary text-sm font-medium hover:underline">
          Verify Status <ExternalLink size={14} />
        </div>
      </div>
    </motion.div>
  );
}
