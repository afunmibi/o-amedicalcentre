import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Trash2, Stethoscope, ShieldCheck, Syringe, User, Pill, Microscope, Scan, Receipt } from "lucide-react";
import Badge from "../../components/Common/Badge";
import { users as usersApi } from "../../services/api";
import { useModal } from "../../context/ModalContext";
import UserForm from "../../components/Forms/UserForm";
import { CardSkeleton } from "../../components/Skeletons/Skeletons";
import Toast from "../../components/Common/Toast";

const roleConfig = {
  admin: { label: "Admin", icon: ShieldCheck, color: "bg-purple-500", bg: "bg-purple-50 text-purple-600" },
  doctor: { label: "Doctor", icon: Stethoscope, color: "bg-primary", bg: "bg-primary/5 text-primary" },
  nurse: { label: "Nurse", icon: Syringe, color: "bg-success", bg: "bg-green-50 text-green-600" },
  staff: { label: "Staff", icon: User, color: "bg-gray-500", bg: "bg-gray-50 text-gray-600" },
  pharmacy: { label: "Pharmacy", icon: Pill, color: "bg-amber-500", bg: "bg-amber-50 text-amber-600" },
  lab: { label: "Lab", icon: Microscope, color: "bg-rose-500", bg: "bg-rose-50 text-rose-600" },
  radiology: { label: "Radiology", icon: Scan, color: "bg-cyan-500", bg: "bg-cyan-50 text-cyan-600" },
  finance: { label: "Finance", icon: Receipt, color: "bg-emerald-500", bg: "bg-emerald-50 text-emerald-600" },
};

export default function Staff() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [deleting, setDeleting] = useState(null);
  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const isAdmin = currentUser.role === "admin";
  const { openModal, closeModal } = useModal();

  const refetch = () => {
    if (!isAdmin) { setLoading(false); return; }
    setLoading(true);
    const params = { search, per_page: 50 };
    if (roleFilter) params.role = roleFilter;
    usersApi.list(params)
      .then(({ data }) => setList(data.data || []))
      .catch(() => setErr("Failed to load staff"))
      .finally(() => setLoading(false));
  };

  useEffect(() => { refetch(); }, [isAdmin, search, roleFilter]);

  const handleDelete = async (id) => {
    if (!confirm("Delete this user?")) return;
    setDeleting(id);
    try {
      await usersApi.delete(id);
      setList((prev) => prev.filter((s) => s.id !== id));
      setMsg("User deleted successfully");
    } catch {
      setErr("Failed to delete user");
    } finally {
      setDeleting(null);
    }
  };

  const RoleIcon = (props) => null;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Toast show={!!msg} type="success" message={msg} onClose={() => setMsg("")} />
      <Toast show={!!err} type="error" message={err} onClose={() => setErr("")} />

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-display font-bold text-charcoal">Staff Management</h1>
          <p className="text-gray-500 text-sm mt-1">Manage hospital staff and user accounts</p>
        </div>
        <button
          onClick={() => openModal(<UserForm onClose={closeModal} onSuccess={() => { refetch(); setMsg("User created"); }} />)}
          className="flex items-center gap-2 px-5 py-2.5 gradient-bg text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all"
        >
          Add User
        </button>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 w-full sm:min-w-[200px]">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search staff..." className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-light-gray focus:border-primary outline-none text-sm" />
        </div>
        <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} className="px-4 py-2.5 rounded-xl border border-light-gray text-sm outline-none focus:border-primary">
          <option value="">All Roles</option>
          {Object.keys(roleConfig).map((r) => <option key={r} value={r}>{roleConfig[r].label}</option>)}
        </select>
      </div>

      {loading ? <CardSkeleton count={6} /> : list.length === 0 ? (
        <div className="text-center py-16 text-gray-400">No users found</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((user, i) => {
            const RoleIcon = roleConfig[user.role]?.icon || User;
            return (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl p-5 card-shadow hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full ${roleConfig[user.role]?.color || "bg-gray-500"} flex items-center justify-center text-white font-bold shrink-0`}>
                    {user.name?.charAt(0) || "U"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-charcoal text-sm truncate">{user.name}</p>
                    <p className="text-xs text-gray-500 capitalize">{user.title || user.role}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => openModal(<UserForm user={user} onClose={closeModal} onSuccess={() => { refetch(); setMsg("User updated"); }} />)}
                      className="text-xs text-primary hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(user.id)}
                      disabled={deleting === user.id}
                      className="p-1.5 rounded-lg text-red-400 hover:bg-red-50 transition-colors disabled:opacity-50"
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-light-gray/50">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-400">{user.specialization || "General"}</p>
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${roleConfig[user.role]?.bg || ""}`}>
                      <RoleIcon size={12} /> {roleConfig[user.role]?.label || user.role}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1.5 font-mono truncate" title={user.email}>{user.email}</p>
                </div>
                <div className="mt-2">
                  <Badge variant={user.is_active ? "success" : "warm"} size="sm">
                    {user.is_active ? "active" : "inactive"}
                  </Badge>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
