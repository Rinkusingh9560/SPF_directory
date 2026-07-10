import { useState, useRef, useEffect } from "react";
import {
  Phone,
  MapPin,
  Mail,
  Upload,
  X,
  UserPlus,
  Briefcase,
  Trash2,
  FileText
} from "lucide-react";
import { useParams } from "react-router-dom"; // 1. Import useParams
import axios from "axios"; // Ensure axios is installed
import { useNavigate } from "react-router-dom"; // For navigation after deletion

// Custom local API instance configuration block
const API = axios.create({
  baseURL: "http://127.0.0.1:5000/api/customer",
  withCredentials: true,
});

// Interceptor to inject JWT token automatically from local storage
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default function AccountDetails() { // Pass dynamic target ID as prop
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [newNote, setNewNote] = useState("");
  const fileInputRef = useRef(null);
  const { id } = useParams(); // 2. Extract the ID directly from the URL route path
  const custId = parseInt(id, 10) || 1;
  const navigate = useNavigate(); // For redirecting after deletion

  const [accountData, setAccountData] = useState({
    cust_id: "",
    cust_name: "",
    cust_address: "",
    cust_city: "",
    cust_state: "",
    cust_pincode: "",
    cust_cin: "",
    cust_gst: "",
    cust_account_manager_id: "", 
    cust_last_updated_by: "",
    cust_last_updated: "",
    cust_admin_approval: 1,
    account_manager: "",
    last_updated_by_name: ""
  });

  const [contacts, setContacts] = useState([]);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    designation: "",
  });

  const [files, setFiles] = useState(["proposal.pdf", "pricing.xlsx"]);
  const [notes, setNotes] = useState(["Need follow-up regarding annual subscription."]);

  // FETCH CUSTOMER DATA FROM ENDPOINT
  useEffect(() => {
    const fetchCustomerProfile = async () => {
      try {
        setLoading(true);
        const response = await API.get(`/${custId}`);
        if (response.data.success) {
          const fetched = response.data.data;
          setAccountData(fetched);
          // Assuming your view returns contacts array or parse fallbacks
          setContacts(fetched.contacts || []); 
        }
      } catch (err) {
        console.error("Error reading database record profile:", err);
        alert(err.response?.data?.message || "Could not retrieve account details profile.");
      } finally {
        setLoading(false);
      }
    };

    if (custId) fetchCustomerProfile();
  }, [custId]);

  // SAVE CHANGES (PUT API CALLED HERE)
  const saveProfileChanges = async () => {
    try {
      const payload = {
        cust_name: accountData.cust_name,
        cust_address: accountData.cust_address,
        cust_city: accountData.cust_city,
        cust_state: accountData.cust_state,
        cust_pincode: accountData.cust_pincode,
        cust_cin: accountData.cust_cin,
        cust_gst: accountData.cust_gst,
        cust_account_manager_id: accountData.cust_account_manager_id,
        cust_admin_approval: accountData.cust_admin_approval,
        contacts: contacts // Pass current updated contacts list matching your schema
      };

      const res = await API.put(`/edit/${custId}`, payload);
      if (res.data.success) {
        setIsEditing(false);
        alert("Customer architecture modifications saved successfully.");
      }
    } catch (err) {
      console.error("Error processing update request:", err);
      alert(err.response?.data?.message || "Failed to commit changes to database.");
    }
  };

  // DELETE ACCOUNT
  const handleDeleteAccount = async () => {
    if (!window.confirm("Are you sure you want to permanently delete this account configuration profile?")) return;
    try {
      const res = await API.delete(`/delete/${custId}`);
      if (res.data.success) {
        // alert("Record cleanly removed from database records.");
        navigate('/customers');
        // Redirect logic here (e.g., window.location.href = '/customers')
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete account mapping record.");
    }
  };

  const addNote = () => {
    if (!newNote.trim()) return;
    setNotes([newNote, ...notes]);
    setNewNote("");
  };

  const handleAccountChange = (field, value) => {
    setAccountData((prev) => ({ ...prev, [field]: value }));
  };

  const addContact = (e) => {
    e.preventDefault();
    if (!contactForm.name) {
      alert("Name is a required tracking property.");
      return;
    }
    setContacts([...contacts, contactForm]);
    setContactForm({ name: "", email: "", phone: "", designation: "" });
  };

  const removeContact = (indexToRemove) => {
    setContacts(contacts.filter((_, idx) => idx !== indexToRemove));
  };

  const handleTriggerUpload = () => fileInputRef.current?.click();

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    if (selectedFiles.length === 0) return;
    const newFileNames = selectedFiles.map((file) => file.name);
    setFiles((prev) => [...prev, ...newFileNames]);
    e.target.value = "";
  };

  const removeFile = (indexToRemove) => {
    setFiles(files.filter((_, idx) => idx !== indexToRemove));
  };

  if (loading) {
    return (
      <div className="ml-[50px] pt-16 p-6 flex justify-center items-center min-h-screen text-slate-500 font-bold">
        Synchronizing with master system database metrics...
      </div>
    );
  }

  return (
    <div className="ml-[50px] pt-16 p-6 bg-[#F1F5F9] min-h-screen text-slate-800 antialiased">
      
      {/* ACCOUNT DETAILS TOP METRIC HEADER */}
      <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs px-6 py-5 flex justify-between items-center mb-5">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xl border border-blue-100">
            {accountData.cust_name?.charAt(0).toUpperCase() || "A"}
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Account Profile</p>
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
              {accountData.cust_name || "Untitled Workspace"}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => {
              if (isEditing) {
                saveProfileChanges();
              } else {
                setIsEditing(true);
              }
            }}
            className={`px-5 py-2.5 rounded-lg text-sm font-bold border transition shadow-xs ${
              isEditing 
                ? "bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700" 
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
            }`}
          >
            {isEditing ? "Save Changes" : "Edit Details"}
          </button>
          <button 
            onClick={handleDeleteAccount}
            className="px-5 py-2.5 border border-red-200 rounded-lg bg-red-50 text-red-600 font-bold text-sm hover:text-white hover:bg-red-600 hover:border-red-600 transition shadow-xs"
          >
            Delete Account
          </button>
        </div>
      </div>

      {/* CORE CONTROL PROFILE COLUMN GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-[42%_29%_29%] gap-3 max-w-full items-start">
        
        {/* COLUMN 1: ACCOUNT INFRASTRUCTURE INFO */}
        <div className="space-y-4">
          <Card title="About & Structural Details">
            <EditableRow
              label="Customer Name"
              value={accountData.cust_name}
              isEditing={isEditing}
              onChange={(v) => handleAccountChange("cust_name", v)}
            />
            <EditableRow
              label="CIN Number"
              value={accountData.cust_cin}
              isEditing={isEditing}
              onChange={(v) => handleAccountChange("cust_cin", v)}
            />
            <EditableRow
              label="GST Number"
              value={accountData.cust_gst}
              isEditing={isEditing}
              onChange={(v) => handleAccountChange("cust_gst", v)}
            />
            <EditableRow
              label="Account Manager ID"
              value={accountData.cust_account_manager_id}
              isEditing={isEditing}
              onChange={(v) => handleAccountChange("cust_account_manager_id", v)}
            />
            <EditableRow
              label="Admin Approval Status"
              value={accountData.cust_admin_approval}
              isEditing={isEditing}
              onChange={(v) => handleAccountChange("cust_admin_approval", v)}
            />
            <EditableRow
              label="Address"
              value={accountData.cust_address}
              isEditing={isEditing}
              icon={<MapPin size={15} className="text-slate-400" />}
              onChange={(v) => handleAccountChange("cust_address", v)}
            />
            <EditableRow
              label="City"
              value={accountData.cust_city}
              isEditing={isEditing}
              icon={<MapPin size={15} className="text-slate-400" />}
              onChange={(v) => handleAccountChange("cust_city", v)}
            />
            <EditableRow
              label="State"
              value={accountData.cust_state}
              isEditing={isEditing}
              icon={<MapPin size={15} className="text-slate-400" />}
              onChange={(v) => handleAccountChange("cust_state", v)}
            />
            <EditableRow
              label="Pincode"
              value={accountData.cust_pincode}
              isEditing={isEditing}
              icon={<MapPin size={15} className="text-slate-400" />}
              onChange={(v) => handleAccountChange("cust_pincode", v)}
            />
          </Card>

          <Card title="Audit Logging Logs">
            <div className="space-y-4 text-sm text-slate-600">
              <div>
                <p className="font-bold text-slate-400 text-xs uppercase tracking-wider">Assigned Account Manager Name</p>
                <p className="text-base font-bold text-slate-800 mt-1">{accountData.account_manager || "Unassigned"}</p>
              </div>
              <div className="border-t border-slate-100 pt-3">
                <p className="font-bold text-slate-400 text-xs uppercase tracking-wider">Last Database Modification By</p>
                <p className="text-base font-bold text-slate-800 mt-1">{accountData.last_updated_by_name || "System"}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* COLUMN 2: POINT OF CONTACT DATA SYSTEM */}
        <div className="space-y-4">
          <Card title={`Points of Contacts (${contacts.length})`}>
            <form onSubmit={addContact} className="bg-slate-50/80 border border-slate-200/60 rounded-xl p-4 mb-4 space-y-3">
              <p className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                <UserPlus size={15} className="text-blue-600" /> New Point Person
              </p>
              <div className="grid grid-cols-1 gap-2">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800"
                />
                <input
                  type="text"
                  placeholder="Designation / Role"
                  value={contactForm.designation}
                  onChange={(e) => setContactForm({ ...contactForm, designation: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800"
                />
                <input
                  type="text"
                  placeholder="Direct Contact No"
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800"
                />
              </div>
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg text-sm transition">
                Add Contact Record
              </button>
            </form>

            <div className="space-y-2.5 max-h-[480px] overflow-y-auto">
              {contacts.map((contact, idx) => (
                <div key={idx} className="relative group border border-slate-200 bg-white rounded-xl p-4 hover:shadow-xs transition">
                  <button 
                    onClick={() => removeContact(idx)}
                    className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-md transition"
                  >
                    <Trash2 size={15} />
                  </button>
                  <p className="font-bold text-base text-slate-800">{contact.name || contact.poc_name}</p>
                  <div className="mt-2.5 space-y-1.5 text-sm text-slate-500">
                    <p className="flex items-center gap-2 text-slate-700 font-semibold">
                      <Briefcase size={14} className="text-slate-400" /> {contact.designation || contact.poc_designation || "N/A"}
                    </p>
                    <p className="flex items-center gap-2 font-medium">
                      <Mail size={14} className="text-slate-400" /> {contact.email || contact.poc_email || "N/A"}
                    </p>
                    {(contact.phone || contact.poc_contact) && (
                      <p className="flex items-center gap-2 font-medium">
                        <Phone size={14} className="text-slate-400" /> {contact.phone || contact.poc_contact}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* COLUMN 3: DEEP STORAGE FILES & ANNOTATION NOTES */}
        <div className="space-y-4">
          <Card title="Shared Workspace Documents">
            <input type="file" multiple ref={fileInputRef} onChange={handleFileChange} className="hidden" />
            <div onClick={handleTriggerUpload} className="border-2 border-dashed border-slate-200 rounded-xl p-5 text-center bg-slate-50/50 hover:bg-slate-100/50 hover:border-slate-300 cursor-pointer transition select-none">
              <Upload size={20} className="mx-auto text-slate-400 mb-2" />
              <span className="text-blue-600 text-sm font-bold hover:underline">Upload New File</span>
              <p className="text-xs text-slate-400 mt-0.5">Click area bounds to browse system</p>
            </div>
            <div className="mt-4 space-y-2">
              {files.map((file, fileIdx) => (
                <div key={fileIdx} className="flex items-center justify-between border border-slate-100 bg-white rounded-xl px-4 py-3 text-sm hover:bg-slate-50 group transition">
                  <span className="font-semibold text-slate-700 flex items-center gap-2 truncate pr-2">
                    <FileText size={15} className="text-slate-400 shrink-0" /> {file}
                  </span>
                  <button onClick={() => removeFile(fileIdx)} className="text-slate-400 hover:text-slate-700 transition shrink-0">
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Internal Account Operational Notes">
            <div className="space-y-2.5">
              <textarea rows={3} value={newNote} onChange={(e) => setNewNote(e.target.value)} placeholder="Type and append internal workspace notes..." className="w-full border border-slate-200 rounded-lg p-3 text-sm text-slate-800 focus:outline-none resize-none" />
              <button onClick={addNote} className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-lg text-sm transition">
                Save Memo Note
              </button>
            </div>
            <div className="space-y-2 mt-4 max-h-[220px] overflow-y-auto pr-1">
              {notes.map((note, i) => (
                <div key={i} className="bg-amber-50/40 border border-amber-100/70 rounded-xl p-3.5 text-sm text-slate-700 font-semibold">
                  {note}
                </div>
              ))}
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-5">
      {title && (
        <h3 className="font-bold text-xs text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-50 pb-2.5">
          {title}
        </h3>
      )}
      {children}
    </div>
  );
}

function EditableRow({ label, value, onChange, icon, isEditing }) {
  return (
    <div className="flex justify-between items-center border-b border-slate-100/70 py-3.5 last:border-none gap-4">
      <div className="flex items-center gap-2 text-sm font-bold text-slate-500 whitespace-nowrap">
        {icon}
        {label}
      </div>
      <div className="flex-1 flex justify-end">
        {isEditing ? (
          <input
            type="text"
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
            className="text-sm border border-slate-200 rounded-md px-3 py-1.5 text-right bg-white w-full max-w-[240px] text-slate-800 font-bold focus:outline-none"
          />
        ) : (
          <span className="text-sm font-bold text-slate-800 break-all text-right">
            {value || "—"}
          </span>
        )}
      </div>
    </div>
  );
}