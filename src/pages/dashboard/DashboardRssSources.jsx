import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Plus, Search, Edit3, Trash2, Rss, ExternalLink, Globe, Play } from "lucide-react";
import { rssSources as rssApi } from "../../services/api";
import { useModal } from "../../context/ModalContext";
import RssSourceForm from "../../components/Forms/RssSourceForm";
import { TableSkeleton } from "../../components/Skeletons/Skeletons";
import Toast from "../../components/Common/Toast";

export default function DashboardRssSources() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [deleting, setDeleting] = useState(null);
  const { openModal, closeModal } = useModal();

  const fetch = useCallback(() => {
    setLoading(true);
    rssApi.list({ search })
      .then(({ data }) => setList(data || []))
      .catch(() => setErr("Failed to load RSS sources"))
      .finally(() => setLoading(false));
  }, [search]);

  useEffect(() => { fetch(); }, [fetch]);

  const handleDelete = async (id) => {
    if (!confirm("Delete this source?")) return;
    setDeleting(id);
    try {
      await rssApi.delete(id);
      setMsg("Source deleted");
      fetch();
    } catch {
      setErr("Failed to delete source");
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
          <h1 className="text-2xl font-display font-bold text-charcoal">RSS Import Sources</h1>
          <p className="text-gray-500 text-sm mt-1">Manage health blog RSS feeds (WHO, CDC, NIH, etc.)</p>
        </div>
        <button
          onClick={() => openModal(<RssSourceForm onClose={closeModal} onSuccess={() => { fetch(); setMsg("Source created"); }} />)}
          className="flex items-center gap-2 px-5 py-2.5 gradient-bg text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all"
        >
          <Plus size={18} /> Add Source
        </button>
      </div>

      <div className="relative mb-6 max-w-md">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search sources..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
        />
      </div>

      {loading ? <TableSkeleton rows={4} cols={5} /> : (
        <div className="bg-white rounded-2xl overflow-hidden card-shadow">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-light/50">
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal">Name</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal hidden md:table-cell">Feed URL</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal hidden sm:table-cell">Category</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal hidden md:table-cell">Per Import</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal hidden lg:table-cell">Status</th>
                  <th className="text-right py-3.5 px-4 font-semibold text-charcoal">Actions</th>
                </tr>
              </thead>
              <tbody>
                {list.length === 0 ? (
                  <tr><td colSpan={5} className="py-10 text-center text-gray-400">No sources configured</td></tr>
                ) : list.map((source) => (
                  <tr key={source.id} className="border-t border-light-gray/50 hover:bg-light/20 transition-colors">
                    <td className="py-3.5 px-4 font-medium text-charcoal">{source.name}</td>
                    <td className="py-3.5 px-4 text-gray-500 text-xs hidden md:table-cell max-w-xs truncate">{source.feed_url}</td>
                    <td className="py-3.5 px-4 hidden sm:table-cell">
                      <span className="px-2.5 py-1 bg-primary/5 text-primary rounded-full text-xs font-medium">{source.category}</span>
                    </td>
                    <td className="py-3.5 px-4 hidden md:table-cell">
                      <span className="text-xs font-medium text-charcoal">{source.max_per_import ?? 2}/wk</span>
                    </td>
                    <td className="py-3.5 px-4 hidden lg:table-cell">
                      <span className={`flex items-center gap-1 text-xs font-medium ${source.active ? "text-success" : "text-gray-400"}`}>
                        <span className={`w-2 h-2 rounded-full ${source.active ? "bg-success" : "bg-gray-300"}`} />
                        {source.active ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <a href={source.site_url} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-gray-400 hover:bg-gray-100 transition-colors" title="Visit site">
                          <Globe size={16} />
                        </a>
                        <button
                          onClick={() => openModal(<RssSourceForm source={source} onClose={closeModal} onSuccess={() => { fetch(); setMsg("Source updated"); }} />)}
                          className="p-2 rounded-lg text-primary hover:bg-primary/5 transition-colors"
                          title="Edit"
                        >
                          <Edit3 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(source.id)}
                          disabled={deleting === source.id}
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
        </div>
      )}

      <div className="mt-6 p-4 bg-amber-50 rounded-xl border border-amber-100">
        <div className="flex items-start gap-3">
          <Rss size={20} className="text-amber-600 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-medium text-amber-800">Automated Import</p>
            <p className="text-xs text-amber-700 mt-1">
              Posts are imported every <strong>Friday at 8pm (GMT+1)</strong> — limited to <strong>max_per_import</strong> posts per source. Manually created posts are unaffected.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
