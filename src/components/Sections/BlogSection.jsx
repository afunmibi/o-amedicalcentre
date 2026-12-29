import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { blog as blogApi } from "../../services/api";
import blogPostsStatic from "../../data/blog";
import Card from "../Common/Card";

export default function BlogSection() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    blogApi.list({ per_page: 3 })
      .then(({ data }) => setPosts(data.data || []))
      .catch(() => setPosts(blogPostsStatic.slice(0, 3)));
  }, []);

  if (posts.length === 0) return null;

  return (
    <section className="py-20 bg-light/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">Health Blog</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal mt-2 mb-4">
            Latest from Our Blog
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Health tips, news, and insights from our medical team
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link to={`/blog/${post.slug}`} className="group block h-full">
                <Card className="h-full overflow-hidden hover:shadow-xl transition-all duration-300">
                  {post.image && (
                    <div className="aspect-video overflow-hidden">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    </div>
                  )}
                  <div className="p-5">
                    <div className="flex items-center gap-3 text-xs text-gray-500 mb-3 flex-wrap">
                      <span className="px-2.5 py-1 bg-primary/5 text-primary rounded-full text-xs font-medium">{post.category}</span>
                      <span className="flex items-center gap-1"><Calendar size={12} />{new Date(post.created_at || post.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
                      {post.read_time && <span className="flex items-center gap-1"><Clock size={12} />{post.read_time}</span>}
                    </div>
                    <h3 className="text-base font-display font-bold text-charcoal mb-2 group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
                    <p className="text-gray-600 text-sm line-clamp-2">{post.excerpt}</p>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 gradient-bg text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all"
          >
            View All Articles <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
