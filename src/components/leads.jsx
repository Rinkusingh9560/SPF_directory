import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Download,
  MessageCircle,
  MoreHorizontal,
  Phone,
} from "lucide-react";
import AddLeadModal from "./addlead";

const leadsData = [
  {
    id: 1,
    leadId: "LD-1001",
    customerName: "Rinku Singh",
    initials: "RS",
    priority: "High",
    level: "Hot",
    status: "New",
    created: "2026-04-15",
  },
  {
    id: 2,
    leadId: "LD-1002",
    customerName: "Akshay Mehta",
    initials: "AM",
    priority: "Medium",
    level: "Warm",
    status: "Converted",
    created: "2026-04-12",
  },
  {
    id: 3,
    leadId: "LD-1003",
    customerName: "Virat Sharma",
    initials: "VS",
    priority: "Low",
    level: "Cold",
    status: "Open",
    created: "2026-04-10",
  },
];

const getStatusClasses = (status) => {
  if (status === "New") {
    return "bg-blue-100 text-blue-700";
  }

  if (status === "Converted") {
    return "bg-green-100 text-green-700";
  }

  return "bg-yellow-100 text-yellow-700";
};

const getPriorityClasses = (priority) => {
  if (priority === "High") {
    return "bg-rose-100 text-rose-700";
  }

  if (priority === "Medium") {
    return "bg-amber-100 text-amber-700";
  }

  return "bg-emerald-100 text-emerald-700";
};

export default function Leads() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [open, setOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeDropdownId, setActiveDropdownId] = useState(null);

  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        activeDropdownId !== null &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setActiveDropdownId(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [activeDropdownId]);

  const filtered = leadsData.filter((lead) => {
    const matchesSearch = lead.customerName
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

  const selectedLeads = selected.map((index) => filtered[index]);

  const toggleSelectAll = (event) => {
    if (event.target.checked) {
      setSelected(filtered.map((_, index) => index));
      return;
    }

    setSelected([]);
  };

  const toggleRow = (index) => {
    setSelected((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  const showToastMessage = (message) => {
    setToast(message);

    setTimeout(() => {
      setToast("");
    }, 2000);
  };

  const handleExport = () => {
    console.log("Export:", selectedLeads);
  };

  const handleAction = (event, action, lead) => {
    event.stopPropagation();
    setActiveDropdownId(null);
    showToastMessage(`${action} - ${lead.customerName}`);
  };

  const navigateToLead = (leadId) => {
    navigate(`/leads/${leadId}`);
  };

  return (
    <div className="ml-[60px] min-h-screen bg-[#F1F5F9] p-6 pt-16">
      {toast && (
        <div className="fixed right-6 top-20 z-50 rounded bg-black px-4 py-2 text-sm text-white shadow">
          {toast}
        </div>
      )}

      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-800">
            Opportunities
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Opportunities &gt; List | Total Opportunities: {filtered.length}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExport}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm hover:bg-slate-50"
          >
            <Download size={14} />
            Export
          </button>

          <button
            onClick={() => setOpen(true)}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            + Add Opportunity
          </button>

          {open && <AddLeadModal onClose={() => setOpen(false)} />}
        </div>
      </div>

      <div className="mb-4 rounded-lg border border-slate-200 bg-white p-3">
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            placeholder="Search leads..."
            className="min-w-[250px] flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <button
            onClick={() => setActiveFilter("All")}
            className={`rounded-full px-4 py-2 text-sm transition ${
              activeFilter === "All"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            All Opportunities
          </button>

          <button
            onClick={() => setActiveFilter("Open")}
            className={`rounded-full px-4 py-2 text-sm transition ${
              activeFilter === "Open"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Open
          </button>

          <button
            onClick={() => setActiveFilter("Converted")}
            className={`rounded-full px-4 py-2 text-sm transition ${
              activeFilter === "Converted"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Converted
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="w-12 p-3 text-center">
                <input
                  type="checkbox"
                  onChange={toggleSelectAll}
                  checked={
                    filtered.length > 0 && selected.length === filtered.length
                  }
                  className="cursor-pointer"
                />
              </th>
              <th className="p-3 text-left">Lead ID</th>
              <th className="p-3 text-left">Customer Name</th>
              <th className="p-3 text-left">Priority</th>
              <th className="p-3 text-left">Level</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Created</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((lead, index) => (
              <tr
                key={lead.id}
                className="border-t border-slate-100 transition hover:bg-slate-50"
              >
                <td
                  className="p-3 text-center"
                  onClick={(event) => event.stopPropagation()}
                >
                  <input
                    type="checkbox"
                    checked={selected.includes(index)}
                    onClick={(event) => event.stopPropagation()}
                    onChange={() => toggleRow(index)}
                    className="cursor-pointer"
                  />
                </td>

                <td
                  className="cursor-pointer p-3 text-slate-700"
                  onClick={() => navigateToLead(lead.id)}
                >
                  <span className="font-medium text-slate-800">
                    {lead.leadId}
                  </span>
                </td>

                <td
                  className="cursor-pointer p-3"
                  onClick={() => navigateToLead(lead.id)}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-700">
                      {lead.initials}
                    </div>

                    <div className="font-semibold text-slate-800">
                      {lead.customerName}
                    </div>
                  </div>
                </td>

                <td
                  className="cursor-pointer p-3"
                  onClick={() => navigateToLead(lead.id)}
                >
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getPriorityClasses(
                      lead.priority
                    )}`}
                  >
                    {lead.priority}
                  </span>
                </td>

                <td
                  className="cursor-pointer p-3 text-slate-700"
                  onClick={() => navigateToLead(lead.id)}
                >
                  {lead.level}
                </td>

                <td
                  className="cursor-pointer p-3"
                  onClick={() => navigateToLead(lead.id)}
                >
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusClasses(
                      lead.status
                    )}`}
                  >
                    {lead.status}
                  </span>
                </td>

                <td
                  className="cursor-pointer p-3 text-slate-700"
                  onClick={() => navigateToLead(lead.id)}
                >
                  {lead.created}
                </td>

                <td
                  className="p-3 text-center"
                  onClick={(event) => event.stopPropagation()}
                >
                  <div
                    className="relative inline-block text-left"
                    ref={activeDropdownId === index ? dropdownRef : null}
                  >
                    <button
                      type="button"
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
                      onClick={(event) => {
                        event.stopPropagation();
                        setActiveDropdownId(
                          activeDropdownId === index ? null : index
                        );
                      }}
                    >
                      <MoreHorizontal size={16} />
                    </button>

                    {activeDropdownId === index && (
                      <div
                        className={`absolute right-0 z-50 w-40 rounded-xl border border-slate-200 bg-white py-1.5 shadow-xl ${
                          index >= filtered.length - 2
                            ? "bottom-full mb-1.5"
                            : "top-full mt-1.5"
                        }`}
                      >
                        <button
                          type="button"
                          className="w-full px-3 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50"
                          onClick={(event) => handleAction(event, "Edit", lead)}
                        >
                          Edit Details
                        </button>

                        <div className="my-1 h-px bg-slate-100"></div>

                        <button
                          type="button"
                          className="w-full px-3 py-2 text-left text-xs font-semibold text-red-600 hover:bg-red-50"
                          onClick={(event) =>
                            handleAction(event, "Delete", lead)
                          }
                        >
                          Delete Opportunity
                        </button>

                        <div className="my-1 h-px bg-slate-100"></div>

                        <button
                          type="button"
                          className="w-full px-3 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50"
                          onClick={(event) =>
                            handleAction(event, "Generate OPF", lead)
                          }
                        >
                          Generate OPF
                        </button>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="py-10 text-center text-sm text-slate-500">
            No Opportunities Found
          </div>
        )}
      </div>

      {drawerOpen && (
        <div
          onClick={() => setDrawerOpen(false)}
          className="fixed inset-0 z-40 bg-black/30"
        />
      )}

      <div
        className={`fixed right-0 top-0 z-50 h-full w-[320px] transform bg-white shadow-xl transition-transform duration-300 ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="border-b p-4 font-semibold text-slate-800">
          {selected.length > 1 ? "Bulk Summary" : "Lead Details"}
        </div>

        <div className="space-y-4 p-4">
          {selected.length > 1 && (
            <>
              {selectedLeads.map((lead, index) => (
                <div key={index}>- {lead.customerName}</div>
              ))}

              <button className="mt-4 w-full rounded-lg bg-blue-600 py-2 text-white">
                Apply Bulk Update
              </button>
            </>
          )}

          {selected.length === 1 && (
            <>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white">
                  {selectedLeads[0].initials}
                </div>

                <div>
                  <div className="font-semibold">
                    {selectedLeads[0].customerName}
                  </div>

                  <div className="text-sm text-slate-500">
                    {selectedLeads[0].status}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex gap-4 text-slate-600">
                <Phone className="cursor-pointer" />
                <MessageCircle className="cursor-pointer" />
              </div>
            </>
          )}

          {selected.length === 0 && (
            <p className="text-sm text-slate-500">
              No lead selected
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
