import { useState } from "react";
import {
  Pencil,
  Upload,
  Download,
  FileText,
  Briefcase,
  ShoppingBag,
  DollarSign,
  Clock,
  ShieldCheck,
} from "lucide-react";

export default function DealDetails() {
  const [activeTab, setActiveTab] = useState("All Fields");
  const [selectedTimelineFilter, setSelectedTimelineFilter] = useState("All");
  const [newNote, setNewNote] = useState("");

  const [notes, setNotes] = useState([
    {
      user: "Rinku (Sales)",
      time: "Today, 11:30 AM",
      content: "Customer PO verified and uploaded.",
    },
    {
      user: "Akshay (Purchase)",
      time: "Yesterday, 3:15 PM",
      content: "F1 PO shared with Distributor.",
    },
  ]);

  const [files] = useState([
    {
      name: "Customer_PO_LEAD-0012.pdf",
      role: "Sales",
    },
    {
      name: "F1_PO_Distributor.pdf",
      role: "Purchase",
    },
    {
      name: "Invoice_F1-9982.pdf",
      role: "Finance",
    },
  ]);

  const dealData = {
    uniqueId: "DEAL-0012",
    customerName: "TechNova Pvt Ltd",
    accountManager: "Rinku",
    description:
      "Enterprise network infrastructure implementation and software license renewal.",

    sales: {
      customerPoNumber: "PO-TXT-2026-89",
      poDate: "2026-04-15",
      poValue: "₹12,50,000",
      tax: "₹2,25,000 (18% GST)",
      warrantyValidity: "3 Years Comprehensive",
      otherBudgetEstimation: "₹50,000 Contingency",
      gstNumber: "07AAAAA1111A1Z1",
      paymentTerms: "30 Days Net from Delivery",
      emd: "₹25,000 (Refunded)",
      bankGuarantee: "BG-882719 - Active",
      contactDetails:
        "Anil Singh (Operations Head) • +91 9876543210 • anil@technova.com",
      deliveryDetails:
        "Warehouse Block C, Okhla Phase 3, New Delhi - 110020",
      licenseKey: "A9X7-L4K2-M9Q1-P0W3-Z8V5",
    },

    purchase: {
      f1PoNumber: "F1-PO-8872",
      f1PoDate: "2026-04-18",
      tp: "₹8,00,000",
      otherCredits: "₹15,000",
      creditsRemark: "Special quarter-end distributor rebate applied",
      f1PoValue: "₹8,15,000",
      distiName: "Ingram Micro India",
      distiInvoiceNumber: "IMG-INV-2026-991",
      distiInvoiceDate: "2026-04-22",
      distiInvoiceValueIncTax: "₹9,61,700",
      otherTransportExpense: "₹8,500 (BlueDart Air Freight)",
    },

    finance: {
      f1InvoiceNumber: "F1-INV-2026-042",
      f1InvoiceDate: "2026-04-25",
      totalValue: "₹14,75,000",
      customerAdvanceReceived: "₹4,00,000",
      customerBalance: "₹10,75,000",
      customerPartFinalPayment:
        "Part Payment Received (Next due on completion)",
      customerTds: "₹14,750 (1%)",
      chequeNumber: "CHQ-992817, CHQ-992818",
      chequeDate: "2026-05-10",
    },
  };

  const activities = [
    {
      type: "Payment",
      title: "Advance Payment of ₹4,00,000 Logged",
      time: "2 days ago",
      owner: "Finance Team",
    },
    {
      type: "Purchase",
      title: "Distributor Invoice uploaded against F1-PO-8872",
      time: "3 days ago",
      owner: "Akshay",
    },
    {
      type: "Sales",
      title: "Deal Form Submitted to Pipeline",
      time: "Apr 15, 2026",
      owner: "Rinku",
    },
  ];

  const addNote = () => {
    if (!newNote.trim()) return;

    setNotes([
      {
        user: "Current Admin",
        time: "Just now",
        content: newNote,
      },
      ...notes,
    ]);

    setNewNote("");
  };

  return (
    <div className="ml-[68px] pt-14 p-5 bg-[#f4f7fb] min-h-screen">

      {/* ================= HEADER ================= */}

      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5 mb-5">

        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-5">

          <div>

            <div className="flex items-center gap-3">

              <span className="px-3 py-1 rounded-md bg-blue-100 text-blue-700 text-[11px] font-semibold tracking-wide">
                {dealData.uniqueId}
              </span>

              <h2 className="text-xl font-semibold text-gray-800">
                {dealData.customerName}
              </h2>

            </div>

            <p className="mt-2 text-sm text-gray-500">
              Account Manager :
              <span className="ml-1 font-medium text-gray-700">
                {dealData.accountManager}
              </span>
            </p>

            <p className="mt-3 bg-gray-50 border border-gray-200 rounded-md px-4 py-3 text-sm text-gray-600">
              {dealData.description}
            </p>

          </div>

          <div className="flex items-center gap-3">

            <button className="flex items-center gap-2 rounded-md bg-[#2155A3] hover:bg-[#1d4b91] px-4 h-10 text-sm font-medium text-white transition">

              <Upload size={15} />

              Upload F1 PO

            </button>

            <button className="flex items-center gap-2 rounded-md bg-green-600 hover:bg-green-700 px-4 h-10 text-sm font-medium text-white transition">

              <DollarSign size={15} />

              Log Payment

            </button>

            <button className="h-10 w-10 rounded-md border border-gray-300 flex items-center justify-center hover:bg-gray-100">

              <Pencil size={16} />

            </button>

          </div>

        </div>

      </div>

      {/* ================= TABS ================= */}

      <div className="flex gap-2 border-b border-gray-200 mb-5">

        {[
          "All Fields",
          "Sales Context",
          "Purchase Ledger",
          "Finance Settlement",
        ].map((tab) => (

          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 h-11 text-sm font-medium transition border-b-2 ${
              activeTab === tab
                ? "border-[#2155A3] text-[#2155A3]"
                : "border-transparent text-gray-500 hover:text-[#2155A3]"
            }`}
          >
            {tab}
          </button>

        ))}

      </div>

      {/* ================= MAIN GRID ================= */}

      <div className="grid lg:grid-cols-[68%_32%] gap-5">

        {/* LEFT COLUMN */}

        <div className="space-y-5">
                    {(activeTab === "All Fields" ||
            activeTab === "Sales Context") && (
            <RoleCard
              title="Sales Department Metrics"
              icon={<Briefcase size={16} />}
              accentColor="border-t-[#2155A3]"
            >
              <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-5">

                <Field
                  label="Customer PO Number"
                  value={dealData.sales.customerPoNumber}
                />

                <Field
                  label="PO Date"
                  value={dealData.sales.poDate}
                />

                <Field
                  label="PO Value"
                  value={dealData.sales.poValue}
                />

                <Field
                  label="Tax Breakout"
                  value={dealData.sales.tax}
                />

                <Field
                  label="Warranty Validity"
                  value={dealData.sales.warrantyValidity}
                />

                <Field
                  label="Other Budget Estimation"
                  value={dealData.sales.otherBudgetEstimation}
                />

                <Field
                  label="GST Number"
                  value={dealData.sales.gstNumber}
                />

                <Field
                  label="Payment Terms"
                  value={dealData.sales.paymentTerms}
                />

                <Field
                  label="EMD Status"
                  value={dealData.sales.emd}
                />

                <Field
                  label="Bank Guarantee"
                  value={dealData.sales.bankGuarantee}
                />

              </div>

              <div className="mt-5 pt-5 border-t border-gray-200 space-y-4">

                <Field
                  label="Contact Details (POC)"
                  value={dealData.sales.contactDetails}
                />

                <Field
                  label="Delivery Address"
                  value={dealData.sales.deliveryDetails}
                />

                <div className="flex items-center justify-between rounded-md bg-gray-50 border border-gray-200 p-3">

                  <Field
                    label="License Key"
                    value={dealData.sales.licenseKey}
                    isMonospace
                  />

                  <span className="text-[11px] font-medium px-3 py-1 rounded bg-green-100 text-green-700">
                    Secured
                  </span>

                </div>

              </div>

            </RoleCard>
          )}

          {(activeTab === "All Fields" ||
            activeTab === "Purchase Ledger") && (

            <RoleCard
              title="Purchase & Supply Chain Records"
              icon={<ShoppingBag size={16} />}
              accentColor="border-t-orange-500"
            >

              <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-5">

                <Field
                  label="F1 PO Number"
                  value={dealData.purchase.f1PoNumber}
                />

                <Field
                  label="F1 PO Date"
                  value={dealData.purchase.f1PoDate}
                />

                <Field
                  label="Transfer Price"
                  value={dealData.purchase.tp}
                />

                <Field
                  label="F1 PO Value"
                  value={dealData.purchase.f1PoValue}
                />

                <Field
                  label="Distributor Name"
                  value={dealData.purchase.distiName}
                />

                <Field
                  label="Other Credits"
                  value={dealData.purchase.otherCredits}
                />

                <Field
                  label="Distributor Invoice Number"
                  value={dealData.purchase.distiInvoiceNumber}
                />

                <Field
                  label="Distributor Invoice Date"
                  value={dealData.purchase.distiInvoiceDate}
                />

                <Field
                  label="Invoice Value (Inc GST)"
                  value={dealData.purchase.distiInvoiceValueIncTax}
                />

              </div>

              <div className="grid sm:grid-cols-2 gap-5 border-t border-gray-200 mt-5 pt-5">

                <Field
                  label="Credit Remarks"
                  value={dealData.purchase.creditsRemark}
                />

                <Field
                  label="Transport Expense"
                  value={dealData.purchase.otherTransportExpense}
                />

              </div>

            </RoleCard>
          )}

          {(activeTab === "All Fields" ||
            activeTab === "Finance Settlement") && (

            <RoleCard
              title="Finance Ledger & Clearing Accounts"
              icon={<DollarSign size={16} />}
              accentColor="border-t-green-600"
            >

              <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-5">

                <Field
                  label="F1 Invoice Number"
                  value={dealData.finance.f1InvoiceNumber}
                />

                <Field
                  label="Invoice Date"
                  value={dealData.finance.f1InvoiceDate}
                />

                <Field
                  label="Total Order Value"
                  value={dealData.finance.totalValue}
                />

                <Field
                  label="Advance Received"
                  value={dealData.finance.customerAdvanceReceived}
                />

                <Field
                  label="Outstanding Balance"
                  value={dealData.finance.customerBalance}
                  className="text-red-600 font-semibold"
                />

                <Field
                  label="Customer TDS"
                  value={dealData.finance.customerTds}
                />

                <Field
                  label="Cheque Number"
                  value={dealData.finance.chequeNumber}
                />

                <Field
                  label="Cheque Date"
                  value={dealData.finance.chequeDate}
                />

              </div>

              <div className="border-t border-gray-200 mt-5 pt-5">

                <Field
                  label="Payment Status"
                  value={dealData.finance.customerPartFinalPayment}
                />

              </div>

            </RoleCard>
          )}

          <Card title="Activity Timeline">

            <div className="space-y-3">

              {activities.map((item, i) => (

                <div
                  key={i}
                  className="flex justify-between items-start border border-gray-200 rounded-md p-4 bg-gray-50"
                >

                  <div>

                    <p className="text-sm font-medium text-gray-800">
                      {item.title}
                    </p>

                    <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">

                      <Clock size={13} />

                      {item.time}

                    </p>

                  </div>

                  <span className="text-xs bg-white border border-gray-200 rounded px-2 py-1 text-gray-600">

                    {item.owner}

                  </span>

                </div>

              ))}

            </div>

          </Card>

        </div>

        {/* RIGHT COLUMN */}

        <div className="space-y-5">
                    <Card title="Internal Team Notes">

            <textarea
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Add cross-department notes..."
              className="w-full min-h-[90px] resize-none rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 placeholder:text-gray-400 focus:border-[#2155A3] focus:outline-none focus:ring-2 focus:ring-[#2155A3]/10 transition"
            />

            <button
              onClick={addNote}
              className="mt-3 w-full h-10 rounded-md bg-[#2155A3] hover:bg-[#1b4a91] text-white text-sm font-medium transition"
            >
              Post Note
            </button>

            <div className="mt-4 space-y-3 max-h-[250px] overflow-y-auto pr-1">

              {notes.map((note, index) => (

                <div
                  key={index}
                  className="rounded-md border border-gray-200 bg-gray-50 p-3"
                >

                  <div className="flex items-center justify-between">

                    <span className="text-xs font-medium text-gray-700">
                      {note.user}
                    </span>

                    <span className="text-[11px] text-gray-400">
                      {note.time}
                    </span>

                  </div>

                  <p className="mt-2 text-sm text-gray-600 leading-6">
                    {note.content}
                  </p>

                </div>

              ))}

            </div>

          </Card>

          <Card title="Role Compliance Attachments">

            <div className="rounded-md border-2 border-dashed border-gray-300 bg-gray-50 py-8 text-center hover:border-[#2155A3] hover:bg-blue-50/30 transition cursor-pointer">

              <Upload
                size={22}
                className="mx-auto text-gray-400"
              />

              <p className="mt-3 text-sm font-medium text-gray-700">
                Upload Documents
              </p>

              <p className="mt-1 text-xs text-gray-500">
                PDF, Excel, Images (Max 10 MB)
              </p>

            </div>

            <div className="mt-5 space-y-3">

              {files.map((file, index) => (

                <div
                  key={index}
                  className="flex items-center justify-between rounded-md border border-gray-200 p-3 hover:bg-gray-50 transition"
                >

                  <div className="flex items-center gap-3 overflow-hidden">

                    <FileText
                      size={18}
                      className="text-gray-500 flex-shrink-0"
                    />

                    <div>

                      <p className="truncate text-sm font-medium text-gray-700">
                        {file.name}
                      </p>

                      <p className="text-xs text-gray-500">
                        {file.role}
                      </p>

                    </div>

                  </div>

                  <button className="flex h-8 w-8 items-center justify-center rounded border border-gray-300 hover:bg-white">

                    <Download size={15} />

                  </button>

                </div>

              ))}

            </div>

          </Card>

          <Card title="Administrative Audit Trail">

            <div className="space-y-4">

              <div className="flex justify-between border-b border-gray-100 pb-2">

                <span className="text-sm text-gray-500">
                  Record Created By
                </span>

                <span className="text-sm font-medium text-gray-700">
                  Admin_System
                </span>

              </div>

              <div className="flex justify-between border-b border-gray-100 pb-2">

                <span className="text-sm text-gray-500">
                  Last Modified By
                </span>

                <span className="text-sm font-medium text-gray-700">
                  Rinku (Sales)
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-sm text-gray-500">
                  Created On
                </span>

                <span className="text-sm font-medium text-gray-700">
                  Apr 15, 2026 10:14 AM
                </span>

              </div>

            </div>

          </Card>

        </div>

      </div>
      </div>
    );
}
function Card({ title, children }) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <h3 className="text-sm font-semibold text-gray-800 tracking-wide">
          {title}
        </h3>
      </div>

      <div className="p-5">{children}</div>
    </div>
  );
}

function RoleCard({ title, icon, accentColor, children }) {
  return (
    <div
      className={`bg-white rounded-lg border border-gray-200 border-t-4 ${accentColor} shadow-sm`}
    >
      <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100">
        <div className="flex items-center justify-center h-8 w-8 rounded-md bg-gray-100 text-gray-700">
          {icon}
        </div>

        <h3 className="text-sm font-semibold text-gray-800">
          {title}
        </h3>
      </div>

      <div className="p-5">{children}</div>
    </div>
  );
}

function Field({
  label,
  value,
  className = "",
  isMonospace = false,
}) {
  return (
    <div className="flex flex-col gap-1">

      <label className="text-[11px] font-medium uppercase tracking-wide text-gray-500">
        {label}
      </label>

      <div
        className={`
          ${
            isMonospace
              ? "font-mono bg-gray-100 px-3 py-2 rounded-md"
              : ""
          }
          text-sm text-gray-800 leading-6
          ${className}
        `}
      >
        {value || "—"}
      </div>

    </div>
  );
}