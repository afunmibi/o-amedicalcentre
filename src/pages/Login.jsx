import { useState } from "react";
import { motion } from "framer-motion";
import { LogIn, Mail, Lock, Eye, EyeOff, Stethoscope, AlertCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/Common/Button";
import { auth } from "../services/api";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await auth.login(form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.errors?.email?.[0] || "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex hero-gradient">
      <div className="hidden lg:flex w-1/2 relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-transparent" />
        <div className="relative text-center px-8">
          <div className="w-20 h-20 mx-auto mb-4 bg-white/10 backdrop-blur rounded-2xl flex items-center justify-center">
            <Stethoscope size={40} className="text-white" />
          </div>
          <h2 className="text-3xl font-display font-bold text-white mb-3">Staff Portal</h2>
          <p className="text-white/70 text-base max-w-md mx-auto">
            Secure access for administrators, doctors, and medical staff.
          </p>
          <div className="mt-8 space-y-3 text-left max-w-sm mx-auto">
            {[
              "Role-based dashboards",
              "Patient management",
              "Appointment scheduling",
              "Reports & analytics",
              "Secure & encrypted",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-white/80">
                <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 bg-white">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm">
          <div className="text-center mb-4">
            <Link to="/" className="inline-flex items-center gap-3 mb-4">
              <div className="w-20 h-20 rounded-full overflow-hidden">
                <img src="/images/logo.jpg" alt="O&A Medical Centre" className="w-full h-full object-cover" />
              </div>
              <span className="font-display font-bold text-lg text-charcoal">O & A Medical Centre</span>
            </Link>
            <h1 className="text-2xl font-display font-bold text-charcoal">Staff Login</h1>
            <p className="text-gray-500 mt-1 text-sm">Enter your credentials to continue</p>
          </div>

          <div className="text-left mb-3">
            <Link to="/" className="text-xs text-gray-400 hover:text-primary transition-colors">
              &larr; Back to Home
            </Link>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3" autoComplete="off">
            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm">
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            <div style={{ display: 'none' }}>
              <input type="text" name="fakeuser" autoComplete="off" tabIndex={-1} readOnly />
              <input type="password" name="fakepass" autoComplete="off" tabIndex={-1} readOnly />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">Email Address</label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder="email@oandamedicalcentre.com"
                    required
                    autoComplete="off"
                    name="email"
                  />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="w-full pl-12 pr-12 py-3.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder="Enter your password"
                    required
                    autoComplete="new-password"
                    name="password"
                  />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-charcoal"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full" disabled={loading}>
              {loading ? "Signing in..." : <><LogIn size={20} /> Sign In</>}
            </Button>
          </form>

        </motion.div>
      </div>
    </div>
  );
}
