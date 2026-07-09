import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import AddDealDrawer from "./AddDealDrawer";

import {
  Mail,
  Pencil,
  MessageCircle,
  Download,
  Trash2,
  Upload,
  RefreshCw,
  Loader2,
  MoreHorizontal,
  Briefcase,
  Phone,
} from "lucide-react";

const dealsData = [
  {
    id: "D-001",
    name: "Website Redesign",
    value: "₹50,000",
    company: "TechCorp",
    owner: "Rinku",
    stage: "Open",
    created: "2026-04-15",
  },
  {
    id: "D-002",
    name: "Mobile App Deal",
    value: "₹1,20,000",
    company: "StartupX",
    owner: "Akshay",
    stage: "Won",
    created: "2026-04-12",
  },
  {
    id: "D-003",
    name: "CRM Implementation",
    value: "₹80,000",
    company: "Vault CRM",
    owner: "Rohit",
    stage: "Open",
    created: "2026-04-10",
  },
];

export default function Deals() {
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]); // Tracks unique deal IDs instead of unstable indices
  const [openDrawer, setOpenDrawer] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState("");
  const [openAddDeal, setOpenAddDeal] = useState(false);

  // FILTER STATE
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeDropdownId, setActiveDropdownId] = useState(null);

  // FILTERED DATA
  const filtered = dealsData.filter((deal) => {
    const matchesSearch =
      deal.name.toLowerCase().includes(search.toLowerCase()) ||
      deal.id.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      activeFilter === "All" ? true : deal.stage === activeFilter;

    return matchesSearch && matchesFilter;
  });

  const selectedDeals = dealsData.filter((deal) => selected.includes(deal.id));

  /* Outside click listener to close action dropdown */
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdownId(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* ---------------- SELECT ---------------- */

  const toggleSelectAll = (e) => {
    if (e.target.checked) {
      setSelected(filtered.map((deal) => deal.id));
    } else {
      setSelected([]);
    }
  };

  const toggleRow = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  /* ---------------- ACTIONS ---------------- */

  const handleExport = () => {
    console.log("Export Targets Dispatched:", selectedDeals);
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
              {selected.length} Deals selected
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
          <h1 className="text-2xl font-black text-slate-800">Deals</h1>
          <p className="text-sm text-slate-500 mt-1">
            Deals &gt; List | Total Deals: {filtered.length}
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
            onClick={() => setOpenAddDeal(true)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium"
          >
            + Add Deal
          </button>
        </div>
      </div>

      {/* FILTER + SEARCH */}
      <div className="bg-white border border-slate-200 rounded-lg p-3 mb-4">
        <div className="flex items-center gap-3 flex-wrap">
          <input
            type="text"
            placeholder="Search Deals by Name or Deal ID..."
            className="flex-1 min-w-[250px] px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            onClick={() => { setActiveFilter("All"); setSelected([]); }}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              activeFilter === "All" ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            All Deals
          </button>
          <button
            onClick={() => { setActiveFilter("Open"); setSelected([]); }}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              activeFilter === "Open" ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Open
          </button>
          <button
            onClick={() => { setActiveFilter("Won"); setSelected([]); }}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              activeFilter === "Won" ? "bg-green-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Won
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
              <th className="p-3 text-left">Deal Name</th>
              <th className="p-3 text-left">Value</th>
              <th className="p-3 text-left">Company</th>
              <th className="p-3 text-left">Owner</th>
              <th className="p-3 text-left">Stage</th>
              <th className="p-3 text-left">Created</th>
              <th className="p-3 w-16 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((deal) => (
              <tr
                key={deal.id}
                onClick={() => navigate(`/deals/${deal.id}`)}
                className="border-b border-slate-100 hover:bg-slate-50 transition cursor-pointer"
              >
                <td className="p-3 text-center" onClick={(e) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={selected.includes(deal.id)}
                    onChange={() => toggleRow(deal.id)}
                    className="cursor-pointer"
                  />
                </td>

                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center flex-shrink-0">
                      <Briefcase size={16} />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-800">{deal.name}</div>
                      <div className="text-xs text-slate-400 font-medium">{deal.id}</div>
                    </div>
                  </div>
                </td>

                <td className="p-3 font-semibold text-slate-800">{deal.value}</td>
                <td className="p-3 text-slate-700">{deal.company}</td>
                <td className="p-3 text-slate-700">{deal.owner}</td>

                <td className="p-3">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full border ${
                      deal.stage === "Open"
                        ? "bg-blue-50 text-blue-700 border-blue-200"
                        : "bg-green-50 text-green-700 border-green-200"
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${deal.stage === "Open" ? "bg-blue-500 animate-pulse" : "bg-green-500"}`} />
                    {deal.stage}
                  </span>
                </td>

                <td className="p-3 text-slate-600 text-xs">{deal.created}</td>

                {/* DROPDOWN MENU */}
                <td className="p-3 text-center" onClick={(e) => e.stopPropagation()}>
                  <div className="relative inline-block text-left" ref={activeDropdownId === deal.id ? dropdownRef : null}>
                    <button
                      className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition"
                      onClick={() => setActiveDropdownId(activeDropdownId === deal.id ? null : deal.id)}
                    >
                      <MoreHorizontal size={16} />
                    </button>

                    {activeDropdownId === deal.id && (
                      <div className="absolute right-0 mt-1.5 w-40 bg-white border border-slate-200 rounded-xl shadow-xl z-50 py-1.5 animate-in fade-in slide-in-from-top-1 duration-100">
                        <button
                          className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 text-left"
                          onClick={() => {
                            setActiveDropdownId(null);
                            console.log("Edit Triggered for:", deal);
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
                            if (window.confirm(`Delete deal details for ${deal.name}?`)) {
                              console.log("Delete triggered on ID:", deal.id);
                            }
                          }}
                        >
                          <Trash2 size={13} />
                          <span>Delete Deal</span>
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
            No Deals Found
          </div>
        )}
      </div>

      {/* ADD DEAL DRAWER */}
      <AddDealDrawer isOpen={openAddDeal} onClose={() => setOpenAddDeal(false)} />

      {/* OVERLAY */}
      {openDrawer && (
        <div onClick={() => setOpenDrawer(false)} className="fixed inset-0 bg-black/30 z-40" />
      )}

      {/* DETAILS DRAWER */}
      <div
        className={`fixed top-0 right-0 h-full w-[320px] bg-white shadow-xl z-50 transform transition-transform duration-300 ${
          openDrawer ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-4 border-b font-semibold text-slate-800">
          {selected.length > 1 ? "Bulk Summary" : "Deal Details"}
        </div>

        <div className="p-4 space-y-4">
          {selected.length > 1 && (
            <>
              {selectedDeals.map((deal, i) => (
                <div key={i} className="text-xs text-slate-700">• {deal.name}</div>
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
                  <Briefcase size={20} />
                </div>
                <div>
                  <div className="font-semibold text-slate-800">{selectedDeals[0].name}</div>
                  <div className="text-xs text-slate-500">{selectedDeals[0].id}</div>
                </div>
              </div>
              <div className="space-y-1.5 pt-2 text-xs">
                <p><span className="text-slate-400 font-medium">Company:</span> <span>{selectedDeals[0].company}</span></p>
                <p><span className="text-slate-400 font-medium">Value:</span> <span className="font-semibold text-slate-800">{selectedDeals[0].value}</span></p>
                <p><span className="text-slate-400 font-medium">Owner:</span> <span>{selectedDeals[0].owner}</span></p>
                <p><span className="text-slate-400 font-medium">Stage:</span> <span className="font-semibold">{selectedDeals[0].stage}</span></p>
              </div>
              <div className="flex gap-4 mt-4 text-slate-500">
                <Phone size={18} className="cursor-pointer hover:text-slate-800 transition" />
                <MessageCircle size={18} className="cursor-pointer hover:text-slate-800 transition" />
              </div>
            </>
          )}

          {selected.length === 0 && (
            <p className="text-slate-400 text-xs font-medium">No deal selected</p>
          )}
        </div>
      </div>

      {/* DRAWER TOGGLE BUTTON */}
      {/* <div
        onClick={() => setOpenDrawer(!openDrawer)}
        className="fixed right-0 top-1/2 h-[120px] w-[36px] bg-blue-600 text-white text-xs font-semibold flex items-center justify-center rotate-180 cursor-pointer z-50 shadow-md rounded-t-lg hover:bg-blue-700 transition"
        style={{ writingMode: "vertical-rl" }}
      >
        Details Panel
      </div> */}
    </div>
  );
}