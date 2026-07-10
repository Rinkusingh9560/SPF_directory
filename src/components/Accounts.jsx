import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import AddAccountModal from "./AddAccountModal";
import api from "../api/api"; // Axios instance config

import {
  Mail,
  Pencil,
  MessageCircle,
  Download,
  Trash2,
  Phone,
  Loader2,
  Upload,
  RefreshCw,
  MoreHorizontal,
  Building2,
  CheckCircle2,
  XCircle,
} from "lucide-react";

export default function Customers() {
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  // API Data & Lifecycle States
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // UI States
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState("");
  const [open, setOpen] = useState(false);
  const [activeApprovalFilter, setActiveApprovalFilter] = useState("All");
  const [activeDropdownId, setActiveDropdownId] = useState(null);

  /* FETCH ALL CUSTOMERS FROM API */
  const fetchCustomers = async () => {
    try {
      setLoading(true);
      // Synchronized with Flask route: @customer_bp.route("/all", methods=["GET"])
      const response = await api.get("customer/all");
      
      // Extract from response.data.data according to your Flask jsonify structure
      const fetchedData = response.data?.data || [];
      setCustomers(Array.isArray(fetchedData) ? fetchedData : []);
      setError(null);
    } catch (err) {
      console.error("Error fetching customers:", err);
      setError("Failed to load customers. Please try again later.");
      showToast("Error fetching customer data ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  /* HELPER FOR TOAST NOTIFICATIONS */
  const showToast = (msg, duration = 3000) => {
    setToast(msg);
    setTimeout(() => setToast(""), duration);
  };

  /* FILTER BY SEARCH & APPROVAL STATUS */
  const filtered = customers.filter((account) => {
    // Mapped keys to match backend database schema properties
    const matchesSearch =
      (account.cust_name?.toLowerCase() || "").includes(search.toLowerCase()) ||
      String(account.cust_id || "").toLowerCase().includes(search.toLowerCase());

    const matchesApproval =
      activeApprovalFilter === "All" 
        ? true 
        : account.cust_admin_approval === activeApprovalFilter;

    return matchesSearch && matchesApproval;
  });

  const selectedCustomers = selected.map((i) => filtered[i]);

  /* Outside click listener to close dropdown */
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdownId(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* SELECT */
  const toggleSelectAll = (e) => {
    if (e.target.checked) {
      setSelected(filtered.map((_, i) => i));
    } else {
      setSelected([]);
    }
  };

  const toggleRow = (index) => {
    setSelected((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  /* LIVE API ACTIONS */
  const handleExport = async () => {
    if (selectedCustomers.length === 0) return;
    try {
      const customerIds = selectedCustomers.map(c => c.cust_id);
      await api.post("/customers/export", { ids: customerIds });
      showToast("Export compiled successfully ✅");
    } catch (err) {
      console.error("Export failed:", err);
      showToast("Failed to compile export ❌");
    }
  };

  const handleDeleteAccount = async (account) => {
    if (!window.confirm(`Are you sure you want to delete information for ${account.cust_name}?`)) {
      return;
    }
    
    try {
      // Synchronized with Flask route: @customer_bp.route("/delete/<int:cust_id>", methods=["DELETE"])
      await api.delete(`customer/delete/${account.cust_id}`);
      showToast("Account deleted successfully ✅");
      setSelected([]); // Clear checkbox tracking allocations
      fetchCustomers(); // Refresh dashboard data rows
    } catch (err) {
      console.error("Delete failed:", err);
      showToast("Failed to delete account ❌");
    }
  };

  const handleSync = async () => {
    setSyncing(true);
    await fetchCustomers(); 
    setSyncing(false);
    showToast("Data synchronization complete ✅", 2000);
  };

  return (
    <div className="ml-[60px] pt-16 p-6 bg-[#F1F5F9] min-h-screen">
      {/* TOAST */}
      {toast && (
        <div className="fixed top-20 right-6 bg-black text-white px-4 py-2 rounded shadow z-50 text-sm">
          {toast}
        </div>
      )}

      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800">Customers</h1>
          <p className="text-sm text-slate-500 mt-1">
            Customers &gt; List | Total Customers: {filtered.length}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* <button
            onClick={handleSync}
            disabled={loading || syncing}
            className="px-3 py-2 border border-slate-200 rounded-lg flex items-center gap-2 bg-white hover:bg-slate-50 text-sm disabled:opacity-50 font-medium text-slate-700"
          >
            {syncing || loading ? <Loader2 size={14} className="animate-spin text-blue-600" /> : <RefreshCw size={14} />}
            Sync Data
          </button> */}
          <button
            onClick={() => setOpen(true)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition"
          >
            + Add Customer
          </button>

          {open && <AddAccountModal onClose={() => { setOpen(false); fetchCustomers(); }} />}
        </div>
      </div>

      {/* FILTER + SEARCH */}
      <div className="bg-white border border-slate-200 rounded-lg p-3 mb-4">
        <div className="flex items-center gap-3 flex-wrap">
          <input
            type="text"
            placeholder="Search Customers by Name or Customer ID..."
            className="flex-1 min-w-[250px] px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setSelected([]); }}
          />

          {["All", "Approved", "Pending", "Rejected"].map((status) => (
            <button
              key={status}
              onClick={() => { setActiveApprovalFilter(status); setSelected([]); }}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                activeApprovalFilter === status
                  ? status === "Approved" ? "bg-green-6600 bg-green-600 text-white"
                    : status === "Pending" ? "bg-amber-500 text-white"
                    : status === "Rejected" ? "bg-red-600 text-white"
                    : "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* TABLE / LOADING / ERROR STATES */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-visible shadow-sm">
        {loading && !syncing ? (
          <div className="py-16 flex flex-col items-center justify-center text-slate-500 text-sm font-medium gap-2">
            <Loader2 size={24} className="animate-spin text-blue-600" />
            <span>Loading Customers...</span>
          </div>
        ) : error ? (
          <div className="py-16 text-center text-red-500 text-sm font-medium">
            {error}
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th className="p-3 w-12 text-center">
                  <input
                    type="checkbox"
                    onChange={toggleSelectAll}
                    checked={filtered.length > 0 && selected.length === filtered.length}
                    className="cursor-pointer"
                  />
                </th>
                <th className="p-3 text-left">Customer Id</th>
                <th className="p-3 text-left">Customer Name</th>
                <th className="p-3 text-left">CIN</th>
                <th className="p-3 text-left">GST</th>
                <th className="p-3 text-left">Approval</th>
                <th className="p-3 text-left">Account Manager</th>
                <th className="p-3 w-16 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((account, index) => (
                <tr
                  key={account.cust_id || index}
                  onClick={() => navigate(`/Customers/${account.cust_id}`)}
                  className="border-b border-slate-100 hover:bg-slate-50/80 transition cursor-pointer"
                >
                  <td className="p-3 text-center" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selected.includes(index)}
                      onChange={() => toggleRow(index)}
                      className="cursor-pointer"
                    />
                  </td>

                  <td className="p-3 font-semibold text-slate-700">{account.cust_id}</td>

                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center flex-shrink-0">
                        <Building2 size={16} />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-800">{account.cust_name}</div>
                        <div className="text-xs text-slate-400 font-medium">{account.cust_address || "No Address Added"}</div>
                      </div>
                    </div>
                  </td>

                  <td className="p-3 font-mono text-xs text-slate-600 tracking-tight">{account.cust_cin || "—"}</td>
                  <td className="p-3 font-mono text-xs text-slate-600">{account.cust_gst || "—"}</td>

                  <td className="p-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full border ${
                        account.cust_admin_approval === "Approved"
                          ? "bg-green-50 text-green-700 border-green-200"
                          : account.cust_admin_approval === "Pending"
                          ? "bg-amber-50 text-amber-700 border-amber-200"
                          : "bg-red-50 text-red-700 border-red-200"
                      }`}
                    >
                      {account.cust_admin_approval === "Approved" ? (
                        <CheckCircle2 size={12} className="text-green-600" />
                      ) : account.cust_admin_approval === "Rejected" ? (
                        <XCircle size={12} className="text-red-600" />
                      ) : (
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                      )}
                      {account.cust_admin_approval || "Pending"}
                    </span>
                  </td>

                  <td className="p-3 text-slate-600 text-xs font-medium">{account.account_manager || "—"}</td>

                  {/* ACTION MENU */}
                  <td className="p-3 text-center" onClick={(e) => e.stopPropagation()}>
                    <div className="relative inline-block text-left" ref={activeDropdownId === index ? dropdownRef : null}>
                      <button
                        className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition"
                        onClick={() => setActiveDropdownId(activeDropdownId === index ? null : index)}
                      >
                        <MoreHorizontal size={16} />
                      </button>

                      {activeDropdownId === index && (
                        <div className="absolute right-0 mt-1.5 w-40 bg-white border border-slate-200 rounded-xl shadow-xl z-50 py-1.5 animate-in fade-in slide-in-from-top-1 duration-100">
                          <button
                            className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 text-left"
                            onClick={() => {
                              setActiveDropdownId(null);
                              navigate(`/Customers/edit/${account.cust_id}`);
                            }}
                          >
                            <Pencil size={13} className="text-blue-600" />
                            <span>Edit Details</span>
                          </button>

                          <div className="h-[1px] bg-slate-100 my-1"></div>

                          <button
                            className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 text-left"
                            onClick={() => {
                              setActiveDropdownId(null);
                              handleDeleteAccount(account);
                            }}
                          >
                            <Trash2 size={13} />
                            <span>Delete Account</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {!loading && filtered.length === 0 && (
          <div className="py-16 text-center text-slate-500 text-sm font-medium">
            No Customers Found
          </div>
        )}
      </div>

      {/* OVERLAY */}
      {drawerOpen && (
        <div onClick={() => setDrawerOpen(false)} className="fixed inset-0 bg-black/30 z-40" />
      )}

      {/* SIDEBAR DRAWER */}
      <div
        className={`fixed top-0 right-0 h-full w-[320px] bg-white shadow-xl z-50 transform transition-transform duration-300 ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-4 border-b font-semibold text-slate-800">
          {selected.length > 1 ? "Bulk Summary" : "Account Details"}
        </div>

        <div className="p-4 space-y-4">
          {selected.length > 1 && (
            <>
              {selectedCustomers.map((account, i) => (
                <div key={i} className="text-xs text-slate-700">• {account?.cust_name}</div>
              ))}
              <button
                onClick={handleExport}
                className="w-full bg-blue-600 text-white text-xs font-semibold py-2 rounded-lg mt-4 shadow-sm hover:bg-blue-700 transition flex items-center justify-center gap-1.5"
              >
                <Download size={13} /> Export Selected ({selected.length})
              </button>
            </>
          )}

          {selected.length === 1 && selectedCustomers[0] && (
            <>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center">
                  <Building2 size={20} />
                </div>
                <div>
                  <div className="font-semibold text-slate-800">{selectedCustomers[0].cust_name}</div>
                  <div className="text-xs text-slate-500">ID: {selectedCustomers[0].cust_id}</div>
                </div>
              </div>
              <div className="space-y-1.5 pt-2 text-xs">
                <p><span className="text-slate-400 font-medium">CIN:</span> <span className="font-mono">{selectedCustomers[0].cust_cin || "—"}</span></p>
                <p><span className="text-slate-400 font-medium">GST:</span> <span className="font-mono">{selectedCustomers[0].cust_gst || "—"}</span></p>
                <p>
                  <span className="text-slate-400 font-medium">Approval:</span>{" "}
                  <span className={`font-semibold ${Number(selectedCustomers[0]?.cust_admin_approval) === 1 ? "text-green-600" : "text-amber-500"}`}>
                    {Number(selectedCustomers[0]?.cust_admin_approval) === 1 ? "Approved" : "Pending"}
                  </span>
                </p>              
                  <p><span className="text-slate-400 font-medium">Manager:</span> <span className="font-medium text-slate-700">{selectedCustomers[0].account_manager || "—"}</span></p>
              </div>
              <div className="flex gap-4 mt-4 text-slate-500">
                <Phone size={18} className="cursor-pointer hover:text-slate-800 transition" />
                <MessageCircle size={18} className="cursor-pointer hover:text-slate-800 transition" />
              </div>
            </>
          )}

          {selected.length === 0 && (
            <p className="text-slate-400 text-xs font-medium">No account selected</p>
          )}
        </div>
      </div>
    </div>
  );
}