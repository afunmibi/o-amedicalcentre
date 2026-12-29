import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  Pencil,
  Trash2,
  Image as ImageIcon,
  Search,
  Eye,
  EyeOff,
  Video,
} from "lucide-react";
import { communityServices as communityApi } from "../../services/api";
import Toast from "../../components/Common/Toast";

export default function DashboardCommunity() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    image: "",
    date: "",
    location: "",
    published: true,
  });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const [galleryImages, setGalleryImages] = useState([]);
  const [galleryVideos, setGalleryVideos] = useState([]);
  const galleryImageInput = useRef(null);
  const galleryVideoInput = useRef(null);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [uploadingVideos, setUploadingVideos] = useState(false);

  const load = () => {
    setLoading(true);
    communityApi.list({ per_page: 100 })
      .then(({ data }) => setServices(data.data || []))
      .catch(() => setErr("Failed to load services"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    let cancelled = false;

    communityApi.list({ per_page: 100 })
      .then(({ data }) => {
        if (!cancelled) setServices(data.data || []);
      })
      .catch(() => {
        if (!cancelled) setErr("Failed to load services");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const openCreate = () => {
    setEditing(null);
    setForm({ title: "", description: "", category: "", image: "", date: "", location: "", published: true });
    setGalleryImages([]);
    setGalleryVideos([]);
    setShowForm(true);
  };

  const openEdit = (s) => {
    setEditing(s);
    setForm({
      title: s.title,
      description: s.description || "",
      category: s.category || "",
      image: s.image || "",
      date: s.date || "",
      location: s.location || "",
      published: s.published,
    });
    setGalleryImages(
      (s.gallery_images || []).map((url, i) => ({ id: Date.now() + i, url }))
    );
    setGalleryVideos(
      (s.gallery_videos || []).map((url, i) => ({ id: Date.now() + 1000 + i, url }))
    );
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title: form.title,
        description: form.description,
        category: form.category,
        image: form.image,
        gallery_images: galleryImages.map((g) => g.url),
        gallery_videos: galleryVideos.map((g) => g.url),
        date: form.date,
        location: form.location,
        published: form.published,
      };

      if (editing) {
        await communityApi.update(editing.id, payload);
        setMsg("Service updated");
      } else {
        await communityApi.create(payload);
        setMsg("Service created");
      }
      setShowForm(false);
      load();
    } catch (err) {
      setErr(err.response?.data?.message || "Error saving service");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this community service?")) return;
    try {
      await communityApi.delete(id);
      setMsg("Service deleted");
      load();
    } catch {
      setErr("Failed to delete service");
    }
  };

  const togglePublished = async (s) => {
    try {
      await communityApi.update(s.id, { published: !s.published });
      setMsg(s.published ? "Service unpublished" : "Service published");
      load();
    } catch {
      setErr("Failed to update status");
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const { data } = await communityApi.uploadImage(file);
      setForm((f) => ({ ...f, image: data.url }));
    } catch {
      setErr("Image upload failed");
    }
  };

  const handleGalleryUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploadingGallery(true);
    try {
      const { data } = await communityApi.uploadGalleryImages(files);
      data.urls.forEach((url) =>
        setGalleryImages((prev) => [...prev, { id: Date.now() + Math.random(), url }])
      );
      if (galleryImageInput) galleryImageInput.value = "";
    } catch {
      setErr("Gallery upload failed");
    } finally {
      setUploadingGallery(false);
    }
  };

  const handleVideoUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploadingVideos(true);
    try {
      const { data } = await communityApi.uploadVideos(files);
      data.urls.forEach((url) =>
        setGalleryVideos((prev) => [...prev, { id: Date.now() + Math.random(), url }])
      );
      if (galleryVideoInput) galleryVideoInput.value = "";
    } catch {
      setErr("Video upload failed");
    } finally {
      setUploadingVideos(false);
    }
  };

  const removeGalleryImage = (id) => setGalleryImages((prev) => prev.filter((g) => g.id !== id));
  const removeGalleryVideo = (id) => setGalleryVideos((prev) => prev.filter((g) => g.id !== id));

  const filtered = services.filter((s) =>
    s.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Toast show={!!msg} type="success" message={msg} onClose={() => setMsg("")} />
      <Toast show={!!err} type="error" message={err} onClose={() => setErr("")} />

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-display font-bold text-charcoal">Community Services</h1>
            <p className="text-gray-500 text-sm mt-1">Manage the community services gallery</p>
          </div>
          <button onClick={openCreate} className="flex items-center gap-2 px-5 py-2.5 gradient-bg text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all">
            <Plus size={16} /> Add Service
          </button>
        </div>
      </motion.div>

      <div className="relative mb-6">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search services..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white"
        />
      </div>

      {showForm && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 card-shadow mb-6"
        >
          <h3 className="text-lg font-display font-bold text-charcoal mb-4">
            {editing ? "Edit Service" : "New Service"}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1">Title *</label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1">Category</label>
                <input
                  value={form.category}
                  onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1">Date</label>
                <input
                  value={form.date}
                  onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                  placeholder="e.g. 2024"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1">Location</label>
                <input
                  value={form.location}
                  onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1">Description</label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1">Image (hero)</label>
              <div className="flex items-center gap-4">
                <input
                  value={form.image}
                  onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                  placeholder="Image URL"
                />
                <label className="px-4 py-2.5 bg-light/50 rounded-xl cursor-pointer hover:bg-light border border-light-gray transition-colors">
                  <ImageIcon size={18} className="text-charcoal/60" />
                  <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                </label>
              </div>
              {form.image && (
                <img src={form.image} alt="preview" className="mt-2 h-20 rounded-lg object-cover" />
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">Gallery Images</label>
              <div className="flex items-center gap-4 mb-3">
                <label
                  className="px-4 py-2.5 bg-light/50 rounded-xl cursor-pointer hover:bg-light border border-light-gray transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={() => galleryImageInput?.click()}
                >
                  <ImageIcon size={18} className="text-charcoal/60" />
                  <span className="text-sm text-charcoal">Add gallery images</span>
                  <input
                    ref={galleryImageInput}
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={handleGalleryUpload}
                  />
                </label>
                {uploadingGallery && <span className="text-xs text-primary animate-pulse">Uploading...</span>}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                {galleryImages.map((g) => (
                  <div key={g.id} className="relative group">
                    <img
                      src={g.url}
                      alt="gallery"
                      className="w-full h-24 object-cover rounded-lg border border-light-gray"
                    />
                    <button
                      type="button"
                      onClick={() => removeGalleryImage(g.id)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center"
                      aria-label="Remove image"
                    >
                      ×
                    </button>
                  </div>
                ))}
                {galleryImages.length === 0 && (
                  <div className="col-span-full h-24 flex items-center justify-center rounded-lg border-2 border-dashed border-light-gray bg-white/50 text-center text-xs text-charcoal/40">
                    No gallery images
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">Gallery Videos</label>
              <div className="flex items-center gap-4 mb-3">
                <label
                  className="px-4 py-2.5 bg-light/50 rounded-xl cursor-pointer hover:bg-light border border-light-gray transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={() => galleryVideoInput?.click()}
                >
                  <Video size={18} className="text-charcoal/60" />
                  <span className="text-sm text-charcoal">Add gallery videos</span>
                  <input
                    ref={galleryVideoInput}
                    type="file"
                    accept="video/*"
                    multiple
                    className="hidden"
                    onChange={handleVideoUpload}
                  />
                </label>
                {uploadingVideos && <span className="text-xs text-primary animate-pulse">Uploading...</span>}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {galleryVideos.map((g) => (
                  <div key={g.id} className="relative group">
                    <video
                      src={g.url}
                      className="w-full h-24 object-cover rounded-lg border border-light-gray"
                    />
                    <button
                      type="button"
                      onClick={() => removeGalleryVideo(g.id)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center"
                      aria-label="Remove video"
                    >
                      ×
                    </button>
                  </div>
                ))}
                {galleryVideos.length === 0 && (
                  <div className="col-span-full h-24 flex items-center justify-center rounded-lg border-2 border-dashed border-light-gray bg-white/50 text-center text-xs text-charcoal/40">
                    No gallery videos
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={(e) => setForm((f) => ({ ...f, published: e.target.checked }))}
                  className="w-4 h-4 rounded border-light-gray text-primary focus:ring-primary"
                />
                <span className="text-sm text-charcoal">Published</span>
              </label>
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2.5 gradient-bg text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all disabled:opacity-50"
              >
                {saving ? "Saving..." : editing ? "Update" : "Create"}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-6 py-2.5 border border-light-gray rounded-xl text-sm font-semibold text-charcoal/70 hover:bg-light transition-all"
              >
                Cancel
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white rounded-2xl p-6 card-shadow animate-pulse">
              <div className="h-5 bg-gray-100 rounded w-1/3 mb-3" />
              <div className="h-4 bg-gray-100 rounded w-2/3" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl card-shadow">
          <p className="text-gray-500">No community services found.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((s) => (
            <motion.div
              key={s.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-5 card-shadow flex items-center gap-4"
            >
              {s.image ? (
                <img src={s.image} alt={s.title} className="w-16 h-16 rounded-xl object-cover shrink-0" />
              ) : (
                <div className="w-16 h-16 rounded-xl gradient-bg flex items-center justify-center shrink-0">
                  <ImageIcon size={24} className="text-white" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <h4 className="font-display font-bold text-charcoal truncate">{s.title}</h4>
                  {s.published ? (
                    <Eye size={14} className="text-success shrink-0" />
                  ) : (
                    <EyeOff size={14} className="text-gray-300 shrink-0" />
                  )}
                </div>
                <p className="text-sm text-gray-500 truncate">{s.category} &middot; {s.date || "N/A"}</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => togglePublished(s)}
                  className="p-2 rounded-lg hover:bg-light text-gray-400 hover:text-charcoal transition-colors"
                  title={s.published ? "Unpublish" : "Publish"}
                >
                  {s.published ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
                <button
                  onClick={() => openEdit(s)}
                  className="p-2 rounded-lg hover:bg-light text-gray-400 hover:text-primary transition-colors"
                >
                  <Pencil size={16} />
                </button>
                <button
                  onClick={() => handleDelete(s.id)}
                  className="p-2 rounded-lg hover:bg-light text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
