import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { doctors as doctorsApi } from "../../services/api";
import { DoctorCardSkeleton } from "../../components/Skeletons/Skeletons";

export default function DoctorsList() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setLoading(true); /* eslint-disable-line react-hooks/set-state-in-effect */
    doctorsApi.list({ search, per_page: 50 })
      .then(({ data }) => setList(data.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [search]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold text-charcoal">Doctors</h1>
        <p className="text-gray-500 text-sm mt-1">Manage doctors and specialists</p>
      </div>

      <div className="relative mb-6 max-w-md">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search doctors..." className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
      </div>

      {loading ? <DoctorCardSkeleton count={6} /> : list.length === 0 ? (
        <div className="text-center py-16 text-gray-400">No doctors found</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {list.map((doc, i) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl p-5 card-shadow hover:shadow-lg transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-full gradient-bg flex items-center justify-center text-white font-bold text-lg shrink-0">
                  {doc.name?.charAt(0) || "D"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-display font-bold text-charcoal truncate">{doc.name}</p>
                  <p className="text-xs text-accent">{doc.title || "Medical Practitioner"}</p>
                  <p className="text-sm text-gray-500 mt-1 truncate">{doc.specialization}</p>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-light-gray/50 flex gap-2">
                <button className="flex-1 px-3 py-1.5 text-xs font-medium text-primary bg-primary/5 rounded-lg hover:bg-primary/10 transition-colors">Schedule</button>
                <button className="flex-1 px-3 py-1.5 text-xs font-medium text-charcoal/70 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">Profile</button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
