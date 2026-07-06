import {useState } from "react";
import AddLeadModal from "./addlead";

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
  User,
} from "lucide-react";

const leadsData = [
  {
    name: "Rinku Singh",
    id: 1,
    initials: "RS",
    source: "Website",
    status: "New",
    mobile: "+91 9650394795",
    email: "rinku@email.com",
    address: "14 MG Road",
    city: "Bengaluru",
    pincode: "560001",
    notes: "Interested in enterprise plan",
    priority: "High",
    updatedAt: "2026-04-15",
    companyName: "RS Ventures",
  },
  {
    name: "Akshay Mehta",
    id: 2,
    initials: "AM",
    source: "Referral",
    status: "Converted",
    mobile: "+91 9876543210",
    email: "akshay@email.com",
    address: "22 Park Street",
    city: "Kolkata",
    pincode: "700016",
    notes: "Converted after product demo",
    priority: "Medium",
    updatedAt: "2026-04-12",
    companyName: "Mehta Industries",
  },
  {
    name: "Virat Sharma",
    id: 3,
    initials: "VS",
    source: "Google Ads",
    status: "Open",
    mobile: "+91 9988776655",
    email: "virat@email.com",
    address: "7 Civil Lines",
    city: "Jaipur",
    pincode: "302006",
    notes: "Requested pricing follow-up",
    priority: "Low",
    updatedAt: "2026-04-10",
    companyName: "Sharma Traders",
  },
];

export default function Leads() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState("");
  const [open, setOpen] = useState(false);

  // FILTER STATE
  const [activeFilter, setActiveFilter] = useState("All");

  // FILTERED DATA
  const filtered = leadsData.filter((lead) => {
    const matchesSearch = lead.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      activeFilter === "All"
        ? true
        : activeFilter === "Open"
        ? lead.status === "Open" || lead.status === "New"
        : lead.status === "Converted";

    return matchesSearch && matchesFilter;
  });

  const selectedLeads = selected.map((i) => filtered[i]);

  /* ---------------- SELECT ---------------- */

  const toggleSelectAll = (e) => {
    if (e.target.checked) {
      setSelected(filtered.map((_, i) => i));
    } else {
      setSelected([]);
    }
  };

  const toggleRow = (index) => {
    setSelected((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  /* ---------------- ACTIONS ---------------- */

  const handleExport = () => {
    console.log("Export:", selectedLeads);
  };

  const handleImport = () => {
    setToast("File uploaded successfully ✅");

    setTimeout(() => {
      setToast("");
    }, 2000);
  };

  const handleSync = () => {
    setSyncing(true);

    setTimeout(() => {
      setSyncing(false);

      setToast("Sync completed ✅");

      setTimeout(() => {
        setToast("");
      }, 2000);
    }, 2000);
  };

  return (
    <div className="ml-[60px]  p-6 pt-20 bg-[#F1F5F9] min-h-screen">
      {/* TOAST */}

      {toast && (
        <div className="fixed top-20 right-6 bg-black text-white px-4 py-2 rounded shadow z-50 text-sm">
          {toast}
        </div>
      )}

      {/* BULK ACTION BAR */}

      {selected.length > 0 && (
        <div className="sticky top-14 z-40 bg-white border border-slate-200 rounded-lg mb-4 px-4 py-2 flex items-center justify-between shadow-sm">
          {/* LEFT */}

          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-700">
              {selected.length} Leads selected
            </span>

            <div className="h-5 w-px bg-slate-300"></div>
          </div>

          {/* RIGHT */}

          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1 px-3 py-1.5 text-sm border border-slate-200 rounded hover:bg-slate-50">
              <Mail size={14} />
              Email
            </button>

            <button className="flex items-center gap-1 px-3 py-1.5 text-sm border border-slate-200 rounded hover:bg-slate-50">
              <Pencil size={14} />
              Update
            </button>

            <button className="flex items-center gap-1 px-3 py-1.5 text-sm border border-slate-200 rounded hover:bg-slate-50">
              <MessageCircle size={14} />
              Whatsapp
            </button>

            <button
              onClick={handleExport}
              className="flex items-center gap-1 px-3 py-1.5 text-sm border border-slate-200 rounded hover:bg-slate-50"
            >
              <Download size={14} />
              Export
            </button>

            <button className="flex items-center gap-1 px-3 py-1.5 text-sm border border-red-300 text-red-600 hover:bg-red-50 rounded">
              <Trash2 size={14} />
              Delete
            </button>
          </div>
        </div>
      )}

      {/* HEADER */}

      <div className="flex justify-between items-center mb-4">
        {/* LEFT */}

        <div>
          <h1 className="text-2xl font-black text-slate-800">
            Leads
          </h1>

          <p className="text-sm text-slate-500 mt-1">
            Leads &gt; List | Total Leads: {filtered.length}
          </p>
        </div>

        {/* RIGHT */}

        <div className="flex items-center gap-2">
          <button
            onClick={handleImport}
            className="px-3 py-2 border border-slate-200 rounded-lg flex items-center gap-2 bg-white hover:bg-slate-50 text-sm"
          >
            <Upload size={14} />
            Import
          </button>

          <button
            onClick={handleExport}
            className="px-3 py-2 border border-slate-200 rounded-lg flex items-center gap-2 bg-white hover:bg-slate-50 text-sm"
          >
            <Download size={14} />
            Export
          </button>

          <button
            onClick={handleSync}
            className="px-3 py-2 border border-slate-200 rounded-lg flex items-center gap-2 bg-white hover:bg-slate-50 text-sm"
          >
            {syncing ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <RefreshCw size={14} />
            )}

            Sync
          </button>

          <button
            onClick={() => setOpen(true)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium"
          >
            + Add Lead
          </button>

          {open && (
            <AddLeadModal onClose={() => setOpen(false)} />
          )}
        </div>
      </div>

      {/* FILTER + SEARCH */}

      <div className="bg-white border border-slate-200 rounded-lg p-3 mb-4">
        <div className="flex items-center gap-3 flex-wrap">
          {/* SEARCH */}

          <input
            type="text"
            placeholder="Search leads..."
            className="flex-1 min-w-[250px] px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* FILTERS */}

          <button
            onClick={() => setActiveFilter("All")}
            className={`px-4 py-2 rounded-full text-sm transition ${
              activeFilter === "All"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            All Leads
          </button>

          <button
            onClick={() => setActiveFilter("Open")}
            className={`px-4 py-2 rounded-full text-sm transition ${
              activeFilter === "Open"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Open
          </button>

          <button
            onClick={() => setActiveFilter("Converted")}
            className={`px-4 py-2 rounded-full text-sm transition ${
              activeFilter === "Converted"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Converted
          </button>
        </div>
      </div>

      {/* TABLE */}

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
        <table className="w-full min-w-[1550px] text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="p-3 w-12 text-center">
                <input
                  type="checkbox"
                  onChange={toggleSelectAll}
                  className="cursor-pointer"
                />
              </th>

              <th className="p-3 text-left">Lead Name</th>
              <th className="p-3 text-left">Source</th>
              <th className="p-3 text-left">Contact</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Address</th>
              <th className="p-3 text-left">City</th>
              <th className="p-3 text-left">Pincode</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Notes</th>
              <th className="p-3 text-left">Priority</th>
              <th className="p-3 text-left">Last Updated</th>
              <th className="p-3 text-left">Company Name</th>

              <th className="p-3 text-left">
                <span className="inline-flex items-center gap-1">
                  <MoreHorizontal size={14} />
                  Actions
                </span>
              </th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((lead, index) => (
              <tr
                key={index}
                className="border-t border-slate-100 hover:bg-slate-50 transition"
              >
                <td className="p-3 text-center">
                  <input
                    type="checkbox"
                    checked={selected.includes(index)}
                    onChange={() => toggleRow(index)}
                    className="cursor-pointer"
                  />
                </td>

                {/* NAME */}

                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-semibold text-xs">
                      {lead.initials}
                    </div>

                    <div>
                      <div className="font-semibold text-slate-800">
                        {lead.name}
                      </div>

                      <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                        <User size={11} />
                        Lead Contact
                      </div>
                    </div>
                  </div>
                </td>

                <td className="p-3 text-slate-700 whitespace-nowrap">
                  {lead.source}
                </td>

                <td className="p-3 text-slate-700 whitespace-nowrap">
                  {lead.mobile}
                </td>

                <td className="p-3 text-slate-700 whitespace-nowrap">
                  {lead.email}
                </td>

                <td className="p-3 text-slate-700 whitespace-nowrap">
                  {lead.address}
                </td>

                <td className="p-3 text-slate-700 whitespace-nowrap">
                  {lead.city}
                </td>

                <td className="p-3 text-slate-700 whitespace-nowrap">
                  {lead.pincode}
                </td>

                <td className="p-3">
                  <span
                    className={`px-2.5 py-1 text-xs rounded-full font-medium ${
                      lead.status === "New"
                        ? "bg-blue-100 text-blue-700"
                        : lead.status === "Converted"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {lead.status}
                  </span>
                </td>

                <td className="p-3 text-slate-700 min-w-[220px]">
                  {lead.notes}
                </td>

                <td className="p-3 text-slate-700 whitespace-nowrap">
                  {lead.priority}
                </td>

                <td className="p-3 text-slate-700 whitespace-nowrap">
                  {lead.updatedAt}
                </td>

                <td className="p-3 text-slate-700 whitespace-nowrap">
                  {lead.companyName}
                </td>

                <td className="p-3 text-slate-500">
                  <div className="relative inline-block group">
                    <button
                      type="button"
                      className="rounded-md p-1 hover:bg-slate-100 hover:text-slate-700"
                    >
                      <MoreHorizontal size={16} />
                    </button>

                    <div className="invisible absolute right-0 top-full z-20 mt-2 w-32 rounded-lg border border-slate-200 bg-white py-1 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100">
                      <button
                        type="button"
                        className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                      >
                        <Pencil size={14} />
                        Edit
                      </button>
                      <button
                        type="button"
                        className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>

        {/* EMPTY */}

        {filtered.length === 0 && (
          <div className="py-10 text-center text-slate-500 text-sm">
            No Leads Found
          </div>
        )}
      </div>

      {/* OVERLAY */}

      {drawerOpen && (
        <div
          onClick={() => setDrawerOpen(false)}
          className="fixed inset-0 bg-black/30 z-40"
        />
      )}

      {/* DRAWER */}

      <div
        className={`fixed top-0 right-0 h-full w-[320px] bg-white shadow-xl z-50 transform transition-transform duration-300 ${
          drawerOpen
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >
        <div className="p-4 border-b font-semibold text-slate-800">
          {selected.length > 1
            ? "Bulk Summary"
            : "Lead Details"}
        </div>

        <div className="p-4 space-y-4">
          {/* MULTI */}

          {selected.length > 1 && (
            <>
              {selectedLeads.map((lead, i) => (
                <div key={i}>• {lead.name}</div>
              ))}

              <button className="w-full bg-blue-600 text-white py-2 rounded-lg mt-4">
                Apply Bulk Update
              </button>
            </>
          )}

          {/* SINGLE */}

          {selected.length === 1 && (
            <>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center">
                  {selectedLeads[0].initials}
                </div>

                <div>
                  <div className="font-semibold">
                    {selectedLeads[0].name}
                  </div>

                  <div className="text-sm text-slate-500">
                    {selectedLeads[0].status}
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-4 text-slate-600">
                <Phone className="cursor-pointer" />
                <MessageCircle className="cursor-pointer" />
              </div>
            </>
          )}

          {/* EMPTY */}

          {selected.length === 0 && (
            <p className="text-slate-500 text-sm">
              No lead selected
            </p>
          )}
        </div>
      </div>

      {/* DRAWER BUTTON */}

      {/* <div
        onClick={() => setDrawerOpen(!drawerOpen)}
        className="fixed right-0 top-1/2 h-[120px] w-[40px] bg-blue-600 text-white flex items-center justify-center rotate-180 cursor-pointer z-50 shadow-lg"
        style={{ writingMode: "vertical-rl" }}
      >
        Details
      </div> */}
    </div>
  );
}
