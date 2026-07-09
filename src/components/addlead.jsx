import { useEffect, useRef, useState } from "react";
import { Paperclip, Plus, Upload, X } from "lucide-react";

const allSections = [
  "Professional",
  "Point of Contact",
  "General Information",
  "Requirement",
  "Attachments",
];

const customerOptions = [
  "ABC Technologies",
  "XYZ Pvt Ltd",
  "Infosys",
  "TCS",
];

const sourceOptions = ["Website", "Referral", "Campaign", "LinkedIn", "Walk-in", "Others"];
const levelOptions = ["Cold", "Warm", "Hot"];
const priorityOptions = ["Low", "Medium", "High"];
const statusOptions = ["New", "Contacted", "Qualified", "Won", "Lost"];

const createEmptyContact = () => ({
  name: "",
  email: "",
  mobileNumber: "",
  designation: "",
});

const inputClassName =
  "w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";
const labelClassName = "mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500";

function Field({ label, children }) {
  return (
    <label className="block">
      <span className={labelClassName}>{label}</span>
      {children}
    </label>
  );
}

export default function AddLeadModal({ onClose }) {
  const [activeSection, setActiveSection] = useState("Professional");
  const [isAddingCustomer, setIsAddingCustomer] = useState(false);
  const [isDraggingFiles, setIsDraggingFiles] = useState(false);
  const [form, setForm] = useState({
    customerName: "",
    newCustomerName: "",
    source: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    CIN: "",
    GSTIN: "",
    contacts: [createEmptyContact()],
    level: "",
    priority: "",
    status: "",
    statusremarks: "",
    requirementNotes: "",
    attachments: [],
  });

  const sectionRefs = useRef({});
  const contentRef = useRef(null);

  useEffect(() => {
    const container = contentRef.current;

    if (!container) {
      return undefined;
    }

    const handleScroll = () => {
      for (const section of allSections) {
        const element = sectionRefs.current[section];

        if (!element) {
          continue;
        }

        const top = element.offsetTop - container.offsetTop;
        const bottom = top + element.offsetHeight;
        const scrollPosition = container.scrollTop + 120;

        if (scrollPosition >= top && scrollPosition < bottom) {
          setActiveSection(section);
          break;
        }
      }
    };

    handleScroll();
    container.addEventListener("scroll", handleScroll);

    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const updateContact = (index, key, value) => {
    setForm((prev) => ({
      ...prev,
      contacts: prev.contacts.map((contact, contactIndex) =>
        contactIndex === index ? { ...contact, [key]: value } : contact
      ),
    }));
  };

  const addContact = () => {
    setForm((prev) => ({
      ...prev,
      contacts: [...prev.contacts, createEmptyContact()],
    }));
  };

  const removeContact = (index) => {
    setForm((prev) => ({
      ...prev,
      contacts: prev.contacts.filter((_, contactIndex) => contactIndex !== index),
    }));
  };

  const scrollTo = (section) => {
    sectionRefs.current[section]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const setCustomerMode = (shouldAddCustomer) => {
    setIsAddingCustomer(shouldAddCustomer);
    setForm((prev) => ({
      ...prev,
      customerName: shouldAddCustomer ? "" : prev.customerName,
      newCustomerName: shouldAddCustomer ? prev.newCustomerName : "",
    }));
  };

  const handleFiles = (fileList) => {
    const files = Array.from(fileList ?? []);

    if (!files.length) {
      return;
    }

    setForm((prev) => ({
      ...prev,
      attachments: [...prev.attachments, ...files],
    }));
  };

  const removeAttachment = (index) => {
    setForm((prev) => ({
      ...prev,
      attachments: prev.attachments.filter((_, fileIndex) => fileIndex !== index),
    }));
  };

  const handleSubmit = () => {
    const payload = {
      ...form,
      customerName: isAddingCustomer ? form.newCustomerName : form.customerName,
    };

    console.log(payload);
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-slate-950/40" onClick={onClose}></div>

      <div className="relative ml-auto flex h-full w-full max-w-6xl bg-white shadow-2xl">
        <aside className="hidden w-[220px] border-r border-slate-200 bg-slate-50 p-4 lg:block">
          <div className="space-y-2">
            {allSections.map((section) => (
              <button
                key={section}
                type="button"
                onClick={() => scrollTo(section)}
                className={`w-full border-l-2 px-3 py-2 text-left text-sm transition ${
                  activeSection === section
                    ? "border-blue-600 bg-blue-50 font-semibold text-blue-700"
                    : "border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700"
                }`}
              >
                {section}
              </button>
            ))}
          </div>
        </aside>

        <div className="flex flex-1 flex-col">
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
            <div>
              <h2 className="text-lg font-semibold text-blue-700">Add Opportunity</h2>
              <p className="text-sm text-slate-500">Capture customer details, contacts, and requirements.</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X size={20} />
            </button>
          </div>

          <div ref={contentRef} className="flex-1 space-y-10 overflow-auto px-6 py-6">
            <section ref={(element) => (sectionRefs.current.Professional = element)} className="space-y-5">
              <div>
                <h3 className="text-base font-semibold text-slate-900">Professional</h3>
                {/* <p className="text-sm text-slate-500">Choose an existing customer or create a new one for this lead.</p> */}
              </div>

              {/* <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setCustomerMode(false)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                    !isAddingCustomer
                      ? "border-blue-600 bg-blue-50 text-blue-700"
                      : "border-slate-200 text-slate-600 hover:border-slate-300"
                  }`}
                >
                  Select Existing Customer
                </button>

                <button
                  type="button"
                  onClick={() => setCustomerMode(true)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                    isAddingCustomer
                      ? "border-blue-600 bg-blue-50 text-blue-700"
                      : "border-slate-200 text-slate-600 hover:border-slate-300"
                  }`}
                >
                  Add New Customer
                </button>
              </div> */}

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Field label="Customer Name">
                  {isAddingCustomer ? (
                    <div className="space-y-2">
                      <input
                        className={inputClassName}
                        placeholder="Enter customer name"
                        value={form.newCustomerName}
                        onChange={(event) => updateField("newCustomerName", event.target.value)}
                      />

                      <button
                        type="button"
                        onClick={() => setCustomerMode(false)}
                        className="text-sm font-medium text-blue-700 transition hover:text-blue-800"
                      >
                        Choose Existing Customer
                      </button>
                    </div>
                  ) : (
                    <select
                      className={inputClassName}
                      value={form.customerName}
                      onChange={(event) => {
                        if (event.target.value === "__add_new__") {
                          setCustomerMode(true);
                          return;
                        }

                        setCustomerMode(false);
                        updateField("customerName", event.target.value);
                      }}
                    >
                      <option value="__add_new__">Add New Customer+</option>
                      <option value="">Select customer</option>
                      {customerOptions.map((customer) => (
                        <option key={customer} value={customer}>
                          {customer}
                        </option>
                      ))}
                    </select>
                  )}
                </Field>

                <Field label="Source">
                  <select
                    className={inputClassName}
                    value={form.source}
                    onChange={(event) => updateField("source", event.target.value)}
                  >
                    <option value="">Select source</option>
                    {sourceOptions.map((source) => (
                      <option key={source} value={source}>
                        {source}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Address">
                  <input
                    className={inputClassName}
                    placeholder="Street, area, landmark"
                    value={form.address}
                    onChange={(event) => updateField("address", event.target.value)}
                  />
                </Field>

                <Field label="City">
                  <input
                    className={inputClassName}
                    placeholder="Enter city"
                    value={form.city}
                    onChange={(event) => updateField("city", event.target.value)}
                  />
                </Field>

                <Field label="State">
                  <input
                    className={inputClassName}
                    placeholder="Enter state"
                    value={form.state}
                    onChange={(event) => updateField("state", event.target.value)}
                  />
                </Field>

                <Field label="Pincode">
                  <input
                    className={inputClassName}
                    placeholder="Enter pincode"
                    value={form.pincode}
                    onChange={(event) => updateField("pincode", event.target.value)}
                  />
                </Field>
                <Field label="CIN">
                  <input
                    className={inputClassName}
                    placeholder="Enter CIN"
                    value={form.cin}
                    onChange={(event) => updateField("cin", event.target.value)}
                  />
                </Field>
                <Field label="GSTIN">
                  <input
                    className={inputClassName}
                    placeholder="Enter GSTIN"
                    value={form.gstin}
                    onChange={(event) => updateField("gstin", event.target.value)}
                  />
                </Field>

              </div>
            </section>

            <section ref={(element) => (sectionRefs.current["Point of Contact"] = element)} className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-semibold text-slate-900">Point of Contact</h3>
                  <p className="text-sm text-slate-500">Add one or more customer contacts for this lead.</p>
                </div>

                <button
                  type="button"
                  onClick={addContact}
                  className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-100"
                >
                  <Plus size={16} />
                  Add Contact
                </button>
              </div>

              <div className="space-y-4">
                {form.contacts.map((contact, index) => (
                  <div key={index} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <h4 className="text-sm font-semibold text-slate-700">Contact {index + 1}</h4>

                      {form.contacts.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeContact(index)}
                          className="text-sm font-medium text-rose-600 transition hover:text-rose-700"
                        >
                          Remove
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <Field label="Name">
                        <input
                          className={inputClassName}
                          placeholder="Contact name"
                          value={contact.name}
                          onChange={(event) => updateContact(index, "name", event.target.value)}
                        />
                      </Field>

                      <Field label="Email">
                        <input
                          className={inputClassName}
                          type="email"
                          placeholder="name@company.com"
                          value={contact.email}
                          onChange={(event) => updateContact(index, "email", event.target.value)}
                        />
                      </Field>

                      <Field label="Mobile Number">
                        <input
                          className={inputClassName}
                          placeholder="Enter mobile number"
                          value={contact.mobileNumber}
                          onChange={(event) => updateContact(index, "mobileNumber", event.target.value)}
                        />
                      </Field>

                      <Field label="Designation">
                        <input
                          className={inputClassName}
                          placeholder="Enter designation"
                          value={contact.designation}
                          onChange={(event) => updateContact(index, "designation", event.target.value)}
                        />
                      </Field>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section ref={(element) => (sectionRefs.current["General Information"] = element)} className="space-y-5">
              <div>
                <h3 className="text-base font-semibold text-slate-900">General Information</h3>
                <p className="text-sm text-slate-500">Set how this lead should be categorized and prioritized.</p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <Field label="Level">
                  <select
                    className={inputClassName}
                    value={form.level}
                    onChange={(event) => updateField("level", event.target.value)}
                  >
                    <option value="">Select level</option>
                    {levelOptions.map((level) => (
                      <option key={level} value={level}>
                        {level}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Priority">
                  <select
                    className={inputClassName}
                    value={form.priority}
                    onChange={(event) => updateField("priority", event.target.value)}
                  >
                    <option value="">Select priority</option>
                    {priorityOptions.map((priority) => (
                      <option key={priority} value={priority}>
                        {priority}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Status">
                  <select
                    className={inputClassName}
                    value={form.status}
                    onChange={(event) => updateField("status", event.target.value)}
                  >
                    <option value="">Select status</option>
                    {statusOptions.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="status-remarks">
  <input
    className={inputClassName}
    style={{ width: '800px' }} // Or use a fixed width like style={{ width: '400px' }}
    placeholder="Enter status-remarks"
    value={form.statusremarks}
    onChange={(event) => updateField("statusremarks", event.target.value)}
  />
</Field>
              </div>
            </section>
            

            <section ref={(element) => (sectionRefs.current.Requirement = element)} className="space-y-5">
              <div>
                <h3 className="text-base font-semibold text-slate-900">Requirement</h3>
                <p className="text-sm text-slate-500">Capture requirement details and any supporting notes.</p>
              </div>

              <Field label="Notes">
                <textarea
                  className={`${inputClassName} min-h-36 resize-y`}
                  placeholder="Describe the requirement, scope, timeline, or any extra notes"
                  value={form.requirementNotes}
                  onChange={(event) => updateField("requirementNotes", event.target.value)}
                />
              </Field>
            </section>
            <div className="space-y-6"></div>

            <section ref={(element) => (sectionRefs.current.Attachments = element)} className="space-y-5">
              <div>
                <h3 className="text-base font-semibold text-slate-900">Attachments</h3>
                <p className="text-sm text-slate-500">Upload files directly or drag and drop them into the area below.</p>
              </div>

              <label
                className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition ${
                  isDraggingFiles
                    ? "border-blue-500 bg-blue-50"
                    : "border-slate-300 bg-slate-50 hover:border-blue-400 hover:bg-blue-50/60"
                }`}
                onDragOver={(event) => {
                  event.preventDefault();
                  setIsDraggingFiles(true);
                }}
                onDragLeave={() => setIsDraggingFiles(false)}
                onDrop={(event) => {
                  event.preventDefault();
                  setIsDraggingFiles(false);
                  handleFiles(event.dataTransfer.files);
                }}
              >
                <input
                  type="file"
                  multiple
                  className="hidden"
                  onChange={(event) => handleFiles(event.target.files)}
                />

                <div className="mb-4 rounded-full bg-blue-100 p-3 text-blue-700">
                  <Upload size={22} />
                </div>

                <p className="text-sm font-semibold text-slate-800">Upload Files</p>
                <p className="mt-2 text-sm text-slate-500">or Drag &amp; Drop Files</p>
                <p className="mt-3 text-xs text-slate-400">Supports PDF, DOC, JPG, PNG and similar files.</p>
              </label>

              {form.attachments.length > 0 && (
                <div className="space-y-2">
                  {form.attachments.map((file, index) => (
                    <div
                      key={`${file.name}-${index}`}
                      className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3"
                    >
                      <div className="flex items-center gap-3 overflow-hidden">
                        <Paperclip size={16} className="shrink-0 text-slate-400" />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-slate-700">{file.name}</p>
                          <p className="text-xs text-slate-400">
                            {(file.size / 1024).toFixed(1)} KB
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeAttachment(index)}
                        className="text-sm font-medium text-rose-600 transition hover:text-rose-700"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
          <div className="space-y-6"></div>

          <div className="sticky bottom-0 flex justify-end gap-3 border-t border-slate-200 bg-white p-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleSubmit}
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
