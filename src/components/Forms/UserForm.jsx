import { useState } from "react";
import { X, Save, AlertCircle } from "lucide-react";
import { users as usersApi } from "../../services/api";

const roles = [
  { value: "admin", label: "MD / Admin" },
  { value: "doctor", label: "Doctor" },
  { value: "nurse", label: "Nurse" },
  { value: "pharmacy", label: "Pharmacy" },
  { value: "lab", label: "Lab" },
  { value: "radiology", label: "Radiology" },
  { value: "finance", label: "Finance" },
];

export default function UserForm({ user, onClose, onSuccess }) {
  const isEdit = !!user;
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    password: "",
    phone: user?.phone || "",
    role: user?.role || "doctor",
    specialization: user?.specialization || "",
    title: user?.title || "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (isEdit) {
        const payload = { ...form };
        if (!payload.password) delete payload.password;
        await usersApi.update(user.id, payload);
      } else {
        await usersApi.create(form);
      }
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.errors?.email?.[0] || "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-display font-bold text-charcoal">{isEdit ? "Edit User" : "Add Staff User"}</h2>
        <button onClick={onClose} className="p-2 rounded-full hover:bg-light-gray/50 transition-colors"><X size={20} /></button>
      </div>

      {error && <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm mb-4"><AlertCircle size={16} />{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1">Full Name</label>
            <input value={form.name} onChange={set("name")} required className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1">Email</label>
            <input type="email" value={form.email} onChange={set("email")} required className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
          </div>
          {!isEdit && (
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1">Password</label>
              <input type="password" value={form.password} onChange={set("password")} required={!isEdit} minLength={8} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1">Role</label>
            <select value={form.role} onChange={set("role")} required className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm">
              {roles.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1">Specialization</label>
            <input value={form.specialization} onChange={set("specialization")} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1">Title</label>
            <input value={form.title} onChange={set("title")} placeholder="e.g. MBBS, MD, Senior Nurse" className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-charcoal mb-1">Phone</label>
          <input value={form.phone} onChange={set("phone")} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
        </div>

        <div className="flex gap-3 pt-4 border-t border-light-gray">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 border border-light-gray rounded-xl text-sm font-medium text-gray-600 hover:bg-light-gray/50 transition-all">Cancel</button>
          <button type="submit" disabled={loading} className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 gradient-bg text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all disabled:opacity-50">
            <Save size={16} />{loading ? "Saving..." : isEdit ? "Update User" : "Add User"}
          </button>
        </div>
      </form>
    </div>
  );
}
