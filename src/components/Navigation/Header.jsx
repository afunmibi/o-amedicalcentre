import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, LogIn } from "lucide-react";
import { useSiteContent } from "../../context/SiteContentContext";
import { CONTACT } from "../../utils/constants";

export default function Header() {
  const { getNavigation } = useSiteContent();
  const navigationLinks = getNavigation() || [];
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const [prevLocation, setPrevLocation] = useState(location);

  if (prevLocation !== location) {
    setPrevLocation(location);
    setIsMobileOpen(false);
  }

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-md shadow-lg shadow-black/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-24">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-16 h-16 rounded-full overflow-hidden shadow-lg shadow-primary/30 group-hover:shadow-primary/50 transition-all duration-300 shrink-0">
                <img src="/images/logo.jpg" alt="O&A Medical Centre" className="w-full h-full object-cover" />
              </div>
              <div className="hidden sm:flex sm:flex-col sm:justify-center py-0.5 pt-px">
                <h1 className={`font-display font-bold text-lg leading-none transition-colors duration-300 ${isScrolled ? "text-charcoal" : "text-white"}`}>
                  O&A Medical Centre
                </h1>
                <p className={`text-xs font-medium leading-none mt-0.5 transition-colors duration-300 ${isScrolled ? "text-dark" : "text-white/80"}`}>
                  &ldquo;With God all things are possible&rdquo;
                </p>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-0">
              {navigationLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                      isActive
                        ? "text-primary"
                        : isScrolled
                          ? "text-charcoal/70 hover:text-primary"
                          : "text-white/80 hover:text-white"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute bottom-0 left-2 right-2 h-0.5 gradient-bg rounded-full"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="https://wghp6.wghservers.com:2096/webmaillogout.cgi"
                target="_blank"
                rel="noopener noreferrer"
                className={`hidden md:flex items-center gap-1 px-2.5 py-2 rounded-xl transition-colors ${
                  isScrolled ? "text-primary hover:text-primary/80" : "text-white/70 hover:text-white"
                }`}
              >
                <Mail size={16} />
                <span className="text-xs font-medium">Webmail</span>
              </a>

              <a
                href={`tel:${CONTACT.phone}`}
                className={`hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                  isScrolled
                    ? "text-primary bg-primary/5 hover:bg-primary/10"
                    : "text-white bg-white/10 hover:bg-white/20"
                }`}
              >
                <Phone size={14} />
                {CONTACT.phone}
              </a>

              <Link
                to="/login"
                className={`hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  isScrolled
                    ? "text-dark border-2 border-dark/20 hover:border-primary hover:text-primary"
                    : "text-white border-2 border-white/30 hover:border-white hover:bg-white/10"
                }`}
              >
                <LogIn size={16} />
                Login
              </Link>

              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className={`lg:hidden p-2 rounded-xl transition-colors ${
                  isScrolled ? "text-charcoal hover:bg-light" : "text-white hover:bg-white/10"
                }`}
              >
                {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed inset-0 z-40 bg-charcoal lg:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full gap-3 px-6 py-6">
              {navigationLinks.map((link, i) => {
                const isActive = location.pathname === link.path;
                return (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      to={link.path}
                      className={`text-lg font-display font-bold transition-colors ${
                        isActive ? "gradient-text" : "text-white/70 hover:text-white"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                );
              })}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-4 flex flex-col gap-2"
              >
                <a
                  href={`tel:${CONTACT.phone}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl bg-primary text-white hover:bg-dark transition-all"
                >
                  <Phone size={16} />
                  {CONTACT.phone}
                </a>
                <a
                  href="https://wghp6.wghservers.com:2096/webmaillogout.cgi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl border border-white/30 text-white hover:bg-white/10 transition-all"
                >
                  <Mail size={16} />
                  Webmail
                </a>
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl border-2 border-white/30 text-white hover:bg-white/10 transition-all"
                >
                  <LogIn size={16} />
                  Login
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
