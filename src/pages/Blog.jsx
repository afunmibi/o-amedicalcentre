import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Calendar, Clock, ArrowRight, Search, ExternalLink } from "lucide-react";
import BreadcrumbHero from "../components/Hero/BreadcrumbHero";
import { blog as blogApi } from "../services/api";
import blogPostsStatic, { blogCategories as staticCategories } from "../data/blog";
import Card from "../components/Common/Card";
import { SEO, BLOG_FALLBACK_IMAGES } from "../utils/constants";
import { useSiteContent } from "../context/SiteContentContext";

export default function Blog() {
  const { getBreadcrumbs } = useSiteContent();
  const crumb = getBreadcrumbs().blog || {};
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [categories, setCategories] = useState(staticCategories);
  const debounceRef = useRef(null);

  const fetchPosts = (searchTerm = "", category = "") => {
    const params = { per_page: 50 };
    if (searchTerm) params.search = searchTerm;
    if (category) params.category = category;
    blogApi.list(params)
      .then(({ data }) => {
        setPosts(data.data || []);
        const cats = [...new Set((data.data || []).map((p) => p.category))];
        if (cats.length > 0) setCategories(cats);
      })
      .catch(() => setPosts(blogPostsStatic))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleSearch = (value) => {
    setSearch(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setLoading(true);
      fetchPosts(value, activeCategory === "All" ? "" : activeCategory);
    }, 300);
  };

  const handleCategory = (cat) => {
    setActiveCategory(cat);
    setLoading(true);
    fetchPosts(search, cat === "All" ? "" : cat);
  };

  const filtered = activeCategory === "All"
    ? posts
    : posts.filter((post) => post.category === activeCategory);

  return (
    <>
      <Helmet>
        <title>{SEO.blog.title}</title>
        <meta name="description" content={SEO.blog.description} />
      </Helmet>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <BreadcrumbHero
          title={crumb.title || "Our Blog"}
          subtitle={crumb.subtitle || "Health tips, news, and insights from the O & A Medical Centre team"}
          breadcrumbs={[{ name: "Blog" }]}
        />
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-10">
              <div className="flex gap-2 flex-wrap">
                {["All", ...categories].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      activeCategory === cat
                        ? "gradient-bg text-white shadow-md"
                        : "bg-light/50 text-gray-600 hover:bg-light border border-light-gray"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="relative w-full md:w-72">
                <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  value={search}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="Search articles..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
                />
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white rounded-2xl overflow-hidden card-shadow animate-pulse">
                    <div className="aspect-video bg-gray-100" />
                    <div className="p-6 space-y-3">
                      <div className="h-3 bg-gray-100 rounded w-1/3" />
                      <div className="h-5 bg-gray-100 rounded w-full" />
                      <div className="h-4 bg-gray-100 rounded w-2/3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <p className="text-lg">No articles found</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filtered.map((post, i) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link to={`/blog/${post.slug}`} className="group block">
                      <Card className="h-full overflow-hidden hover:shadow-xl transition-all duration-300">
                        <div className="aspect-video overflow-hidden">
                          {(() => {
                            const fallbackImg = BLOG_FALLBACK_IMAGES[post.id % BLOG_FALLBACK_IMAGES.length];
                            return (
                              <img
                                src={post.image || fallbackImg}
                                alt={post.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                loading="lazy"
                                onError={(e) => {
                                  e.target.src = fallbackImg;
                                }}
                              />
                            );
                          })()}
                        </div>
                        <div className="p-6">
                          <div className="flex items-center gap-3 text-xs text-gray-500 mb-3 flex-wrap">
                            <span className="px-2.5 py-1 bg-primary/5 text-primary rounded-full text-xs font-medium">
                              {post.category}
                            </span>
                            {post.is_auto_generated && post.source_name && (
                              <span className="px-2.5 py-1 bg-amber-50 text-amber-600 rounded-full text-xs font-medium flex items-center gap-1">
                                <ExternalLink size={10} />
                                {post.source_name}
                              </span>
                            )}
                            <span className="flex items-center gap-1">
                              <Calendar size={12} />
                              {new Date(post.created_at || post.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                            </span>
                            {post.read_time && (
                              <span className="flex items-center gap-1">
                                <Clock size={12} />
                                {post.read_time}
                              </span>
                            )}
                          </div>
                          <h3 className="text-lg font-display font-bold text-charcoal mb-2 group-hover:text-primary transition-colors line-clamp-2">
                            {post.title}
                          </h3>
                          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500">By {post.author}</span>
                            <span className="text-primary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                              Read More <ArrowRight size={14} />
                            </span>
                          </div>
                        </div>
                      </Card>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>
      </motion.div>
    </>
  );
}
