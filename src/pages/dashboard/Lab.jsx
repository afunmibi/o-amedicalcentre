import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Microscope, CheckCircle, Search } from "lucide-react";
import { appointments } from "../../services/api";
import Toast from "../../components/Common/Toast";

export default function Lab() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [updating, setUpdating] = useState(null);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    appointments.list({ per_page: 50 })
      .then(({ data }) => setList(data.data || []))
      .catch(() => setErr("Failed to load lab investigations"))
      .finally(() => setLoading(false));
  }, []);

  const handleComplete = async (id) => {
    setUpdating(id);
    try {
      await appointments.updateStatus(id, "completed");
      setList((prev) => prev.map((a) => a.id === id ? { ...a, status: "completed" } : a));
      setMsg("Lab investigation completed");
    } catch {
      setErr("Failed to complete investigation");
    } finally {
      setUpdating(null);
    }
  };

  const filtered = list.filter((a) =>
    a.patient?.name?.toLowerCase().includes(search.toLowerCase()) ||
    a.reason?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Toast show={!!msg} type="success" message={msg} onClose={() => setMsg("")} />
      <Toast show={!!err} type="error" message={err} onClose={() => setErr("")} />

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-display font-bold text-charcoal flex items-center gap-2">
            <Microscope size={24} className="text-rose-500" /> Lab
          </h1>
          <p className="text-gray-500 text-sm mt-1">Manage lab investigations and test results</p>
        </div>
      </div>

      <div className="relative mb-6 max-w-md">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search patients..." className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">No lab investigations pending</div>
      ) : (
        <div className="bg-white rounded-2xl overflow-hidden card-shadow">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-light/50">
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal">Patient</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal hidden sm:table-cell">Investigation</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal hidden md:table-cell">Doctor</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal hidden lg:table-cell">Date</th>
                  <th className="text-right py-3.5 px-4 font-semibold text-charcoal">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((apt) => (
                  <tr key={apt.id} className="border-t border-light-gray/50 hover:bg-light/20 transition-colors">
                    <td className="py-3.5 px-4 font-medium text-charcoal">{apt.patient?.name || "—"}</td>
                    <td className="py-3.5 px-4 text-gray-600 hidden sm:table-cell max-w-xs truncate">{apt.reason || "—"}</td>
                    <td className="py-3.5 px-4 text-gray-500 hidden md:table-cell">{apt.doctor?.name || "—"}</td>
                    <td className="py-3.5 px-4 text-gray-500 text-xs hidden lg:table-cell">
                      {apt.appointment_date ? new Date(apt.appointment_date).toLocaleDateString("en-GB") : "—"}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {apt.status === "completed" || apt.status === "dispensed" ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-600">
                          <CheckCircle size={12} /> Done
                        </span>
                      ) : (
                        <button
                          onClick={() => handleComplete(apt.id)}
                          disabled={updating === apt.id}
                          className="px-3 py-1.5 bg-rose-500 text-white rounded-lg text-xs font-medium hover:bg-rose-600 disabled:opacity-50 transition-colors"
                        >
                          {updating === apt.id ? "..." : "Complete"}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </motion.div>
  );
}
