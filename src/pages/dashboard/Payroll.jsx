import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Wallet, Search, ShieldAlert } from "lucide-react";
import { users as usersApi } from "../../services/api";
import { CardSkeleton } from "../../components/Skeletons/Skeletons";

export default function Payroll() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const isAdmin = user.role === "admin";

  useEffect(() => {
    if (!isAdmin) { setLoading(false); return; }
    usersApi.list({ search, per_page: 50 })
      .then(({ data }) => setList(data.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [isAdmin, search]);

  if (!isAdmin) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
        <ShieldAlert size={48} className="mx-auto mb-4 text-gray-300" />
        <h2 className="text-xl font-display font-bold text-charcoal mb-2">Access Restricted</h2>
        <p className="text-gray-500">Only administrators can manage payroll.</p>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-display font-bold text-charcoal flex items-center gap-2">
            <Wallet size={24} className="text-purple-500" /> Payroll
          </h1>
          <p className="text-gray-500 text-sm mt-1">Manage staff salaries and payments</p>
        </div>
      </div>

      <div className="relative mb-6 max-w-md">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search staff..." className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
      </div>

      {loading ? <CardSkeleton count={4} /> : list.length === 0 ? (
        <div className="text-center py-16 text-gray-400">No staff found</div>
      ) : (
        <div className="bg-white rounded-2xl overflow-hidden card-shadow">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-light/50">
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal">Staff</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal hidden sm:table-cell">Role</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal hidden md:table-cell">Email</th>
                  <th className="text-right py-3.5 px-4 font-semibold text-charcoal">Status</th>
                </tr>
              </thead>
              <tbody>
                {list.map((staff) => (
                  <tr key={staff.id} className="border-t border-light-gray/50 hover:bg-light/20 transition-colors">
                    <td className="py-3.5 px-4 font-medium text-charcoal">{staff.name}</td>
                    <td className="py-3.5 px-4 text-gray-500 capitalize hidden sm:table-cell">{staff.role}</td>
                    <td className="py-3.5 px-4 text-gray-500 hidden md:table-cell">{staff.email}</td>
                    <td className="py-3.5 px-4 text-right">
                      <span className="px-2.5 py-1 bg-green-50 text-green-600 rounded-full text-xs font-medium">Active</span>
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
