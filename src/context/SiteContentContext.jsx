import { createContext, useContext, useState, useEffect } from "react";
import { siteContent as siteContentApi } from "../services/api";
import { CONTACT, HOURS, SOCIAL, STATS } from "../utils/constants";
import fallbackServices from "../data/services";
import fallbackDepartments from "../data/departments";
import fallbackDoctors from "../data/doctors";
import fallbackGallery from "../data/gallery";
import fallbackTestimonials from "../data/testimonials";
import fallbackPartners from "../data/partners";
import fallbackNews from "../data/news";
import navigationLinks from "../data/navigation";

const SiteContentContext = createContext();

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    siteContentApi.list()
      .then(({ data }) => {
        if (!cancelled) setContent(data);
      })
      .catch(() => {
        if (!cancelled) setContent({});
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  const getContact = () => {
    const c = content?.contact;
    return {
      phone: c?.phone || CONTACT.phone,
      phone2: c?.phone2 || CONTACT.phone2,
      email: c?.email || CONTACT.email,
      address: c?.address || CONTACT.address,
      hours: c?.hours?.length ? c.hours : [HOURS.weekday, HOURS.saturday, HOURS.sunday],
      emergency: c?.emergency || CONTACT.emergency,
      coordinates: c?.coordinates || CONTACT.coordinates,
    };
  };

  const getSocial = () => {
    const s = content?.social;
    return {
      facebook: s?.facebook || SOCIAL.facebook,
      instagram: s?.instagram || SOCIAL.instagram,
      twitter: s?.twitter || SOCIAL.twitter,
      linkedin: s?.linkedin || SOCIAL.linkedin,
      youtube: s?.youtube || SOCIAL.youtube,
      tiktok: s?.tiktok || SOCIAL.tiktok,
    };
  };

  const getHero = () => (content?.hero ? content.hero : null);
  const getAbout = () => (content?.about ? content.about : null);
  const getSEO = () => (content?.seo ? content.seo : null);
  const getServices = () => (content?.services?.length ? content.services : fallbackServices);
  const getDepartments = () => (content?.departments?.length ? content.departments : fallbackDepartments);
  const getDoctors = () => (content?.doctors?.length ? content.doctors : fallbackDoctors);
  const getGallery = () => (content?.gallery?.length ? content.gallery : fallbackGallery);
  const getTestimonials = () => (content?.testimonials?.length ? content.testimonials : fallbackTestimonials.map((t) => ({ name: t.patientName, text: t.quote, rating: t.rating, department: t.department })));
  const getPartners = () => (content?.partners?.length ? content.partners : fallbackPartners);
  const getNews = () => (content?.news?.length ? content.news : fallbackNews);
  const getAccreditations = () => (content?.accreditations ? content.accreditations : null);
  const getStats = () => {
    const items = content?.stats?.items?.length ? content.stats.items : [
      { value: STATS.patientsPerMonth, label: "Patients Served Monthly", icon: "Users" },
      { value: STATS.yearsExperience, label: "Years of Experience", icon: "Calendar" },
      { value: STATS.doctors, label: "Expert Doctors", icon: "Award" },
      { value: STATS.patientSatisfaction, label: "Patient Satisfaction", icon: "Star" },
    ];
    return { items };
  };
  const getCTA = () => (content?.cta ? content.cta : null);
  const getNavigation = () => (content?.navigation?.length ? content.navigation : navigationLinks);
  const getWhyChooseUs = () => (content?.whyChooseUs ? content.whyChooseUs : null);
  const getBreadcrumbs = () => (content?.breadcrumbs ? content.breadcrumbs : {});
  const getPrivacyPolicy = () => (content?.privacyPolicy ? content.privacyPolicy : null);
  const getTermsOfService = () => (content?.termsOfService ? content.termsOfService : null);

  return (
    <SiteContentContext.Provider value={{ content, loading, getContact, getSocial, getHero, getAbout, getSEO, getServices, getDepartments, getDoctors, getGallery, getTestimonials, getPartners, getNews, getAccreditations, getStats, getCTA, getNavigation, getWhyChooseUs, getBreadcrumbs, getPrivacyPolicy, getTermsOfService }}>
      {children}
    </SiteContentContext.Provider>
  );
}

export const useSiteContent = () => useContext(SiteContentContext);
