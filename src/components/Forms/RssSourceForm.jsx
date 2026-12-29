import { useState } from "react";
import { X, Save, AlertCircle } from "lucide-react";
import { rssSources as rssApi } from "../../services/api";
import Button from "../Common/Button";

const categories = ["General Health", "Maternal Health", "Child Health", "Health Insurance", "Wellness", "Nutrition"];

export default function RssSourceForm({ source, onClose, onSuccess }) {
  const [form, setForm] = useState({
    name: source?.name || "",
    feed_url: source?.feed_url || "",
    site_url: source?.site_url || "",
    category: source?.category || "",
    active: source?.active ?? true,
    max_per_import: source?.max_per_import ?? 2,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      if (source) {
        await rssApi.update(source.id, form);
      } else {
        await rssApi.create(form);
      }
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save source");
    } finally {
      setSaving(false);
    }
  };

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-10 pb-10 overflow-y-auto">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-light-gray">
          <h2 className="text-xl font-display font-bold text-charcoal">
            {source ? "Edit Source" : "Add RSS Source"}
          </h2>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-light-gray/50 transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm">
              <AlertCircle size={16} /> {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-charcoal mb-1.5">Source Name *</label>
            <input value={form.name} onChange={set("name")} placeholder="e.g. WHO, CDC, Mayo Clinic" className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-charcoal mb-1.5">RSS Feed URL *</label>
            <input value={form.feed_url} onChange={set("feed_url")} placeholder="https://www.who.int/rss-feeds/news.xml" className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-charcoal mb-1.5">Website URL</label>
            <input value={form.site_url} onChange={set("site_url")} placeholder="https://www.who.int" className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
          </div>

          <div>
            <label className="block text-sm font-medium text-charcoal mb-1.5">Category *</label>
            <select value={form.category} onChange={set("category")} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm bg-white" required>
              <option value="">Select category</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-charcoal mb-1.5">Max posts per import</label>
            <input
              type="number"
              value={form.max_per_import}
              onChange={(e) => setForm({ ...form, max_per_import: Math.max(1, parseInt(e.target.value) || 1) })}
              min={1}
              max={50}
              className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
            />
            <p className="text-xs text-gray-400 mt-1">Schedule runs weekly (Fridays 8pm GMT+1). Set to 2 for 2 posts per week.</p>
          </div>

          <div className="flex items-center gap-3">
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} className="sr-only peer" />
              <div className="w-10 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
              <span className="ms-3 text-sm font-medium text-charcoal">Active</span>
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-light-gray">
            <Button variant="secondary" onClick={onClose}>Cancel</Button>
            <Button type="submit" variant="primary" disabled={saving}>
              <Save size={16} /> {saving ? "Saving..." : source ? "Update Source" : "Add Source"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
