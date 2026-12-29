import {
  LayoutDashboard, ListOrdered, CalendarDays, Users,
  Stethoscope, UserCog, Newspaper, Rss, Settings,
  Pill, Microscope, Scan, Wallet, Receipt, Camera,
  BarChart3
} from "lucide-react";

const dashboardLinks = [
  { name: "Overview", path: "/dashboard", icon: LayoutDashboard, roles: ["admin", "doctor", "nurse", "pharmacy", "lab", "radiology"] },
  { name: "Queue", path: "/dashboard/queue", icon: ListOrdered, roles: ["admin", "doctor", "nurse"] },
  { name: "Appointments", path: "/dashboard/appointments", icon: CalendarDays, roles: ["admin", "doctor", "nurse"] },
  { name: "Patients", path: "/dashboard/patients", icon: Users, roles: ["admin", "doctor"] },
  { name: "Doctors", path: "/dashboard/doctors", icon: Stethoscope, roles: ["admin"] },
  { name: "Users", path: "/dashboard/users", icon: UserCog, roles: ["admin"] },
  { name: "Payroll", path: "/dashboard/payroll", icon: Wallet, roles: ["admin"] },
  { name: "Pharmacy", path: "/dashboard/pharmacy", icon: Pill, roles: ["admin", "pharmacy"] },
  { name: "Lab", path: "/dashboard/lab", icon: Microscope, roles: ["admin", "lab"] },
  { name: "Radiology", path: "/dashboard/radiology", icon: Scan, roles: ["admin", "radiology"] },
  { name: "Finance", path: "/dashboard/finance", icon: Receipt, roles: ["admin", "finance"] },
  { name: "Community",       path: "/dashboard/community",    icon: Camera,          roles: ["admin"] },
  { name: "Blog",            path: "/dashboard/blog",         icon: Newspaper,       roles: ["admin"] },
  { name: "RSS Sources",     path: "/dashboard/rss-sources",  icon: Rss,             roles: ["admin"] },
  { name: "Website", path: "/dashboard/website", icon: Settings, roles: ["admin"] },
  { name: "Traffic", path: "/dashboard/traffic", icon: BarChart3, roles: ["admin"] },
  { name: "Settings", path: "/dashboard/settings", icon: Settings, roles: ["admin", "doctor", "nurse", "pharmacy", "lab", "radiology"] },
];

export const roleBadges = {
  admin: { label: "MD / Admin", color: "bg-purple-500" },
  doctor: { label: "Doctor", color: "bg-primary" },
  nurse: { label: "Nurse", color: "bg-success" },
  pharmacy: { label: "Pharmacy", color: "bg-amber-500" },
  lab: { label: "Lab", color: "bg-rose-500" },
  radiology: { label: "Radiology", color: "bg-cyan-500" },
  staff: { label: "Staff", color: "bg-gray-500" },
  finance: { label: "Finance", color: "bg-emerald-500" },
};

export const getVisibleLinks = (role) =>
  dashboardLinks.filter((link) => link.roles.includes(role));

export default dashboardLinks;
