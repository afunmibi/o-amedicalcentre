import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Search, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { patients as patientsApi } from "../../services/api";
import { useModal } from "../../context/ModalContext";
import PatientForm from "../../components/Forms/PatientForm";
import { TableSkeleton } from "../../components/Skeletons/Skeletons";
import Toast from "../../components/Common/Toast";

const genderLabel = { M: "Male", F: "Female" };

export default function Patients() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({});
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const { openModal, closeModal } = useModal();

  const fetch = useCallback(() => {
    setLoading(true);
    patientsApi.list({ search, page, per_page: 10 })
      .then(({ data }) => { setList(data.data || []); setMeta(data); })
      .catch(() => setErr("Failed to load patients"))
      .finally(() => setLoading(false));
  }, [search, page]);

  useEffect(() => { fetch(); }, [fetch]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Toast show={!!msg} type="success" message={msg} onClose={() => setMsg("")} />
      <Toast show={!!err} type="error" message={err} onClose={() => setErr("")} />

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-display font-bold text-charcoal">Patients</h1>
          <p className="text-gray-500 text-sm mt-1">View and manage patient records</p>
        </div>
        <button
          onClick={() => openModal(<PatientForm onClose={closeModal} onSuccess={() => { fetch(); setMsg("Patient registered successfully"); }} />)}
          className="flex items-center gap-2 px-5 py-2.5 gradient-bg text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all"
        >
          <Plus size={18} /> Register Patient
        </button>
      </div>

      <div className="relative mb-6 max-w-md">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          placeholder="Search by name, ID, or phone..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
        />
      </div>

      {loading ? <TableSkeleton rows={5} cols={6} /> : (
        <div className="bg-white rounded-2xl overflow-hidden card-shadow">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-light/50">
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal">ID</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal">Name</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal hidden sm:table-cell">Age/Gender</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal hidden md:table-cell">Phone</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal hidden lg:table-cell">Blood Group</th>
                  <th className="text-right py-3.5 px-4 font-semibold text-charcoal">Action</th>
                </tr>
              </thead>
              <tbody>
                {list.length === 0 ? (
                  <tr><td colSpan={6} className="py-10 text-center text-gray-400">No patients found</td></tr>
                ) : list.map((p) => (
                  <tr key={p.id} className="border-t border-light-gray/50 hover:bg-light/20 transition-colors">
                    <td className="py-3.5 px-4 text-primary font-mono text-xs">{p.patient_id}</td>
                    <td className="py-3.5 px-4 font-medium text-charcoal">{p.name}</td>
                    <td className="py-3.5 px-4 text-gray-600 hidden sm:table-cell">{p.age} / {genderLabel[p.gender] || p.gender}</td>
                    <td className="py-3.5 px-4 text-gray-600 hidden md:table-cell">{p.phone || "-"}</td>
                    <td className="py-3.5 px-4 text-gray-600 hidden lg:table-cell">{p.blood_group || "-"}</td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => openModal(<PatientForm patient={p} onClose={closeModal} onSuccess={() => { fetch(); setMsg("Patient updated"); }} />)}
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
                <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="p-1.5 rounded-lg hover:bg-light-gray/50 disabled:opacity-30 transition-colors"><ChevronLeft size={16} /></button>
                <button disabled={page >= meta.last_page} onClick={() => setPage(page + 1)} className="p-1.5 rounded-lg hover:bg-light-gray/50 disabled:opacity-30 transition-colors"><ChevronRight size={16} /></button>
              </div>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}
