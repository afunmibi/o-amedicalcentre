import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { appointments as aptsApi } from "../../services/api";
import { useModal } from "../../context/ModalContext";
import AppointmentForm from "../../components/Forms/AppointmentForm";
import { TableSkeleton } from "../../components/Skeletons/Skeletons";

const statusStyles = {
  "checked-in": "bg-success/10 text-success",
  waiting: "bg-warm/10 text-warm",
  completed: "bg-primary/10 text-primary",
  scheduled: "bg-gray-100 text-gray-600",
  cancelled: "bg-red-50 text-red-500",
  prescribed: "bg-amber-50 text-amber-600",
  dispensed: "bg-green-50 text-green-600",
  settled: "bg-emerald-50 text-emerald-600",
};

export default function Appointments() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({});
  const [prescribing, setPrescribing] = useState(null);
  const [prescriptionText, setPrescriptionText] = useState("");
  const { openModal, closeModal } = useModal();

  const fetch = useCallback(() => {
    setLoading(true);
    aptsApi.list({ status: statusFilter, page, per_page: 10 })
      .then(({ data }) => { setList(data.data || []); setMeta(data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [statusFilter, page]);

  useEffect(() => { fetch(); }, [fetch]); /* eslint-disable-line react-hooks/set-state-in-effect */

  const handlePrescribe = async (apt) => {
    setPrescribing(apt.id);
    setPrescriptionText(apt.notes || "");
  };

  const submitPrescription = async () => {
    if (!prescribing) return;
    try {
      await aptsApi.update(prescribing, { notes: prescriptionText });
      await aptsApi.updateStatus(prescribing, "prescribed");
      setList((prev) => prev.map((a) => a.id === prescribing ? { ...a, status: "prescribed", notes: prescriptionText } : a));
    } catch {}
    finally { setPrescribing(null); setPrescriptionText(""); }
  };

  const userRole = JSON.parse(localStorage.getItem("user") || "{}").role;
  const canPrescribe = userRole === "admin" || userRole === "doctor";

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-display font-bold text-charcoal">Appointments</h1>
          <p className="text-gray-500 text-sm mt-1">Manage all patient appointments</p>
        </div>
        <button
          onClick={() => openModal(<AppointmentForm onClose={closeModal} onSuccess={fetch} />)}
          className="flex items-center gap-2 px-5 py-2.5 gradient-bg text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all"
        >
          <Plus size={18} /> New Appointment
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <select
          value={statusFilter}
          onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
          className="px-4 py-2.5 border border-light-gray rounded-xl text-sm text-gray-600 outline-none focus:border-primary"
        >
          <option value="">All Status</option>
          <option value="scheduled">Scheduled</option>
          <option value="checked-in">Checked In</option>
          <option value="waiting">Waiting</option>
          <option value="prescribed">Prescribed</option>
          <option value="dispensed">Dispensed</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {loading ? <TableSkeleton rows={5} cols={6} /> : (
        <div className="bg-white rounded-2xl overflow-hidden card-shadow">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-light/50">
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal">Patient</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal">Date / Time</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal hidden md:table-cell">Doctor</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal hidden sm:table-cell">Reason</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal">Status</th>
                  <th className="text-right py-3.5 px-4 font-semibold text-charcoal">Action</th>
                </tr>
              </thead>
              <tbody>
                {list.length === 0 ? (
                  <tr><td colSpan={6} className="py-10 text-center text-gray-400">No appointments found</td></tr>
                ) : list.map((apt) => (
                  <tr key={apt.id} className="border-t border-light-gray/50 hover:bg-light/20 transition-colors">
                    <td className="py-3.5 px-4 font-medium text-charcoal">{apt.patient?.name}</td>
                    <td className="py-3.5 px-4 text-gray-600">
                      {apt.appointment_date ? new Date(apt.appointment_date).toLocaleDateString() : "—"} {apt.appointment_time}
                    </td>
                    <td className="py-3.5 px-4 text-gray-600 hidden md:table-cell">{apt.doctor?.name}</td>
                    <td className="py-3.5 px-4 text-gray-600 hidden sm:table-cell">{apt.reason}</td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize ${statusStyles[apt.status] || "bg-gray-100 text-gray-600"}`}>{apt.status}</span>
                    </td>
                    <td className="py-3.5 px-4 text-right flex items-center justify-end gap-2">
                      {canPrescribe && apt.status !== "prescribed" && apt.status !== "dispensed" && apt.status !== "completed" && apt.status !== "cancelled" && (
                        <button
                          onClick={() => handlePrescribe(apt)}
                          className="text-amber-600 text-xs font-medium hover:underline"
                        >
                          Prescribe
                        </button>
                      )}
                      <button
                        onClick={() => openModal(<AppointmentForm appointment={apt} onClose={closeModal} onSuccess={fetch} />)}
                        className="text-primary text-xs font-medium hover:underline"
                      >
                        Edit
                      </button>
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
                <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="p-1.5 rounded-lg hover:bg-light-gray/50 disabled:opacity-30"><ChevronLeft size={16} /></button>
                <button disabled={page >= meta.last_page} onClick={() => setPage(page + 1)} className="p-1.5 rounded-lg hover:bg-light-gray/50 disabled:opacity-30"><ChevronRight size={16} /></button>
              </div>
            </div>
          )}
        </div>
      )}
      {prescribing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => { setPrescribing(null); setPrescriptionText(""); }} />
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6">
            <h3 className="text-lg font-display font-bold text-charcoal mb-4">Add Prescription</h3>
            <textarea
              value={prescriptionText}
              onChange={(e) => setPrescriptionText(e.target.value)}
              placeholder="Enter prescription details — drug name, dosage, instructions..."
              rows={6}
              className="w-full px-4 py-3 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm resize-y"
            />
            <div className="flex gap-3 mt-4 pt-4 border-t border-light-gray">
              <button onClick={() => { setPrescribing(null); setPrescriptionText(""); }} className="flex-1 px-4 py-2.5 border border-light-gray rounded-xl text-sm font-medium text-gray-600 hover:bg-light-gray/50 transition-all">Cancel</button>
              <button onClick={submitPrescription} className="flex-1 px-4 py-2.5 bg-amber-500 text-white rounded-xl text-sm font-semibold hover:bg-amber-600 transition-all">Submit Prescription</button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
