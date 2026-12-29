import FeatureHighlight from "./FeatureHighlight";
import { useSiteContent } from "../../context/SiteContentContext";

const defaultReasons = [
  { icon: "Shield", title: "NHIS Accredited", description: "Recognized and verified by the National Health Insurance Scheme." },
  { icon: "Clock", title: "24/7 Emergency Care", description: "Round-the-clock emergency services with rapid response times." },
  { icon: "HeartHandshake", title: "Compassionate Care", description: "Patient-centered approach with respect and dignity for all." },
  { icon: "BadgeCheck", title: "Experienced Doctors", description: "Highly qualified specialists with years of expertise." },
  { icon: "Users", title: "500+ Monthly Patients", description: "Trusted by thousands of patients every single month." },
  { icon: "Stethoscope", title: "Modern Facilities", description: "State-of-the-art diagnostic and treatment equipment." },
];

export default function WhyChooseUs() {
  const { getWhyChooseUs } = useSiteContent();
  const why = getWhyChooseUs() || {};

  const heading = why.heading || "Why O & A Medical Centre?";
  const description = why.description || "We are dedicated to providing exceptional healthcare that makes a difference in our community. Here's why patients trust us with their health.";
  const reasons = why.reasons?.length ? why.reasons : defaultReasons;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal mt-2 mb-4">
            {heading}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {description}
          </p>
        </div>

        <FeatureHighlight features={reasons} />
      </div>
    </section>
  );
}
