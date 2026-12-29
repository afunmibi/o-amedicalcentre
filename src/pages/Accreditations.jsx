import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import BreadcrumbHero from "../components/Hero/BreadcrumbHero";
import NHISBadge from "../components/Accreditation/NHISBadge";
import CertificationsGrid from "../components/Accreditation/CertificationsGrid";
import PartnershipsSection from "../components/Accreditation/PartnershipsSection";
import CTASection from "../components/Sections/CTASection";
import Card from "../components/Common/Card";
import { useSiteContent } from "../context/SiteContentContext";
import resolveIcon from "../utils/iconMap";

const defaultAccreditationDetails = [
  { icon: "Shield", title: "NHIA Accreditation", desc: "Our NHIA accreditation allows patients enrolled in the National Health Insurance Scheme to access quality healthcare with reduced out-of-pocket expenses." },
  { icon: "Building2", title: "Ministry of Health License", desc: "We are fully licensed by the Ogun State Ministry of Health, complying with all state healthcare regulations and standards." },
  { icon: "Award", title: "OGSHIA Provider", desc: "As an OGSHIA-accredited provider, we serve enrollees of the Ogun State Health Insurance Agency with comprehensive care." },
];

const defaultQualityAssurance = [
  { icon: "Shield", title: "Patient Safety", desc: "Rigorous infection control protocols, regular staff training, and safety audits." },
  { icon: "Lock", title: "Data Protection", desc: "Secure handling of patient records in compliance with data privacy regulations." },
  { icon: "FileText", title: "Regulatory Compliance", desc: "Full compliance with all applicable healthcare regulations and standards." },
];

export default function Accreditations() {
  const { getAccreditations, getBreadcrumbs } = useSiteContent();
  const acc = getAccreditations() || {};
  const crumb = getBreadcrumbs().accreditations || {};

  const regulatoryAccreditations = acc.regulatoryAccreditations || [
    "National Health Insurance Authority (NHIA) - Reg No: OG/0258/P",
    "Ogun State Ministry of Health - Licensed Medical Facility",
    "Ogun State Health Insurance Agency (OGSHIA) - Accredited Provider",
    "Medical Laboratory Science Council of Nigeria - Certified Lab",
  ];

  const accreditationDetails = acc.accreditationDetails?.length
    ? acc.accreditationDetails
    : defaultAccreditationDetails;

  const qualityAssurance = acc.qualityAssurance?.length
    ? acc.qualityAssurance
    : defaultQualityAssurance;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <BreadcrumbHero
        title={crumb.title || "Accreditations & Certifications"}
        subtitle={crumb.subtitle || "We maintain the highest standards of healthcare quality through rigorous certifications and regulatory compliance."}
        breadcrumbs={[{ name: "Accreditations" }]}
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
            <div className="lg:col-span-1">
              <NHISBadge />
            </div>
            <div className="lg:col-span-2">
              <Card hover={false} className="h-full">
                <h3 className="text-2xl font-display font-bold text-charcoal mb-4">
                  Our Regulatory Accreditations
                </h3>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    O&A Medical Centre is fully accredited and registered with the following
                    regulatory bodies, ensuring we meet the highest standards of healthcare delivery:
                  </p>
                  <ul className="space-y-2">
                    {regulatoryAccreditations.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle size={18} className="text-success mt-0.5 shrink-0" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </div>
          </div>

          <div className="mb-20">
            <CertificationsGrid />
          </div>

          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal mt-2 mb-4">
                Accreditation Details
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Detailed information about our key accreditations and what they mean for our patients.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {accreditationDetails.map((item, i) => {
                const Icon = item.icon && typeof item.icon !== "string" ? item.icon : resolveIcon(item.icon);
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-light/50 rounded-2xl p-6 text-left border border-light-gray hover:border-primary/30 transition-all"
                  >
                    <Icon size={36} className="text-primary mb-4" />
                    <h3 className="text-lg font-display font-bold text-charcoal mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <PartnershipsSection />

          <div>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal mt-2 mb-4">
                Quality Assurance & Compliance
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                We are committed to maintaining the highest standards of patient safety, data protection,
                and regulatory compliance.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {qualityAssurance.map((item, i) => {
                const Icon = item.icon && typeof item.icon !== "string" ? item.icon : resolveIcon(item.icon);
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-light/50 rounded-2xl p-6 text-center"
                  >
                    <Icon size={36} className="text-primary mx-auto mb-4" />
                    <h3 className="text-lg font-display font-bold text-charcoal mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </motion.div>
  );
}
