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
  X, Ban, RotateCcw,FileEdit
} from "lucide-react";
import AddDealFinanceDrawer from "./AddDealFinance";
import AddDealPurchaseDrawer from "./AddDealPurchase";

export default function DealDetails() {

    const [openPurchaseModal, setPurchaseModal] = useState(false);
      const [openFinanceModal, setFinanceModal] = useState(false);



  /*******************************
   * Logged In User
   *******************************/
  // This should eventually come from Login Context / Redux / JWT
  // sales | purchase | finance | admin

  const currentRole = "sales";

  /*******************************
   * Role Permissions
   *******************************/
  const permissions = {
  sales: {
    sales: {
      view: true,
      edit: true,
    },
    purchase: {
      view: false,
      edit: false,
    },
    finance: {
      view: false,
      edit: false,
    },
  },

  purchase: {
    sales: {
      view: true,
      edit: false,
    },
    purchase: {
      view: true,
      edit: true,
    },
    finance: {
      view: false,
      edit: false,
    },
  },

  finance: {
    sales: {
      view: true,
      edit: false,
    },
    purchase: {
      view: true,
      edit: false,
    },
    finance: {
      view: true,
      edit: true,
    },
  },

    admin: {
      sales: {
        view: true,
        edit: true,
      },
      purchase: {
        view: true,
        edit: true,
      },
      finance: {
        view: true,
        edit: true,
      },
    },
  };

  const access = permissions[currentRole];

  /*******************************
   * Tabs
   *******************************/
  const [activeTab, setActiveTab] = useState("All Fields");

  const [newNote, setNewNote] = useState("");

  /*******************************
   * Notes
   *******************************/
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

  /*******************************
   * Attachments
   *******************************/
  const [files] = useState([
    {
      name: "Customer_PO.pdf",
      role: "Sales",
    },
    {
      name: "Distributor_PO.pdf",
      role: "Purchase",
    },
    {
      name: "Invoice.pdf",
      role: "Finance",
    },
  ]);

  /*******************************
   * Deal Data
   *******************************/
  const [dealData, setDealData] = useState({
    uniqueId: "DEAL-0012",
    customerName: "TechNova Pvt Ltd",
    accountManager: "Rinku",

    description:
      "Enterprise network infrastructure implementation and software license renewal.",

    sales: {
      customerPoNumber: "PO-TXT-2026-89",
      poDate: "2026-04-15",
      poValue: "₹12,50,000",
      tax: "₹2,25,000",
      warrantyValidity: "3 Years",
      otherBudgetEstimation: "₹50,000",
      gstNumber: "07AAAAA1111A1Z1",
      paymentTerms: "30 Days",
      emd: "₹25,000",
      bankGuarantee: "BG-882719",
      contactDetails:
        "Anil Singh • +91 9876543210 • anil@technova.com",
      deliveryDetails:
        "Warehouse Block C, Okhla Phase 3, New Delhi",
      licenseKey: "A9X7-L4K2-M9Q1-P0W3",
    },

    purchase: {
      f1PoNumber: "F1-PO-8872",
      f1PoDate: "2026-04-18",
      tp: "₹8,00,000",
      otherCredits: "₹15,000",
      creditsRemark: "Quarter End Discount",
      f1PoValue: "₹8,15,000",
      distiName: "Ingram Micro India",
      distiInvoiceNumber: "IMG-991",
      distiInvoiceDate: "2026-04-22",
      distiInvoiceValueIncTax: "₹9,61,700",
      otherTransportExpense: "₹8,500",
    },

    finance: {
      f1InvoiceNumber: "F1-INV-2026-042",
      f1InvoiceDate: "2026-04-25",
      totalValue: "₹14,75,000",
      customerAdvanceReceived: "₹4,00,000",
      customerBalance: "₹10,75,000",
      customerPartFinalPayment:
        "Part Payment Received",
      customerTds: "₹14,750",
      chequeNumber: "CHQ-992817",
      chequeDate: "2026-05-10",
    },
  });

  /*******************************
   * Timeline
   *******************************/
  const activities = [
    {
      title: "Advance Payment Logged",
      owner: "Finance",
      time: "2 Days Ago",
    },
    {
      title: "Distributor Invoice Uploaded",
      owner: "Purchase",
      time: "3 Days Ago",
    },
    {
      title: "Deal Created",
      owner: "Sales",
      time: "15 Apr 2026",
    },
  ];

  /*******************************
   * Update Field
   *******************************/
  const updateField = (
    section,
    field,
    value
  ) => {
    setDealData((prev) => ({
      ...prev,

      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  /*******************************
   * Notes
   *******************************/
  const addNote = () => {
    if (!newNote.trim()) return;

    setNotes([
      {
        user: "Current User",
        time: "Just Now",
        content: newNote,
      },
      ...notes,
    ]);

    setNewNote("");
  };
        {/* Tabs */}

const tabs = [
  {
    label: "All Fields",
    visible: true,
  },
  {
    label: "Sales Context",
    visible: access.sales.view,
  },
  {
    label: "Purchase Ledger",
    visible: access.purchase.view,
  },
  {
    label: "Finance Settlement",
    visible: access.finance.view,
  },
];

  return (
    <div className="ml-[68px] pt-16 p-6 bg-[#F4F7FB] min-h-screen">

      {/* HEADER */}

      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 mb-6 flex justify-between items-start">
                {/* LEFT SIDE */}
        <div>
          <div className="flex items-center gap-3">

            <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-md">
              {dealData.uniqueId}
            </span>

            <h1 className="text-2xl font-semibold text-gray-800">
              {dealData.customerName}
            </h1>

          </div>

          <p className="mt-2 text-sm text-gray-500">
            Account Manager :
            <span className="font-medium text-gray-700 ml-1">
              {dealData.accountManager}
            </span>
          </p>

          {/* <p className="mt-3 text-sm text-gray-600 bg-gray-50 border rounded-md p-3 max-w-3xl">
            {dealData.description}
          </p> */}

        </div>

        {/* RIGHT SIDE */}

        <div className="flex items-center gap-3">

          {access.sales.edit && (
            <button 
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium">

            <Ban size={15} />
              Cancel Deal

            </button>
          )}
          {access.sales.edit && (
            <button 
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium">

              <FileEdit size={15} />

              Ammend

            </button>
          )}

          {access.purchase.edit && (
            <button 
            onClick={() => setPurchaseModal(true)} 
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium">

              <Upload size={15} />

              Upload F1 PO or Take Action

            </button>
          )}

          {access.finance.edit && (
            <button 
            onClick={() => setFinanceModal(true)} 
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium">

              <DollarSign size={15} />

              Log Payment

            </button>
             
          )}
          <AddDealFinanceDrawer
                  isOpen={openFinanceModal}
                  onClose={() => setFinanceModal(false)}
                />

          {openFinanceModal && (
                        <AddDealFinanceDrawer onClose={() => setFinanceModal(false)} />
                      )}

          <AddDealPurchaseDrawer
                  isOpen={openPurchaseModal}
                  onClose={() => setPurchaseModal(false)}
                />

          {openPurchaseModal && (
                        <AddDealPurchaseDrawer onClose={() => setPurchaseModal(false)} />
                      )}


        </div>

      </div>

      {/* Tabs */}



<div className="flex border-b border-gray-200 mb-6">
  

  {tabs
    .filter((tab) => tab.visible)
    .map((tab) => (

      <button
        key={tab.label}
        onClick={() => setActiveTab(tab.label)}
        className={`px-5 py-3 text-sm font-medium transition
          ${
            activeTab === tab.label
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-500 hover:text-gray-800"
          }`}
      >
        {tab.label}
      </button>

    ))}

</div>

      <div className="grid lg:grid-cols-[68%_32%] gap-6">

        {/* LEFT COLUMN */}

        <div className="space-y-6">

          {/* SALES CARD */}

          {access.sales.view &&
            (activeTab === "All Fields" ||
              activeTab === "Sales Context") && (

              <RoleCard
                title="Sales Department Metrics"
                icon={<Briefcase size={18} />}
                accentColor="border-t-blue-600"
              >

                <div className="grid md:grid-cols-3 gap-5">

                  <Field
                    label="Customer PO Number"
                    value={dealData.sales.customerPoNumber}
                    editable={access.sales.edit}
                    onChange={(v) =>
                      updateField(
                        "sales",
                        "customerPoNumber",
                        v
                      )
                    }
                  />

                  <Field
                    label="PO Date"
                    value={dealData.sales.poDate}
                    editable={access.sales.edit}
                    onChange={(v) =>
                      updateField(
                        "sales",
                        "poDate",
                        v
                      )
                    }
                  />

                  <Field
                    label="PO Value"
                    value={dealData.sales.poValue}
                    editable={access.sales.edit}
                    onChange={(v) =>
                      updateField(
                        "sales",
                        "poValue",
                        v
                      )
                    }
                  />

                  <Field
                    label="Tax"
                    value={dealData.sales.tax}
                    editable={access.sales.edit}
                    onChange={(v) =>
                      updateField(
                        "sales",
                        "tax",
                        v
                      )
                    }
                  />

                  <Field
                    label="Warranty"
                    value={dealData.sales.warrantyValidity}
                    editable={access.sales.edit}
                    onChange={(v) =>
                      updateField(
                        "sales",
                        "warrantyValidity",
                        v
                      )
                    }
                  />
          
                  <Field
                    label="Other Budget"
                    value={
                      dealData.sales.otherBudgetEstimation
                    }
                    editable={access.sales.edit}
                    onChange={(v) =>
                      updateField(
                        "sales",
                        "otherBudgetEstimation",
                        v
                      )
                    }
                  />

                  <Field
                    label="GST Number"
                    value={dealData.sales.gstNumber}
                    editable={access.sales.edit}
                    onChange={(v) =>
                      updateField(
                        "sales",
                        "gstNumber",
                        v
                      )
                    }
                  />
                  <Field
                    label="Payment Terms"
                    value={dealData.sales.paymentTerms}
                    editable={access.sales.edit}
                    onChange={(v) =>
                      updateField(
                        "sales",
                        "paymentTerms",
                        v
                      )
                    }
                  />

                  <Field
                    label="EMD Status"
                    value={dealData.sales.emd}
                    editable={access.sales.edit}
                    onChange={(v) =>
                      updateField(
                        "sales",
                        "emd",
                        v
                      )
                    }
                  />

                  <Field
                    label="Bank Guarantee"
                    value={dealData.sales.bankGuarantee}
                    editable={access.sales.edit}
                    onChange={(v) =>
                      updateField(
                        "sales",
                        "bankGuarantee",
                        v
                      )
                    }
                  />
                  <Field
                    label="Status"
                    value={dealData.sales.emd}
                    editable={access.sales.edit}
                    onChange={(v) =>
                      updateField(
                        "sales",
                        "emd",
                        v
                      )
                    }
                  />

                  <Field
                    label="Payment Received"
                    value={dealData.sales.emd}
                    editable={access.sales.edit}
                    onChange={(v) =>
                      updateField(
                        "sales",
                        "emd",
                        v
                      )
                    }
                  />

                </div>

                <div className="mt-6 border-t pt-5 space-y-4">

                  <Field
                    label="Contact Details"
                    value={dealData.sales.contactDetails}
                    editable={access.sales.edit}
                    onChange={(v) =>
                      updateField(
                        "sales",
                        "contactDetails",
                        v
                      )
                    }
                  />

                  <Field
                    label="Delivery Address"
                    value={dealData.sales.deliveryDetails}
                    editable={access.sales.edit}
                    onChange={(v) =>
                      updateField(
                        "sales",
                        "deliveryDetails",
                        v
                      )
                    }
                  />

                  <Field
                    label="License Key"
                    value={dealData.sales.licenseKey}
                    editable={access.sales.edit}
                    monospace
                    onChange={(v) =>
                      updateField(
                        "sales",
                        "licenseKey",
                        v
                      )
                    }
                  />

                </div>

              </RoleCard>

            )}

          {/* PURCHASE CARD */}

          {access.purchase.view &&
            (activeTab === "All Fields" ||
              activeTab === "Purchase Ledger") && (

              <RoleCard
                title="Purchase & Supply Chain Records"
                icon={<ShoppingBag size={18} />}
                accentColor="border-t-amber-500"
              >

                <div className="grid md:grid-cols-3 gap-5">

                  <Field
                    label="F1 PO Number"
                    value={dealData.purchase.f1PoNumber}
                    editable={access.purchase.edit}
                    onChange={(v) =>
                      updateField(
                        "purchase",
                        "f1PoNumber",
                        v
                      )
                    }
                  />

                  <Field
                    label="F1 PO Date"
                    value={dealData.purchase.f1PoDate}
                    editable={access.purchase.edit}
                    onChange={(v) =>
                      updateField(
                        "purchase",
                        "f1PoDate",
                        v
                      )
                    }
                  />

                  <Field
                    label="Transfer Price"
                    value={dealData.purchase.tp}
                    editable={access.purchase.edit}
                    onChange={(v) =>
                      updateField(
                        "purchase",
                        "tp",
                        v
                      )
                    }
                  />

                  <Field
                    label="F1 PO Value"
                    value={dealData.purchase.f1PoValue}
                    editable={access.purchase.edit}
                    onChange={(v) =>
                      updateField(
                        "purchase",
                        "f1PoValue",
                        v
                      )
                    }
                  />

                  <Field
                    label="Distributor Name"
                    value={dealData.purchase.distiName}
                    editable={access.purchase.edit}
                    onChange={(v) =>
                      updateField(
                        "purchase",
                        "distiName",
                        v
                      )
                    }
                  />

                  <Field
                    label="Other Credits"
                    value={dealData.purchase.otherCredits}
                    editable={access.purchase.edit}
                    onChange={(v) =>
                      updateField(
                        "purchase",
                        "otherCredits",
                        v
                      )
                    }
                  />

                  <Field
                    label="Distributor Invoice Number"
                    value={dealData.purchase.distiInvoiceNumber}
                    editable={access.purchase.edit}
                    onChange={(v) =>
                      updateField(
                        "purchase",
                        "distiInvoiceNumber",
                        v
                      )
                    }
                  />

                  <Field
                    label="Distributor Invoice Date"
                    value={dealData.purchase.distiInvoiceDate}
                    editable={access.purchase.edit}
                    onChange={(v) =>
                      updateField(
                        "purchase",
                        "distiInvoiceDate",
                        v
                      )
                    }
                  />

                  <Field
                    label="Invoice Value (Inc. Tax)"
                    value={
                      dealData.purchase.distiInvoiceValueIncTax
                    }
                    editable={access.purchase.edit}
                    onChange={(v) =>
                      updateField(
                        "purchase",
                        "distiInvoiceValueIncTax",
                        v
                      )
                    }
                  />
                                    <Field
                    label="Credits Remark"
                    value={dealData.purchase.creditsRemark}
                    editable={access.purchase.edit}
                    onChange={(v) =>
                      updateField(
                        "purchase",
                        "creditsRemark",
                        v
                      )
                    }
                  />

                  <Field
                    label="Transport Expense"
                    value={dealData.purchase.otherTransportExpense}
                    editable={access.purchase.edit}
                    onChange={(v) =>
                      updateField(
                        "purchase",
                        "otherTransportExpense",
                        v
                      )
                    }
                  />

                </div>

              </RoleCard>

            )}

          {/* FINANCE CARD */}

          {access.finance.view &&
            (activeTab === "All Fields" ||
              activeTab === "Finance Settlement") && (

              <RoleCard
                title="Finance Ledger & Clearing Accounts"
                icon={<DollarSign size={18} />}
                accentColor="border-t-green-600"
              >

                <div className="grid md:grid-cols-3 gap-5">

                  <Field
                    label="F1 Invoice Number"
                    value={dealData.finance.f1InvoiceNumber}
                    editable={access.finance.edit}
                    onChange={(v) =>
                      updateField(
                        "finance",
                        "f1InvoiceNumber",
                        v
                      )
                    }
                  />

                  <Field
                    label="F1 Invoice Date"
                    value={dealData.finance.f1InvoiceDate}
                    editable={access.finance.edit}
                    onChange={(v) =>
                      updateField(
                        "finance",
                        "f1InvoiceDate",
                        v
                      )
                    }
                  />

                  <Field
                    label="Total Order Value"
                    value={dealData.finance.totalValue}
                    editable={access.finance.edit}
                    onChange={(v) =>
                      updateField(
                        "finance",
                        "totalValue",
                        v
                      )
                    }
                  />

                  <Field
                    label="Advance Received"
                    value={dealData.finance.customerAdvanceReceived}
                    editable={access.finance.edit}
                    onChange={(v) =>
                      updateField(
                        "finance",
                        "customerAdvanceReceived",
                        v
                      )
                    }
                  />

                  <Field
                    label="Outstanding Balance"
                    value={dealData.finance.customerBalance}
                    // editable={access.finance.edit}
                    className="text-red-600 font-semibold"
                    onChange={(v) =>
                      updateField(
                        "finance",
                        "customerBalance",
                        v
                      )
                    }
                  />

                  <Field
                    label="Customer TDS"
                    value={dealData.finance.customerTds}
                    editable={access.finance.edit}
                    onChange={(v) =>
                      updateField(
                        "finance",
                        "customerTds",
                        v
                      )
                    }
                  />

                  <Field
                    label="Cheque Number"
                    value={dealData.finance.chequeNumber}
                    editable={access.finance.edit}
                    onChange={(v) =>
                      updateField(
                        "finance",
                        "chequeNumber",
                        v
                      )
                    }
                  />

                  <Field
                    label="Cheque Date"
                    value={dealData.finance.chequeDate}
                    editable={access.finance.edit}
                    onChange={(v) =>
                      updateField(
                        "finance",
                        "chequeDate",
                        v
                      )
                    }
                  />

                </div>

                <div className="mt-6 border-t pt-5">

                  <Field
                    label="Payment Status"
                    value={dealData.finance.customerPartFinalPayment}
                    editable={access.finance.edit}
                    onChange={(v) =>
                      updateField(
                        "finance",
                        "customerPartFinalPayment",
                        v
                      )
                    }
                  />

                </div>

              </RoleCard>

            )}

          {/* ACTIVITY TIMELINE */}

          <Card title="Activity Timeline">

            <div className="space-y-3">

              

              {activities.map((activity, index) => (

                <div
                  key={index}
                  className="border border-gray-200 rounded-lg p-4 flex justify-between items-start hover:bg-gray-50 transition"
                >

                  <div>

                    <div className="font-medium text-sm text-gray-800">
                      {activity.title}
                    </div>

                    <div className="text-xs text-gray-500 flex items-center gap-1 mt-1">

                      <Clock size={13} />

                      {activity.time}

                    </div>

                  </div>

                  <span className="text-xs bg-gray-100 px-2 py-1 rounded-md">

                    {activity.owner}

                  </span>

                </div>

              ))}

            </div>

          </Card>

        </div>

        {/* RIGHT COLUMN */}

        <div className="space-y-6">

          <Card title="Customer Details">
            <div className="border rounded-lg p-3 hover:bg-gray-50 cursor-pointer">
              <p className="font-medium text-blue-600">F1 Infotech pvt ltd</p>
              <p className="text-xs text-gray-500">Name: Rinku Singh</p>
              <p className="text-xs text-gray-500">Email: rinku@email.com</p>
              <p className="text-xs text-gray-500">Phone: +91 9650394795</p>
            </div>
            {/* <button className="w-full mt-3 border-t pt-3 text-sm text-blue-600">
              View All
            </button> */}
          </Card>

          {/* NOTES */}

          <Card title="Internal Team Notes">

            <textarea
              value={newNote}
              onChange={(e) =>
                setNewNote(e.target.value)
              }
              placeholder="Write a note..."
              className="w-full border border-gray-300 rounded-md p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={4}
            />

            <button
              onClick={addNote}
              className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md text-sm font-medium transition"
            >
              Post Note
            </button>

            <div className="mt-4 space-y-3 max-h-64 overflow-auto">
                            {notes.map((note, index) => (

                <div
                  key={index}
                  className="border border-gray-200 rounded-lg p-3 bg-gray-50"
                >

                  <div className="flex justify-between items-center">

                    <span className="text-xs font-semibold text-gray-700">
                      {note.user}
                    </span>

                    <span className="text-[11px] text-gray-500">
                      {note.time}
                    </span>

                  </div>

                  <p className="mt-2 text-sm text-gray-600">
                    {note.content}
                  </p>

                </div>

              ))}

            </div>

          </Card>

          

          {/* ATTACHMENTS */}

          <Card title="Role Compliance Attachments">

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition">

              <Upload
                size={24}
                className="mx-auto text-gray-400"
              />

              <p className="mt-3 text-sm font-medium text-gray-700">
                Upload Documents
              </p>

              <p className="text-xs text-gray-500 mt-1">
                PDF, XLSX, DOC, Images
              </p>

            </div>

            <div className="mt-5 space-y-3">

              {files.map((file, index) => (

                <div
                  key={index}
                  className="border rounded-lg p-3 flex justify-between items-center hover:bg-gray-50 transition"
                >

                  <div className="flex items-center gap-3">

                    <FileText
                      size={18}
                      className="text-gray-500"
                    />

                    <div>

                      <div className="text-sm font-medium">
                        {file.name}
                      </div>

                      <div className="text-xs text-gray-500">
                        {file.role}
                      </div>

                    </div>

                  </div>

                  <button>

                    <Download
                      size={18}
                      className="text-blue-600"
                    />

                  </button>

                </div>

              ))}

            </div>

          </Card>

          {/* AUDIT */}

          <Card title="Administrative Audit Trail">

            <div className="space-y-4">

              <div className="flex justify-between">

                <span className="text-gray-500 text-sm">
                  Created By
                </span>

                <span className="font-medium">
                  Admin System
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-gray-500 text-sm">
                  Last Modified
                </span>

                <span className="font-medium">
                  Rinku (Sales)
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-gray-500 text-sm">
                  Created On
                </span>

                <span className="font-medium">
                  Apr 15, 2026
                </span>

              </div>

            </div>

          </Card>

        </div>

      </div>

    </div>

  );

}

/* ---------------- CARD ---------------- */

function Card({
  title,
  children,
}) {

  return (

    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">

      <h3 className="text-sm font-semibold text-gray-700 mb-4">

        {title}

      </h3>

      {children}

    </div>

  );

}

/* ---------------- ROLE CARD ---------------- */

function RoleCard({
  title,
  icon,
  accentColor,
  children,
}) {

  return (

    <div
      className={`bg-white border border-gray-200 rounded-lg shadow-sm border-t-4 ${accentColor}`}
    >

      <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">

        {icon}

        <h3 className="font-semibold text-gray-800">

          {title}

        </h3>

      </div>

      <div className="p-5">

        {children}

      </div>

    </div>

  );

}

/* ---------------- FIELD ---------------- */

function Field({
  label,
  value,
  editable = false,
  onChange,
  monospace = false,
  className = "",
}) {

  return (

    <div className="flex flex-col gap-1">

      <label className="text-xs font-medium text-gray-500">

        {label}

      </label>

      {editable ? (

        <input
          value={value}
          onChange={(e) =>
            onChange(e.target.value)
          }
          className={`border rounded-md px-3 py-2 text-sm border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none ${
            monospace ? "font-mono" : ""
          } ${className}`}
        />

      ) : (

        <div
          className={`border rounded-md px-3 py-2 bg-gray-50 text-sm text-gray-700 ${
            monospace ? "font-mono" : ""
          } ${className}`}
        >
          {value || "—"}
        </div>

      )}

    </div>

  );

}