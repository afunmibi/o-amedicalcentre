import { useState } from "react";
import { motion } from "framer-motion";
import { Save, User, Shield, AlertCircle, CheckCircle } from "lucide-react";
import { auth as authApi } from "../../services/api";

export default function Settings() {
  const stored = JSON.parse(localStorage.getItem("user") || "{}");
  const [profile, setProfile] = useState({ name: stored.name || "", email: stored.email || "", phone: stored.phone || "" });
  const [passwords, setPasswords] = useState({ current: "", new: "", confirm: "" });
  const [profileMsg, setProfileMsg] = useState("");
  const [profileErr, setProfileErr] = useState("");
  const [pwMsg, setPwMsg] = useState("");
  const [pwErr, setPwErr] = useState("");
  const [saving, setSaving] = useState(false);

  const handleProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setProfileMsg("");
    setProfileErr("");
    try {
      const { data } = await authApi.updateProfile(profile);
      localStorage.setItem("user", JSON.stringify(data));
      setProfileMsg("Profile updated successfully");
    } catch (err) {
      setProfileErr(err.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const handlePassword = async (e) => {
    e.preventDefault();
    if (passwords.new !== passwords.confirm) {
      setPwErr("Passwords do not match");
      return;
    }
    setSaving(true);
    setPwMsg("");
    setPwErr("");
    try {
      await authApi.updatePassword({ current: passwords.current, new: passwords.new, new_confirmation: passwords.confirm });
      setPasswords({ current: "", new: "", confirm: "" });
      setPwMsg("Password updated successfully");
    } catch (err) {
      setPwErr(err.response?.data?.message || "Failed to update password");
    } finally {
      setSaving(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold text-charcoal">Settings</h1>
        <p className="text-gray-500 text-sm mt-1">Manage your account and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl p-6 card-shadow">
            <h2 className="text-lg font-display font-bold text-charcoal mb-6 flex items-center gap-2">
              <User size={20} className="text-primary" /> Profile Information
            </h2>

            {profileMsg && <div className="flex items-center gap-2 p-3 bg-success/5 text-success rounded-xl text-sm mb-4"><CheckCircle size={16} />{profileMsg}</div>}
            {profileErr && <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm mb-4"><AlertCircle size={16} />{profileErr}</div>}

            <form onSubmit={handleProfile} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1.5">Full Name</label>
                <input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1.5">Email Address</label>
                <input type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1.5">Phone Number</label>
                <input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1.5">Role</label>
                <input value={stored.title || stored.role} disabled className="w-full px-4 py-2.5 rounded-xl border border-light-gray bg-gray-50 text-sm text-gray-500" />
              </div>
              <div className="sm:col-span-2 flex justify-end">
                <button type="submit" disabled={saving} className="flex items-center gap-2 px-5 py-2.5 gradient-bg text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all disabled:opacity-50">
                  <Save size={16} /> {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 card-shadow">
            <h2 className="text-lg font-display font-bold text-charcoal mb-6 flex items-center gap-2">
              <Shield size={20} className="text-primary" /> Security
            </h2>

            {pwMsg && <div className="flex items-center gap-2 p-3 bg-success/5 text-success rounded-xl text-sm mb-4"><CheckCircle size={16} />{pwMsg}</div>}
            {pwErr && <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm mb-4"><AlertCircle size={16} />{pwErr}</div>}

            <form onSubmit={handlePassword} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1.5">Current Password</label>
                <input type="password" value={passwords.current} onChange={(e) => setPasswords({ ...passwords, current: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1.5">New Password</label>
                <input type="password" value={passwords.new} onChange={(e) => setPasswords({ ...passwords, new: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1.5">Confirm Password</label>
                <input type="password" value={passwords.confirm} onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
              </div>
              <button type="submit" disabled={saving} className="w-full px-4 py-2.5 gradient-bg text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all disabled:opacity-50">
                {saving ? "Updating..." : "Update Password"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
