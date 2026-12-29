import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Star, Clock, GraduationCap, Globe, UserRound } from "lucide-react";
import { useSiteContent } from "../context/SiteContentContext";
import BreadcrumbHero from "../components/Hero/BreadcrumbHero";
import Button from "../components/Common/Button";
import Badge from "../components/Common/Badge";
import Card from "../components/Common/Card";

export default function DoctorProfile() {
  const { slug } = useParams();
  const { getDoctors } = useSiteContent();
  const doctors = getDoctors() || [];
  const doctor = doctors.find((d) => d.slug === slug);

  if (!doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h2 className="text-3xl font-display font-bold text-charcoal mb-4">Doctor Not Found</h2>
          <Link to="/doctors" className="text-primary hover:underline">Back to Doctors</Link>
        </div>
      </div>
    );
  }

  const Icon = UserRound;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <BreadcrumbHero
        title={doctor.name}
        subtitle={[doctor.title, doctor.specialization].filter(Boolean).join(" - ")}
        breadcrumbs={[
          { name: "Doctors", path: "/doctors" },
          { name: doctor.name },
        ]}
      />

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/doctors" className="inline-flex items-center gap-2 text-primary mb-8 hover:underline">
            <ArrowLeft size={18} />
            Back to All Doctors
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <Card className="text-center sticky top-28">
                <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center ring-4 ring-primary/10 mb-5">
                  <Icon size={72} className="text-primary" />
                </div>
                <h2 className="text-2xl font-display font-bold text-charcoal">{doctor.name}</h2>
                {doctor.title && <p className="text-accent font-medium mb-1">{doctor.title}</p>}
                {doctor.specialization && <p className="text-gray-600 text-sm mb-4">{doctor.specialization}</p>}

                {doctor.rating > 0 && (
                  <div className="flex items-center justify-center gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={18} className={star <= Math.floor(doctor.rating) ? "text-warm fill-warm" : "text-light-gray"} />
                    ))}
                    <span className="text-sm text-gray-500 ml-1">({doctor.reviews} reviews)</span>
                  </div>
                )}

                {doctor.qualifications?.length > 0 && (
                  <div className="flex flex-wrap justify-center gap-1.5 mb-6">
                    {doctor.qualifications.map((q) => (
                      <Badge key={q} variant="primary">{q}</Badge>
                    ))}
                  </div>
                )}

                {doctor.available && (
                  <div className="flex items-center justify-center gap-2 text-success mb-6">
                    <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
                    <span className="text-sm font-medium">Available for consultations</span>
                  </div>
                )}

                <Button variant="primary" size="lg" to="/contact" className="w-full">
                  Schedule Consultation
                </Button>
              </Card>
            </div>

            <div className="lg:col-span-2 space-y-8">
              {doctor.fullBio && (
                <Card hover={false}>
                  <h3 className="text-xl font-display font-bold text-charcoal mb-4">About</h3>
                  <p className="text-gray-600 leading-relaxed">{doctor.fullBio}</p>
                </Card>
              )}

              {doctor.education?.length > 0 && (
                <Card hover={false}>
                  <h3 className="text-xl font-display font-bold text-charcoal mb-4">Education & Qualifications</h3>
                  <div className="space-y-4">
                    {doctor.education.map((edu, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <GraduationCap size="20" className="text-primary mt-1" />
                        <div>
                          <p className="font-medium text-charcoal">{edu.degree}</p>
                          <p className="text-sm text-gray-500">{edu.institution}</p>
                          <p className="text-xs text-primary">{edu.year}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {(doctor.officeHours || doctor.languages?.length > 0) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {doctor.officeHours && (
                    <Card hover={false}>
                      <h4 className="font-display font-bold text-charcoal mb-3 flex items-center gap-2">
                        <Clock size={18} className="text-primary" />
                        Office Hours
                      </h4>
                      <p className="text-gray-600 text-sm">{doctor.officeHours}</p>
                    </Card>
                  )}

                  {doctor.languages?.length > 0 && (
                    <Card hover={false}>
                      <h4 className="font-display font-bold text-charcoal mb-3 flex items-center gap-2">
                        <Globe size={18} className="text-primary" />
                        Languages
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {doctor.languages.map((lang) => (
                          <span key={lang} className="px-3 py-1 bg-primary/5 text-primary rounded-full text-sm">{lang}</span>
                        ))}
                      </div>
                    </Card>
                  )}
                </div>
              )}

              {doctor.testimonials?.length > 0 && (
                <Card hover={false}>
                  <h3 className="text-xl font-display font-bold text-charcoal mb-4">Patient Reviews</h3>
                  <div className="space-y-4">
                    {doctor.testimonials.map((t, i) => (
                      <div key={i} className="p-4 bg-light/50 rounded-xl">
                        <p className="text-gray-600 italic mb-2">&ldquo;{t.text}&rdquo;</p>
                        <p className="text-sm font-medium text-charcoal">- {t.name}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
