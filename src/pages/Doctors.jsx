import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import BreadcrumbHero from "../components/Hero/BreadcrumbHero";
import DoctorCard from "../components/Doctors/DoctorCard";
import { useSiteContent } from "../context/SiteContentContext";

export default function Doctors() {
  const { getDoctors, getBreadcrumbs } = useSiteContent();
  const allDoctors = getDoctors() || [];
  const crumb = getBreadcrumbs().doctors || {};
  const [search, setSearch] = useState("");
  const [specialization, setSpecialization] = useState("All Specializations");

  const specializations = [
    "All Specializations",
    ...new Set(allDoctors.map((d) => d.specialization).filter(Boolean)),
  ];

  const filtered = allDoctors.filter((d) => {
    const matchesSearch = d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.specialization.toLowerCase().includes(search.toLowerCase());
    const matchesSpecialization = specialization === "All Specializations" || d.specialization === specialization;
    return matchesSearch && matchesSpecialization;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <BreadcrumbHero
        title={crumb.title || "Meet Our Expert Medical Team"}
        subtitle={crumb.subtitle || "Our team of experienced, compassionate medical professionals is dedicated to providing you with the highest quality healthcare."}
        breadcrumbs={[{ name: "Doctors" }]}
      />

      <section className="py-20 bg-light/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 mb-10">
            <div className="flex-1 relative">
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search doctors by name or specialization..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {specializations.map((spec) => (
                <button
                  key={spec}
                  onClick={() => setSpecialization(spec)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    specialization === spec
                      ? "gradient-bg text-white shadow-lg shadow-primary/30"
                      : "bg-white text-charcoal/70 border border-light-gray hover:border-primary/30"
                  }`}
                >
                  {spec}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No doctors found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((doctor, i) => (
                <DoctorCard key={doctor.id} doctor={doctor} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </motion.div>
  );
}
