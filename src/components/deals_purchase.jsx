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
  Paperclip,
} from "lucide-react";

const purchaseDealsData = [
  {
    uniqueId: "PUR-001",
    customerName: "ABC Technologies Pvt Ltd",
    customerPoValueIncTax: "Rs. 2,45,000",
    f1PoNumber: "F1-PO-1001",
    f1PoDate: "2026-07-02",
    tp: "Rs. 2,05,000",
    otherCredits: "Rs. 7,500",
    creditsRemark: "Quarterly volume discount",
    f1PoValue: "Rs. 2,12,500",
    tax: "18%",
    uploadF1Po: "abc-f1-po.pdf",
    deliveryDetails: "Delivery at Delhi warehouse by 2026-07-12",
    licenseKey: "PUR-LIC-ABC-001",
    distiName: "Delhi Distribution Hub",
    distiInvoiceNumber: "DIST-INV-501",
    distiInvoiceDate: "2026-07-05",
    distiInvoiceValueIncTax: "Rs. 2,38,000",
    distiInvoice: "abc-dist-invoice.pdf",
    otherTransportExpense: "Rs. 4,500",
  },
  {
    uniqueId: "PUR-002",
    customerName: "Global Enterprises",
    customerPoValueIncTax: "Rs. 1,75,000",
    f1PoNumber: "F1-PO-1002",
    f1PoDate: "2026-07-03",
    tp: "Rs. 1,42,000",
    otherCredits: "Rs. 3,000",
    creditsRemark: "Special deal support credit",
    f1PoValue: "Rs. 1,45,000",
    tax: "18%",
    uploadF1Po: "global-f1-po.pdf",
    deliveryDetails: "Direct site delivery to Mumbai office",
    licenseKey: "PUR-LIC-GE-002",
    distiName: "Mumbai Disti Center",
    distiInvoiceNumber: "DIST-INV-502",
    distiInvoiceDate: "2026-07-06",
    distiInvoiceValueIncTax: "Rs. 1,68,500",
    distiInvoice: "global-dist-invoice.pdf",
    otherTransportExpense: "Rs. 6,000",
  },
  {
    uniqueId: "PUR-003",
    customerName: "Future Vision Pvt Ltd",
    customerPoValueIncTax: "Rs. 3,10,000",
    f1PoNumber: "F1-PO-1003",
    f1PoDate: "2026-07-04",
    tp: "Rs. 2,58,000",
    otherCredits: "Rs. 9,000",
    creditsRemark: "Logistics compensation adjustment",
    f1PoValue: "Rs. 2,67,000",
    tax: "18%",
    uploadF1Po: "futurevision-f1-po.pdf",
    deliveryDetails: "Partial dispatch in two lots",
    licenseKey: "PUR-LIC-FV-003",
    distiName: "Lucknow Supply Chain",
    distiInvoiceNumber: "DIST-INV-503",
    distiInvoiceDate: "2026-07-08",
    distiInvoiceValueIncTax: "Rs. 2,99,500",
    distiInvoice: "futurevision-dist-invoice.pdf",
    otherTransportExpense: "Rs. 8,250",
  },
];

export default function DealsPurchase() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]);
  const [openDrawer, setOpenDrawer] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState("");
  const [openAddDeal, setOpenAddDeal] = useState(false);

  const filtered = purchaseDealsData.filter((deal) => {
    return (
      deal.customerName.toLowerCase().includes(search.toLowerCase()) ||
      deal.uniqueId.toLowerCase().includes(search.toLowerCase()) ||
      deal.f1PoNumber.toLowerCase().includes(search.toLowerCase())
    );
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
    setToast("Purchase deals imported successfully");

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
    <div className="ml-[60px] p-6 pt-20 bg-[#F1F5F9] min-h-screen">
      {toast && (
        <div className="fixed top-20 right-6 bg-black text-white px-4 py-2 rounded shadow z-50 text-sm">
          {toast}
        </div>
      )}

      {selected.length > 0 && (
        <div className="sticky top-14 z-40 bg-white border border-slate-200 rounded-lg mb-4 px-4 py-2 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-700">
              {selected.length} Purchase Deals selected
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
            placeholder="Search purchase deals..."
            className="flex-1 min-w-[250px] px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[2900px] text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="p-3 w-12 text-center">
                  <input
                    type="checkbox"
                    checked={
                      selected.length === filtered.length &&
                      filtered.length > 0
                    }
                    onChange={toggleSelectAll}
                    className="cursor-pointer"
                  />
                </th>
                <th className="p-3 text-left">Attach multiple F1 PO</th>
                <th className="p-3 text-left">Amend F1 PO</th>
                <th className="p-3 text-left">Unique ID</th>
                <th className="p-3 text-left">Customer Name</th>
                <th className="p-3 text-left">Customer PO Value (Inc Tax)</th>
                <th className="p-3 text-left">F1 PO Number</th>
                <th className="p-3 text-left">F1 PO Date</th>
                <th className="p-3 text-left">TP</th>
                <th className="p-3 text-left">Other Credits</th>
                <th className="p-3 text-left">Credits Remark</th>
                <th className="p-3 text-left">F1 PO Value</th>
                <th className="p-3 text-left">Tax</th>
                <th className="p-3 text-left">Upload F1 PO</th>
                <th className="p-3 text-left">Delivery Details</th>
                <th className="p-3 text-left">License Key</th>
                <th className="p-3 text-left">Disti Name</th>
                <th className="p-3 text-left">Disti Invoice Number</th>
                <th className="p-3 text-left">Disti Invoice Date</th>
                <th className="p-3 text-left">Disti Invoice Value (Inc Tax)</th>
                <th className="p-3 text-left">Disti Invoice</th>
                <th className="p-3 text-left">Other/Transport Expense</th>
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

                  <td className="p-3 whitespace-nowrap">
                    <button
                      type="button"
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                    >
                      <Paperclip size={14} />
                      Attach PO
                    </button>
                  </td>

                  <td className="p-3 whitespace-nowrap">
                    <button
                      type="button"
                      className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                    >
                      Amend PO
                    </button>
                  </td>

                  <td className="p-3 font-semibold text-slate-800 whitespace-nowrap">
                    {deal.uniqueId}
                  </td>
                  <td className="p-3 whitespace-nowrap">{deal.customerName}</td>
                  <td className="p-3 whitespace-nowrap font-medium text-slate-800">
                    {deal.customerPoValueIncTax}
                  </td>
                  <td className="p-3 whitespace-nowrap">{deal.f1PoNumber}</td>
                  <td className="p-3 whitespace-nowrap">{deal.f1PoDate}</td>
                  <td className="p-3 whitespace-nowrap">{deal.tp}</td>
                  <td className="p-3 whitespace-nowrap">{deal.otherCredits}</td>
                  <td className="p-3 min-w-[220px]">{deal.creditsRemark}</td>
                  <td className="p-3 whitespace-nowrap">{deal.f1PoValue}</td>
                  <td className="p-3 whitespace-nowrap">{deal.tax}</td>
                  <td className="p-3 text-blue-600 whitespace-nowrap">{deal.uploadF1Po}</td>
                  <td className="p-3 min-w-[240px]">{deal.deliveryDetails}</td>
                  <td className="p-3 whitespace-nowrap">{deal.licenseKey}</td>
                  <td className="p-3 whitespace-nowrap">{deal.distiName}</td>
                  <td className="p-3 whitespace-nowrap">{deal.distiInvoiceNumber}</td>
                  <td className="p-3 whitespace-nowrap">{deal.distiInvoiceDate}</td>
                  <td className="p-3 whitespace-nowrap">{deal.distiInvoiceValueIncTax}</td>
                  <td className="p-3 text-blue-600 whitespace-nowrap">{deal.distiInvoice}</td>
                  <td className="p-3 whitespace-nowrap">{deal.otherTransportExpense}</td>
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
            : "Purchase Deal Details"}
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
                  <span className="font-medium">F1 PO Number:</span>{" "}
                  {selectedDeals[0].f1PoNumber}
                </div>

                <div>
                  <span className="font-medium">F1 PO Value:</span>{" "}
                  {selectedDeals[0].f1PoValue}
                </div>

                <div>
                  <span className="font-medium">Disti Name:</span>{" "}
                  {selectedDeals[0].distiName}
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
