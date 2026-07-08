import { useState } from "react";
import { X } from "lucide-react";

export default function AddDealSalesDrawer({ isOpen, onClose, onAddCustomer }) {
  const [form, setForm] = useState({
    uniqueId: "",
    accountManager: "",
    customerName: "",
    customerPONumber: "",
    poDate: "",
    poValue: "",
    tax: "",
    warrantyValidity: "",
    otherBudgetEstimation: "",
    gstNumber: "",
    paymentTerms: "",
    uploadPO: null,
    emd: "",
    bankGuarantee: "",
    contactDetails: "",
    deliveryDetails: "",
    description: "",
    licenseKey: "",
  });

  const [customers] = useState([
    "ABC Technologies",
    "XYZ Pvt Ltd",
    "Infosys",
    "TCS",
  ]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const fields = [
    ["Unique ID", "uniqueId", "text"],
    ["Account Manager", "accountManager", "text"],
    ["Customer Name", "customerName", "customer"],
    ["Customer PO Number", "customerPONumber", "text"],
    ["PO Date", "poDate", "date"],
    ["PO Value", "poValue", "text"],
    ["Tax", "tax", "text"],
    ["Warranty Validity", "warrantyValidity", "date"],
    ["Other Budget Estimation", "otherBudgetEstimation", "text"],
    ["GST Number", "gstNumber", "text"],
    ["Payment Terms", "paymentTerms", "text"],
    ["Upload PO", "uploadPO", "file"],
    ["EMD", "emd", "text"],
    ["Bank Guarantee", "bankGuarantee", "text"],
    ["Contact Details", "contactDetails", "text"],
    ["Delivery Details", "deliveryDetails", "text"],
    ["Description", "description", "text"],
    ["License Key", "licenseKey", "text"],
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

  <div
    className="absolute inset-0"
    onClick={onClose}
  ></div>

  <div className="relative w-[75%] max-w-6xl h-[90vh] bg-white rounded-xl shadow-2xl flex flex-col">
        <div className="flex justify-between items-center border-b px-6 py-4">
          <h2 className="text-lg font-semibold">Add Deal</h2>
          <button onClick={onClose}><X /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <h3 className="font-semibold mb-5">Customer Information</h3>

          <div className="grid grid-cols-2 gap-4">
            {fields.map(([label, name, type]) => (
              <div key={name}>
                <label className="block text-xs text-gray-500 mb-1">{label}</label>

                {type === "customer" ? (
                  <select
                    name={name}
                    value={form.customerName}
                    onChange={(e) => {
                      if (e.target.value === "__add__") {
                        if (onAddCustomer) {
                          onAddCustomer();
                        } else {
                          alert("Open Add Customer form here.");
                        }
                        return;
                      }
                      handleChange(e);
                    }}
                    className="w-full border rounded px-3 py-2 text-sm"
                  >
                    <option value="">Select Customer</option>

                    {customers.map((customer) => (
                      <option key={customer} value={customer}>
                        {customer}
                      </option>
                    ))}

                    <option value="__add__">➕ Add Customer</option>
                  </select>
                ) : (
                  <input
                    type={type}
                    name={name}
                    value={type !== "file" ? form[name] : undefined}
                    onChange={handleChange}
                    className="w-full border rounded px-3 py-2 text-sm"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="border-t px-6 py-3 flex justify-end gap-3 bg-white rounded-b-xl">
          <button onClick={onClose} className="border rounded px-4 py-2">
            Cancel
          </button>
          <button className="bg-blue-600 text-white rounded px-4 py-2">
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
