import { useState } from "react";
import { Link, useLocation, Outlet, useNavigate } from "react-router-dom";
import { auth } from "../../services/api";
import { motion, AnimatePresence } from "framer-motion";
import { LogOut, Menu, X, Bell, ChevronDown, Settings as SettingsIcon } from "lucide-react";
import { getVisibleLinks, roleBadges as roleBadgeMap } from "../../data/dashboardNav";

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const role = user?.role || location.state?.role || "admin";

  const roleBadge = roleBadgeMap[role] || { label: "Staff", color: "bg-accent" };
  const visibleLinks = getVisibleLinks(role);

  const handleLogout = async () => {
    try { await auth.logout(); } catch { /* ignore */ }
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <AnimatePresence mode="wait">
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-charcoal transform transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-white/10">
            <Link to="/dashboard" className="flex items-center gap-3">
              <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full overflow-hidden shrink-0">
                <img src="/images/logo.jpg" alt="O&A Medical Centre" className="w-full h-full object-cover" />
              </div>
              <div>
                <h2 className="font-display font-bold text-white text-sm leading-tight">O & A Medical Centre</h2>
                <p className="text-primary/80 text-[10px] leading-tight mt-0.5">Excellence in Healthcare<br />Trusted by Thousands</p>
              </div>
            </Link>
            <div className="mt-4 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5">
              <span className={`w-2 h-2 rounded-full ${roleBadge.color}`} />
              <span className="text-white/70 text-xs font-medium">{roleBadge.label}</span>
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {visibleLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-primary/20 text-primary"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon size={20} />
                  {link.name}
                  {isActive && (
                    <motion.div layoutId="activeSidebar" className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t border-white/10">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-white/60 hover:text-red-400 hover:bg-white/5 transition-all"
            >
              <LogOut size={20} />
              Logout
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-h-screen">
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-light-gray">
          <div className="flex items-center justify-between px-4 lg:px-8 h-16">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-xl hover:bg-light-gray/50 transition-colors"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <div className="flex items-center gap-3 ml-auto">
              <button className="relative p-2 rounded-xl hover:bg-light-gray/50 transition-colors">
                <Bell size={20} className="text-charcoal/60" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
              </button>

              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-3 p-2 rounded-xl hover:bg-light-gray/50 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-white text-sm font-bold">
                    {user?.name?.charAt(0) || role.charAt(0).toUpperCase()}
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-sm font-medium text-charcoal">{user?.name || role}</p>
                    <p className="text-xs text-gray-500">{roleBadge.label}</p>
                  </div>
                  <ChevronDown size={16} className="text-gray-400 hidden sm:block" />
                </button>

                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-light-gray overflow-hidden"
                    >
                      <div className="p-4 border-b border-light-gray">
                        <p className="text-sm font-medium text-charcoal">Signed in as</p>
                        <p className="text-xs text-gray-500">{user?.email || `${role}@oandamedicalcentre.com`}</p>
                      </div>
                      <Link to="/dashboard/settings" className="flex items-center gap-3 px-4 py-3 text-sm text-charcoal/70 hover:bg-light/50 transition-colors" onClick={() => setProfileOpen(false)}>
                        <SettingsIcon size={16} /> Settings
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm text-red-500 hover:bg-red-50 transition-colors"
                      >
                        <LogOut size={16} /> Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
