import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Receipt, Search, Download, X, Printer, Lock, DollarSign, Save, Upload, FileSpreadsheet, CheckCircle, AlertCircle } from "lucide-react";
import { appointments, servicePrices } from "../../services/api";

function formatDate(d) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function generateReceiptNumber(id, index) {
  const d = new Date();
  return `OAMC/${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, "0")}/${String(id).padStart(4, "0")}-${index}`;
}

function downloadCSV(data, filename) {
  if (data.length === 0) return;
  const headers = ["Receipt No", "Patient Name", "Service", "Date", "Status", "Doctor"];
  const rows = data.map((a, i) => [
    generateReceiptNumber(a.id, i + 1),
    a.patient?.name || "—",
    a.reason || "—",
    formatDate(a.appointment_date),
    a.status,
    a.doctor?.name || "—",
  ]);
  const csv = [headers.join(","), ...rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(","))].join("\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function Finance() {
  const [list, setList] = useState([]);
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("pending");
  const [search, setSearch] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [receiptApt, setReceiptApt] = useState(null);
  const [settling, setSettling] = useState(null);
  const [editingPrice, setEditingPrice] = useState(null);
  const [priceValue, setPriceValue] = useState("");
  const [savingPrice, setSavingPrice] = useState(null);
  const [priceSearch, setPriceSearch] = useState("");
  const [priceCategory, setPriceCategory] = useState("all");
  const [importing, setImporting] = useState(false);
  const [importMsg, setImportMsg] = useState("");
  const [importErr, setImportErr] = useState("");
  const fileInputRef = useRef(null);
  const receiptRef = useRef(null);

  const fetchData = () => {
    setLoading(true);
    Promise.all([
      appointments.list({ per_page: 200 }),
      servicePrices.list(),
    ])
      .then(([aptRes, priceRes]) => {
        setList(aptRes.data.data || []);
        setPrices(priceRes.data || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, []);

  const billableStatuses = ["completed", "dispensed", "prescribed"];
  const pending = list.filter((a) => {
    if (!billableStatuses.includes(a.status)) return false;
    if (dateFrom && a.appointment_date && new Date(a.appointment_date) < new Date(dateFrom)) return false;
    if (dateTo && a.appointment_date) {
      const to = new Date(dateTo);
      to.setDate(to.getDate() + 1);
      if (new Date(a.appointment_date) >= to) return false;
    }
    const q = search.toLowerCase();
    if (q && !a.patient?.name?.toLowerCase().includes(q) && !a.reason?.toLowerCase().includes(q)) return false;
    return true;
  });

  const settled = list.filter((a) => {
    if (a.status !== "settled") return false;
    if (dateFrom && a.appointment_date && new Date(a.appointment_date) < new Date(dateFrom)) return false;
    if (dateTo && a.appointment_date) {
      const to = new Date(dateTo);
      to.setDate(to.getDate() + 1);
      if (new Date(a.appointment_date) >= to) return false;
    }
    const q = search.toLowerCase();
    if (q && !a.patient?.name?.toLowerCase().includes(q) && !a.reason?.toLowerCase().includes(q)) return false;
    return true;
  });

  const visibleBills = tab === "pending" ? pending : settled;

  const handleSettle = async (apt) => {
    setSettling(apt.id);
    try {
      await appointments.updateStatus(apt.id, "settled");
      setList((prev) => prev.map((a) => a.id === apt.id ? { ...a, status: "settled" } : a));
      setReceiptApt(null);
    } catch {}
    finally { setSettling(null); }
  };

  const handleCSV = () => {
    downloadCSV(visibleBills, `oamc-${tab}-${dateFrom || "all"}-${dateTo || "all"}.csv`);
  };

  const handlePrint = () => {
    const win = window.open("", "_blank");
    if (!win) return;
    const el = receiptRef.current;
    if (!el) return;
    win.document.write(`
      <html><head><title>Receipt</title>
      <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; padding: 40px; max-width: 600px; margin: 0 auto; color: #222; }
        .header { text-align: center; border-bottom: 2px solid #0ea5e9; padding-bottom: 20px; margin-bottom: 24px; }
        .header h1 { margin: 0; font-size: 22px; color: #0ea5e9; }
        .header p { margin: 4px 0 0; font-size: 13px; color: #666; }
        table { width: 100%; border-collapse: collapse; margin: 16px 0; }
        td { padding: 6px 8px; font-size: 14px; }
        td:last-child { text-align: right; }
        .footer { text-align: center; margin-top: 32px; font-size: 12px; color: #888; border-top: 1px solid #ddd; padding-top: 16px; }
        @media print { body { padding: 20px; } }
      </style></head><body>${el.innerHTML}</body></html>
    `);
    win.document.close();
    win.focus();
    setTimeout(() => { win.print(); }, 500);
  };

  const filteredPrices = prices.filter((p) => {
    const q = priceSearch.toLowerCase();
    if (q && !p.name?.toLowerCase().includes(q) && !p.service_key?.toLowerCase().includes(q)) return false;
    if (priceCategory !== "all" && p.category !== priceCategory) return false;
    return true;
  });

  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImporting(true);
    setImportMsg("");
    setImportErr("");
    try {
      const { data } = await servicePrices.importCsv(file);
      setImportMsg(data.message);
      fetchData();
    } catch (err) {
      setImportErr(err.response?.data?.message || "Import failed");
    } finally {
      setImporting(false);
      e.target.value = "";
    }
  };

  const handleDownloadTemplate = async () => {
    try {
      const res = await servicePrices.downloadTemplate();
      const url = URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement("a");
      a.href = url;
      a.download = "price-list-template.csv";
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      setImportErr("Failed to download template");
    }
  };

  const handleEditPrice = (p) => {
    setEditingPrice(p.id);
    setPriceValue(p.price);
  };

  const handleSavePrice = async (id) => {
    setSavingPrice(id);
    try {
      await servicePrices.update(id, { price: priceValue });
      setPrices((prev) => prev.map((p) => p.id === id ? { ...p, price: priceValue } : p));
      setEditingPrice(null);
    } catch {}
    finally { setSavingPrice(null); }
  };

  const tabs = [
    { id: "pending", label: "Pending Bills" },
    { id: "settled", label: "Settled Bills", icon: Lock },
    { id: "prices", label: "Price List", icon: DollarSign },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-charcoal flex items-center gap-2">
            <Receipt size={24} className="text-emerald-500" /> Finance & Accounts
          </h1>
          <p className="text-gray-500 text-sm mt-1">Manage billing, service prices, and generate reports</p>
        </div>
      </div>

      <div className="flex gap-1 mb-6 bg-light/50 rounded-xl p-1 flex-wrap">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button key={t.id} onClick={() => setTab(t.id)} className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${tab === t.id ? "bg-white card-shadow text-charcoal" : "text-gray-500 hover:text-charcoal"}`}>
              {Icon && <Icon size={14} />}{t.label}
            </button>
          );
        })}
      </div>

      {tab !== "prices" && (
        <div className="bg-white rounded-2xl p-5 card-shadow mb-6">
          <div className="flex flex-wrap gap-3 items-end">
            <div className="flex-1 w-full sm:min-w-[200px]">
              <label className="block text-xs font-medium text-gray-500 mb-1">Search patient / service</label>
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." className="w-full pl-9 pr-3 py-2 rounded-lg border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">From</label>
              <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="px-3 py-2 rounded-lg border border-light-gray focus:border-primary outline-none text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">To</label>
              <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="px-3 py-2 rounded-lg border border-light-gray focus:border-primary outline-none text-sm" />
            </div>
            <button onClick={handleCSV} disabled={visibleBills.length === 0} className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 disabled:opacity-50 transition-all">
              <Download size={16} /> Export CSV
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-20"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>
      ) : tab === "prices" ? (
        <div className="bg-white rounded-2xl overflow-hidden card-shadow">
          <div className="px-5 py-4 border-b border-light-gray">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display font-semibold text-charcoal">Price List</h3>
                <p className="text-xs text-gray-500 mt-0.5">Search drugs & services. Click a price to edit.</p>
              </div>
              <div className="flex gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv,.txt,.xlsx"
                  onChange={handleImport}
                  className="hidden"
                />
                <button onClick={handleDownloadTemplate} className="flex items-center gap-1.5 px-3 py-2 border border-light-gray rounded-lg text-xs font-medium text-gray-600 hover:bg-light/50 transition-colors">
                  <FileSpreadsheet size={14} /> Template
                </button>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={importing}
                  className="flex items-center gap-1.5 px-3 py-2 bg-primary text-white rounded-lg text-xs font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors"
                >
                  <Upload size={14} /> {importing ? "Importing..." : "Import CSV"}
                </button>
              </div>
            </div>
          </div>

          {importMsg && <div className="mx-5 mt-3 p-3 bg-success/5 text-success rounded-xl text-sm flex items-center gap-2"><CheckCircle size={16} />{importMsg}</div>}
          {importErr && <div className="mx-5 mt-3 p-3 bg-red-50 text-red-600 rounded-xl text-sm flex items-center gap-2"><AlertCircle size={16} />{importErr}</div>}

          <div className="px-5 py-3 border-b border-light-gray/50 flex flex-wrap gap-3 items-center">
            <div className="relative flex-1 w-full sm:min-w-[200px]">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                value={priceSearch}
                onChange={(e) => setPriceSearch(e.target.value)}
                placeholder="Search drugs & services..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
              />
            </div>
            <select
              value={priceCategory}
              onChange={(e) => setPriceCategory(e.target.value)}
              className="px-3 py-2 rounded-lg border border-light-gray text-sm outline-none focus:border-primary"
            >
              <option value="all">All Items</option>
              <option value="drug">Drugs</option>
              <option value="service">Services</option>
            </select>
            <span className="text-xs text-gray-400">{filteredPrices.length} of {prices.length}</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-light/50">
                  <th className="text-left py-3.5 px-5 font-semibold text-charcoal">Name</th>
                  <th className="text-left py-3.5 px-5 font-semibold text-charcoal hidden sm:table-cell">Category</th>
                  <th className="text-left py-3.5 px-5 font-semibold text-charcoal">Price</th>
                  <th className="text-right py-3.5 px-5 font-semibold text-charcoal">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredPrices.length === 0 ? (
                  <tr><td colSpan={4} className="py-12 text-center text-gray-400">No results found</td></tr>
                ) : filteredPrices.map((p) => (
                  <tr key={p.id} className="border-t border-light-gray/50 hover:bg-light/20 transition-colors">
                    <td className="py-3.5 px-5 font-medium text-charcoal">{p.name}</td>
                    <td className="py-3.5 px-5 hidden sm:table-cell">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${p.category === 'drug' ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600'}`}>
                        {p.category || 'service'}
                      </span>
                    </td>
                    <td className="py-3.5 px-5">
                      {editingPrice === p.id ? (
                        <input
                          value={priceValue}
                          onChange={(e) => setPriceValue(e.target.value)}
                          className="px-3 py-1.5 rounded-lg border border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm w-48"
                          autoFocus
                        />
                      ) : (
                        <span className="text-gray-700 font-medium">{p.price}</span>
                      )}
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      {editingPrice === p.id ? (
                        <button
                          onClick={() => handleSavePrice(p.id)}
                          disabled={savingPrice === p.id}
                          className="px-3 py-1.5 bg-primary text-white rounded-lg text-xs font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors"
                        >
                          {savingPrice === p.id ? "..." : <><Save size={12} className="inline mr-1" />Save</>}
                        </button>
                      ) : (
                        <button
                          onClick={() => handleEditPrice(p)}
                          className="px-3 py-1.5 border border-light-gray text-gray-600 rounded-lg text-xs font-medium hover:bg-light-gray/50 transition-colors"
                        >
                          Edit Price
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : visibleBills.length === 0 ? (
        <div className="text-center py-16 text-gray-400">{tab === "pending" ? "No pending bills" : "No settled bills"}</div>
      ) : (
        <div className="bg-white rounded-2xl overflow-hidden card-shadow">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-light/50">
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal">Patient</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal hidden sm:table-cell">Service</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal hidden md:table-cell">Date</th>
                  <th className="text-left py-3.5 px-4 font-semibold text-charcoal">Status</th>
                  <th className="text-right py-3.5 px-4 font-semibold text-charcoal">Action</th>
                </tr>
              </thead>
              <tbody>
                {visibleBills.map((apt) => (
                  <tr key={apt.id} className={`border-t border-light-gray/50 transition-colors ${apt.status === "settled" ? "bg-gray-50/50" : "hover:bg-light/20"}`}>
                    <td className="py-3.5 px-4 font-medium text-charcoal">{apt.patient?.name || "—"}</td>
                    <td className="py-3.5 px-4 text-gray-600 hidden sm:table-cell max-w-[200px] truncate">{apt.reason || "—"}</td>
                    <td className="py-3.5 px-4 text-gray-500 text-xs hidden md:table-cell">{formatDate(apt.appointment_date)}</td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                        apt.status === "settled" ? "bg-emerald-50 text-emerald-600" :
                        apt.status === "dispensed" ? "bg-blue-50 text-blue-600" :
                        apt.status === "completed" ? "bg-green-50 text-green-600" :
                        "bg-amber-50 text-amber-600"
                      }`}>
                        {apt.status === "settled" && <Lock size={10} />}
                        {apt.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button onClick={() => setReceiptApt(apt)} className="px-2.5 py-1.5 bg-emerald-500 text-white rounded-lg text-xs font-medium hover:bg-emerald-600 transition-colors">
                          <Receipt size={12} className="inline mr-1" />Receipt
                        </button>
                        {tab === "pending" && (
                          <button
                            onClick={() => handleSettle(apt)}
                            disabled={settling === apt.id}
                            className="px-2.5 py-1.5 bg-charcoal text-white rounded-lg text-xs font-medium hover:bg-gray-800 disabled:opacity-50 transition-colors"
                          >
                            {settling === apt.id ? "..." : <><Lock size={12} className="inline mr-1" />Settle</>}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-4 py-3 text-xs text-gray-400 border-t border-light-gray/50">
            Showing {visibleBills.length} {tab} record{visibleBills.length !== 1 ? "s" : ""}
          </div>
        </div>
      )}

      {receiptApt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setReceiptApt(null)} />
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-4 border-b border-light-gray">
              <h3 className="font-display font-bold text-charcoal">Payment Receipt</h3>
              <div className="flex gap-2">
                <button onClick={handlePrint} className="p-2 rounded-lg hover:bg-light-gray/50 transition-colors" title="Print / Save as PDF"><Printer size={18} /></button>
                <button onClick={() => setReceiptApt(null)} className="p-2 rounded-lg hover:bg-light-gray/50 transition-colors"><X size={18} /></button>
              </div>
            </div>
            <div className="p-6" ref={receiptRef}>
              <div className="header" style={{ textAlign: "center", borderBottom: "2px solid #0ea5e9", paddingBottom: 16, marginBottom: 24 }}>
                <h1 style={{ margin: 0, fontSize: 22, color: "#0ea5e9" }}>O & A Medical Centre</h1>
                <p style={{ margin: "4px 0 0", fontSize: 13, color: "#666" }}>Abeokuta, Ogun State | oandamedicalcentre.com</p>
              </div>
              <div className="overflow-x-auto"><table style={{ width: "100%", borderCollapse: "collapse", margin: "16px 0" }}>
                <tbody>
                  <tr><td style={{ padding: "6px 8px", fontSize: 14 }}>Receipt No</td><td style={{ padding: "6px 8px", fontSize: 14, textAlign: "right", fontWeight: 600 }}>{generateReceiptNumber(receiptApt.id, 1)}</td></tr>
                  <tr><td style={{ padding: "6px 8px", fontSize: 14 }}>Patient</td><td style={{ padding: "6px 8px", fontSize: 14, textAlign: "right" }}>{receiptApt.patient?.name || "—"}</td></tr>
                  <tr><td style={{ padding: "6px 8px", fontSize: 14 }}>Service</td><td style={{ padding: "6px 8px", fontSize: 14, textAlign: "right" }}>{receiptApt.reason || "—"}</td></tr>
                  <tr><td style={{ padding: "6px 8px", fontSize: 14 }}>Date</td><td style={{ padding: "6px 8px", fontSize: 14, textAlign: "right" }}>{formatDate(receiptApt.appointment_date)}</td></tr>
                  <tr><td style={{ padding: "6px 8px", fontSize: 14 }}>Doctor</td><td style={{ padding: "6px 8px", fontSize: 14, textAlign: "right" }}>{receiptApt.doctor?.name || "—"}</td></tr>
                </tbody>
              </table></div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 4, background: receiptApt.status === "settled" ? "#d1fae5" : receiptApt.status === "dispensed" ? "#dbeafe" : "#fef3c7", color: receiptApt.status === "settled" ? "#065f46" : receiptApt.status === "dispensed" ? "#1e40af" : "#92400e", padding: "2px 10px", borderRadius: 12, fontSize: 12, marginTop: 8 }}>
                {receiptApt.status === "settled" ? "Settled" : receiptApt.status === "dispensed" ? "Paid" : "Pending"}
              </div>
              <div style={{ textAlign: "center", marginTop: 32, fontSize: 12, color: "#888", borderTop: "1px solid #ddd", paddingTop: 16 }}>
                Thank you for choosing O & A Medical Centre. This is a computer-generated receipt.
              </div>
            </div>
            {tab === "pending" && receiptApt.status !== "settled" && (
              <div className="sticky bottom-0 bg-white p-4 border-t border-light-gray">
                <button
                  onClick={() => handleSettle(receiptApt)}
                  disabled={settling === receiptApt.id}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-charcoal text-white rounded-xl text-sm font-semibold hover:bg-gray-800 disabled:opacity-50 transition-all"
                >
                  {settling === receiptApt.id ? "Settling..." : <><Lock size={16} /> Lock & Settle Bill</>}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
}