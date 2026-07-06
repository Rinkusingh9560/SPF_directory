import { useState } from "react";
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
    uniqueId: "D-001",
    accountManager: "Rinku Singh",
    customerName: "TechCorp",
    customerPoNumber: "PO-2026-101",
    poDate: "2026-04-15",
    poValue: "Rs. 50,000",
    tax: "18%",
    warrantyValidity: "12 Months",
    otherBudgetEstimation: "Rs. 8,000",
    gstNumber: "29ABCDE1234F1Z5",
    paymentTerms: "50% advance, 50% on delivery",
    uploadPo: "techcorp-po.pdf",
    emd: "Rs. 5,000",
    bankGuarantee: "Available",
    contactDetails: "Priya Sharma | priya@techcorp.com | +91 9876543210",
    deliveryDetails: "Delivery to Bengaluru HQ within 2 weeks",
    description: "Website redesign with CMS migration",
    licenseKey: "LIC-TC-2026-001",
  },
  {
    uniqueId: "D-002",
    accountManager: "Akshay Mehta",
    customerName: "StartupX",
    customerPoNumber: "PO-2026-204",
    poDate: "2026-04-12",
    poValue: "Rs. 1,20,000",
    tax: "18%",
    warrantyValidity: "24 Months",
    otherBudgetEstimation: "Rs. 15,000",
    gstNumber: "27XYZDE5678G1Z2",
    paymentTerms: "30 days credit",
    uploadPo: "startupx-po.pdf",
    emd: "Rs. 10,000",
    bankGuarantee: "Pending",
    contactDetails: "Aman Gupta | aman@startupx.com | +91 9123456780",
    deliveryDetails: "Phased rollout for Android and iOS",
    description: "Mobile app development and deployment support",
    licenseKey: "LIC-SX-2026-002",
  },
  {
    uniqueId: "D-003",
    accountManager: "Rohit Verma",
    customerName: "Vault CRM",
    customerPoNumber: "PO-2026-309",
    poDate: "2026-04-10",
    poValue: "Rs. 80,000",
    tax: "18%",
    warrantyValidity: "6 Months",
    otherBudgetEstimation: "Rs. 12,000",
    gstNumber: "07LMNOP9012Q1Z7",
    paymentTerms: "100% on installation",
    uploadPo: "vaultcrm-po.pdf",
    emd: "Not Required",
    bankGuarantee: "Not Applicable",
    contactDetails: "Neeraj Sethi | neeraj@vaultcrm.com | +91 9988776655",
    deliveryDetails: "On-site implementation at client office",
    description: "CRM implementation with data migration",
    licenseKey: "LIC-VC-2026-003",
  },
];

export default function Deals({ type }) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]);
  const [openDrawer, setOpenDrawer] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState("");
  const [openAddDeal, setOpenAddDeal] = useState(false);

  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = dealsData.filter((deal) => {
    const matchesSearch = deal.customerName
      .toLowerCase()
      .includes(search.toLowerCase());

    return activeFilter === "All" ? matchesSearch : matchesSearch;
  });

  const selectedDeals = selected.map((i) => filtered[i]);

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

  const handleExport = () => {
    console.log("Export:", selectedDeals);
  };

  const handleImport = () => {
    setToast("Deals imported successfully");

    setTimeout(() => {
      setToast("");
    }, 2000);
  };

  const handleSync = () => {
    setSyncing(true);

    setTimeout(() => {
      setSyncing(false);

      setToast("Sync completed");

      setTimeout(() => {
        setToast("");
      }, 2000);
    }, 2000);
  };

  return (
    <div className="ml-[60px]  p-6 pt-20 bg-[#F1F5F9] min-h-screen">
      {toast && (
        <div className="fixed top-20 right-6 bg-black text-white px-4 py-2 rounded shadow z-50 text-sm">
          {toast}
        </div>
      )}

      {selected.length > 0 && (
        <div className="sticky top-14 z-40 bg-white border border-slate-200 rounded-lg mb-4 px-4 py-2 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-700">
              {selected.length} Deals selected
            </span>

            <div className="h-5 w-px bg-slate-300"></div>
          </div>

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

      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800">
            Deals
          </h1>

          <p className="text-sm text-slate-500 mt-1">
            Deals &gt; List | Total Deals: {filtered.length}
          </p>
        </div>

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
            onClick={() => setOpenAddDeal(true)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium"
          >
            + Add Deal
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg p-3 mb-4">
        <div className="flex items-center gap-3 flex-wrap">
          <input
            type="text"
            placeholder="Search deals..."
            className="flex-1 min-w-[250px] px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            onClick={() => setActiveFilter("All")}
            className={`px-4 py-2 rounded-full text-sm transition ${
              activeFilter === "All"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            All Deals
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[2600px] text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="p-3 w-12 text-center">
                  <input
                    type="checkbox"
                    onChange={toggleSelectAll}
                    className="cursor-pointer"
                  />
                </th>

                <th className="p-3 text-left">Unique ID</th>
                <th className="p-3 text-left">Account Manager</th>
                <th className="p-3 text-left">Customer Name</th>
                <th className="p-3 text-left">Customer PO Number</th>
                <th className="p-3 text-left">PO Date</th>
                <th className="p-3 text-left">PO Value</th>
                <th className="p-3 text-left">Tax</th>
                <th className="p-3 text-left">Warranty Validity</th>
                <th className="p-3 text-left">Other Budget Estimation</th>
                <th className="p-3 text-left">GST Number</th>
                <th className="p-3 text-left">Payment Terms</th>
                <th className="p-3 text-left">Upload PO</th>
                <th className="p-3 text-left">EMD</th>
                <th className="p-3 text-left">Bank Guarantee</th>
                <th className="p-3 text-left">Contact Details</th>
                <th className="p-3 text-left">Delivery Details</th>
                <th className="p-3 text-left">Description</th>
                <th className="p-3 text-left">License Key</th>
                <th className="p-3 text-left">Action</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((deal, index) => (
                <tr
                  key={deal.uniqueId}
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

                  <td className="p-3 font-semibold text-slate-800 whitespace-nowrap">
                    {deal.uniqueId}
                  </td>
                  <td className="p-3 text-slate-700 whitespace-nowrap">
                    {deal.accountManager}
                  </td>
                  <td className="p-3 text-slate-700 whitespace-nowrap">
                    {deal.customerName}
                  </td>
                  <td className="p-3 text-slate-700 whitespace-nowrap">
                    {deal.customerPoNumber}
                  </td>
                  <td className="p-3 text-slate-700 whitespace-nowrap">
                    {deal.poDate}
                  </td>
                  <td className="p-3 text-slate-700 whitespace-nowrap font-medium">
                    {deal.poValue}
                  </td>
                  <td className="p-3 text-slate-700 whitespace-nowrap">
                    {deal.tax}
                  </td>
                  <td className="p-3 text-slate-700 whitespace-nowrap">
                    {deal.warrantyValidity}
                  </td>
                  <td className="p-3 text-slate-700 whitespace-nowrap">
                    {deal.otherBudgetEstimation}
                  </td>
                  <td className="p-3 text-slate-700 whitespace-nowrap">
                    {deal.gstNumber}
                  </td>
                  <td className="p-3 min-w-[220px] text-slate-700">
                    {deal.paymentTerms}
                  </td>
                  <td className="p-3 text-blue-600 whitespace-nowrap">
                    {deal.uploadPo}
                  </td>
                  <td className="p-3 text-slate-700 whitespace-nowrap">
                    {deal.emd}
                  </td>
                  <td className="p-3 text-slate-700 whitespace-nowrap">
                    {deal.bankGuarantee}
                  </td>
                  <td className="p-3 min-w-[260px] text-slate-700">
                    {deal.contactDetails}
                  </td>
                  <td className="p-3 min-w-[240px] text-slate-700">
                    {deal.deliveryDetails}
                  </td>
                  <td className="p-3 min-w-[260px] text-slate-700">
                    {deal.description}
                  </td>
                  <td className="p-3 text-slate-700 whitespace-nowrap">
                    {deal.licenseKey}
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

        {filtered.length === 0 && (
          <div className="py-10 text-center text-slate-500 text-sm">
            No Deals Found
          </div>
        )}
      </div>

      <AddDealDrawer
        isOpen={openAddDeal}
        onClose={() => setOpenAddDeal(false)}
      />

      {openDrawer && (
        <div
          onClick={() => setOpenDrawer(false)}
          className="fixed inset-0 bg-black/30 z-40"
        />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-[320px] bg-white shadow-xl z-50 transform transition-transform duration-300 ${
          openDrawer
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >
        <div className="p-4 border-b font-semibold text-slate-800">
          {selected.length > 1
            ? "Bulk Summary"
            : "Deal Details"}
        </div>

        <div className="p-4 space-y-4">
          {selected.length > 1 && (
            <>
              {selectedDeals.map((deal, i) => (
                <div key={i}>- {deal.customerName}</div>
              ))}

              <button className="w-full bg-blue-600 text-white py-2 rounded-lg mt-4">
                Apply Bulk Update
              </button>
            </>
          )}

          {selected.length === 1 && (
            <>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center">
                  <Briefcase size={18} />
                </div>

                <div>
                  <div className="font-semibold">
                    {selectedDeals[0].customerName}
                  </div>

                  <div className="text-sm text-slate-500">
                    {selectedDeals[0].uniqueId}
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-medium">
                    Account Manager:
                  </span>{" "}
                  {selectedDeals[0].accountManager}
                </div>

                <div>
                  <span className="font-medium">
                    PO Value:
                  </span>{" "}
                  {selectedDeals[0].poValue}
                </div>

                <div>
                  <span className="font-medium">
                    Payment Terms:
                  </span>{" "}
                  {selectedDeals[0].paymentTerms}
                </div>
              </div>

              <div className="flex gap-4 mt-4 text-slate-600">
                <Phone className="cursor-pointer" />
                <MessageCircle className="cursor-pointer" />
              </div>
            </>
          )}

          {selected.length === 0 && (
            <p className="text-slate-500 text-sm">
              No deal selected
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
