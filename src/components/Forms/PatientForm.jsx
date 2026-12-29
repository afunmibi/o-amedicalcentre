import { useState } from "react";
import { X, Save, AlertCircle } from "lucide-react";
import { patients as patientsApi } from "../../services/api";

const genders = [
  { value: "M", label: "Male" },
  { value: "F", label: "Female" },
];

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function PatientForm({ patient, onClose, onSuccess }) {
  const isEdit = !!patient;
  const [form, setForm] = useState({
    name: patient?.name || "",
    age: patient?.age || "",
    gender: patient?.gender || "M",
    phone: patient?.phone || "",
    email: patient?.email || "",
    address: patient?.address || "",
    blood_group: patient?.blood_group || "",
    allergies: patient?.allergies || "",
    medical_history: patient?.medical_history || "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (isEdit) {
        await patientsApi.update(patient.id, form);
      } else {
        await patientsApi.create(form);
      }
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-display font-bold text-charcoal">{isEdit ? "Edit Patient" : "Register Patient"}</h2>
        <button onClick={onClose} className="p-2 rounded-full hover:bg-light-gray/50 transition-colors"><X size={20} /></button>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm mb-4"><AlertCircle size={16} />{error}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1">Full Name</label>
            <input value={form.name} onChange={set("name")} required className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1">Age</label>
            <input type="number" value={form.age} onChange={set("age")} required min={0} max={150} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1">Gender</label>
            <select value={form.gender} onChange={set("gender")} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm">
              {genders.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1">Phone</label>
            <input value={form.phone} onChange={set("phone")} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1">Email</label>
            <input type="email" value={form.email} onChange={set("email")} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1">Blood Group</label>
            <select value={form.blood_group} onChange={set("blood_group")} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm">
              <option value="">Select</option>
              {bloodGroups.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-charcoal mb-1">Address</label>
          <textarea value={form.address} onChange={set("address")} rows={2} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium text-charcoal mb-1">Allergies</label>
          <textarea value={form.allergies} onChange={set("allergies")} rows={2} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
        </div>

        <div className="flex gap-3 pt-4 border-t border-light-gray">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 border border-light-gray rounded-xl text-sm font-medium text-gray-600 hover:bg-light-gray/50 transition-all">Cancel</button>
          <button type="submit" disabled={loading} className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 gradient-bg text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all disabled:opacity-50">
            <Save size={16} />{loading ? "Saving..." : isEdit ? "Update Patient" : "Register Patient"}
          </button>
        </div>
      </form>
    </div>
  );
}
