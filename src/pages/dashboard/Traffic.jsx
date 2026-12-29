import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  BarChart3, Globe, MousePointerClick, Mail, Clock,
  Monitor, Smartphone, Tablet, Filter
} from "lucide-react";
import { traffic } from "../../services/api";
import { StatsCardSkeleton, TableSkeleton } from "../../components/Skeletons/Skeletons";

const sourceColors = {
  google: "bg-blue-500",
  facebook: "bg-indigo-500",
  instagram: "bg-pink-500",
  whatsapp: "bg-green-500",
  twitter: "bg-sky-500",
  linkedin: "bg-blue-700",
  youtube: "bg-red-500",
  tiktok: "bg-charcoal",
  bing: "bg-teal-500",
  direct: "bg-gray-400",
  other: "bg-gray-300",
};

const deviceIcons = { desktop: Monitor, mobile: Smartphone, tablet: Tablet };
const periods = [
  { label: "7 days", days: 7 },
  { label: "30 days", days: 30 },
  { label: "90 days", days: 90 },
];

function timeAgo(iso) {
  if (!iso) return "";
  const seconds = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function Bar({ label, value, max, color }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="w-24 truncate text-charcoal font-medium capitalize">{label}</span>
      <div className="flex-1 h-2 bg-light-gray rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color} transition-all`} style={{ width: `${pct}%` }} />
      </div>
      <span className="w-10 text-right text-gray-500 font-mono">{value}</span>
    </div>
  );
}

export default function Traffic() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [days, setDays] = useState(30);

  useEffect(() => {
    let cancelled = false;
    traffic.summary({ days })
      .then(({ data: d }) => { if (!cancelled) setData(d); })
      .catch(() => {})
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [days]);

  const totals = data?.totals || {};
  const maxSource = Math.max(...(data?.by_source || []).map((s) => s.total), 1);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-display font-bold text-charcoal flex items-center gap-2">
            <BarChart3 className="text-primary" /> Traffic & Referrals
          </h1>
          <p className="text-gray-500 text-sm mt-1">Where your visitors and contact enquiries come from.</p>
        </div>

        <div className="flex items-center gap-1 bg-white rounded-xl p-1 card-shadow">
          <Filter size={14} className="text-gray-400 ml-2" />
          {periods.map((p) => (
            <button
              key={p.days}
              onClick={() => { setLoading(true); setDays(p.days); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                days === p.days ? "bg-primary text-white" : "text-gray-500 hover:bg-light/50"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? <StatsCardSkeleton /> : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            {[
              { label: "Total Visits", value: totals.visits ?? 0, color: "from-blue-500 to-cyan-500", icon: MousePointerClick },
              { label: `Visits (${days}d)`, value: totals.visits_period ?? 0, color: "from-indigo-500 to-blue-500", icon: MousePointerClick },
              { label: "Visits Today", value: totals.visits_today ?? 0, color: "from-teal-500 to-emerald-500", icon: Clock },
              { label: "Total Contacts", value: totals.contacts ?? 0, color: "from-amber-500 to-orange-500", icon: Mail },
              { label: `Contacts (${days}d)`, value: totals.contacts_period ?? 0, color: "from-rose-500 to-red-500", icon: Mail },
              { label: "Contacts Today", value: totals.contacts_today ?? 0, color: "from-pink-500 to-rose-500", icon: Mail },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="bg-white rounded-2xl p-4 card-shadow hover:shadow-lg transition-all"
              >
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-r ${s.color} flex items-center justify-center mb-3`}>
                  <s.icon size={18} className="text-white" />
                </div>
                <p className="text-xl font-display font-bold text-charcoal">{s.value}</p>
                <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="bg-white rounded-2xl p-6 card-shadow">
              <h2 className="text-sm font-display font-bold text-charcoal mb-4">Traffic Sources</h2>
              {(data?.by_source || []).length === 0 ? (
                <p className="text-gray-400 text-sm py-4">No data yet.</p>
              ) : (
                <div className="space-y-3">
                  {data.by_source.map((s) => (
                    <Bar
                      key={s.source}
                      label={s.source}
                      value={s.total}
                      max={maxSource}
                      color={sourceColors[s.source] || "bg-gray-300"}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl p-6 card-shadow">
              <h2 className="text-sm font-display font-bold text-charcoal mb-4">Top Pages</h2>
              {(data?.by_page || []).length === 0 ? (
                <p className="text-gray-400 text-sm py-4">No data yet.</p>
              ) : (
                <div className="space-y-2">
                  {data.by_page.map((p) => (
                    <div key={p.page} className="flex items-center justify-between text-sm border-b border-light-gray/50 last:border-0 pb-2">
                      <span className="truncate text-charcoal font-medium mr-2">{p.page}</span>
                      <span className="text-gray-500 font-mono shrink-0">{p.total}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl p-6 card-shadow">
              <h2 className="text-sm font-display font-bold text-charcoal mb-4 flex items-center gap-2">
                <Globe size={16} className="text-primary" /> Top Countries
              </h2>
              {(data?.by_country || []).length === 0 ? (
                <p className="text-gray-400 text-sm py-4">No location data yet.</p>
              ) : (
                <div className="space-y-2">
                  {data.by_country.map((c) => (
                    <div key={c.country} className="flex items-center justify-between text-sm border-b border-light-gray/50 last:border-0 pb-2">
                      <span className="text-charcoal font-medium">{c.country}</span>
                      <span className="text-gray-500 font-mono">{c.total}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 card-shadow">
              <h2 className="text-sm font-display font-bold text-charcoal mb-4">Recent Visitors</h2>
              {loading ? <TableSkeleton rows={4} cols={4} /> : (data?.recent_visits || []).length === 0 ? (
                <p className="text-gray-400 text-sm py-4">No visits yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-light-gray">
                        <th className="text-left py-2 font-semibold text-charcoal">Page</th>
                        <th className="text-left py-2 font-semibold text-charcoal">Source</th>
                        <th className="text-left py-2 font-semibold text-charcoal hidden sm:table-cell">Location</th>
                        <th className="text-left py-2 font-semibold text-charcoal">Device</th>
                        <th className="text-left py-2 font-semibold text-charcoal">When</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.recent_visits.map((v, i) => {
                        const DevIcon = deviceIcons[v.device] || Monitor;
                        return (
                          <tr key={i} className="border-b border-light-gray/50 last:border-0 hover:bg-light/30">
                            <td className="py-2 text-charcoal max-w-[120px] truncate">{v.page}</td>
                            <td className="py-2">
                              <span className="px-2 py-0.5 rounded-full text-xs font-medium capitalize bg-primary/10 text-primary">
                                {v.source || "direct"}
                              </span>
                            </td>
                            <td className="py-2 text-gray-600 hidden sm:table-cell">
                              {[v.city, v.country].filter(Boolean).join(", ") || "—"}
                            </td>
                            <td className="py-2"><DevIcon size={14} className="text-gray-400" /></td>
                            <td className="py-2 text-gray-400 text-xs whitespace-nowrap">{timeAgo(v.created_at)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl p-6 card-shadow">
              <h2 className="text-sm font-display font-bold text-charcoal mb-4">Recent Contact Enquiries</h2>
              {(data?.recent_contacts || []).length === 0 ? (
                <p className="text-gray-400 text-sm py-4">No enquiries yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-light-gray">
                        <th className="text-left py-2 font-semibold text-charcoal">Name</th>
                        <th className="text-left py-2 font-semibold text-charcoal">Subject</th>
                        <th className="text-left py-2 font-semibold text-charcoal">Source</th>
                        <th className="text-left py-2 font-semibold text-charcoal hidden sm:table-cell">Location</th>
                        <th className="text-left py-2 font-semibold text-charcoal">When</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.recent_contacts.map((c, i) => (
                        <tr key={i} className="border-b border-light-gray/50 last:border-0 hover:bg-light/30">
                          <td className="py-2 text-charcoal truncate max-w-[100px]">
                            <span className="font-medium">{c.name}</span>
                            <span className="block text-xs text-gray-400 truncate">{c.email}</span>
                          </td>
                          <td className="py-2 text-gray-600 truncate max-w-[120px]">{c.subject}</td>
                          <td className="py-2">
                            <span className="px-2 py-0.5 rounded-full text-xs font-medium capitalize bg-accent/10 text-accent">
                              {c.source || "direct"}
                            </span>
                          </td>
                          <td className="py-2 text-gray-600 text-xs hidden sm:table-cell">
                            {[c.city, c.country].filter(Boolean).join(", ") || "—"}
                          </td>
                          <td className="py-2 text-gray-400 text-xs whitespace-nowrap">{timeAgo(c.created_at)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </motion.div>
  );
}