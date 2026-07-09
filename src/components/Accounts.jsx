import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import AddAccountModal from "./AddAccountModal";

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

const CustomersData = [
  {
    cust_id: "CUST-001",
    name: "ABC Pvt Ltd",
    website: "www.abc.com",
    type: "Customer",
    cin: "U74140DL2026PTC123456",
    gst: "07AAAAA1111A1Z1",
    approval: "Approved",
    last_updated: "08 Jul 2026 10:45 AM",
  },
  {
    cust_id: "CUST-002",
    name: "XYZ Corp",
    website: "www.xyz.com",
    type: "Customer",
    cin: "U12345MH2025PTC654321",
    gst: "27BBBBB2222B1Z2",
    approval: "Pending",
    last_updated: "07 Jul 2026 04:30 PM",
  },
  {
    cust_id: "CUST-003",
    name: "TechNova Ltd",
    website: "www.technova.com",
    type: "Customer",
    cin: "U99999KA2024PLC789101",
    gst: "29CCCCC3333C1Z3",
    approval: "Rejected",
    last_updated: "05 Jul 2026 09:00 AM",
  },
];

export default function Customers() {
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState("");
  const [open, setOpen] = useState(false);
  
  // Changed active filter default and options to match Approval status
  const [activeApprovalFilter, setActiveApprovalFilter] = useState("All");
  const [activeDropdownId, setActiveDropdownId] = useState(null);

  /* FILTER BY SEARCH & APPROVAL STATUS */
  const filtered = CustomersData.filter((account) => {
    const matchesSearch =
      account.name.toLowerCase().includes(search.toLowerCase()) ||
      account.cust_id.toLowerCase().includes(search.toLowerCase());

    const matchesApproval =
      activeApprovalFilter === "All" ? true : account.approval === activeApprovalFilter;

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

  /* ACTIONS */
  const handleExport = () => {
    console.log("Export Targets Dispatched:", selectedCustomers);
    setToast("Export compiled successfully");
    setTimeout(() => setToast(""), 2000);
  };

  const handleImport = () => {
    setToast("File uploaded successfully ✅");
    setTimeout(() => setToast(""), 2000);
  };

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      setToast("Sync completed ✅");
      setTimeout(() => setToast(""), 2000);
    }, 2000);
  };

  return (
    <div className="ml-[60px] pt-16 p-6 bg-[#F1F5F9] min-h-screen">
      {/* TOAST */}
      {toast && (
        <div className="fixed top-20 right-6 bg-black text-white px-4 py-2 rounded shadow z-50 text-sm">
          {toast}
        </div>
      )}

      {/* BULK ACTION BAR */}
      {/* {selected.length > 0 && (
        <div className="sticky top-14 z-40 bg-white border border-slate-200 rounded-lg mb-4 px-4 py-2 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-700">
              {selected.length} Customers selected
            </span>
            <div className="h-5 w-px bg-slate-300"></div>
          </div>

          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1 px-3 py-1.5 text-sm border border-slate-200 rounded hover:bg-slate-50">
              <Mail size={14} /> Email
            </button>
            <button className="flex items-center gap-1 px-3 py-1.5 text-sm border border-slate-200 rounded hover:bg-slate-50">
              <Pencil size={14} /> Update
            </button>
            <button className="flex items-center gap-1 px-3 py-1.5 text-sm border border-slate-200 rounded hover:bg-slate-50">
              <MessageCircle size={14} /> Whatsapp
            </button>
            <button
              onClick={handleExport}
              className="flex items-center gap-1 px-3 py-1.5 text-sm border border-slate-200 rounded hover:bg-slate-50"
            >
              <Download size={14} /> Export
            </button>
            <button className="flex items-center gap-1 px-3 py-1.5 text-sm border border-red-300 text-red-600 hover:bg-red-50 rounded">
              <Trash2 size={14} /> Delete
            </button>
          </div>
        </div>
      )} */}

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
            onClick={handleImport}
            className="px-3 py-2 border border-slate-200 rounded-lg flex items-center gap-2 bg-white hover:bg-slate-50 text-sm"
          >
            <Upload size={14} /> Import
          </button>
          <button
            onClick={handleExport}
            className="px-3 py-2 border border-slate-200 rounded-lg flex items-center gap-2 bg-white hover:bg-slate-50 text-sm"
          >
            <Download size={14} /> Export
          </button>
          <button
            onClick={handleSync}
            className="px-3 py-2 border border-slate-200 rounded-lg flex items-center gap-2 bg-white hover:bg-slate-50 text-sm"
          >
            {syncing ? <Loader2 size={14} className="animate-spin" /> : <RefreshCw size={14} />}
            Sync
          </button> */}
          <button
            onClick={() => setOpen(true)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium"
          >
            + Add Customer
          </button>

          {open && <AddAccountModal onClose={() => setOpen(false)} />}
        </div>
      </div>

      {/* FILTER + SEARCH (CHANGED TO APPROVAL STATUS) */}
      <div className="bg-white border border-slate-200 rounded-lg p-3 mb-4">
        <div className="flex items-center gap-3 flex-wrap">
          <input
            type="text"
            placeholder="Search Customers by Name or Customer ID..."
            className="flex-1 min-w-[250px] px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            onClick={() => { setActiveApprovalFilter("All"); setSelected([]); }}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              activeApprovalFilter === "All" ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            All
          </button>
          <button
            onClick={() => { setActiveApprovalFilter("Approved"); setSelected([]); }}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              activeApprovalFilter === "Approved" ? "bg-green-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Approved
          </button>
          <button
            onClick={() => { setActiveApprovalFilter("Pending"); setSelected([]); }}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              activeApprovalFilter === "Pending" ? "bg-amber-500 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Pending
          </button>
          <button
            onClick={() => { setActiveApprovalFilter("Rejected"); setSelected([]); }}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              activeApprovalFilter === "Rejected" ? "bg-red-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Rejected
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-visible">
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
              <th className="p-3 text-left">Last Updated</th>
              <th className="p-3 w-16 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((account, index) => (
              <tr
                key={account.cust_id}
                onClick={() => navigate(`/Customers/${account.cust_id}`)}
                className="border-b border-slate-100 hover:bg-slate-50 transition cursor-pointer"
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
                      <div className="font-semibold text-slate-800">{account.name}</div>
                      <div className="text-xs text-slate-400 font-medium">{account.type}</div>
                    </div>
                  </div>
                </td>

                <td className="p-3 font-mono text-xs text-slate-600 tracking-tight">{account.cin}</td>

                <td className="p-3 font-mono text-xs text-slate-600">{account.gst}</td>

                <td className="p-3">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full border ${
                      account.approval === "Approved"
                        ? "bg-green-50 text-green-700 border-green-200"
                        : account.approval === "Pending"
                        ? "bg-amber-50 text-amber-700 border-amber-200"
                        : "bg-red-50 text-red-700 border-red-200"
                    }`}
                  >
                    {account.approval === "Approved" ? (
                      <CheckCircle2 size={12} className="text-green-600" />
                    ) : account.approval === "Rejected" ? (
                      <XCircle size={12} className="text-red-600" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                    )}
                    {account.approval}
                  </span>
                </td>

                <td className="p-3 text-slate-600 text-xs">{account.last_updated}</td>

                {/* DROPDOWN MENU */}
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
                            console.log("Edit Triggered for:", account);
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
                            if (window.confirm(`Delete account information for ${account.name}?`)) {
                              console.log("Delete account triggered on ID:", account.cust_id);
                            }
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

        {/* EMPTY COMPONENT */}
        {filtered.length === 0 && (
          <div className="py-16 text-center text-slate-500 text-sm font-medium">
            No Customers Found
          </div>
        )}
      </div>

      {/* OVERLAY */}
      {drawerOpen && (
        <div onClick={() => setDrawerOpen(false)} className="fixed inset-0 bg-black/30 z-40" />
      )}

      {/* DETAILS DRAWER */}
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
                <div key={i} className="text-xs text-slate-700">• {account.name}</div>
              ))}
              <button className="w-full bg-blue-600 text-white text-xs font-semibold py-2 rounded-lg mt-4 shadow-sm hover:bg-blue-700 transition">
                Apply Bulk Update
              </button>
            </>
          )}

          {selected.length === 1 && (
            <>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center">
                  <Building2 size={20} />
                </div>
                <div>
                  <div className="font-semibold text-slate-800">{selectedCustomers[0].name}</div>
                  <div className="text-xs text-slate-500">{selectedCustomers[0].cust_id}</div>
                </div>
              </div>
              <div className="space-y-1.5 pt-2 text-xs">
                <p><span className="text-slate-400 font-medium">CIN:</span> <span className="font-mono">{selectedCustomers[0].cin}</span></p>
                <p><span className="text-slate-400 font-medium">GST:</span> <span className="font-mono">{selectedCustomers[0].gst}</span></p>
                <p><span className="text-slate-400 font-medium">Approval:</span> <span className="font-semibold">{selectedCustomers[0].approval}</span></p>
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

      {/* DRAWER TOGGLE BUTTON */}
      {/* <div
        onClick={() => setDrawerOpen(!drawerOpen)}
        className="fixed right-0 top-1/2 h-[120px] w-[36px] bg-blue-600 text-white text-xs font-semibold flex items-center justify-center rotate-180 cursor-pointer z-50 shadow-md rounded-t-lg hover:bg-blue-700 transition"
        style={{ writingMode: "vertical-rl" }}
      >
        Details Panel
      </div> */}
    </div>
  );
}