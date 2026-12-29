import { useState, useEffect } from "react";
import { X, Save, AlertCircle } from "lucide-react";
import { appointments as aptsApi, doctors as doctorsApi, patients as patientsApi } from "../../services/api";

export default function AppointmentForm({ appointment, onClose, onSuccess }) {
  const isEdit = !!appointment;
  const [form, setForm] = useState({
    patient_id: appointment?.patient_id || "",
    doctor_id: appointment?.doctor_id || "",
    appointment_date: appointment?.appointment_date?.split("T")[0] || "",
    appointment_time: appointment?.appointment_time || "09:00",
    reason: appointment?.reason || "",
    notes: appointment?.notes || "",
  });
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    patientsApi.list({ per_page: 100 }).then(({ data }) => setPatients(data.data || [])).catch(() => {});
    doctorsApi.list({ per_page: 100 }).then(({ data }) => setDoctors(data.data || [])).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (isEdit) {
        await aptsApi.update(appointment.id, form);
      } else {
        await aptsApi.create(form);
      }
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-display font-bold text-charcoal">{isEdit ? "Edit Appointment" : "New Appointment"}</h2>
        <button onClick={onClose} className="p-2 rounded-full hover:bg-light-gray/50 transition-colors"><X size={20} /></button>
      </div>

      {error && <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm mb-4"><AlertCircle size={16} />{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1">Patient</label>
            <select value={form.patient_id} onChange={set("patient_id")} required className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm">
              <option value="">Select patient...</option>
              {patients.map(p => <option key={p.id} value={p.id}>{p.name} ({p.patient_id})</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1">Doctor</label>
            <select value={form.doctor_id} onChange={set("doctor_id")} required className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm">
              <option value="">Select doctor...</option>
              {doctors.map(d => <option key={d.id} value={d.id}>{d.name} - {d.specialization}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1">Date</label>
            <input type="date" value={form.appointment_date} onChange={set("appointment_date")} required className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1">Time</label>
            <input type="time" value={form.appointment_time} onChange={set("appointment_time")} required className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-charcoal mb-1">Reason</label>
          <input value={form.reason} onChange={set("reason")} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium text-charcoal mb-1">Notes</label>
          <textarea value={form.notes} onChange={set("notes")} rows={2} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
        </div>

        <div className="flex gap-3 pt-4 border-t border-light-gray">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 border border-light-gray rounded-xl text-sm font-medium text-gray-600 hover:bg-light-gray/50 transition-all">Cancel</button>
          <button type="submit" disabled={loading} className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 gradient-bg text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all disabled:opacity-50">
            <Save size={16} />{loading ? "Saving..." : isEdit ? "Update" : "Create Appointment"}
          </button>
        </div>
      </form>
    </div>
  );
}
