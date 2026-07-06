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
  Receipt,
  Landmark,
  CirclePlus,
} from "lucide-react";

const invoiceDetailsData = [
  {
    uniqueId: "FIN-INV-001",
    f1InvoiceNumber: "F1-INV-1101",
    f1InvoiceDate: "2026-07-05",
    customerName: "ABC Technologies Pvt Ltd",
    poValue: "Rs. 2,10,000",
    tax: "18%",
    totalValue: "Rs. 2,47,800",
    customerAdvanceReceived: "Rs. 1,20,000",
    customerBalance: "Rs. 1,27,800",
    customerPartFinalPayment: "Part Payment",
    customerTds: "Rs. 12,000",
  },
  {
    uniqueId: "FIN-INV-002",
    f1InvoiceNumber: "F1-INV-1102",
    f1InvoiceDate: "2026-07-07",
    customerName: "Global Enterprises",
    poValue: "Rs. 1,45,000",
    tax: "18%",
    totalValue: "Rs. 1,71,100",
    customerAdvanceReceived: "Rs. 80,000",
    customerBalance: "Rs. 91,100",
    customerPartFinalPayment: "Final Payment",
    customerTds: "Rs. 7,500",
  },
  {
    uniqueId: "FIN-INV-003",
    f1InvoiceNumber: "F1-INV-1103",
    f1InvoiceDate: "2026-07-08",
    customerName: "Future Vision Pvt Ltd",
    poValue: "Rs. 2,67,000",
    tax: "18%",
    totalValue: "Rs. 3,15,060",
    customerAdvanceReceived: "Rs. 1,50,000",
    customerBalance: "Rs. 1,65,060",
    customerPartFinalPayment: "Part Payment",
    customerTds: "Rs. 15,500",
  },
];

const distributorDetailsData = [
  {
    id: "DIST-001",
    distiInvoiceNumber: "DIST-INV-501",
    f1PoValue: "Rs. 2,12,500",
    distiInvoiceDate: "2026-07-06",
    otherExp: "Rs. 4,500",
    distiInvoiceValue: "Rs. 2,38,000",
    addMultipleChequesForDistributors: "Add Cheques",
  },
  {
    id: "DIST-002",
    distiInvoiceNumber: "DIST-INV-502",
    f1PoValue: "Rs. 1,45,000",
    distiInvoiceDate: "2026-07-08",
    otherExp: "Rs. 6,000",
    distiInvoiceValue: "Rs. 1,68,500",
    addMultipleChequesForDistributors: "Add Cheques",
  },
  {
    id: "DIST-003",
    distiInvoiceNumber: "DIST-INV-503",
    f1PoValue: "Rs. 2,67,000",
    distiInvoiceDate: "2026-07-09",
    otherExp: "Rs. 8,250",
    distiInvoiceValue: "Rs. 2,99,500",
    addMultipleChequesForDistributors: "Add Cheques",
  },
];

function ActionMenu() {
  return (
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
  );
}

export default function DealsFinance() {
  const [search, setSearch] = useState("");
  const [selectedInvoices, setSelectedInvoices] = useState([]);
  const [selectedDistributors, setSelectedDistributors] = useState([]);
  const [openDrawer, setOpenDrawer] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState("");
  const [openAddDeal, setOpenAddDeal] = useState(false);

  const filteredInvoices = invoiceDetailsData.filter((item) => {
    return (
      item.customerName.toLowerCase().includes(search.toLowerCase()) ||
      item.uniqueId.toLowerCase().includes(search.toLowerCase()) ||
      item.f1InvoiceNumber.toLowerCase().includes(search.toLowerCase())
    );
  });

  const filteredDistributors = distributorDetailsData.filter((item) => {
    return (
      item.distiInvoiceNumber.toLowerCase().includes(search.toLowerCase()) ||
      item.id.toLowerCase().includes(search.toLowerCase())
    );
  });

  const selectedInvoiceRows = selectedInvoices.map((i) => filteredInvoices[i]);
  const selectedDistributorRows = selectedDistributors.map(
    (i) => filteredDistributors[i]
  );

  const totalSelected = selectedInvoices.length + selectedDistributors.length;

  const toggleSelectAllInvoices = (e) => {
    if (e.target.checked) {
      setSelectedInvoices(filteredInvoices.map((_, i) => i));
    } else {
      setSelectedInvoices([]);
    }
  };

  const toggleSelectAllDistributors = (e) => {
    if (e.target.checked) {
      setSelectedDistributors(filteredDistributors.map((_, i) => i));
    } else {
      setSelectedDistributors([]);
    }
  };

  const toggleInvoiceRow = (index) => {
    setSelectedInvoices((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  const toggleDistributorRow = (index) => {
    setSelectedDistributors((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  const handleExport = () => {
    console.log("Export:", {
      invoices: selectedInvoiceRows,
      distributors: selectedDistributorRows,
    });
  };

  const handleImport = () => {
    setToast("Finance deals imported successfully");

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

      {totalSelected > 0 && (
        <div className="sticky top-14 z-40 bg-white border border-slate-200 rounded-lg mb-4 px-4 py-2 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-700">
              {totalSelected} Finance rows selected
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
            Deals &gt; List | Invoice Rows: {filteredInvoices.length} | Distributor Rows: {filteredDistributors.length}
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
            placeholder="Search finance deals..."
            className="flex-1 min-w-[250px] px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-6">
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4">
            <Receipt size={18} className="text-blue-600" />
            <h2 className="text-lg font-semibold text-slate-800">
              Invoice Details
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1900px] text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="p-3 w-12 text-center">
                    <input
                      type="checkbox"
                      checked={
                        selectedInvoices.length === filteredInvoices.length &&
                        filteredInvoices.length > 0
                      }
                      onChange={toggleSelectAllInvoices}
                      className="cursor-pointer"
                    />
                  </th>
                  <th className="p-3 text-left">Unique ID</th>
                  <th className="p-3 text-left">F1 Invoice Number</th>
                  <th className="p-3 text-left">F1 Invoice Date</th>
                  <th className="p-3 text-left">Customer Name</th>
                  <th className="p-3 text-left">PO Value</th>
                  <th className="p-3 text-left">Tax</th>
                  <th className="p-3 text-left">Total Value</th>
                  <th className="p-3 text-left">Customer Advance/Received</th>
                  <th className="p-3 text-left">Customer Balance</th>
                  <th className="p-3 text-left">Customer Part/Final Payment</th>
                  <th className="p-3 text-left">Customer TDS</th>
                  <th className="p-3 text-left">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredInvoices.map((item, index) => (
                  <tr
                    key={item.uniqueId}
                    className="border-t border-slate-100 hover:bg-slate-50 transition"
                  >
                    <td className="p-3 text-center">
                      <input
                        type="checkbox"
                        checked={selectedInvoices.includes(index)}
                        onChange={() => toggleInvoiceRow(index)}
                        className="cursor-pointer"
                      />
                    </td>
                    <td className="p-3 font-semibold text-slate-800 whitespace-nowrap">
                      {item.uniqueId}
                    </td>
                    <td className="p-3 whitespace-nowrap">{item.f1InvoiceNumber}</td>
                    <td className="p-3 whitespace-nowrap">{item.f1InvoiceDate}</td>
                    <td className="p-3 whitespace-nowrap">{item.customerName}</td>
                    <td className="p-3 whitespace-nowrap">{item.poValue}</td>
                    <td className="p-3 whitespace-nowrap">{item.tax}</td>
                    <td className="p-3 whitespace-nowrap font-medium text-slate-800">
                      {item.totalValue}
                    </td>
                    <td className="p-3 whitespace-nowrap">{item.customerAdvanceReceived}</td>
                    <td className="p-3 whitespace-nowrap">{item.customerBalance}</td>
                    <td className="p-3 whitespace-nowrap">{item.customerPartFinalPayment}</td>
                    <td className="p-3 whitespace-nowrap">{item.customerTds}</td>
                    <td className="p-3 text-slate-500">
                      <ActionMenu />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredInvoices.length === 0 && (
            <div className="py-10 text-center text-slate-500 text-sm">
              No Invoice Details Found
            </div>
          )}
        </section>

        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4">
            <Landmark size={18} className="text-emerald-600" />
            <h2 className="text-lg font-semibold text-slate-800">
              Distributor Details
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1300px] text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="p-3 w-12 text-center">
                    <input
                      type="checkbox"
                      checked={
                        selectedDistributors.length === filteredDistributors.length &&
                        filteredDistributors.length > 0
                      }
                      onChange={toggleSelectAllDistributors}
                      className="cursor-pointer"
                    />
                  </th>
                  <th className="p-3 text-left">Disti Invoice Number</th>
                  <th className="p-3 text-left">F1 PO Value</th>
                  <th className="p-3 text-left">Disti Invoice Date</th>
                  <th className="p-3 text-left">Other Exp</th>
                  <th className="p-3 text-left">Disti Invoice Value</th>
                  <th className="p-3 text-left">Add multiple cheques for distributors</th>
                  <th className="p-3 text-left">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredDistributors.map((item, index) => (
                  <tr
                    key={item.id}
                    className="border-t border-slate-100 hover:bg-slate-50 transition"
                  >
                    <td className="p-3 text-center">
                      <input
                        type="checkbox"
                        checked={selectedDistributors.includes(index)}
                        onChange={() => toggleDistributorRow(index)}
                        className="cursor-pointer"
                      />
                    </td>
                    <td className="p-3 font-semibold text-slate-800 whitespace-nowrap">
                      {item.distiInvoiceNumber}
                    </td>
                    <td className="p-3 whitespace-nowrap">{item.f1PoValue}</td>
                    <td className="p-3 whitespace-nowrap">{item.distiInvoiceDate}</td>
                    <td className="p-3 whitespace-nowrap">{item.otherExp}</td>
                    <td className="p-3 whitespace-nowrap">{item.distiInvoiceValue}</td>
                    <td className="p-3 whitespace-nowrap">
                      <button
                        type="button"
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                      >
                        <CirclePlus size={14} />
                        {item.addMultipleChequesForDistributors}
                      </button>
                    </td>
                    <td className="p-3 text-slate-500">
                      <ActionMenu />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredDistributors.length === 0 && (
            <div className="py-10 text-center text-slate-500 text-sm">
              No Distributor Details Found
            </div>
          )}
        </section>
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
          openDrawer ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-4 border-b font-semibold text-slate-800">
          Finance Deal Details
        </div>

        <div className="p-4 space-y-4">
          {selectedInvoices.length === 1 && (
            <>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center">
                  <Briefcase size={18} />
                </div>
                <div>
                  <div className="font-semibold">
                    {selectedInvoiceRows[0].customerName}
                  </div>
                  <div className="text-sm text-slate-500">
                    {selectedInvoiceRows[0].uniqueId}
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-medium">Invoice Number:</span>{" "}
                  {selectedInvoiceRows[0].f1InvoiceNumber}
                </div>
                <div>
                  <span className="font-medium">Total Value:</span>{" "}
                  {selectedInvoiceRows[0].totalValue}
                </div>
                <div>
                  <span className="font-medium">Customer Balance:</span>{" "}
                  {selectedInvoiceRows[0].customerBalance}
                </div>
              </div>
            </>
          )}

          {selectedDistributors.length === 1 && (
            <>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center">
                  <Landmark size={18} />
                </div>
                <div>
                  <div className="font-semibold">
                    {selectedDistributorRows[0].distiInvoiceNumber}
                  </div>
                  <div className="text-sm text-slate-500">
                    Distributor Details
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-medium">F1 PO Value:</span>{" "}
                  {selectedDistributorRows[0].f1PoValue}
                </div>
                <div>
                  <span className="font-medium">Other Exp:</span>{" "}
                  {selectedDistributorRows[0].otherExp}
                </div>
                <div>
                  <span className="font-medium">Invoice Value:</span>{" "}
                  {selectedDistributorRows[0].distiInvoiceValue}
                </div>
              </div>
            </>
          )}

          {totalSelected === 0 && (
            <p className="text-slate-500 text-sm">
              No finance row selected
            </p>
          )}

          {totalSelected > 1 && (
            <>
              <div className="text-sm text-slate-600">
                {selectedInvoices.length} invoice row(s) and {selectedDistributors.length} distributor row(s) selected.
              </div>
              <div className="flex gap-4 mt-4 text-slate-600">
                <Phone className="cursor-pointer" />
                <MessageCircle className="cursor-pointer" />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
