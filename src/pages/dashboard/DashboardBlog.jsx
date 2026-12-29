import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Plus, Search, Edit3, Trash2, Eye, EyeOff, ExternalLink } from "lucide-react";
import { blog as blogApi } from "../../services/api";
import { useModal } from "../../context/ModalContext";
import BlogForm from "../../components/Forms/BlogForm";
import { TableSkeleton } from "../../components/Skeletons/Skeletons";
import Toast from "../../components/Common/Toast";

export default function DashboardBlog() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({});
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [deleting, setDeleting] = useState(null);
  const { openModal, closeModal } = useModal();

  const fetch = useCallback(() => {
    setLoading(true);
    blogApi.list({ search, page, per_page: 10 })
      .then(({ data }) => { setList(data.data || []); setMeta(data); })
      .catch(() => setErr("Failed to load posts"))
      .finally(() => setLoading(false));
  }, [search, page]);

  useEffect(() => { fetch(); }, [fetch]);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this post?")) return;
    setDeleting(id);
    try {
      await blogApi.delete(id);
      setMsg("Post deleted");
      fetch();
    } catch {
      setErr("Failed to delete post");
    } finally {
      setDeleting(null);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Toast show={!!msg} type="success" message={msg} onClose={() => setMsg("")} />
      <Toast show={!!err} type="error" message={err} onClose={() => setErr("")} />

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-display font-bold text-charcoal">Blog Posts</h1>
          <p className="text-gray-500 text-sm mt-1">Manage health blog content</p>
        </div>
        <button
          onClick={() => openModal(<BlogForm onClose={closeModal} onSuccess={() => { fetch(); setMsg("Post created"); }} />)}
          className="flex items-center gap-2 px-5 py-2.5 gradient-bg text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all"
        >
          <Plus size={18} /> New Post
        </button>
      </div>

      <div className="relative mb-6 max-w-md">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          placeholder="Search posts..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
        />
      </div>

      {loading ? <TableSkeleton rows={5} cols={6} /> : (
        <div className="bg-white rounded-2xl overflow-hidden card-shadow">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-light/50">
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal">Title</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal hidden md:table-cell">Author</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal hidden sm:table-cell">Category</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal hidden lg:table-cell">Status</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal hidden lg:table-cell">Date</th>
                  <th className="text-right py-3.5 px-4 font-semibold text-charcoal">Actions</th>
                </tr>
              </thead>
              <tbody>
                {list.length === 0 ? (
                  <tr><td colSpan={6} className="py-10 text-center text-gray-400">No posts found</td></tr>
                ) : list.map((post) => (
                  <tr key={post.id} className="border-t border-light-gray/50 hover:bg-light/20 transition-colors">
                    <td className="py-3.5 px-4 font-medium text-charcoal max-w-xs truncate">{post.title}</td>
                    <td className="py-3.5 px-4 text-gray-600 hidden md:table-cell">{post.author}</td>
                    <td className="py-3.5 px-4 hidden sm:table-cell">
                      <span className="px-2.5 py-1 bg-primary/5 text-primary rounded-full text-xs font-medium">{post.category}</span>
                    </td>
                    <td className="py-3.5 px-4 hidden lg:table-cell">
                      <span className={`flex items-center gap-1 text-xs font-medium ${post.published ? "text-success" : "text-gray-400"}`}>
                        {post.published ? <Eye size={14} /> : <EyeOff size={14} />}
                        {post.published ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-gray-500 text-xs hidden lg:table-cell">
                      {post.created_at ? new Date(post.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—"}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => openModal(<BlogForm post={post} onClose={closeModal} onSuccess={() => { fetch(); setMsg("Post updated"); }} />)}
                          className="p-2 rounded-lg text-primary hover:bg-primary/5 transition-colors"
                          title="Edit"
                        >
                          <Edit3 size={16} />
                        </button>
                        <button
                          onClick={() => window.open(`/blog/${post.slug}`, "_blank")}
                          className="p-2 rounded-lg text-gray-400 hover:bg-gray-100 transition-colors"
                          title="View"
                        >
                          <ExternalLink size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(post.id)}
                          disabled={deleting === post.id}
                          className="p-2 rounded-lg text-red-400 hover:bg-red-50 transition-colors disabled:opacity-50"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {meta.last_page > 1 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-light-gray/50">
              <span className="text-xs text-gray-500">Page {meta.current_page} of {meta.last_page}</span>
              <div className="flex gap-1">
                <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="p-1.5 rounded-lg hover:bg-light-gray/50 disabled:opacity-30 transition-colors text-gray-600">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
                </button>
                <button disabled={page >= meta.last_page} onClick={() => setPage(page + 1)} className="p-1.5 rounded-lg hover:bg-light-gray/50 disabled:opacity-30 transition-colors text-gray-600">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}
