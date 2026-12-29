import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Save, AlertCircle, CheckCircle, Globe, Plus, X, ImagePlus } from "lucide-react";
import { siteContent, blog as blogApi } from "../../services/api";
import fallbackTestimonials from "../../data/testimonials";
import fallbackPartners from "../../data/partners";
import fallbackNews from "../../data/news";
import fallbackServices from "../../data/services";
import fallbackDepartments from "../../data/departments";
import fallbackDoctors from "../../data/doctors";
import fallbackGallery from "../../data/gallery";

const sections = [
  { id: "hero", label: "Hero Section" },
  { id: "about", label: "About Page" },
  { id: "services", label: "Services" },
  { id: "departments", label: "Departments" },
  { id: "doctors", label: "Doctors" },
  { id: "gallery", label: "Gallery" },
  { id: "accreditations", label: "Accreditations" },
  { id: "stats", label: "Stats" },
  { id: "whyChooseUs", label: "Why Choose Us" },
  { id: "cta", label: "Call to Action" },
  { id: "navigation", label: "Navigation" },
  { id: "breadcrumbs", label: "Page Headers" },
  { id: "contact", label: "Contact Info" },
  { id: "social", label: "Social Media" },
  { id: "seo", label: "SEO / Meta" },
  { id: "news", label: "News & Updates" },
  { id: "testimonials", label: "Testimonials" },
  { id: "partners", label: "Partners / HMOs" },
  { id: "privacyPolicy", label: "Privacy Policy" },
  { id: "termsOfService", label: "Terms of Service" },
];

function normalizeService(s) {
  return {
    id: s.id, name: s.name || "", description: s.description || "", icon: s.icon || "Stethoscope",
    category: s.category || "opd", price: s.price || "", details: s.details || "", image: s.image || "",
  };
}

function normalizeDepartment(d) {
  return {
    id: d.id || String(d.name || "").toLowerCase().replace(/\s+/g, "-"),
    name: d.name || "", shortName: d.shortName || "", icon: d.icon || "Stethoscope",
    description: d.description || "", fullDescription: d.fullDescription || "", image: d.image || "",
    services: Array.isArray(d.services) ? d.services : [], doctors: Array.isArray(d.doctors) ? d.doctors : [],
    operatingHours: d.operatingHours || "", emergencyHours: d.emergencyHours || "",
    flow: Array.isArray(d.flow) ? d.flow : [], slug: d.slug || "",
  };
}

function normalizeDoctor(d) {
  return {
    id: d.id, name: d.name || "", title: d.title || "", specialization: d.specialization || "",
    department: d.department || "", bio: d.bio || "", fullBio: d.fullBio || "", avatar: d.avatar || "",
    qualifications: Array.isArray(d.qualifications) ? d.qualifications : [], yearsOfExperience: d.yearsOfExperience || 0,
    rating: d.rating || 0, reviews: d.reviews || 0, slug: d.slug || "", languages: Array.isArray(d.languages) ? d.languages : [],
    education: Array.isArray(d.education) ? d.education : [], officeHours: d.officeHours || "",
    available: d.available !== false, testimonials: Array.isArray(d.testimonials) ? d.testimonials : [],
  };
}

function normalizeGalleryItem(g) {
  return { src: g.src || "", label: g.label || "", category: g.category || "facility" };
}

const sectionDefaults = {
  testimonials: fallbackTestimonials.map((t) => ({
    name: t.patientName, text: t.quote, rating: t.rating, department: t.department || "", avatar: t.avatar || "",
  })),
  partners: fallbackPartners.map((p) => ({ name: p.name, logo: "", url: "", type: p.type || "Partner" })),
  news: fallbackNews,
  services: fallbackServices.map(normalizeService),
  departments: fallbackDepartments.map(normalizeDepartment),
  doctors: fallbackDoctors.map(normalizeDoctor),
  gallery: fallbackGallery.map(normalizeGalleryItem),
};

export default function WebsiteContent() {
  const [activeTab, setActiveTab] = useState("hero");
  const [contents, setContents] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    let cancelled = false;
    siteContent.list()
      .then(({ data }) => {
        if (cancelled) return;
        const merged = { ...data };
        Object.entries(sectionDefaults).forEach(([section, defaults]) => {
          if (!merged[section] || (Array.isArray(merged[section]) && merged[section].length === 0)) {
            merged[section] = defaults;
          }
        });
        setContents(merged);
      })
      .catch(() => {
        if (!cancelled) setErr("Failed to load website content");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  const updateSection = (section, value) => {
    setContents((prev) => ({ ...prev, [section]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    setMsg("");
    setErr("");
    try {
      await siteContent.update(activeTab, contents[activeTab]);
      setMsg(`${sections.find((s) => s.id === activeTab)?.label} saved successfully`);
    } catch {
      setErr("Failed to save changes");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  const current = contents[activeTab] || {};

  const renderEditor = () => {
    switch (activeTab) {
      case "hero": return <HeroEditor value={current} onChange={(v) => updateSection("hero", v)} />;
      case "about": return <AboutEditor value={current} onChange={(v) => updateSection("about", v)} />;
      case "services": return <ServicesEditor value={current} onChange={(v) => updateSection("services", v)} />;
      case "departments": return <DepartmentsEditor value={current} onChange={(v) => updateSection("departments", v)} />;
      case "doctors": return <DoctorsEditor value={current} onChange={(v) => updateSection("doctors", v)} />;
      case "gallery": return <GalleryEditor value={current} onChange={(v) => updateSection("gallery", v)} />;
      case "accreditations": return <AccreditationsEditor value={current} onChange={(v) => updateSection("accreditations", v)} />;
      case "stats": return <StatsEditor value={current} onChange={(v) => updateSection("stats", v)} />;
      case "whyChooseUs": return <WhyChooseUsEditor value={current} onChange={(v) => updateSection("whyChooseUs", v)} />;
      case "cta": return <CTAEditor value={current} onChange={(v) => updateSection("cta", v)} />;
      case "navigation": return <NavigationEditor value={current} onChange={(v) => updateSection("navigation", v)} />;
      case "breadcrumbs": return <BreadcrumbsEditor value={current} onChange={(v) => updateSection("breadcrumbs", v)} />;
      case "contact": return <ContactEditor value={current} onChange={(v) => updateSection("contact", v)} />;
      case "social": return <SocialEditor value={current} onChange={(v) => updateSection("social", v)} />;
      case "seo": return <SEOEditor value={current} onChange={(v) => updateSection("seo", v)} />;
      case "news": return <NewsEditor value={current} onChange={(v) => updateSection("news", v)} />;
      case "testimonials": return <TestimonialsEditor value={current} onChange={(v) => updateSection("testimonials", v)} />;
      case "partners": return <PartnersEditor value={current} onChange={(v) => updateSection("partners", v)} />;
      case "privacyPolicy": return <LegalEditor value={current} onChange={(v) => updateSection("privacyPolicy", v)} />;
      case "termsOfService": return <LegalEditor value={current} onChange={(v) => updateSection("termsOfService", v)} />;
      default: return null;
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold text-charcoal flex items-center gap-2">
          <Globe size={24} className="text-primary" /> Website Content
        </h1>
        <p className="text-gray-500 text-sm mt-1">Manage all public-facing content from one place</p>
      </div>

      {msg && <div className="flex items-center gap-2 p-3 bg-success/5 text-success rounded-xl text-sm mb-4"><CheckCircle size={16} />{msg}</div>}
      {err && <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm mb-4"><AlertCircle size={16} />{err}</div>}

      <div className="flex flex-col lg:flex-row gap-4 lg:gap-8">
        <div className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible w-full lg:w-56 lg:shrink-0 pb-2 lg:pb-0">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveTab(s.id)}
              className={`w-full whitespace-nowrap lg:whitespace-normal text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === s.id
                  ? "bg-primary text-white shadow-lg"
                  : "text-gray-600 hover:bg-light/50"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="flex-1 bg-white rounded-2xl p-6 card-shadow">
          {renderEditor()}

          <div className="mt-6 pt-4 border-t border-light-gray flex justify-end">
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 px-6 py-2.5 gradient-bg text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all disabled:opacity-50"
            >
              <Save size={16} /> {saving ? "Saving..." : `Save ${sections.find((s) => s.id === activeTab)?.label}`}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ArrayField({ label, value, onChange, placeholder, type = "text" }) {
  const items = Array.isArray(value) ? value : [];
  const add = () => onChange([...items, ""]);
  const update = (i, v) => {
    const s = [...items];
    s[i] = v;
    onChange(s);
  };
  const remove = (i) => onChange(items.filter((_, idx) => idx !== i));
  return (
    <div>
      <label className="block text-sm font-medium text-charcoal mb-1.5">{label}</label>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-2">
            <input
              type={type}
              value={item || ""}
              onChange={(e) => update(i, e.target.value)}
              placeholder={placeholder}
              className="flex-1 px-4 py-2 rounded-xl border border-light-gray focus:border-primary outline-none text-sm"
            />
            <button onClick={() => remove(i)} className="text-gray-400 hover:text-red-500"><X size={16} /></button>
          </div>
        ))}
      </div>
      <button onClick={add} className="flex items-center gap-2 text-sm text-primary font-medium hover:underline mt-2"><Plus size={16} /> Add {label}</button>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", rows, placeholder }) {
  return (
    <div>
      <label className="block text-sm font-medium text-charcoal mb-1.5">{label}</label>
      {type === "textarea" ? (
        <textarea
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          rows={rows || 3}
          placeholder={placeholder}
          className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm resize-y"
        />
      ) : (
        <input
          type={type}
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
        />
      )}
    </div>
  );
}

function HeroEditor({ value, onChange }) {
  const slides = Array.isArray(value?.slides) ? value.slides : [];
  const [uploadingSlide, setUploadingSlide] = useState(null);
  const updateSlide = (i, key, val) => {
    const s = [...slides];
    s[i] = { ...s[i], [key]: val };
    onChange({ ...value, slides: s });
  };
  const uploadSlideImage = async (i, file) => {
    if (!file) return;
    setUploadingSlide(i);
    try {
      const { data } = await siteContent.uploadImage(file);
      updateSlide(i, "image", data.url);
    } catch {
      alert("Image upload failed. Please use a JPG, PNG or WebP under 5 MB.");
    } finally {
      setUploadingSlide(null);
    }
  };
  const addSlide = () => {
    onChange({ ...value, slides: [...slides, { image: "", title: "", subtitle: "" }] });
  };
  const removeSlide = (i) => {
    onChange({ ...value, slides: slides.filter((_, idx) => idx !== i) });
  };
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-display font-bold text-charcoal mb-4">Hero Slides</h2>
      {slides.map((slide, i) => (
        <div key={i} className="p-4 border border-light-gray rounded-xl space-y-3 relative">
          <button onClick={() => removeSlide(i)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500"><X size={16} /></button>
          <Field label="Image URL" value={slide.image} onChange={(v) => updateSlide(i, "image", v)} placeholder="/images/hero-1.jpg" />
          <label className="inline-flex items-center gap-2 text-sm font-medium text-primary cursor-pointer hover:underline">
            <ImagePlus size={16} />
            {uploadingSlide === i ? "Compressing & uploading..." : "Upload image (auto-compressed)"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              disabled={uploadingSlide === i}
              onChange={(e) => uploadSlideImage(i, e.target.files?.[0])}
            />
          </label>
          <Field label="Title" value={slide.title} onChange={(v) => updateSlide(i, "title", v)} placeholder="Your Health, Our Priority" />
          <Field label="Subtitle" value={slide.subtitle} onChange={(v) => updateSlide(i, "subtitle", v)} placeholder="Compassionate care" />
        </div>
      ))}
      <button onClick={addSlide} className="flex items-center gap-2 text-sm text-primary font-medium hover:underline"><Plus size={16} /> Add Slide</button>
      <Field label="Tagline" value={value?.tagline} onChange={(v) => onChange({ ...value, tagline: v })} placeholder="Quality healthcare in Abeokuta" />
    </div>
  );
}

function AboutEditor({ value, onChange }) {
  const values = Array.isArray(value?.coreValues) ? value.coreValues : [];
  const paragraphs = Array.isArray(value?.story) ? value.story : [];
  const timeline = Array.isArray(value?.timeline) ? value.timeline : [];
  const achievements = Array.isArray(value?.achievements) ? value.achievements : [];

  const setArray = (key, arr) => onChange({ ...value, [key]: arr });

  return (
    <div className="space-y-4">
      <Field label="Mission" value={value?.mission} onChange={(v) => onChange({ ...value, mission: v })} type="textarea" rows={3} />
      <Field label="Vision" value={value?.vision} onChange={(v) => onChange({ ...value, vision: v })} type="textarea" rows={3} />
      <Field label="History" value={value?.history} onChange={(v) => onChange({ ...value, history: v })} type="textarea" rows={4} />
      <Field label="Quote" value={value?.quote} onChange={(v) => onChange({ ...value, quote: v })} type="textarea" rows={2} />
      <Field label="Quote Author" value={value?.quoteAuthor} onChange={(v) => onChange({ ...value, quoteAuthor: v })} />
      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">Core Values</label>
        <div className="flex flex-wrap gap-2">
          {values.map((v, i) => (
            <span key={i} className="flex items-center gap-1 px-3 py-1 bg-primary/5 text-primary rounded-full text-sm">
              {v}
              <button onClick={() => onChange({ ...value, coreValues: values.filter((_, idx) => idx !== i) })} className="hover:text-red-500"><X size={14} /></button>
            </span>
          ))}
        </div>
        <input
          placeholder="Type a value and press Enter"
          className="mt-2 w-full px-4 py-2 rounded-xl border border-light-gray focus:border-primary outline-none text-sm"
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.target.value.trim()) {
              onChange({ ...value, coreValues: [...values, e.target.value.trim()] });
              e.target.value = "";
            }
          }}
        />
      </div>

      <h3 className="text-lg font-display font-bold text-charcoal pt-2 border-t border-light-gray">Our Story</h3>
      <ArrayField label="Story Paragraph" value={paragraphs} onChange={(v) => setArray("story", v)} placeholder="Paragraph text" />
      <ArrayField label="Core Values (rich)" value={value?.coreValuesRich ? value.coreValuesRich.map((c) => c.title) : []} onChange={(v) => onChange({ ...value, coreValuesRich: v.map((t) => ({ title: t, desc: "" })) })} placeholder="Value title" />

      <h3 className="text-lg font-display font-bold text-charcoal pt-2 border-t border-light-gray">Achievements</h3>
      {achievements.map((a, i) => (
        <div key={i} className="p-4 border border-light-gray rounded-xl space-y-3 relative">
          <button onClick={() => setArray("achievements", achievements.filter((_, idx) => idx !== i))} className="absolute top-2 right-2 text-gray-400 hover:text-red-500"><X size={16} /></button>
          <Field label="Title" value={a.title} onChange={(v) => { const s = [...achievements]; s[i] = { ...s[i], title: v }; setArray("achievements", s); }} />
          <Field label="Year" value={a.year} onChange={(v) => { const s = [...achievements]; s[i] = { ...s[i], year: v }; setArray("achievements", s); }} />
          <Field label="Icon" value={a.icon} onChange={(v) => { const s = [...achievements]; s[i] = { ...s[i], icon: v }; setArray("achievements", s); }} placeholder="Award" />
        </div>
      ))}
      <button onClick={() => setArray("achievements", [...achievements, { title: "", year: "", icon: "Award" }])} className="flex items-center gap-2 text-sm text-primary font-medium hover:underline"><Plus size={16} /> Add Achievement</button>

      <h3 className="text-lg font-display font-bold text-charcoal pt-2 border-t border-light-gray">Timeline</h3>
      {timeline.map((t, i) => (
        <div key={i} className="p-4 border border-light-gray rounded-xl space-y-3 relative">
          <button onClick={() => setArray("timeline", timeline.filter((_, idx) => idx !== i))} className="absolute top-2 right-2 text-gray-400 hover:text-red-500"><X size={16} /></button>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Year" value={t.year} onChange={(v) => { const s = [...timeline]; s[i] = { ...s[i], year: v }; setArray("timeline", s); }} />
            <Field label="Title" value={t.title} onChange={(v) => { const s = [...timeline]; s[i] = { ...s[i], title: v }; setArray("timeline", s); }} />
          </div>
          <Field label="Description" value={t.desc} type="textarea" rows={2} onChange={(v) => { const s = [...timeline]; s[i] = { ...s[i], desc: v }; setArray("timeline", s); }} />
        </div>
      ))}
      <button onClick={() => setArray("timeline", [...timeline, { year: "", title: "", desc: "" }])} className="flex items-center gap-2 text-sm text-primary font-medium hover:underline"><Plus size={16} /> Add Timeline Entry</button>
    </div>
  );
}

function ServicesEditor({ value, onChange }) {
  const items = Array.isArray(value) ? value : [];
  const updateItem = (i, key, val) => {
    const s = [...items];
    s[i] = { ...s[i], [key]: val };
    onChange(s);
  };
  const addItem = () => {
    onChange([...items, normalizeService({})]);
  };
  const removeItem = (i) => {
    onChange(items.filter((_, idx) => idx !== i));
  };
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-display font-bold text-charcoal mb-4">Services</h2>
      {items.map((item, i) => (
        <div key={i} className="p-4 border border-light-gray rounded-xl space-y-3 relative">
          <button onClick={() => removeItem(i)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500"><X size={16} /></button>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Field label="Name" value={item.name} onChange={(v) => updateItem(i, "name", v)} />
            <Field label="Category" value={item.category} onChange={(v) => updateItem(i, "category", v)} placeholder="opd" />
          </div>
          <Field label="Description" value={item.description} type="textarea" rows={2} onChange={(v) => updateItem(i, "description", v)} />
          <Field label="Price" value={item.price} onChange={(v) => updateItem(i, "price", v)} />
          <Field label="Details" value={item.details} type="textarea" rows={2} onChange={(v) => updateItem(i, "details", v)} />
          <Field label="Icon" value={item.icon} onChange={(v) => updateItem(i, "icon", v)} placeholder="Stethoscope" />
          <Field label="Image URL" value={item.image} onChange={(v) => updateItem(i, "image", v)} placeholder="/images/service.jpg" />
        </div>
      ))}
      <button onClick={addItem} className="flex items-center gap-2 text-sm text-primary font-medium hover:underline"><Plus size={16} /> Add Service</button>
    </div>
  );
}

function DepartmentsEditor({ value, onChange }) {
  const items = Array.isArray(value) ? value : [];
  const updateItem = (i, key, val) => {
    const s = [...items];
    s[i] = { ...s[i], [key]: val };
    onChange(s);
  };
  const addItem = () => onChange([...items, normalizeDepartment({})]);
  const removeItem = (i) => onChange(items.filter((_, idx) => idx !== i));
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-display font-bold text-charcoal mb-4">Departments</h2>
      {items.map((item, i) => (
        <div key={i} className="p-4 border border-light-gray rounded-xl space-y-3 relative">
          <button onClick={() => removeItem(i)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500"><X size={16} /></button>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Field label="Name" value={item.name} onChange={(v) => updateItem(i, "name", v)} />
            <Field label="Short Name" value={item.shortName} onChange={(v) => updateItem(i, "shortName", v)} />
          </div>
          <Field label="Description" value={item.description} type="textarea" rows={2} onChange={(v) => updateItem(i, "description", v)} />
          <Field label="Full Description" value={item.fullDescription} type="textarea" rows={3} onChange={(v) => updateItem(i, "fullDescription", v)} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Field label="Icon" value={item.icon} onChange={(v) => updateItem(i, "icon", v)} placeholder="Stethoscope" />
            <Field label="Image URL" value={item.image} onChange={(v) => updateItem(i, "image", v)} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Field label="Operating Hours" value={item.operatingHours} onChange={(v) => updateItem(i, "operatingHours", v)} />
            <Field label="Emergency Hours" value={item.emergencyHours} onChange={(v) => updateItem(i, "emergencyHours", v)} />
          </div>
          <Field label="Slug" value={item.slug} onChange={(v) => updateItem(i, "slug", v)} placeholder="outpatient-department" />
          <Field label="Doctor IDs (comma separated)" value={Array.isArray(item.doctors) ? item.doctors.join(", ") : ""} onChange={(v) => updateItem(i, "doctors", v.split(",").map((x) => Number(x.trim())).filter(Boolean))} placeholder="1, 2, 3" />
          <ArrayField label="Services" value={item.services} onChange={(v) => updateItem(i, "services", v)} placeholder="Service offered" />
          <ArrayField label="Patient Flow Steps" value={item.flow} onChange={(v) => updateItem(i, "flow", v)} placeholder="Step description" />
        </div>
      ))}
      <button onClick={addItem} className="flex items-center gap-2 text-sm text-primary font-medium hover:underline"><Plus size={16} /> Add Department</button>
    </div>
  );
}

function DoctorsEditor({ value, onChange }) {
  const items = Array.isArray(value) ? value : [];
  const updateItem = (i, key, val) => {
    const s = [...items];
    s[i] = { ...s[i], [key]: val };
    onChange(s);
  };
  const addItem = () => onChange([...items, normalizeDoctor({})]);
  const removeItem = (i) => onChange(items.filter((_, idx) => idx !== i));
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-display font-bold text-charcoal mb-4">Doctors</h2>
      {items.map((item, i) => (
        <div key={i} className="p-4 border border-light-gray rounded-xl space-y-3 relative">
          <button onClick={() => removeItem(i)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500"><X size={16} /></button>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Field label="Name" value={item.name} onChange={(v) => updateItem(i, "name", v)} />
            <Field label="Slug" value={item.slug} onChange={(v) => updateItem(i, "slug", v)} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Field label="Title" value={item.title} onChange={(v) => updateItem(i, "title", v)} placeholder="Consultant" />
            <Field label="Specialization" value={item.specialization} onChange={(v) => updateItem(i, "specialization", v)} />
          </div>
          <Field label="Bio" value={item.bio} type="textarea" rows={2} onChange={(v) => updateItem(i, "bio", v)} />
          <Field label="Full Bio" value={item.fullBio} type="textarea" rows={3} onChange={(v) => updateItem(i, "fullBio", v)} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Field label="Years Experience" value={item.yearsOfExperience || 0} onChange={(v) => updateItem(i, "yearsOfExperience", Number(v) || 0)} />
            <Field label="Rating" value={item.rating || 0} onChange={(v) => updateItem(i, "rating", Number(v) || 0)} />
            <Field label="Office Hours" value={item.officeHours} onChange={(v) => updateItem(i, "officeHours", v)} />
          </div>
          <Field label="Avatar URL" value={item.avatar} onChange={(v) => updateItem(i, "avatar", v)} placeholder="/images/doctor.jpg" />
          <ArrayField label="Qualifications" value={item.qualifications} onChange={(v) => updateItem(i, "qualifications", v)} placeholder="MBBS" />
          <ArrayField label="Languages" value={item.languages} onChange={(v) => updateItem(i, "languages", v)} placeholder="English" />
          <label className="flex items-center gap-2 text-sm font-medium text-charcoal">
            <input type="checkbox" checked={item.available !== false} onChange={(e) => updateItem(i, "available", e.target.checked)} className="w-4 h-4" />
            Available for consultations
          </label>
        </div>
      ))}
      <button onClick={addItem} className="flex items-center gap-2 text-sm text-primary font-medium hover:underline"><Plus size={16} /> Add Doctor</button>
    </div>
  );
}

function GalleryEditor({ value, onChange }) {
  const items = Array.isArray(value) ? value : [];
  const updateItem = (i, key, val) => {
    const s = [...items];
    s[i] = { ...s[i], [key]: val };
    onChange(s);
  };
  const addItem = () => onChange([...items, normalizeGalleryItem({})]);
  const removeItem = (i) => onChange(items.filter((_, idx) => idx !== i));
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-display font-bold text-charcoal mb-4">Gallery Images</h2>
      {items.map((item, i) => (
        <div key={i} className="p-4 border border-light-gray rounded-xl space-y-3 relative">
          <button onClick={() => removeItem(i)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500"><X size={16} /></button>
          <Field label="Image URL" value={item.src} onChange={(v) => updateItem(i, "src", v)} placeholder="/images/image.jpg" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Field label="Label" value={item.label} onChange={(v) => updateItem(i, "label", v)} />
            <Field label="Category" value={item.category} onChange={(v) => updateItem(i, "category", v)} placeholder="facility" />
          </div>
        </div>
      ))}
      <button onClick={addItem} className="flex items-center gap-2 text-sm text-primary font-medium hover:underline"><Plus size={16} /> Add Image</button>
    </div>
  );
}

function AccreditationsEditor({ value, onChange }) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-display font-bold text-charcoal mb-4">Accreditations & Certifications</h2>
      <h3 className="font-display font-bold text-charcoal pt-2 border-t border-light-gray">Regulatory Accreditations</h3>
      <ArrayField label="Regulatory Item" value={value?.regulatoryAccreditations} onChange={(v) => onChange({ ...value, regulatoryAccreditations: v })} placeholder="Accreditation text" />
      <h3 className="font-display font-bold text-charcoal pt-2 border-t border-light-gray">Certifications</h3>
      {Array.isArray(value?.certifications) && value.certifications.map((c, i) => (
        <div key={i} className="p-4 border border-light-gray rounded-xl space-y-3 relative">
          <button onClick={() => onChange({ ...value, certifications: value.certifications.filter((_, idx) => idx !== i) })} className="absolute top-2 right-2 text-gray-400 hover:text-red-500"><X size={16} /></button>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Field label="Name" value={c.name} onChange={(v) => { const s = [...value.certifications]; s[i] = { ...s[i], name: v }; onChange({ ...value, certifications: s }); }} />
            <Field label="Issuer" value={c.issuer} onChange={(v) => { const s = [...value.certifications]; s[i] = { ...s[i], issuer: v }; onChange({ ...value, certifications: s }); }} />
          </div>
          <Field label="Year" value={c.year} onChange={(v) => { const s = [...value.certifications]; s[i] = { ...s[i], year: v }; onChange({ ...value, certifications: s }); }} />
        </div>
      ))}
      <button onClick={() => onChange({ ...value, certifications: [...(value?.certifications || []), { name: "", issuer: "", year: "" }] })} className="flex items-center gap-2 text-sm text-primary font-medium hover:underline"><Plus size={16} /> Add Certification</button>
      <h3 className="font-display font-bold text-charcoal pt-2 border-t border-light-gray">Accreditation Details</h3>
      {Array.isArray(value?.accreditationDetails) && value.accreditationDetails.map((d, i) => (
        <div key={i} className="p-4 border border-light-gray rounded-xl space-y-3 relative">
          <button onClick={() => onChange({ ...value, accreditationDetails: value.accreditationDetails.filter((_, idx) => idx !== i) })} className="absolute top-2 right-2 text-gray-400 hover:text-red-500"><X size={16} /></button>
          <Field label="Title" value={d.title} onChange={(v) => { const s = [...value.accreditationDetails]; s[i] = { ...s[i], title: v }; onChange({ ...value, accreditationDetails: s }); }} />
          <Field label="Description" value={d.desc} type="textarea" rows={2} onChange={(v) => { const s = [...value.accreditationDetails]; s[i] = { ...s[i], desc: v }; onChange({ ...value, accreditationDetails: s }); }} />
        </div>
      ))}
      <button onClick={() => onChange({ ...value, accreditationDetails: [...(value?.accreditationDetails || []), { title: "", desc: "" }] })} className="flex items-center gap-2 text-sm text-primary font-medium hover:underline"><Plus size={16} /> Add Detail</button>
      <h3 className="font-display font-bold text-charcoal pt-2 border-t border-light-gray">Quality Assurance</h3>
      {Array.isArray(value?.qualityAssurance) && value.qualityAssurance.map((q, i) => (
        <div key={i} className="p-4 border border-light-gray rounded-xl space-y-3 relative">
          <button onClick={() => onChange({ ...value, qualityAssurance: value.qualityAssurance.filter((_, idx) => idx !== i) })} className="absolute top-2 right-2 text-gray-400 hover:text-red-500"><X size={16} /></button>
          <Field label="Title" value={q.title} onChange={(v) => { const s = [...value.qualityAssurance]; s[i] = { ...s[i], title: v }; onChange({ ...value, qualityAssurance: s }); }} />
          <Field label="Description" value={q.desc} type="textarea" rows={2} onChange={(v) => { const s = [...value.qualityAssurance]; s[i] = { ...s[i], desc: v }; onChange({ ...value, qualityAssurance: s }); }} />
        </div>
      ))}
      <button onClick={() => onChange({ ...value, qualityAssurance: [...(value?.qualityAssurance || []), { title: "", desc: "" }] })} className="flex items-center gap-2 text-sm text-primary font-medium hover:underline"><Plus size={16} /> Add QA Item</button>
    </div>
  );
}

function StatsEditor({ value, onChange }) {
  const wrapped = value?.items ? value : { items: value };
  const items = Array.isArray(wrapped.items) ? wrapped.items : [];
  const onChangeItems = (arr) => onChange({ ...wrapped, items: arr });
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-display font-bold text-charcoal mb-4">Statistics</h2>
      {items.map((item, i) => (
        <div key={i} className="p-4 border border-light-gray rounded-xl space-y-3 relative">
          <button onClick={() => onChangeItems(items.filter((_, idx) => idx !== i))} className="absolute top-2 right-2 text-gray-400 hover:text-red-500"><X size={16} /></button>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Field label="Value" value={item.value} onChange={(v) => { const s = [...items]; s[i] = { ...s[i], value: v }; onChangeItems(s); }} placeholder="500+" />
            <Field label="Label" value={item.label} onChange={(v) => { const s = [...items]; s[i] = { ...s[i], label: v }; onChangeItems(s); }} placeholder="Patients Served Monthly" />
            <Field label="Icon" value={item.icon} onChange={(v) => { const s = [...items]; s[i] = { ...s[i], icon: v }; onChangeItems(s); }} placeholder="Users" />
          </div>
        </div>
      ))}
      <button onClick={() => onChangeItems([...items, { value: "", label: "", icon: "Users" }])} className="flex items-center gap-2 text-sm text-primary font-medium hover:underline"><Plus size={16} /> Add Stat</button>
    </div>
  );
}

function WhyChooseUsEditor({ value, onChange }) {
  const reasons = Array.isArray(value?.reasons) ? value.reasons : [];
  const onChangeReasons = (arr) => onChange({ ...value, reasons: arr });
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-display font-bold text-charcoal mb-4">Why Choose Us</h2>
      <Field label="Heading" value={value?.heading} onChange={(v) => onChange({ ...value, heading: v })} />
      <Field label="Description" value={value?.description} type="textarea" rows={2} onChange={(v) => onChange({ ...value, description: v })} />
      {reasons.map((r, i) => (
        <div key={i} className="p-4 border border-light-gray rounded-xl space-y-3 relative">
          <button onClick={() => onChangeReasons(reasons.filter((_, idx) => idx !== i))} className="absolute top-2 right-2 text-gray-400 hover:text-red-500"><X size={16} /></button>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Field label="Title" value={r.title} onChange={(v) => { const s = [...reasons]; s[i] = { ...s[i], title: v }; onChangeReasons(s); }} />
            <Field label="Icon" value={r.icon} onChange={(v) => { const s = [...reasons]; s[i] = { ...s[i], icon: v }; onChangeReasons(s); }} placeholder="Shield" />
          </div>
          <Field label="Description" value={r.description} type="textarea" rows={2} onChange={(v) => { const s = [...reasons]; s[i] = { ...s[i], description: v }; onChangeReasons(s); }} />
        </div>
      ))}
      <button onClick={() => onChangeReasons([...reasons, { title: "", description: "", icon: "Shield" }])} className="flex items-center gap-2 text-sm text-primary font-medium hover:underline"><Plus size={16} /> Add Reason</button>
    </div>
  );
}

function CTAEditor({ value, onChange }) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-display font-bold text-charcoal mb-4">Call to Action</h2>
      <Field label="Title" value={value?.title} onChange={(v) => onChange({ ...value, title: v })} />
      <Field label="Subtitle" value={value?.subtitle} type="textarea" rows={2} onChange={(v) => onChange({ ...value, subtitle: v })} />
      <Field label="Button Text" value={value?.buttonText} onChange={(v) => onChange({ ...value, buttonText: v })} />
    </div>
  );
}

function NavigationEditor({ value, onChange }) {
  const items = Array.isArray(value) ? value : [];
  const updateItem = (i, key, val) => {
    const s = [...items];
    s[i] = { ...s[i], [key]: val };
    onChange(s);
  };
  const addItem = () => onChange([...items, { name: "", path: "/" }]);
  const removeItem = (i) => onChange(items.filter((_, idx) => idx !== i));
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-display font-bold text-charcoal mb-4">Navigation Links</h2>
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-2">
          <Field label="" value={item.name} onChange={(v) => updateItem(i, "name", v)} placeholder="Link name" />
          <Field label="" value={item.path} onChange={(v) => updateItem(i, "path", v)} placeholder="/path" />
          <button onClick={() => removeItem(i)} className="text-gray-400 hover:text-red-500 mt-1"><X size={16} /></button>
        </div>
      ))}
      <button onClick={addItem} className="flex items-center gap-2 text-sm text-primary font-medium hover:underline"><Plus size={16} /> Add Link</button>
    </div>
  );
}

function BreadcrumbsEditor({ value, onChange }) {
  const keys = ["services", "departments", "doctors", "about", "accreditations", "gallery", "contact", "communityServices", "blog", "privacy", "terms"];
  const pages = value && typeof value === "object" ? value : {};
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-display font-bold text-charcoal mb-4">Page Headers</h2>
      {keys.map((key) => (
        <div key={key} className="p-4 border border-light-gray rounded-xl space-y-3">
          <h3 className="font-display font-bold text-charcoal capitalize">{key.replace(/([A-Z])/g, " $1")}</h3>
          <Field label="Title" value={pages[key]?.title || ""} onChange={(v) => onChange({ ...pages, [key]: { ...pages[key], title: v } })} />
          <Field label="Subtitle" value={pages[key]?.subtitle || ""} onChange={(v) => onChange({ ...pages, [key]: { ...pages[key], subtitle: v } })} />
        </div>
      ))}
    </div>
  );
}

function LegalEditor({ value, onChange }) {
  const sections2 = Array.isArray(value?.sections) ? value.sections : [];
  return (
    <div className="space-y-4">
      <Field label="Title" value={value?.title} onChange={(v) => onChange({ ...value, title: v })} />
      <Field label="Last Updated" value={value?.lastUpdated} onChange={(v) => onChange({ ...value, lastUpdated: v })} />
      <Field label="Intro" value={value?.intro} type="textarea" rows={2} onChange={(v) => onChange({ ...value, intro: v })} />
      <h3 className="font-display font-bold text-charcoal pt-2 border-t border-light-gray">Sections</h3>
      {sections2.map((s, i) => (
        <div key={i} className="p-4 border border-light-gray rounded-xl space-y-3 relative">
          <button onClick={() => onChange({ ...value, sections: sections2.filter((_, idx) => idx !== i) })} className="absolute top-2 right-2 text-gray-400 hover:text-red-500"><X size={16} /></button>
          <Field label="Heading" value={s.heading} onChange={(v) => { const arr = [...sections2]; arr[i] = { ...arr[i], heading: v }; onChange({ ...value, sections: arr }); }} />
          <Field label="Content" value={s.content} type="textarea" rows={3} onChange={(v) => { const arr = [...sections2]; arr[i] = { ...arr[i], content: v }; onChange({ ...value, sections: arr }); }} />
        </div>
      ))}
      <button onClick={() => onChange({ ...value, sections: [...sections2, { heading: "", content: "" }] })} className="flex items-center gap-2 text-sm text-primary font-medium hover:underline"><Plus size={16} /> Add Section</button>
    </div>
  );
}

function ContactEditor({ value, onChange }) {
  return (
    <div className="space-y-4">
      <Field label="Phone" value={value?.phone} onChange={(v) => onChange({ ...value, phone: v })} placeholder="08033460998" />
      <Field label="Phone 2" value={value?.phone2} onChange={(v) => onChange({ ...value, phone2: v })} placeholder="08107984580" />
      <Field label="Email" value={value?.email} onChange={(v) => onChange({ ...value, email: v })} placeholder="info@oandamedicalcentre.com" />
      <Field label="Address" value={value?.address} onChange={(v) => onChange({ ...value, address: v })} placeholder="HN D2, Asero Estate" />
      <Field label="Hours (comma-separated)" value={Array.isArray(value?.hours) ? value.hours.join(", ") : ""} onChange={(v) => onChange({ ...value, hours: v.split(", ").filter(Boolean) })} placeholder="Mon-Fri: 8:00 AM - 6:00 PM, Sat: 9:00 AM - 4:00 PM" />
    </div>
  );
}

function SocialEditor({ value, onChange }) {
  return (
    <div className="space-y-4">
      {["facebook", "instagram", "twitter", "linkedin", "youtube", "tiktok"].map((platform) => (
        <Field key={platform} label={platform.charAt(0).toUpperCase() + platform.slice(1)} value={value?.[platform]} onChange={(v) => onChange({ ...value, [platform]: v })} placeholder={`https://${platform}.com/...`} />
      ))}
    </div>
  );
}

function SEOEditor({ value, onChange }) {
  return (
    <div className="space-y-4">
      <Field label="Site Title" value={value?.title} onChange={(v) => onChange({ ...value, title: v })} placeholder="O&A Medical Centre" />
      <Field label="Meta Description" value={value?.description} onChange={(v) => onChange({ ...value, description: v })} type="textarea" rows={3} placeholder="Description for search engines" />
      <Field label="Meta Keywords" value={value?.keywords} onChange={(v) => onChange({ ...value, keywords: v })} type="textarea" rows={2} placeholder="hospital, clinic, Abeokuta" />
    </div>
  );
}

function NewsEditor({ value, onChange }) {
  const items = Array.isArray(value) ? value : [];
  const updateItem = (i, key, val) => {
    const s = [...items];
    s[i] = { ...s[i], [key]: val };
    onChange(s);
  };
  const addItem = () => {
    onChange([...items, { title: "", excerpt: "", date: "", category: "" }]);
  };
  const removeItem = (i) => {
    onChange(items.filter((_, idx) => idx !== i));
  };
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-display font-bold text-charcoal mb-4">News &amp; Updates</h2>
      {items.map((item, i) => (
        <div key={i} className="p-4 border border-light-gray rounded-xl space-y-3 relative">
          <button onClick={() => removeItem(i)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500"><X size={16} /></button>
          <Field label="Title" value={item.title} onChange={(v) => updateItem(i, "title", v)} placeholder="News title" />
          <Field label="Excerpt" value={item.excerpt} onChange={(v) => updateItem(i, "excerpt", v)} type="textarea" rows={3} placeholder="Short summary" />
          <div className="grid grid-cols-2 gap-3">
            <Field label="Date" value={item.date} onChange={(v) => updateItem(i, "date", v)} placeholder="January 2026" />
            <Field label="Category" value={item.category} onChange={(v) => updateItem(i, "category", v)} placeholder="Announcement" />
          </div>
        </div>
      ))}
      <button onClick={addItem} className="flex items-center gap-2 text-sm text-primary font-medium hover:underline"><Plus size={16} /> Add News Item</button>
    </div>
  );
}

function TestimonialsEditor({ value, onChange }) {
  const [uploading, setUploading] = useState(null);
  const items = Array.isArray(value) ? value : [];
  const updateItem = (i, key, val) => {
    const s = [...items];
    s[i] = { ...s[i], [key]: val };
    onChange(s);
  };
  const addItem = () => {
    onChange([...items, { name: "", text: "", rating: 5, department: "", avatar: "" }]);
  };
  const removeItem = (i) => {
    onChange(items.filter((_, idx) => idx !== i));
  };
  const handleUpload = async (i, file) => {
    if (!file) return;
    setUploading(i);
    try {
      const { data } = await blogApi.uploadImage(file);
      updateItem(i, "avatar", data.url);
    } catch { /* ignore */ } finally { setUploading(null); }
  };
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-display font-bold text-charcoal mb-4">Patient Testimonials</h2>
      {items.map((item, i) => (
        <div key={i} className="p-4 border border-light-gray rounded-xl space-y-3 relative">
          <button onClick={() => removeItem(i)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500"><X size={16} /></button>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-light/80 flex items-center justify-center overflow-hidden shrink-0">
              {item.avatar ? (
                <img src={item.avatar} alt={item.name} className="w-full h-full object-cover" />
              ) : (
                <ImagePlus size={20} className="text-gray-400" />
              )}
            </div>
            <div className="flex-1">
              <Field label="Name" value={item.name} onChange={(v) => updateItem(i, "name", v)} placeholder="Patient name" />
              <label className="inline-flex items-center gap-2 mt-2 text-xs text-primary font-medium cursor-pointer hover:underline">
                <ImagePlus size={14} />
                {uploading === i ? "Uploading…" : item.avatar ? "Change Photo" : "Upload Photo"}
                <input type="file" accept="image/*" className="hidden" disabled={uploading === i} onChange={(e) => handleUpload(i, e.target.files?.[0])} />
              </label>
            </div>
          </div>
          <Field label="Review" value={item.text} onChange={(v) => updateItem(i, "text", v)} type="textarea" rows={3} placeholder="Testimonial text" />
          <Field label="Department" value={item.department} onChange={(v) => updateItem(i, "department", v)} placeholder="e.g. General, OPD" />
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1.5">Rating</label>
            <select value={item.rating} onChange={(e) => updateItem(i, "rating", Number(e.target.value))} className="px-4 py-2 rounded-xl border border-light-gray text-sm">
              {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} Stars</option>)}
            </select>
          </div>
        </div>
      ))}
      <button onClick={addItem} className="flex items-center gap-2 text-sm text-primary font-medium hover:underline"><Plus size={16} /> Add Testimonial</button>
    </div>
  );
}

function PartnersEditor({ value, onChange }) {
  const items = Array.isArray(value) ? value : [];
  const updateItem = (i, key, val) => {
    const s = [...items];
    s[i] = { ...s[i], [key]: val };
    onChange(s);
  };
  const addItem = () => {
    onChange([...items, { name: "", logo: "", url: "", type: "Partner" }]);
  };
  const removeItem = (i) => {
    onChange(items.filter((_, idx) => idx !== i));
  };
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-display font-bold text-charcoal mb-4">HMO / Corporate Partners</h2>
      {items.map((item, i) => (
        <div key={i} className="p-4 border border-light-gray rounded-xl space-y-3 relative">
          <button onClick={() => removeItem(i)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500"><X size={16} /></button>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Field label="Name" value={item.name} onChange={(v) => updateItem(i, "name", v)} placeholder="Partner name" />
            <Field label="Type" value={item.type} onChange={(v) => updateItem(i, "type", v)} placeholder="HMO" />
          </div>
          <Field label="Logo URL" value={item.logo} onChange={(v) => updateItem(i, "logo", v)} placeholder="/images/partner.png" />
          <Field label="Website URL" value={item.url} onChange={(v) => updateItem(i, "url", v)} placeholder="https://..." />
        </div>
      ))}
      <button onClick={addItem} className="flex items-center gap-2 text-sm text-primary font-medium hover:underline"><Plus size={16} /> Add Partner</button>
    </div>
  );
}