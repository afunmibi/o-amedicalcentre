import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, Calendar, Clock, Tag, Share2, ExternalLink } from "lucide-react";
import { blog as blogApi } from "../services/api";
import blogPostsStatic from "../data/blog";
import NotFound from "./NotFound";
import Button from "../components/Common/Button";
import { APP_NAME, CONTACT, BLOG_FALLBACK_IMAGES } from "../utils/constants";

const shareLinks = (url, title) => ({
  facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
  whatsapp: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
  linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
});

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    blogApi.showBySlug(slug)
      .then(({ data }) => {
        setPost(data);
        return blogApi.list({ category: data.category, per_page: 4 });
      })
      .then(({ data }) => {
        setRelated((data.data || []).filter((p) => p.slug !== slug).slice(0, 3));
      })
      .catch(() => {
        const staticPost = blogPostsStatic.find((p) => p.slug === slug);
        setPost(staticPost || null);
        if (staticPost) {
          setRelated(blogPostsStatic.filter((p) => p.category === staticPost.category && p.slug !== slug).slice(0, 3));
        }
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!post) return <NotFound />;

  const postUrl = `https://oandamedicalcentre.com/blog/${post.slug}`;
  const shares = shareLinks(postUrl, post.title);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    author: { "@type": "Person", name: post.author },
    publisher: { "@type": "Organization", name: APP_NAME },
    datePublished: post.created_at || post.date,
    mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
  };

  if (post.is_auto_generated && post.source_url) {
    jsonLd.isBasedOn = post.source_url;
  }

  return (
    <>
      <Helmet>
        <title>{post.title} - {APP_NAME}</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={`${post.title} - ${APP_NAME}`} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={post.image} />
        <meta property="og:url" content={postUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content={APP_NAME} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${post.title} - ${APP_NAME}`} />
        <meta name="twitter:description" content={post.excerpt} />
        <meta name="twitter:image" content={post.image} />
        <meta property="article:published_time" content={post.created_at || post.date} />
        <meta property="article:tag" content={(post.tags || []).join(", ")} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <article className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link to="/blog" className="inline-flex items-center gap-2 text-primary hover:underline mb-8">
              <ArrowLeft size={18} /> Back to Blog
            </Link>

            <div className="flex items-center gap-4 text-sm text-gray-500 mb-4 flex-wrap">
              <span className="px-3 py-1 bg-primary/5 text-primary rounded-full text-xs font-medium">
                {post.category}
              </span>
              {post.is_auto_generated && post.source_name && (
                <span className="px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-xs font-medium flex items-center gap-1">
                  <ExternalLink size={12} />
                  {post.source_name}
                </span>
              )}
              <span className="flex items-center gap-1.5">
                <Calendar size={14} />
                {new Date(post.created_at || post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
              </span>
              {post.read_time && (
                <span className="flex items-center gap-1.5">
                  <Clock size={14} />
                  {post.read_time}
                </span>
              )}
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-charcoal mb-6 leading-tight">
              {post.title}
            </h1>

            <div className="flex items-center gap-3 mb-10 pb-10 border-b border-light-gray">
              <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-white font-bold">
                {post.author?.charAt(0)}
              </div>
              <div>
                <p className="font-medium text-charcoal">{post.author}</p>
                <p className="text-sm text-gray-500">{post.author_role}</p>
                {post.is_auto_generated && post.source_url && (
                  <a href={post.source_url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline inline-flex items-center gap-1 mt-0.5">
                    <ExternalLink size={10} /> View original source
                  </a>
                )}
              </div>
            </div>

            <div className="aspect-video rounded-2xl overflow-hidden mb-10">
              <img
                src={post.image || BLOG_FALLBACK_IMAGES[post.id % BLOG_FALLBACK_IMAGES.length]}
                alt={post.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = BLOG_FALLBACK_IMAGES[post.id % BLOG_FALLBACK_IMAGES.length];
                }}
              />
            </div>

            <div className="prose prose-lg max-w-none">
              {(post.content || "").split("\n\n").map((paragraph, i) => (
                <p key={i} className="text-gray-600 leading-relaxed mb-6">{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-light-gray flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2 items-center">
                <Tag size={16} className="text-gray-400" />
                {(post.tags || []).map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-light/50 text-gray-600 rounded-full text-xs font-medium capitalize">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500 flex items-center gap-1 mr-1">
                  <Share2 size={14} /> Share
                </span>
                <a href={shares.facebook} target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors" aria-label="Share on Facebook">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
                </a>
                <a href={shares.twitter} target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-sky-50 text-sky-600 hover:bg-sky-100 transition-colors" aria-label="Share on Twitter">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
                <a href={shares.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors" aria-label="Share on LinkedIn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href={shares.whatsapp} target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-green-50 text-green-600 hover:bg-green-100 transition-colors" aria-label="Share on WhatsApp">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </a>
              </div>
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <section className="py-20 bg-light/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl md:text-3xl font-display font-bold text-charcoal mb-10 text-center">
                Related Articles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {related.map((rp) => (
                  <Link key={rp.id} to={`/blog/${rp.slug}`} className="group block">
                    <div className="bg-white rounded-2xl overflow-hidden card-shadow hover:shadow-xl transition-all">
                      <div className="aspect-video overflow-hidden">
                        <img
                          src={rp.image || BLOG_FALLBACK_IMAGES[rp.id % BLOG_FALLBACK_IMAGES.length]}
                          alt={rp.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                          onError={(e) => {
                            e.target.src = BLOG_FALLBACK_IMAGES[rp.id % BLOG_FALLBACK_IMAGES.length];
                          }}
                        />
                      </div>
                      <div className="p-5">
                        <span className="text-xs text-primary font-medium">{rp.category}</span>
                        <h3 className="text-base font-display font-bold text-charcoal mt-1 group-hover:text-primary transition-colors line-clamp-2">
                          {rp.title}
                        </h3>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-charcoal mb-4">
              Want to Book an Appointment?
            </h2>
            <p className="text-gray-600 mb-8 max-w-lg mx-auto">
              Our team is ready to provide you with quality healthcare services. Schedule your visit today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg" href={`tel:${CONTACT.phone}`}>Book Appointment</Button>
              <Button variant="secondary" size="lg" to="/services">Our Services</Button>
            </div>
          </div>
        </section>
      </motion.div>
    </>
  );
}
