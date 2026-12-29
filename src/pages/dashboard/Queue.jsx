import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Clock, UserCheck, UserX, ArrowRight, CheckCircle, XCircle, Heart, Activity, ListOrdered } from "lucide-react";
import { appointments as aptsApi, vitals as vitalsApi } from "../../services/api";
import { TableSkeleton } from "../../components/Skeletons/Skeletons";
import { useModal } from "../../context/ModalContext";
import AppointmentForm from "../../components/Forms/AppointmentForm";
import VitalsForm from "../../components/Forms/VitalsForm";
import Toast from "../../components/Common/Toast";

const statusFlow = ["scheduled", "checked-in", "waiting", "completed"];
const statusColors = {
  scheduled: "bg-blue-100 text-blue-600 border-blue-200",
  "checked-in": "bg-green-100 text-green-600 border-green-200",
  waiting: "bg-amber-100 text-amber-600 border-amber-200",
  completed: "bg-gray-100 text-gray-400 border-gray-200",
  cancelled: "bg-red-100 text-red-500 border-red-200",
};
const statusLabels = {
  scheduled: "Scheduled",
  "checked-in": "Checked In",
  waiting: "Waiting",
  completed: "Completed",
  cancelled: "Cancelled",
};

export default function Queue() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("today");
  const [updating, setUpdating] = useState(null);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const { openModal, closeModal } = useModal();
  const userRole = JSON.parse(localStorage.getItem("user") || "{}").role;
  const isNurse = userRole === "nurse";
  const isDoctor = userRole === "doctor" || userRole === "admin";
  const [vitalsView, setVitalsView] = useState(null);
  const [vitalsData, setVitalsData] = useState([]);
  const [vitalsLoading, setVitalsLoading] = useState(false);

  const viewVitals = async (apt) => {
    setVitalsLoading(true);
    setVitalsView(apt);
    try {
      const { data } = await vitalsApi.list({ appointment_id: apt.id });
      setVitalsData(Array.isArray(data) ? data : []);
    } catch {
      setVitalsData([]);
    } finally {
      setVitalsLoading(false);
    }
  };

  const fetch = useCallback(() => {
    setLoading(true);
    const params = { per_page: 100 };
    if (filter === "today") {
      params.date = new Date().toISOString().split("T")[0];
    }
    aptsApi.list(params)
      .then(({ data }) => {
        const items = data.data || [];
        setAppointments(items.filter((a) => a.status !== "cancelled" && a.status !== "completed"));
      })
      .catch(() => setErr("Failed to load queue"))
      .finally(() => setLoading(false));
  }, [filter]);

  useEffect(() => { fetch(); }, [fetch]);

  const advanceStatus = async (apt) => {
    const idx = statusFlow.indexOf(apt.status);
    if (idx === -1 || idx >= statusFlow.length - 1) return;
    const next = statusFlow[idx + 1];
    setUpdating(apt.id);
    try {
      await aptsApi.updateStatus(apt.id, next);
      setAppointments((prev) => prev.map((a) => a.id === apt.id ? { ...a, status: next } : a));
      setMsg(`Moved to "${statusLabels[next]}"`);
    } catch {
      setErr("Failed to update status");
    } finally {
      setUpdating(null);
    }
  };

  const handleCancel = async (apt) => {
    if (!confirm("Cancel this appointment?")) return;
    setUpdating(apt.id);
    try {
      await aptsApi.updateStatus(apt.id, "cancelled");
      setAppointments((prev) => prev.filter((a) => a.id !== apt.id));
      setMsg("Appointment cancelled");
    } catch {
      setErr("Failed to cancel appointment");
    } finally {
      setUpdating(null);
    }
  };

  const columns = [
    { status: "scheduled", label: "Scheduled", icon: Clock, bg: "bg-blue-50" },
    { status: "checked-in", label: "Checked In", icon: UserCheck, bg: "bg-green-50" },
    { status: "waiting", label: "Waiting", icon: Clock, bg: "bg-amber-50" },
    { status: "completed", label: "Completed", icon: CheckCircle, bg: "bg-gray-50" },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Toast show={!!msg} type="success" message={msg} onClose={() => setMsg("")} />
      <Toast show={!!err} type="error" message={err} onClose={() => setErr("")} />

      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold text-charcoal flex items-center gap-2">
          <ListOrdered size={24} className="text-primary" /> Patient Queue
        </h1>
        <p className="text-gray-500 text-sm mt-1">Track and manage patient flow through departments</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {columns.map((col) => {
          const count = appointments.filter((a) => a.status === col.status).length;
          const Icon = col.icon;
          return (
            <div key={col.status} className={`${col.bg} rounded-2xl p-4 text-center`}>
              <Icon size={24} className="mx-auto mb-2 text-gray-600" />
              <p className="text-2xl font-bold text-charcoal">{count}</p>
              <p className="text-xs text-gray-500 mt-1">{col.label}</p>
            </div>
          );
        })}
      </div>

      {loading ? <TableSkeleton rows={4} cols={5} /> : appointments.length === 0 ? (
        <div className="text-center py-16 text-gray-400">No patients in queue</div>
      ) : (
        <div className="bg-white rounded-2xl overflow-hidden card-shadow">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-light/50">
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal">Patient</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal hidden md:table-cell">Doctor</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal hidden sm:table-cell">Time</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal">Status</th>
                  <th className="text-right py-3.5 px-4 font-semibold text-charcoal">Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.length === 0 ? (
                  <tr><td colSpan={5} className="py-10 text-center text-gray-400">No patients in queue</td></tr>
                ) : appointments.map((apt, i) => (
                  <tr key={apt.id || i} className="border-t border-light-gray/50 hover:bg-light/20 transition-colors">
                    <td className="py-3.5 px-4 font-medium text-charcoal">{apt.patient?.name || "—"}</td>
                    <td className="py-3.5 px-4 text-gray-600 hidden md:table-cell">{apt.doctor?.name || "—"}</td>
                    <td className="py-3.5 px-4 text-gray-500 hidden sm:table-cell">{apt.appointment_time || "—"}</td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[apt.status] || "bg-gray-100 text-gray-600"}`}>
                        {statusLabels[apt.status] || apt.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1 flex-wrap">
                        {(isNurse || isDoctor) && apt.status !== "completed" && (
                          <button
                            onClick={() => advanceStatus(apt)}
                            disabled={updating === apt.id}
                            className="px-2.5 py-1.5 bg-primary/10 text-primary rounded-lg text-xs font-medium hover:bg-primary/20 disabled:opacity-50 transition-colors"
                          >
                            {updating === apt.id ? "..." : <><ArrowRight size={12} className="inline mr-0.5" />Advance</>}
                          </button>
                        )}
                        {isNurse && (
                          <button
                            onClick={() => openModal(<VitalsForm appointment={apt} onClose={closeModal} onSuccess={() => { fetch(); setMsg("Vitals recorded"); }} />)}
                            className="px-2.5 py-1.5 bg-success/10 text-success rounded-lg text-xs font-medium hover:bg-success/20 transition-colors"
                          >
                            <Heart size={12} className="inline mr-0.5" />Vitals
                          </button>
                        )}
                        <button
                          onClick={() => viewVitals(apt)}
                          className="px-2.5 py-1.5 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium hover:bg-gray-200 transition-colors"
                        >
                          <Activity size={12} className="inline mr-0.5" />View
                        </button>
                        {apt.status !== "completed" && (
                          <button
                            onClick={() => handleCancel(apt)}
                            disabled={updating === apt.id}
                            className="px-2.5 py-1.5 bg-red-50 text-red-500 rounded-lg text-xs font-medium hover:bg-red-100 disabled:opacity-50 transition-colors"
                          >
                            <XCircle size={12} className="inline mr-0.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {vitalsView && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => { setVitalsView(null); setVitalsData([]); }} />
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[80vh] overflow-y-auto p-6">
            <h3 className="text-lg font-display font-bold text-charcoal mb-4">Vitals - {vitalsView.patient?.name}</h3>
            {vitalsLoading ? (
              <div className="flex justify-center py-8"><div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>
            ) : vitalsData.length === 0 ? (
              <p className="text-gray-400 text-center py-8">No vitals recorded yet</p>
            ) : (
              vitalsData.map((v, i) => (
                <div key={i} className="mb-4 p-4 bg-light/50 rounded-xl">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div><span className="text-gray-500">BP:</span> <span className="font-medium">{v.blood_pressure || "—"}</span></div>
                    <div><span className="text-gray-500">Temp:</span> <span className="font-medium">{v.temperature || "—"}°C</span></div>
                    <div><span className="text-gray-500">Pulse:</span> <span className="font-medium">{v.pulse || "—"} bpm</span></div>
                    <div><span className="text-gray-500">SpO2:</span> <span className="font-medium">{v.spo2 || "—"}%</span></div>
                    <div><span className="text-gray-500">Weight:</span> <span className="font-medium">{v.weight || "—"} kg</span></div>
                    <div><span className="text-gray-500">Height:</span> <span className="font-medium">{v.height || "—"} cm</span></div>
                  </div>
                  {v.notes && <p className="mt-2 text-xs text-gray-500">{v.notes}</p>}
                  <p className="mt-2 text-xs text-gray-400">{v.created_at ? new Date(v.created_at).toLocaleString() : ""}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
}
