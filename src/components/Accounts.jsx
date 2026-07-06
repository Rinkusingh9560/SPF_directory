import { useState } from "react";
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
} from "lucide-react";

const AccountsData = [
  {
    id: 1,
    name: "ABC Pvt Ltd",
    category: "Customer",
    companyName: "ABC Private Limited",
    location: "Delhi, India",
    address: "14 Connaught Place, New Delhi, Delhi 110001",
    userPortalRoles: ["Admin", "Approver", "Viewer"],
    sales: "Enabled",
    purchase: "Enabled",
    finance: "Enabled",
    cin: "L12345DL2020PTC111111",
    contacts: [
      {
        name: "Rinku Singh",
        email: "rinku@abc.com",
        contact: "+91 9876543210",
        designation: "Sales Head",
      },
      {
        name: "Neha Arora",
        email: "neha@abc.com",
        contact: "+91 9811111111",
        designation: "Finance Manager",
      },
    ],
  },
  {
    id: 2,
    name: "XYZ Corp",
    category: "Partner",
    companyName: "XYZ Corporation",
    location: "Mumbai, India",
    address: "22 Nariman Point, Mumbai, Maharashtra 400021",
    userPortalRoles: ["Manager", "Viewer"],
    sales: "Enabled",
    purchase: "Enabled",
    finance: "Disabled",
    cin: "L67890MH2019PLC222222",
    contacts: [
      {
        name: "Akshay Mehta",
        email: "akshay@xyz.com",
        contact: "+91 9123456780",
        designation: "Purchase Lead",
      },
    ],
  },
  {
    id: 3,
    name: "TechNova",
    category: "Customer",
    companyName: "TechNova Solutions",
    location: "Bengaluru, India",
    address: "7 Indiranagar, Bengaluru, Karnataka 560038",
    userPortalRoles: ["Admin", "Analyst"],
    sales: "Enabled",
    purchase: "Disabled",
    finance: "Enabled",
    cin: "L54321KA2021PTC333333",
    contacts: [
      {
        name: "Rohit Verma",
        email: "rohit@technova.com",
        contact: "+91 9988776655",
        designation: "Operations Manager",
      },
      {
        name: "Sneha Rao",
        email: "sneha@technova.com",
        contact: "+91 9900000000",
        designation: "Accounts Executive",
      },
    ],
  },
];

export default function Accounts() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState("");
  const [open, setOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");

  /* FILTER */

  const filtered = AccountsData.filter((account) => {
    const matchesSearch = account.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      activeFilter === "All"
        ? true
        : account.category === activeFilter;

    return matchesSearch && matchesFilter;
  });

  const selectedAccounts = selected.map((i) => filtered[i]);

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
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  /* ACTIONS */

  const handleExport = () => {
    console.log("Export:", selectedAccounts);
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
    <div className="ml-[60px] p-6 pt-20 bg-[#F1F5F9] min-h-screen">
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
              {selected.length} Accounts selected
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
            Accounts
          </h1>

          <p className="text-sm text-slate-500 mt-1">
            Accounts &gt; List | Total Accounts: {filtered.length}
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
            + Add Account
          </button>

          {open && (
            <AddAccountModal onClose={() => setOpen(false)} />
          )}
        </div>
      </div>

      {/* FILTER + SEARCH */}

      <div className="bg-white border border-slate-200 rounded-lg p-3 mb-4">
        <div className="flex items-center gap-3 flex-wrap">
          {/* SEARCH */}

          <input
            type="text"
            placeholder="Search accounts..."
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
            All Accounts
          </button>

          <button
            onClick={() => setActiveFilter("Customer")}
            className={`px-4 py-2 rounded-full text-sm transition ${
              activeFilter === "Customer"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Customers
          </button>

          <button
            onClick={() => setActiveFilter("Partner")}
            className={`px-4 py-2 rounded-full text-sm transition ${
              activeFilter === "Partner"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Partners
          </button>
        </div>
      </div>

      {/* TABLE */}

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
        <table className="w-full min-w-[1900px] text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="p-3 w-12 text-center">
                <input
                  type="checkbox"
                  onChange={toggleSelectAll}
                  className="cursor-pointer"
                />
              </th>

              <th className="p-3 text-left">
                Customer name/Company name
              </th>

              <th className="p-3 text-left">
                Location/Address
              </th>

              <th className="p-3 text-left">
                User Portal Roles
              </th>

              <th className="p-3 text-left">
                Sales
              </th>

              <th className="p-3 text-left">
                Purchase
              </th>

              <th className="p-3 text-left">
                Finance
              </th>

              <th className="p-3 text-left">
                CIN
              </th>

              <th className="p-3 text-left">
                Multiple Point of Contacts
              </th>

              <th className="p-3 text-left">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((account, index) => (
              <tr
                key={account.id}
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
                    <div className="w-9 h-9 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center">
                      <Building2 size={16} />
                    </div>

                    <div>
                      <div className="font-semibold text-slate-800">
                        {account.name}
                      </div>

                      <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                        <Building2 size={11} />
                        {account.companyName}
                      </div>
                    </div>
                  </div>
                </td>

                <td className="p-3 min-w-[260px] text-slate-700">
                  <div className="font-medium text-slate-800">
                    {account.location}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {account.address}
                  </div>
                </td>

                <td className="p-3 min-w-[220px]">
                  <div className="flex flex-wrap gap-2">
                    {account.userPortalRoles.map((role) => (
                      <span
                        key={role}
                        className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </td>

                <td className="p-3 text-slate-700 whitespace-nowrap">
                  <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-700">
                    {account.sales}
                  </span>
                </td>

                <td className="p-3 text-slate-700 whitespace-nowrap">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    account.purchase === "Enabled"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-slate-200 text-slate-600"
                  }`}>
                    {account.purchase}
                  </span>
                </td>

                <td className="p-3 text-slate-700 whitespace-nowrap">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    account.finance === "Enabled"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-slate-200 text-slate-600"
                  }`}>
                    {account.finance}
                  </span>
                </td>

                <td className="p-3 text-slate-700 whitespace-nowrap">
                  {account.cin}
                </td>

                <td className="p-3 min-w-[340px] text-slate-700">
                  <div className="space-y-3">
                    {account.contacts.map((contact) => (
                      <div
                        key={`${account.id}-${contact.email}`}
                        className="rounded-lg border border-slate-200 bg-slate-50 p-3"
                      >
                        <div className="font-medium text-slate-800">
                          {contact.name}
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                          {contact.designation}
                        </div>
                        <div className="text-xs text-slate-600 mt-2">
                          {contact.email}
                        </div>
                        <div className="text-xs text-slate-600">
                          {contact.contact}
                        </div>
                      </div>
                    ))}
                  </div>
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
            No Accounts Found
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
            : "Account Details"}
        </div>

        <div className="p-4 space-y-4">
          {/* MULTI */}

          {selected.length > 1 && (
            <>
              {selectedAccounts.map((account, i) => (
                <div key={i}>• {account.name}</div>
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
                  <Building2 size={20} />
                </div>

                <div>
                  <div className="font-semibold">
                    {selectedAccounts[0].name}
                  </div>

                  <div className="text-sm text-slate-500">
                    {selectedAccounts[0].companyName}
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
              No account selected
            </p>
          )}
        </div>
      </div>

      {/* DRAWER BUTTON */}

      <div
        onClick={() => setDrawerOpen(!drawerOpen)}
        className="fixed right-0 top-1/2 h-[120px] w-[40px] bg-blue-600 text-white flex items-center justify-center rotate-180 cursor-pointer z-50 shadow-lg"
        style={{ writingMode: "vertical-rl" }}
      >
        Details
      </div>
    </div>
  );
}
