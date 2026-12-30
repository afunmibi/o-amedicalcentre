import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft, ArrowRight, Calendar, MapPin, Tag, Phone, X, HeartHandshake, Heart,
  Image as ImageIcon, ChevronLeft, ChevronRight,
} from "lucide-react";
import BreadcrumbHero from "../components/Hero/BreadcrumbHero";
import Card from "../components/Common/Card";
import ServiceCard from "../components/Community/ServiceCard";
import NotFound from "./NotFound";
import { communityServices as communityApi } from "../services/api";
import staticServices from "../data/communityServices";
import { communityIconMap, communityCategoryIconMap } from "../utils/communityIcons";
import { APP_NAME, CONTACT } from "../utils/constants";

export default function CommunityServiceDetail() {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [galleryLightbox, setGalleryLightbox] = useState({ open: false, index: 0 });
  const galleryImages = Array.isArray(service?.gallery_images)
    ? service.gallery_images
    : (Array.isArray(service?.galleryImages) ? service.galleryImages : []);
  const galleryVideos = Array.isArray(service?.gallery_videos)
    ? service.gallery_videos
    : (Array.isArray(service?.galleryVideos) ? service.galleryVideos : []);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);

      try {
        const { data } = await communityApi.show(id);
        if (cancelled) return;

        setService(data);
        setImageFailed(false);

        try {
          const { data: listData } = await communityApi.list({
            category: data.category,
            per_page: 4,
          });

          if (!cancelled) {
            setRelated(
              (listData.data || [])
                .filter((item) => String(item.id) !== String(data.id))
                .slice(0, 3)
            );
          }
        } catch {
          if (!cancelled) setRelated([]);
        }
      } catch {
        if (cancelled) return;

        // Fall back to static data only when a matching static entry exists.
        // Otherwise (backend says 404 / unreachable) show the NotFound page.
        const fallback = staticServices.find((item) => String(item.id) === String(id)) || null;
        if (fallback) {
          setService(fallback);
          setImageFailed(false);
          setRelated(
            staticServices
              .filter((item) => item.category === fallback.category && item.id !== fallback.id)
              .slice(0, 3)
          );
          return;
        }

        setService(null);
        setRelated([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  useEffect(() => {
    if (!lightbox && !galleryLightbox.open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setLightbox(false);
        setGalleryLightbox({ open: false, index: 0 });
      }
      if (galleryLightbox.open && galleryImages.length > 1) {
        if (event.key === "ArrowRight") {
          setGalleryLightbox((prev) => ({
            ...prev,
            index: (prev.index + 1) % galleryImages.length,
          }));
        }
        if (event.key === "ArrowLeft") {
          setGalleryLightbox((prev) => ({
            ...prev,
            index: (prev.index - 1 + galleryImages.length) % galleryImages.length,
          }));
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [lightbox, galleryLightbox.open, galleryImages.length]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-light/30">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" />
          <p className="text-gray-500 mt-4 text-sm">Loading programme...</p>
        </div>
      </div>
    );
  }

  if (!service) return <NotFound />;

  const Icon = communityIconMap[service.icon] || communityCategoryIconMap[service.category] || Heart;
  const category = service.category || "Community Outreach";
  const description = service.description || "More details about this community programme will be shared soon.";
  const serviceUrl = `https://oandamedicalcentre.com/community-services/${service.id}`;
  const pageTitle = `${service.title} - Community Services - ${APP_NAME}`;
  const absoluteImage = service.image
    ? service.image.startsWith("http")
      ? service.image
      : `https://oandamedicalcentre.com${service.image.startsWith("/") ? "" : "/"}${service.image}`
    : null;
  const metaDescription = description.length > 160
    ? `${description.slice(0, 157)}...`
    : description;
  const hasImage = Boolean(service.image) && !imageFailed;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: service.title,
    description: metaDescription,
    url: serviceUrl,
    ...(absoluteImage
      ? { primaryImageOfPage: { "@type": "ImageObject", url: absoluteImage } }
      : {}),
    about: {
      "@type": "MedicalOrganization",
      name: APP_NAME,
      url: "https://oandamedicalcentre.com",
    },
  };

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={serviceUrl} />
        <meta property="og:title" content={`${service.title} - ${APP_NAME}`} />
        <meta property="og:description" content={metaDescription} />
        {absoluteImage && <meta property="og:image" content={absoluteImage} />}
        <meta property="og:url" content={serviceUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content={APP_NAME} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${service.title} - ${APP_NAME}`} />
        <meta name="twitter:description" content={metaDescription} />
        {absoluteImage && <meta name="twitter:image" content={absoluteImage} />}
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <BreadcrumbHero
          title={service.title}
          subtitle={category}
          breadcrumbs={[
            { name: "Community Services", path: "/community-services" },
            { name: service.title },
          ]}
        />

        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              to="/community-services"
              className="inline-flex items-center gap-2 text-primary hover:underline mb-8"
            >
              <ArrowLeft size={18} /> Back to Community Services
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2">
                <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 border border-light-gray/50">
                  {hasImage ? (
                    <button
                      type="button"
                      onClick={() => setLightbox(true)}
                      className="block w-full cursor-zoom-in"
                      aria-label={`View full image of ${service.title}`}
                    >
                      <img
                        src={service.image}
                        alt={service.title}
                        className="block mx-auto max-h-[640px] w-auto max-w-full object-contain"
                        onError={() => setImageFailed(true)}
                      />
                    </button>
                  ) : (
                    <div className="aspect-[16/9] w-full flex items-center justify-center">
                      <div className="w-24 h-24 rounded-3xl gradient-bg flex items-center justify-center">
                        <Icon size={48} className="text-white" />
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-6 mb-8 text-sm text-gray-500">
                  <span className="px-3 py-1 bg-primary/5 text-primary rounded-full text-xs font-medium">
                    {category}
                  </span>
                  {service.date && (
                    <span className="flex items-center gap-1.5">
                      <Calendar size={15} /> {service.date}
                    </span>
                  )}
                  {service.location && (
                    <span className="flex items-center gap-1.5">
                      <MapPin size={15} /> {service.location}
                    </span>
                  )}
                </div>

                <h2 className="text-2xl font-display font-bold text-charcoal mb-4">
                  About this programme
                </h2>
                <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                  {description}
                </p>

                <div className="mt-10 rounded-2xl bg-light/50 border border-light-gray/60 p-6">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <HeartHandshake size={20} />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-charcoal mb-1">
                        Our commitment to the community
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        At {APP_NAME}, we believe quality healthcare should reach beyond our hospital walls.
                        This programme is part of our ongoing effort to support healthier families across
                        Abeokuta and Ogun State.
                      </p>
                    </div>
                  </div>
                </div>

              </div>

              <aside className="space-y-6">
                <Card hover={false}>
                  <h3 className="font-display font-bold text-charcoal mb-4">Programme details</h3>
                  <dl className="space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <Tag size={16} className="text-primary mt-0.5 shrink-0" />
                      <div>
                        <dt className="text-xs text-gray-400 uppercase tracking-wide">Category</dt>
                        <dd className="font-medium text-charcoal mt-0.5">{category}</dd>
                      </div>
                    </div>

                    {service.date && (
                      <div className="flex items-start gap-3">
                        <Calendar size={16} className="text-primary mt-0.5 shrink-0" />
                        <div>
                          <dt className="text-xs text-gray-400 uppercase tracking-wide">Date</dt>
                          <dd className="font-medium text-charcoal mt-0.5">{service.date}</dd>
                        </div>
                      </div>
                    )}

                    {service.location && (
                      <div className="flex items-start gap-3">
                        <MapPin size={16} className="text-primary mt-0.5 shrink-0" />
                        <div>
                          <dt className="text-xs text-gray-400 uppercase tracking-wide">Location</dt>
                          <dd className="font-medium text-charcoal mt-0.5">{service.location}</dd>
                        </div>
                      </div>
                    )}

                    <div className="flex items-start gap-3">
                      <HeartHandshake size={16} className="text-primary mt-0.5 shrink-0" />
                      <div>
                        <dt className="text-xs text-gray-400 uppercase tracking-wide">Organised by</dt>
                        <dd className="font-medium text-charcoal mt-0.5">{APP_NAME}</dd>
                      </div>
                    </div>
                  </dl>
                </Card>

                <div className="rounded-2xl p-6 gradient-bg text-white card-shadow">
                  <h3 className="font-display font-bold text-lg mb-2">Want to get involved?</h3>
                  <p className="text-white/80 text-sm leading-relaxed mb-5">
                    We welcome partners, volunteers, and community organisations who share our vision
                    of accessible healthcare.
                  </p>
                  <div className="space-y-3">
                    <Link
                      to="/contact"
                      className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-white text-primary rounded-xl text-sm font-semibold hover:bg-light transition-colors"
                    >
                      Contact us <ArrowRight size={16} />
                    </Link>
                    <a
                      href={`tel:${CONTACT.phone}`}
                      className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-white/10 border border-white/30 text-white rounded-xl text-sm font-semibold hover:bg-white/20 transition-colors"
                    >
                      <Phone size={16} /> {CONTACT.phone}
                    </a>
                  </div>
                </div>
              </aside>
            </div>

            {galleryImages.length ? (
              <div className="mt-14 pt-12 border-t border-light-gray/70">
                <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
                  <div>
                    <div className="flex items-center gap-3">
                      <h2 className="text-2xl font-display font-bold text-charcoal">
                        Photo Gallery
                      </h2>
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                        {galleryImages.length} {galleryImages.length === 1 ? "photo" : "photos"}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      Click any photo to view it full size.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {galleryImages.map((url, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setGalleryLightbox({ open: true, index: i })}
                      className="group relative overflow-hidden rounded-2xl aspect-[4/3] bg-light/50 border border-light-gray/60 shadow-sm hover:shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/40"
                    >
                      <img
                        src={url}
                        alt={`${service.title} gallery photo ${i + 1}`}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="w-10 h-10 rounded-full bg-white/90 text-charcoal flex items-center justify-center shadow-md transform scale-90 group-hover:scale-100 transition-transform duration-300">
                          <ImageIcon size={18} />
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {galleryVideos.length ? (
              <div className="mt-14 pt-12 border-t border-light-gray/70">
                <div className="flex items-center gap-3 mb-6">
                  <h2 className="text-2xl font-display font-bold text-charcoal">
                    Programme Videos
                  </h2>
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                    {galleryVideos.length} {galleryVideos.length === 1 ? "video" : "videos"}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {galleryVideos.map((url, i) => (
                    <div
                      key={i}
                      className="aspect-video rounded-2xl overflow-hidden border border-light-gray/70 bg-black shadow-sm"
                    >
                      <video
                        controls
                        playsInline
                        preload="metadata"
                        poster={galleryImages[0]}
                        className="w-full h-full object-cover"
                      >
                        <source src={url} type="video/mp4" />
                      </video>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </section>

        {related.length > 0 && (
          <section className="py-16 bg-light/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-end justify-between gap-4 mb-8">
                <div>
                  <h2 className="text-2xl md:text-3xl font-display font-bold text-charcoal">
                    More community programmes
                  </h2>
                  <p className="text-gray-500 text-sm mt-1">
                    Other ways we are serving our community.
                  </p>
                </div>
                <Link
                  to="/community-services"
                  className="hidden sm:inline-flex items-center gap-1 text-primary font-medium hover:underline"
                >
                  View all <ArrowRight size={16} />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {related.map((item, i) => (
                  <ServiceCard key={item.id} service={item} index={i} />
                ))}
              </div>
            </div>
          </section>
        )}

        <AnimatePresence>
          {lightbox && hasImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
              onClick={() => setLightbox(false)}
              role="dialog"
              aria-modal="true"
              aria-label={`${service.title} image`}
            >
              <button
                type="button"
                onClick={() => setLightbox(false)}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/10 text-white/80 hover:text-white hover:bg-white/20 transition-colors"
                aria-label="Close image"
              >
                <X size={24} />
              </button>
              <motion.img
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                src={service.image}
                alt={service.title}
                className="max-h-[85vh] max-w-full rounded-xl object-contain"
                onClick={(event) => event.stopPropagation()}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {galleryLightbox.open && galleryImages.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
              onClick={() => setGalleryLightbox({ open: false, index: 0 })}
              role="dialog"
              aria-modal="true"
              aria-label={`${service.title} gallery`}
            >
              <button
                type="button"
                onClick={() => setGalleryLightbox({ open: false, index: 0 })}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/10 text-white/80 hover:text-white hover:bg-white/20 transition-colors"
                aria-label="Close gallery"
              >
                <X size={24} />
              </button>

              {galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      setGalleryLightbox((prev) => ({
                        ...prev,
                        index: (prev.index - 1 + galleryImages.length) % galleryImages.length,
                      }));
                    }}
                    className="absolute left-4 p-2 rounded-full bg-white/10 text-white/80 hover:text-white hover:bg-white/20 transition-colors"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={28} />
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      setGalleryLightbox((prev) => ({
                        ...prev,
                        index: (prev.index + 1) % galleryImages.length,
                      }));
                    }}
                    className="absolute right-4 p-2 rounded-full bg-white/10 text-white/80 hover:text-white hover:bg-white/20 transition-colors"
                    aria-label="Next image"
                  >
                    <ChevronRight size={28} />
                  </button>
                </>
              )}

              <motion.img
                key={galleryImages[galleryLightbox.index]}
                initial={{ scale: 0.95, opacity: 0.6 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0.6 }}
                src={galleryImages[galleryLightbox.index]}
                alt={`${service.title} gallery photo ${galleryLightbox.index + 1}`}
                className="block mx-auto max-h-[85vh] max-w-full rounded-xl object-contain"
                onClick={(event) => event.stopPropagation()}
              />

              <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm text-white/70">
                {galleryLightbox.index + 1} / {galleryImages.length}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
