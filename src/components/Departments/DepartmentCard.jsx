import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Card from "../Common/Card";
import { useSiteContent } from "../../context/SiteContentContext";

const primaryDepartments = ["opd", "obs-gynae", "paediatrics"];
const deptColors = {
  opd: "from-blue-500 to-cyan-500",
  "obs-gynae": "from-rose-500 to-pink-500",
  paediatrics: "from-teal-500 to-emerald-500",
};

export default function DepartmentCard() {
  const { getDepartments } = useSiteContent();
  const departments = getDepartments() || [];
  const departmentData = primaryDepartments
    .map((id) => {
      const dept = departments.find((d) => d.id === id);
      if (!dept) return null;
      return { ...dept, color: deptColors[id] || "from-blue-500 to-cyan-500", stats: dept.operatingHours || "" };
    })
    .filter(Boolean);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <motion.span
            className="text-primary font-semibold text-sm tracking-wider uppercase"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Our Departments
          </motion.span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal mt-2 mb-4">
            Specialized Care Across Departments
          </h2>
          <motion.p
            className="text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Our three core departments work together to provide comprehensive, coordinated care
            for every patient who walks through our doors.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8">
          {departmentData.map((dept, index) => {
            return (
              <motion.div
                key={dept.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <Card className="h-full group overflow-hidden relative">
                  <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${dept.color}`} />
                  <div className="pt-4">

                    <h3 className="text-2xl font-display font-bold text-charcoal mb-2">
                      {dept.name}
                    </h3>
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-4">
                      {dept.stats}
                    </span>
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {dept.description}
                    </p>
                    <Link
                      to={`/departments#${dept.id}`}
                      className="inline-flex items-center gap-2 text-primary font-semibold group/link"
                    >
                      Explore Department
                      <ArrowRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
