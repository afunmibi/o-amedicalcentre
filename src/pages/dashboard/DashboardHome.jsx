import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { CalendarDays, Users, Activity, CheckCircle, Stethoscope, UserCog, Pill, Microscope, Receipt, Wallet, Newspaper, Camera, Mail, Syringe } from "lucide-react";
import { dashboard } from "../../services/api";
import { StatsCardSkeleton, TableSkeleton } from "../../components/Skeletons/Skeletons";

const statusStyles = {
  "checked-in": "bg-success/10 text-success",
  waiting: "bg-warm/10 text-warm",
  completed: "bg-primary/10 text-primary",
  scheduled: "bg-gray-100 text-gray-600",
  cancelled: "bg-red-50 text-red-500",
  prescribed: "bg-amber-50 text-amber-600",
  dispensed: "bg-blue-50 text-blue-600",
  settled: "bg-emerald-50 text-emerald-600",
};

const allStatCards = [
  // Patients
  { label: "Total Patients", key: "total_patients", icon: Users, color: "from-blue-500 to-cyan-500" },
  { label: "Patients Today", key: "patients_today", icon: UserCog, color: "from-teal-500 to-emerald-500" },
  // Staff
  { label: "Total Doctors", key: "total_doctors", icon: Stethoscope, color: "from-primary to-accent" },
  { label: "Total Staff", key: "total_staff", icon: Syringe, color: "from-purple-500 to-pink-500" },
  // Appointments
  { label: "Appointments Today", key: "total_appointments_today", icon: CalendarDays, color: "from-amber-500 to-orange-500" },
  { label: "Prescriptions", key: "total_prescriptions", icon: Pill, color: "from-rose-500 to-red-500" },
  { label: "Lab Tests", key: "total_lab_tests", icon: Microscope, color: "from-violet-500 to-purple-500" },
  // Finance
  { label: "Bills Prescribed", key: ["finance", "prescribed"], icon: Receipt, color: "from-amber-500 to-yellow-500" },
  { label: "Bills Dispensed", key: ["finance", "dispensed"], icon: Wallet, color: "from-blue-500 to-indigo-500" },
  { label: "Bills Settled", key: ["finance", "settled"], icon: CheckCircle, color: "from-emerald-500 to-green-600" },
  { label: "Service Prices", key: ["finance", "total_service_prices"], icon: Receipt, color: "from-cyan-500 to-teal-500" },
  // Content
  { label: "Blog Posts", key: ["content", "blog_posts"], icon: Newspaper, color: "from-orange-500 to-red-500" },
  { label: "Community Items", key: ["content", "community_services"], icon: Camera, color: "from-pink-500 to-rose-500" },
  { label: "Contact Inquiries", key: ["content", "contact_inquiries"], icon: Mail, color: "from-indigo-500 to-blue-500" },
];

const iconByColor = {
  "from-blue-500 to-cyan-500": Users,
  "from-teal-500 to-emerald-500": UserCog,
  "from-primary to-accent": Stethoscope,
  "from-purple-500 to-pink-500": Syringe,
  "from-amber-500 to-orange-500": CalendarDays,
  "from-rose-500 to-red-500": Pill,
  "from-violet-500 to-purple-500": Microscope,
  "from-amber-500 to-yellow-500": Receipt,
  "from-blue-500 to-indigo-500": Wallet,
  "from-emerald-500 to-green-600": CheckCircle,
  "from-cyan-500 to-teal-500": Receipt,
  "from-orange-500 to-red-500": Newspaper,
  "from-pink-500 to-rose-500": Camera,
  "from-indigo-500 to-blue-500": Mail,
};

function getValue(obj, keyPath) {
  if (typeof keyPath === "string") return obj[keyPath] ?? 0;
  let v = obj;
  for (const k of keyPath) {
    v = v?.[k];
    if (v === undefined || v === null) return 0;
  }
  return v;
}

export default function DashboardHome() {
  const [stats, setStats] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const role = user.role || "admin";
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([dashboard.stats(), dashboard.todayAppointments()])
      .then(([statsRes, aptsRes]) => {
        const s = statsRes.data;
        const roleStats = {
          admin: allStatCards.map((card) => ({
            ...card,
            value: getValue(s, card.key),
          })),
          doctor: [
            { label: "My Patients", value: s.my_patients ?? 0, icon: Users, color: "from-blue-500 to-cyan-500" },
            { label: "Appointments Today", value: s.appointments_today ?? 0, icon: CalendarDays, color: "from-amber-500 to-orange-500" },
            { label: "Pending Reports", value: s.pending_reports ?? 0, icon: Activity, color: "from-rose-500 to-red-500" },
            { label: "Consultations/Week", value: s.consultations_week ?? 0, icon: CalendarDays, color: "from-primary to-accent" },
          ],
          nurse: [
            { label: "Patients Today", value: s.patients_today ?? 0, icon: Users, color: "from-blue-500 to-cyan-500" },
            { label: "Vitals Due", value: s.vitals_due ?? 0, icon: Activity, color: "from-amber-500 to-orange-500" },
            { label: "Medications Due", value: s.medications_due ?? 0, icon: Pill, color: "from-rose-500 to-red-500" },
            { label: "Checked In", value: s.appointments_by_status?.["checked-in"] ?? 0, icon: CheckCircle, color: "from-primary to-accent" },
          ],
        };
        setStats(roleStats[role] || roleStats.admin);
        setAppointments(aptsRes.data || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [role]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold text-charcoal">
          Welcome back, <span className="gradient-text">{user.name || role}</span>
        </h1>
        <p className="text-gray-500 mt-1">Here's what's happening at O & A Medical Centre today.</p>
      </div>

      {loading ? <StatsCardSkeleton /> : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="bg-white rounded-2xl p-4 card-shadow hover:shadow-lg transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center`}>
                  <stat.icon size={20} className="text-white" />
                </div>
              </div>
              <p className="text-xl font-display font-bold text-charcoal">{stat.value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 card-shadow">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-display font-bold text-charcoal">Today's Appointments</h2>
            <span className="text-xs text-gray-400">{appointments.length} total</span>
          </div>
          {loading ? <TableSkeleton rows={4} cols={5} /> : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-light-gray">
                    <th className="text-left py-3 font-semibold text-charcoal">Patient</th>
                    <th className="text-left py-3 font-semibold text-charcoal">Time</th>
                    <th className="text-left py-3 font-semibold text-charcoal hidden md:table-cell">Doctor</th>
                    <th className="text-left py-3 font-semibold text-charcoal hidden sm:table-cell">Reason</th>
                    <th className="text-left py-3 font-semibold text-charcoal">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.length === 0 ? (
                    <tr><td colSpan={5} className="py-8 text-center text-gray-400">No appointments today</td></tr>
                  ) : appointments.map((apt, i) => (
                    <tr key={apt.id || i} className="border-b border-light-gray/50 last:border-0 hover:bg-light/30 transition-colors">
                      <td className="py-3 font-medium text-charcoal">{apt.patient?.name}</td>
                      <td className="py-3 text-gray-600">{apt.appointment_time}</td>
                      <td className="py-3 text-gray-600 hidden md:table-cell">{apt.doctor?.name}</td>
                      <td className="py-3 text-gray-600 hidden sm:table-cell">{apt.reason}</td>
                      <td className="py-3">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize ${statusStyles[apt.status] || "bg-gray-100 text-gray-600"}`}>{apt.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl p-6 card-shadow">
          <h2 className="text-lg font-display font-bold text-charcoal mb-6">Quick Actions</h2>
          <div className="space-y-3">
          {[
            { label: "New Appointment", path: "/dashboard/appointments", color: "bg-primary/10 text-primary" },
            { label: "Register Patient", path: "/dashboard/patients", color: "bg-accent/10 text-accent" },
            { label: "View Queue", path: "/dashboard/queue", color: "bg-success/10 text-success" },
            { label: "Generate Report", path: "#", color: "bg-warm/10 text-warm" },
          ].map((action, i) => (
            <button
              key={i}
              onClick={() => action.path !== "#" && navigate(action.path)}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all hover:shadow-sm ${action.color} ${action.path === "#" ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
            >
              {action.label}
            </button>
          ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
