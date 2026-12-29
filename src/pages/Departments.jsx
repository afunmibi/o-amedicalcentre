import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, CheckCircle, Phone } from "lucide-react";
import BreadcrumbHero from "../components/Hero/BreadcrumbHero";
import { useSiteContent } from "../context/SiteContentContext";
import resolveIcon from "../utils/iconMap";
import Button from "../components/Common/Button";
import Card from "../components/Common/Card";
import { CONTACT } from "../utils/constants";

function DepartmentDetail({ Icon, dept, allDoctors, isActive, onToggle }) {
  const deptDoctors = allDoctors.filter((d) => dept.doctors?.includes(Number(d.id)));

  return (
    <div id={dept.id} className="scroll-mt-24">
      <Card className="overflow-hidden mb-8" hover={false}>
        <div
          className="flex items-center justify-between p-6 md:p-8 cursor-pointer"
          onClick={onToggle}
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center">
              <Icon size="32" className="text-white" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-charcoal">
                {dept.name}
              </h2>
              <p className="text-primary text-sm font-medium">{dept.operatingHours}</p>
            </div>
          </div>
          {isActive ? <ChevronUp size={24} className="text-primary" /> : <ChevronDown size={24} className="text-primary" />}
        </div>

        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-6 md:px-8 pb-8 border-t border-light-gray">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6">
                  <div>
                    <div className="w-full h-64 rounded-2xl mb-6 gradient-bg flex items-center justify-center">
                      <Icon size="64" className="text-white/80" />
                    </div>
                    <h3 className="text-xl font-display font-bold text-charcoal mb-3">Overview</h3>
                    <p className="text-gray-600 leading-relaxed">{dept.fullDescription}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-display font-bold text-charcoal mb-4">Services Offered</h3>
                    <ul className="space-y-3 mb-8">
                      {dept.services.map((s, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle size="18" className="text-success mt-0.5 shrink-0" />
                          <span className="text-gray-600 text-sm">{s}</span>
                        </li>
                      ))}
                    </ul>

                    {deptDoctors.length > 0 && (
                      <div className="mb-8">
                        <h3 className="text-xl font-display font-bold text-charcoal mb-4">Our Doctors</h3>
                        <div className="space-y-3">
                          {deptDoctors.map((doc) => (
                            <div key={doc.id} className="flex items-center gap-3 p-3 bg-light/50 rounded-xl">
                              <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-white text-sm font-bold">
                                {doc.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                              </div>
                              <div>
                                <p className="font-medium text-charcoal text-sm">{doc.name}</p>
                                <p className="text-primary text-xs">{doc.specialization}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="bg-light/50 rounded-2xl p-5 space-y-3">
                      <h3 className="font-display font-bold text-charcoal">Patient Flow</h3>
                      <ol className="space-y-2">
                        {dept.flow.map((step, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                            <span className="flex-shrink-0 w-6 h-6 gradient-bg rounded-full text-white text-xs flex items-center justify-center mt-0.5">
                              {i + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="mt-6 flex flex-col sm:flex-row gap-3">
                      <Button variant="primary" href={`tel:${CONTACT.phone}`}>Book Appointment</Button>
                      <Button variant="secondary" href={`tel:${CONTACT.phone}`}>
                        <Phone size={16} />
                        Call Us
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </div>
  );
}

export default function Departments() {
  const [activeDept, setActiveDept] = useState(null);
  const { getDepartments, getDoctors, getBreadcrumbs } = useSiteContent();
  const departments = getDepartments() || [];
  const allDoctors = getDoctors() || [];
  const crumb = getBreadcrumbs().departments || {};

  const toggleDept = (id) => {
    setActiveDept(activeDept === id ? null : id);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <BreadcrumbHero
        title={crumb.title || "Our Departments"}
        subtitle={crumb.subtitle || "Three specialized departments working together to provide comprehensive, coordinated care for every patient."}
        breadcrumbs={[{ name: "Departments" }]}
      />

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {departments.map((dept) => {
            const deptIcon = dept.icon && typeof dept.icon !== "string" ? dept.icon : resolveIcon(dept.icon);
            return (
              <DepartmentDetail
                key={dept.id}
                Icon={deptIcon}
                dept={dept}
                allDoctors={allDoctors}
                isActive={activeDept === dept.id}
                onToggle={() => toggleDept(dept.id)}
              />
            );
          })}
        </div>
      </section>
    </motion.div>
  );
}
