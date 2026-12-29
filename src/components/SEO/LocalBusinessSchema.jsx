import { Helmet } from "react-helmet-async";
import { APP_NAME, CONTACT, SERVICE_AREAS, NHIS } from "../../utils/constants";

export default function LocalBusinessSchema() {
  const areas = SERVICE_AREAS.map(a => `${a}, Abeokuta, Ogun State, Nigeria`);

  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: APP_NAME,
    description: "O & A Medical Centre in Asero Estate, Abeokuta. Specialized in OPD, Gynaecology & Obstetrics. NHIS accredited.",
    url: "https://oandamedicalcentre.com",
    telephone: CONTACT.phone,
    email: CONTACT.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT.addressShort,
      addressLocality: CONTACT.city,
      addressRegion: CONTACT.state,
      addressCountry: CONTACT.country,
    },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Monday,Tuesday,Wednesday,Thursday,Friday", opens: "08:00", closes: "18:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "08:00", closes: "16:00" },
    ],
    medicalSpecialty: ["Obstetrics", "Gynaecology", "GeneralPractice"],
    areaServed: areas,
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", name: `NHIS Accredited - ${NHIS.accreditationNumber}` }
    ],
    knowsAbout: ["Antenatal Care", "Immunizations", "Family Planning", "Lab Services", "Pharmacy"],
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
      <meta name="geo.region" content="NG-OG" />
      <meta name="geo.placename" content="Abeokuta" />
      <meta name="keywords" content={
        `O & A Medical Centre, Abeokuta hospital, Ogun State clinic, ${SERVICE_AREAS.join(", ")} hospital, Asero medical centre, NHIS accredited, gynaecology Abeokuta, obstetrics Abeokuta, OPD Abeokuta`
      } />
    </Helmet>
  );
}
