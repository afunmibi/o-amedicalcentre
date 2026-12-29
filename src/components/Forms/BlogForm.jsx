import { useState, useRef } from "react";
import { X, Save, AlertCircle, Upload, Trash2, ImageIcon } from "lucide-react";
import { blog as blogApi } from "../../services/api";
import Button from "../Common/Button";

const categories = ["Maternal Health", "Child Health", "General Health", "Health Insurance"];

export default function BlogForm({ post, onClose, onSuccess }) {
  const [form, setForm] = useState({
    title: post?.title || "",
    excerpt: post?.excerpt || "",
    content: post?.content || "",
    author: post?.author || "",
    author_role: post?.author_role || "",
    category: post?.category || "",
    image: post?.image || "",
    read_time: post?.read_time || "",
    tags: post?.tags?.join(", ") || "",
    published: post?.published ?? true,
  });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const handleImageUpload = async (file) => {
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const { data } = await blogApi.uploadImage(file);
      setForm((prev) => ({ ...prev, image: data.url }));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to upload image");
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = (e) => {
    handleImageUpload(e.target.files[0]);
    e.target.value = "";
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      handleImageUpload(file);
    }
  };

  const removeImage = () => {
    setForm((prev) => ({ ...prev, image: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      ...form,
      tags: form.tags ? form.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
    };

    try {
      if (post) {
        await blogApi.update(post.id, payload);
      } else {
        await blogApi.create(payload);
      }
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save post");
    } finally {
      setSaving(false);
    }
  };

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-10 pb-10 overflow-y-auto">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl mx-4 overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-light-gray">
          <h2 className="text-xl font-display font-bold text-charcoal">
            {post ? "Edit Post" : "New Blog Post"}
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-charcoal mb-1.5">Title *</label>
              <input value={form.title} onChange={set("title")} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">Author *</label>
              <input value={form.author} onChange={set("author")} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">Author Role</label>
              <input value={form.author_role} onChange={set("author_role")} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">Category *</label>
              <select value={form.category} onChange={set("category")} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm bg-white">
                <option value="">Select category</option>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">Read Time</label>
              <input value={form.read_time} onChange={set("read_time")} placeholder="e.g. 5 min read" className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-charcoal mb-1.5">Featured Image</label>
              {form.image ? (
                <div className="relative rounded-xl overflow-hidden border border-light-gray group">
                  <img src={form.image} alt="Preview" className="w-full h-48 object-cover" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center gap-3">
                    <button type="button" onClick={() => fileInputRef.current?.click()} className="opacity-0 group-hover:opacity-100 p-2 bg-white/90 rounded-xl hover:bg-white transition-all">
                      <Upload size={18} />
                    </button>
                    <button type="button" onClick={removeImage} className="opacity-0 group-hover:opacity-100 p-2 bg-white/90 rounded-xl hover:bg-white text-red-600 transition-all">
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/jpg,image/gif,image/webp" onChange={handleFileChange} className="hidden" />
                </div>
              ) : (
                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-light-gray rounded-xl p-8 text-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors"
                >
                  <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/jpg,image/gif,image/webp" onChange={handleFileChange} className="hidden" />
                  {uploading ? (
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                      <p className="text-sm text-gray-500">Uploading...</p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <ImageIcon size={32} className="text-gray-300" />
                      <p className="text-sm text-gray-500">Click or drop an image here</p>
                      <p className="text-xs text-gray-400">JPEG, PNG, GIF, WebP up to 2MB</p>
                    </div>
                  )}
                </div>
              )}
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-charcoal mb-1.5">Excerpt</label>
              <textarea value={form.excerpt} onChange={set("excerpt")} rows={2} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm resize-none" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-charcoal mb-1.5">Content *</label>
              <textarea value={form.content} onChange={set("content")} rows={8} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-mono resize-y" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-charcoal mb-1.5">Tags (comma-separated)</label>
              <input value={form.tags} onChange={set("tags")} placeholder="antenatal, pregnancy, health" className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
            </div>
            <div className="flex items-center gap-3">
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} className="sr-only peer" />
                <div className="w-10 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                <span className="ms-3 text-sm font-medium text-charcoal">Published</span>
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-light-gray">
            <Button variant="secondary" onClick={onClose}>Cancel</Button>
            <Button type="submit" variant="primary" disabled={saving}>
              <Save size={16} /> {saving ? "Saving..." : post ? "Update Post" : "Create Post"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
