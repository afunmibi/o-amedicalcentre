import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Search, Filter } from "lucide-react";
import BreadcrumbHero from "../components/Hero/BreadcrumbHero";
import { communityServices as communityApi } from "../services/api";
import staticServices, { serviceCategories as staticCategories } from "../data/communityServices";
import ServiceCard from "../components/Community/ServiceCard";
import { useSiteContent } from "../context/SiteContentContext";

export default function CommunityServices() {
  const { getBreadcrumbs } = useSiteContent();
  const crumb = getBreadcrumbs().communityServices || {};
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [categories, setCategories] = useState(staticCategories);

  useEffect(() => {
    communityApi.list({ per_page: 50 })
      .then(({ data }) => {
        const items = data.data || [];
        setServices(items);
        const cats = [...new Set(items.map((s) => s.category).filter(Boolean))];
        setCategories(cats.length > 0 ? ["All", ...cats] : staticCategories);
      })
      .catch(() => setServices(staticServices))
      .finally(() => setLoading(false));
  }, []);

  const query = search.trim().toLowerCase();
  const filtered = services.filter((s) => {
    const matchSearch = !query || [s.title, s.description, s.category, s.location]
      .some((value) => value?.toLowerCase().includes(query));
    const matchCategory = activeCategory === "All" || s.category === activeCategory;
    return matchSearch && matchCategory;
  });

  const hasFilters = query !== "" || activeCategory !== "All";
  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All");
  };

  return (
    <>
      <Helmet>
        <title>Community Services - O & A Medical Centre Abeokuta</title>
        <meta name="description" content="O & A Medical Centre's community outreach programs and services across Abeokuta, Ogun State." />
      </Helmet>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <BreadcrumbHero
          title={crumb.title || "Community Services"}
          subtitle={crumb.subtitle || "Giving back through health outreach, education, and compassionate service to our community"}
          breadcrumbs={[{ name: "Community Services" }]}
        />

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search community services..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-1.5 ${
                      activeCategory === cat
                        ? "gradient-bg text-white shadow-lg shadow-primary/30"
                        : "bg-light/50 text-charcoal/70 border border-light-gray hover:border-primary/30"
                    }`}
                  >
                    <Filter size={14} />
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 mb-6">
              <p className="text-sm text-gray-500">
                {loading
                  ? "Loading programmes..."
                  : `${filtered.length} programme${filtered.length === 1 ? "" : "s"}`}
              </p>
              {hasFilters && !loading && (
                <button
                  onClick={clearFilters}
                  className="text-sm font-medium text-primary hover:underline"
                >
                  Clear filters
                </button>
              )}
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="rounded-2xl bg-gray-50 animate-pulse h-72" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-500 text-lg mb-4">No community services found matching your criteria.</p>
                {hasFilters && (
                  <button
                    onClick={clearFilters}
                    className="px-5 py-2.5 gradient-bg text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            ) : (
              <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((service, i) => (
                  <ServiceCard key={service.id} service={service} index={i} />
                ))}
              </motion.div>
            )}
          </div>
        </section>
      </motion.div>
    </>
  );
}
