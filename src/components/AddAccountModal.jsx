import { useState, useRef, useEffect } from "react";
import { X, Search } from "lucide-react";

/* ---------------- SECTIONS ---------------- */
const allSections = [
  "About",
  "Point Of Contacts",
  // "Billing Address",
  // "Shipping Address",
  // "Other Information",
];

const requiredSections = ["About"];

export default function AddAccountModal({ onClose }) {
  const [showRequired, setShowRequired] = useState(false);
  const [activeSection, setActiveSection] = useState("About");

  const [form, setForm] = useState({
    accountName: "",
    website: "",
    type: "",
    parentAccount: "",
    owner: "",
    contacts: [
  {
    name: "",
    email: "",
    contact: "",
    designation: ""
  }
],
    billingCity: "",
    billingState: "",
    billingCountry: "",
    shippingCity: "",
    shippingState: "",
    shippingCountry: "",
    description: "",
  });

  const sectionRefs = useRef({});

  const visibleSections = showRequired ? requiredSections : allSections;

  const isVisible = (section) =>
    !showRequired || requiredSections.includes(section);

  const scrollTo = (section) => {
    sectionRefs.current[section]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  /* ---------------- SCROLL SPY ---------------- */
  useEffect(() => {
    const handleScroll = () => {
      for (let sec of visibleSections) {
        const el = sectionRefs.current[sec];
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(sec);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [visibleSections]);

  useEffect(() => {
    if (showRequired) scrollTo("About");
  }, [showRequired]);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

const addContact = () => {
  updateField("contacts", [
    ...form.contacts,
    {
      name: "",
      email: "",
      contact: "",
      designation: "",
    },
  ]);
};
const updateContact = (index, field, value) => {
  const copy = [...form.contacts];
  copy[index][field] = value;
  updateField("contacts", copy);
};
const removeContact = (index) => {
  const copy = form.contacts.filter((_, i) => i !== index);
  updateField("contacts", copy);
};
  return (
    <div className="fixed inset-0 z-50 flex">

      {/* BACKDROP */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />

      {/* DRAWER */}
      <div className="relative bg-white w-full max-w-6xl h-full flex ml-auto shadow-xl">

        {/* SIDEBAR */}
        <div className="w-[220px] border-r p-4 flex flex-col">
          <div className="space-y-3">
            {visibleSections.map((sec) => (
              <div
                key={sec}
                onClick={() => scrollTo(sec)}
                className={`cursor-pointer text-sm px-2 py-1 border-l-2 ${
                  activeSection === sec
                    ? "text-blue-600 border-blue-600 font-medium"
                    : "text-gray-500 border-transparent"
                }`}
              >
                {sec}
              </div>
            ))}
          </div> 

          {/* SEARCH */}
          {/* <div className="mt-auto">
            <div className="relative mt-4">
              <Search className="w-4 h-4 absolute left-2 top-2.5 text-gray-400" />
              <input
                placeholder="Search Fields"
                className="w-full pl-7 pr-2 py-2 border rounded text-sm"
              />
            </div>
          </div> */}
        </div>

        {/* CONTENT */}
        <div className="flex-1 flex flex-col">

          {/* HEADER */}
          <div className="flex justify-between items-center px-6 py-4 border-b sticky top-0 bg-white z-10">
            <h2 className="text-blue-600 font-semibold text-lg">
              Add Customer
            </h2>

            <div className="flex items-center gap-4">
              {/* <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={showRequired}
                  onChange={() => setShowRequired(!showRequired)}
                />
                Show Required & Important Fields
              </label> */}

              <button onClick={onClose}>
                <X />
              </button>
            </div>
          </div>

          {/* FORM */}
          <div className="flex-1 overflow-auto px-6 py-4 space-y-10">

            {/* ABOUT */}
            {isVisible("About") && (
              <section ref={(el) => (sectionRefs.current["About"] = el)}>
                <h3 className="font-semibold mb-4">About</h3>

                <div className="grid grid-cols-2 gap-4">

                  <div className="col-span-2">
                    <label className="text-xs text-gray-500">
                      Customer Name *
                    </label>
                    <input
                     className="w-full border rounded px-3 py-2"
                      value={form.customerName}
                      onChange={(e) =>
                        updateField("customerName", e.target.value)
                      }
                    />
                  </div>

                   <textarea
                    placeholder="Address"
                    className="col-span-2 border rounded px-3 py-2"
                    onChange={(e) =>
                      updateField("address", e.target.value)
                    }
                  />

                  {/* <select
                    className="border rounded px-3 py-2"
                    onChange={(e) =>
                      updateField("type", e.target.value)
                    }
                  >
                    <option>Type</option>
                    <option>Customer</option>
                    <option>Partner</option>
                  </select> */}

                  <input
                    placeholder="City"
                    className="border rounded px-3 py-2"
                    onChange={(e) =>
                      updateField("city", e.target.value)
                    }
                  />

                  <input
                    placeholder="State"
                    className="border rounded px-3 py-2"
                    onChange={(e) =>
                      updateField("state", e.target.value)
                    }
                  />
                   <input
                    placeholder="Pincode"
                    className="border rounded px-3 py-2"
                    onChange={(e) =>
                      updateField("pincode", e.target.value)
                    }
                  />
                   <input
                    placeholder="CIN"
                    className="border rounded px-3 py-2"
                    onChange={(e) =>
                      updateField("cin", e.target.value)
                    }
                  />
                   <input
                    placeholder="GST"
                    className="border rounded px-3 py-2"
                    onChange={(e) =>
                      updateField("gst", e.target.value)
                    }
                  />

                  
                </div>
              </section>
            )}

            {/* GET IN TOUCH */}
          {isVisible("Point Of Contacts") && (
  <section
    ref={(el) => (sectionRefs.current["Point Of Contacts"] = el)}
    className="space-y-5"
  >
    <div className="flex items-center justify-between">
      <div>
        <h3 className="text-base font-semibold text-slate-900">
          Point Of Contacts
        </h3>
       
      </div>

      <button
        type="button"
        onClick={addContact}
        className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-100 transition"
      >
        + Add Contact
      </button>
    </div>

    <div className="space-y-4">
      {form.contacts.map((contact, index) => (
        <div
          key={index}
          className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
        >
          <div className="flex items-center justify-between mb-5">
            <h4 className="font-semibold text-slate-700">
              Contact {index + 1}
            </h4>

            {form.contacts.length > 1 && (
              <button
                type="button"
                onClick={() => removeContact(index)}
                className="text-red-600 hover:text-red-700 font-medium"
              >
                Remove
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

            {/* Name */}
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Name
              </label>

              <input
                type="text"
                placeholder="Enter Name"
                value={contact.name}
                onChange={(e) =>
                  updateContact(index, "name", e.target.value)
                }
                className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Email
              </label>

              <input
                type="email"
                placeholder="Enter Email"
                value={contact.email}
                onChange={(e) =>
                  updateContact(index, "email", e.target.value)
                }
                className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>

            {/* Contact */}
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Contact
              </label>

              <input
                type="text"
                placeholder="Enter Contact"
                value={contact.contact}
                onChange={(e) =>
                  updateContact(index, "contact", e.target.value)
                }
                className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>

            {/* Designation */}
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Designation
              </label>

              <input
                type="text"
                placeholder="Enter Designation"
                value={contact.designation}
                onChange={(e) =>
                  updateContact(index, "designation", e.target.value)
                }
                className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>

          </div>
        </div>
      ))}
    </div>
  </section>
)}
            {/* BILLING */}
            {/* {isVisible("Billing Address") && (
              <section ref={(el) => (sectionRefs.current["Billing Address"] = el)}>
                <h3 className="font-semibold mb-4">Billing Address</h3>

                <div className="grid grid-cols-2 gap-4">
                  <input placeholder="City" className="border px-3 py-2 rounded" />
                  <input placeholder="State" className="border px-3 py-2 rounded" />
                  <input placeholder="Country" className="border px-3 py-2 rounded" />
                </div>
              </section>
            )} */}

            {/* SHIPPING */}
            {/* {isVisible("Shipping Address") && (
              <section ref={(el) => (sectionRefs.current["Shipping Address"] = el)}>
                <h3 className="font-semibold mb-4">Shipping Address</h3>

                <div className="grid grid-cols-2 gap-4">
                  <input placeholder="City" className="border px-3 py-2 rounded" />
                  <input placeholder="State" className="border px-3 py-2 rounded" />
                  <input placeholder="Country" className="border px-3 py-2 rounded" />
                </div>
              </section>
            )} */}

            {/* OTHER */}
            {/* {isVisible("Other Information") && (
              <section ref={(el) => (sectionRefs.current["Other Information"] = el)}>
                <h3 className="font-semibold mb-4">Other Information</h3>

                <textarea className="w-full border rounded px-3 py-2 h-32" />
              </section>
            )} */}
          </div>

          {/* FOOTER */}
          <div className="border-t p-4 flex justify-end gap-3 sticky bottom-0 bg-white">
            <button onClick={onClose} className="px-4 py-2 border rounded">
              Cancel
            </button>

            <button
              className="px-4 py-2 bg-blue-600 text-white rounded"
              onClick={() => console.log(form)}
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}