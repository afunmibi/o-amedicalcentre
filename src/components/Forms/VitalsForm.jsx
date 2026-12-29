import { useState } from "react";
import { X, Save, AlertCircle, Heart } from "lucide-react";
import { vitals as vitalsApi } from "../../services/api";

export default function VitalsForm({ appointment, patient, onClose, onSuccess }) {
  const [form, setForm] = useState({
    blood_pressure: "",
    temperature: "",
    pulse: "",
    respiration: "",
    oxygen_saturation: "",
    weight: "",
    height: "",
    notes: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await vitalsApi.create({
        ...form,
        appointment_id: appointment?.id,
        patient_id: patient?.id,
      });
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save vitals");
    } finally {
      setLoading(false);
    }
  };

  const set = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-display font-bold text-charcoal flex items-center gap-2">
          <Heart size={20} className="text-red-500" /> Record Vitals
        </h2>
        <button onClick={onClose} className="p-2 rounded-full hover:bg-light-gray/50 transition-colors"><X size={20} /></button>
      </div>

      <p className="text-sm text-gray-500 mb-4">
        Patient: <span className="font-medium text-charcoal">{patient?.name || "—"}</span>
        {appointment.appointment_date && ` — ${new Date(appointment.appointment_date).toLocaleDateString("en-GB")}`}
      </p>

      {error && <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm mb-4"><AlertCircle size={16} />{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-medium text-charcoal mb-1">BP (mmHg)</label>
            <input value={form.blood_pressure} onChange={set("blood_pressure")} placeholder="120/80" className="w-full px-3 py-2 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-charcoal mb-1">Temp (°C)</label>
            <input value={form.temperature} onChange={set("temperature")} placeholder="36.5" className="w-full px-3 py-2 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-charcoal mb-1">Pulse (bpm)</label>
            <input value={form.pulse} onChange={set("pulse")} placeholder="72" className="w-full px-3 py-2 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-charcoal mb-1">Respiration (/min)</label>
            <input value={form.respiration} onChange={set("respiration")} placeholder="16" className="w-full px-3 py-2 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-charcoal mb-1">SpO₂ (%)</label>
            <input value={form.oxygen_saturation} onChange={set("oxygen_saturation")} placeholder="98" className="w-full px-3 py-2 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-charcoal mb-1">Weight (kg)</label>
            <input value={form.weight} onChange={set("weight")} placeholder="70" className="w-full px-3 py-2 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-charcoal mb-1">Height (cm)</label>
            <input value={form.height} onChange={set("height")} placeholder="170" className="w-full px-3 py-2 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-charcoal mb-1">Notes</label>
          <textarea value={form.notes} onChange={set("notes")} rows={2} className="w-full px-3 py-2 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm resize-none" />
        </div>

        <div className="flex gap-3 pt-4 border-t border-light-gray">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 border border-light-gray rounded-xl text-sm font-medium text-gray-600 hover:bg-light-gray/50 transition-all">Cancel</button>
          <button type="submit" disabled={loading} className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 gradient-bg text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all disabled:opacity-50">
            <Save size={16} />{loading ? "Saving..." : "Save Vitals"}
          </button>
        </div>
      </form>
    </div>
  );
}
