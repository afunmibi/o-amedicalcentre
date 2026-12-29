import { motion } from "framer-motion";
import { useSiteContent } from "../../context/SiteContentContext";
import resolveIcon from "../../utils/iconMap";

const defaultCertifications = [
  { name: "NHIA Accredited", issuer: "National Health Insurance Authority", year: "2024", icon: "Shield" },
  { name: "OGSHIA Accredited", issuer: "Ogun State Health Insurance Agency", year: "2024", icon: "Award" },
  { name: "Ministry of Health Registered", issuer: "Ogun State Ministry of Health", year: "2024", icon: "Building2" },
  { name: "Medical Laboratory Certified", issuer: "Medical Laboratory Science Council of Nigeria", year: "2024", icon: "FlaskConical" },
  { name: "Pharmacy License", issuer: "Pharmacists Council of Nigeria", year: "2024", icon: "CheckCircle" },
  { name: "Infection Control Certified", issuer: "Nigeria Centre for Disease Control", year: "2024", icon: "Syringe" },
];

export default function CertificationsGrid() {
  const { getAccreditations } = useSiteContent();
  const acc = getAccreditations() || {};
  const certifications = acc.certifications?.length ? acc.certifications : defaultCertifications;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Certifications
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal mt-2 mb-4">
            Our Accreditations & Certifications
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We maintain the highest standards of healthcare quality through rigorous certifications
            and accreditations from recognized bodies.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => {
            const Icon = cert.icon && typeof cert.icon !== "string" ? cert.icon : resolveIcon(cert.icon);
            return (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-6 rounded-2xl bg-light/50 border border-light-gray hover:border-primary/30 hover:bg-light transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Icon size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-charcoal mb-1">{cert.name}</h3>
                    <p className="text-gray-500 text-sm">{cert.issuer}</p>
                    <p className="text-primary text-xs font-medium mt-1">Issued {cert.year}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
