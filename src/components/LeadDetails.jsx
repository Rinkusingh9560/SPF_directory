import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronDown,
  Upload,
  Download,
  Trash2,
  X,
  Briefcase,
} from "lucide-react";

const stages = ["New", "Contacted", "Nurturing", "Qualified", "Converted"];

const initialLeadData = {
  leadId: "LEAD-0012",
  customerName: "TechNova Pvt Ltd",
  source: "Website",
  address: "Warehouse Block C, Okhla Phase 3",
  city: "New Delhi",
  state: "Delhi",
  pincode: "110020",
  cin: "L12345DL2021PLC123456",
  gst: "07AAAAA1111A1Z1",
  priority: "High",
  level: "Hot",
  status: "closed",
  statusRemark: "Customer requested revised commercials before final review.",
  createdAt: "Apr 20, 2026",
  owner: "Rinku",
  contact: {
    name: "Rahul Sharma",
    email: "rahul@technova.com",
    contact: "+91 9876543210",
    designation: "Procurement Head",
  },
};

const initialNotes = [
  {
    user: "Rinku",
    time: "Today, 11:30 AM",
    content: "Client requested pricing sheet.",
  },
  {
    user: "Akshay",
    time: "Yesterday, 2:20 PM",
    content: "Shared the proposal with updated scope.",
  },
];

const initialFiles = ["proposal.pdf", "pricing.xlsx", "requirement-notes.docx"];

const initialActivities = [
  {
    type: "Call",
    title: "Follow-up Call",
    time: "Today, 4:00 PM",
    owner: "Rinku",
  },
  {
    type: "Email",
    title: "Proposal Sent",
    time: "Yesterday, 2:20 PM",
    owner: "Akshay",
  },
  {
    type: "Meeting",
    title: "Requirement Discussion",
    time: "2 days ago",
    owner: "Rinku",
  },
];

//const timelineFilters = ["All", "Calls", "Emails", "Meetings", "Tasks"];

export default function LeadDetail() {
  const navigate = useNavigate();

  const [leadData, setLeadData] = useState(initialLeadData);
  const [isEditable, setIsEditable] = useState(false);
  const [currentStage, setCurrentStage] = useState(
    stages.indexOf(initialLeadData.status) >= 0
      ? stages.indexOf(initialLeadData.status)
      : 1
  );
  //const [selectedTimelineFilter, setSelectedTimelineFilter] = useState("All");
  const [notes, setNotes] = useState(initialNotes);
  const [newNote, setNewNote] = useState("");
  const [files, setFiles] = useState(initialFiles);
  const [showConvertModal, setShowConvertModal] = useState(false);
  const [showActivityInput, setShowActivityInput] = useState(false);
  const [newActivity, setNewActivity] = useState("");
  const [activities, setActivities] = useState(initialActivities);

  const isRaiseOpfEnabled = leadData.status === "closed";

  const updateStage = (index) => {
    setCurrentStage(index);
  };

  const updateLeadField = (key, value) => {
    setLeadData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const updateContactField = (key, value) => {
    setLeadData((prev) => ({
      ...prev,
      contact: {
        ...prev.contact,
        [key]: value,
      },
    }));
  };

  const handleSave = () => {
    const shouldSave = window.confirm("Are you sure you want to save the changes?");

    if (!shouldSave) {
      return;
    }

    setIsEditable(false);
  };

  const handleRaiseOpf = () => {
    if (!isRaiseOpfEnabled) {
      return;
    }

    navigate("/raise-opf");
  };

  const addNote = () => {
    if (!newNote.trim()) {
      return;
    }

    setNotes([
      {
        user: "Rinku",
        time: "Just now",
        content: newNote,
      },
      ...notes,
    ]);

    setNewNote("");
  };

  const uploadFile = () => {
    setFiles([...files, `document-${files.length + 1}.pdf`]);
  };

  const addActivity = () => {
    if (!newActivity.trim()) {
      return;
    }

    setActivities([
      {
        type: "Task",
        title: newActivity,
        time: "Just now",
        owner: leadData.owner,
      },
      ...activities,
    ]);

    setNewActivity("");
    setShowActivityInput(false);
  };

  const convertLead = () => {
    alert("Lead Converted Successfully");
    setShowConvertModal(false);
  };
   //FILTERING ACTIVITIES BASED ON SELECTED TIMELINE FILTER
  // const filteredActivities = activities.filter((item) => {
  //   if (selectedTimelineFilter === "All") {
  //     return true;
  //   }

  //   return `${item.type}s` === selectedTimelineFilter;
  // });

  return (
    <div className="ml-[60px] min-h-screen bg-[#F1F5F9] p-6 pt-16">
      <div className="mb-5 rounded-lg border bg-white p-4 shadow-sm">
        <div className="flex flex-wrap gap-2">
          {stages.map((stage, index) => (
            <button
              key={stage}
              onClick={() => updateStage(index)}
              className={`rounded-md px-4 py-2 text-sm font-medium ${
                index < currentStage
                  ? "bg-green-500 text-white"
                  : index === currentStage
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              {stage}
            </button>
          ))}

          <button className="ml-auto rounded-md bg-blue-600 px-4 py-2 text-sm text-white">
            Mark Status as Complete
          </button>
        </div>
      </div>

      <div className="mb-5 flex items-center justify-between rounded-lg border bg-white p-5 shadow-sm">
        <div>
          <h1 className="text-xl font-semibold">{leadData.customerName}</h1>
          <p className="text-sm text-gray-500">
            {leadData.leadId} • {leadData.source}
          </p>
          <p className="text-sm text-gray-500">Owner: {leadData.owner}</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsEditable(true)}
            className="rounded-md border px-3 py-2 text-sm"
          >
            Edit
          </button>

          <button
            type="button"
            onClick={handleRaiseOpf}
            disabled={!isRaiseOpfEnabled}
            className={`rounded-md border px-4 py-2 text-sm font-medium transition ${
              isRaiseOpfEnabled
                ? "border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700"
                : "cursor-not-allowed border-slate-300 bg-slate-100 text-slate-400"
            }`}
          >
            Raise OPF
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[68%_32%]">
        <div>
          <RoleCard
            title="Lead Details"
            icon={<Briefcase size={18} />}
            accentColor="border-t-blue-600"
          >
            <div className="space-y-8">
              <div>
                <div className="mb-4 border-b border-gray-100 pb-3">
                  <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
                    Lead Table
                  </h4>
                </div>

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  <EditableField
                    label="Lead ID"
                    value={leadData.leadId}
                    editable={isEditable}
                    onChange={(value) => updateLeadField("leadId", value)}
                    monospace
                  />
                  <EditableField
                    label="Customer Name"
                    value={leadData.customerName}
                    editable={isEditable}
                    onChange={(value) => updateLeadField("customerName", value)}
                  />
                  <EditableField
                    label="Source"
                    value={leadData.source}
                    editable={isEditable}
                    onChange={(value) => updateLeadField("source", value)}
                  />
                  <EditableField
                    label="Address"
                    value={leadData.address}
                    editable={isEditable}
                    onChange={(value) => updateLeadField("address", value)}
                    className="md:col-span-2 lg:col-span-3"
                  />
                  <EditableField
                    label="City"
                    value={leadData.city}
                    editable={isEditable}
                    onChange={(value) => updateLeadField("city", value)}
                  />
                  <EditableField
                    label="State"
                    value={leadData.state}
                    editable={isEditable}
                    onChange={(value) => updateLeadField("state", value)}
                  />
                  <EditableField
                    label="Pincode"
                    value={leadData.pincode}
                    editable={isEditable}
                    onChange={(value) => updateLeadField("pincode", value)}
                  />
                  <EditableField
                    label="CIN"
                    value={leadData.cin}
                    editable={isEditable}
                    onChange={(value) => updateLeadField("cin", value)}
                    monospace
                  />
                  <EditableField
                    label="GST"
                    value={leadData.gst}
                    editable={isEditable}
                    onChange={(value) => updateLeadField("gst", value)}
                    monospace
                  />
                  <EditableField
                    label="Priority"
                    value={leadData.priority}
                    editable={isEditable}
                    onChange={(value) => updateLeadField("priority", value)}
                  />
                  <EditableField
                    label="Level"
                    value={leadData.level}
                    editable={isEditable}
                    onChange={(value) => updateLeadField("level", value)}
                  />
                  <EditableField
                    label="Status"
                    value={leadData.status}
                    editable={isEditable}
                    onChange={(value) => updateLeadField("status", value)}
                  />
                  <EditableField
                    label="Status Remark"
                    value={leadData.statusRemark}
                    editable={isEditable}
                    onChange={(value) => updateLeadField("statusRemark", value)}
                    className="md:col-span-2 lg:col-span-2"
                  />
                  <EditableField
                    label="Created At"
                    value={leadData.createdAt}
                    editable={isEditable}
                    onChange={(value) => updateLeadField("createdAt", value)}
                  />
                </div>
              </div>

              <div>
                <div className="mb-4 border-b border-gray-100 pb-3">
                  <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
                    Point Of Contact
                  </h4>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <EditableField
                    label="Name"
                    value={leadData.contact.name}
                    editable={isEditable}
                    onChange={(value) => updateContactField("name", value)}
                  />
                  <EditableField
                    label="Email"
                    value={leadData.contact.email}
                    editable={isEditable}
                    onChange={(value) => updateContactField("email", value)}
                  />
                  <EditableField
                    label="Contact"
                    value={leadData.contact.contact}
                    editable={isEditable}
                    onChange={(value) => updateContactField("contact", value)}
                  />
                  <EditableField
                    label="Designation"
                    value={leadData.contact.designation}
                    editable={isEditable}
                    onChange={(value) => updateContactField("designation", value)}
                  />
                </div>
              </div>


              

              {isEditable && (
                <div className="flex justify-end border-t border-gray-100 pt-5">
                  <button
                    type="button"
                    onClick={handleSave}
                    className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                  >
                    Save
                  </button>
                </div>
              )}
            </div>



            
          </RoleCard>
            <div className="mt-5 rounded-lg border bg-white p-4 shadow-sm">
        <div className="flex justify-between">
          <h3 className="font-medium">Audit Trail</h3>
          <ChevronDown size={16} />
        </div>

        <div className="mt-3 space-y-2 text-sm text-gray-600">
          <p>Created By: Admin</p>
          <p>Updated By: Rinku</p>
          <p>Created Date: Apr 20, 2026</p>
          <p>Last Modified: Today</p>
        </div>
      </div>
        </div>


        

        <div className="space-y-4">
          <Card
            title="Activity Timeline"
            action={
              <button
                onClick={() => {
                  if (!showActivityInput) {
                    setShowActivityInput(true);
                    return;
                  }

                  addActivity();
                }}
                className="rounded-md bg-blue-600 px-3 py-2 text-xs font-medium text-white hover:bg-blue-700"
              >
                {showActivityInput ? "Add Activity" : "+ Add Activity"}
              </button>
            }
          >
            {/* Timeline filters disabled */}
            {/* <div className="mb-4 flex flex-wrap gap-2">
              {timelineFilters.map((item) => (
                <button
                  key={item}
                  onClick={() => setSelectedTimelineFilter(item)}
                  className={`rounded-full px-3 py-1 text-xs ${
                    selectedTimelineFilter === item
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div> */}

            {showActivityInput && (
              <div className="mb-4">
                <textarea
                  value={newActivity}
                  onChange={(event) => setNewActivity(event.target.value)}
                  placeholder="Enter activity..."
                  className="w-full rounded-md border p-3 text-sm"
                />
              </div>
            )}

            {activities.map((item, index) => (
              <div
                key={`${item.title}-${index}`}
                className="flex justify-between rounded border-b px-2 py-3 hover:bg-gray-50"
              >
                <div>
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-gray-500">{item.time}</p>
                </div>

                <span className="text-xs text-gray-400">{item.owner}</span>
              </div>
            ))}
          </Card>

          <Card title="Notes">
            <textarea
              value={newNote}
              onChange={(event) => setNewNote(event.target.value)}
              placeholder="Add internal notes..."
              className="w-full rounded-md border p-3 text-sm"
            />

            <button
              onClick={addNote}
              className="mt-3 rounded-md bg-blue-600 px-4 py-2 text-sm text-white"
            >
              Add Working Notes
            </button>

            <div className="mt-4 space-y-3">
              {notes.map((note, index) => (
                <div key={index} className="rounded-md border p-3">
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{note.user}</span>
                    <span>{note.time}</span>
                  </div>
                  <p className="mt-1 text-sm">{note.content}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Files">
            <div className="rounded-md border-2 border-dashed p-4 text-center text-sm text-gray-500">
              Drag & Drop files here
            </div>

            <div className="mt-3 flex gap-2">
              <button
                onClick={uploadFile}
                className="rounded-md border px-3 py-2 text-sm"
              >
                <Upload size={14} className="mr-1 inline" />
                Upload
              </button>
            </div>

            <div className="mt-4 space-y-2">
              {files.map((file, index) => (
                <div
                  key={`${file}-${index}`}
                  className="flex items-center justify-between rounded-md border p-2"
                >
                  <span className="text-sm">{file}</span>
                  <div className="flex gap-2">
                    <Download size={14} className="cursor-pointer" />
                    <Trash2 size={14} className="cursor-pointer" />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

    

      {showConvertModal && (
        <Modal onClose={() => setShowConvertModal(false)} title="Convert Lead">
          <input
            placeholder="Account Name"
            className="mb-3 w-full rounded-md border p-2"
          />
          <input
            placeholder="Contact Name"
            className="mb-3 w-full rounded-md border p-2"
          />
          <input
            placeholder="Deal Name"
            className="w-full rounded-md border p-2"
          />

          <div className="mt-4 flex justify-end gap-2">
            <button
              onClick={() => setShowConvertModal(false)}
              className="rounded-md border px-4 py-2"
            >
              Cancel
            </button>
            <button
              onClick={convertLead}
              className="rounded-md bg-blue-600 px-4 py-2 text-white"
            >
              Convert Now
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

function RoleCard({ title, icon, accentColor, children }) {
  return (
    <div
      className={`rounded-lg border border-gray-200 border-t-4 bg-white shadow-sm ${accentColor}`}
    >
      <div className="flex items-center gap-2 border-b border-gray-100 px-5 py-4">
        {icon}
        <h3 className="font-semibold text-gray-800">{title}</h3>
      </div>

      <div className="p-5">{children}</div>
    </div>
  );
}

function EditableField({
  label,
  value,
  editable,
  onChange,
  monospace = false,
  className = "",
}) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label className="text-xs font-medium text-gray-500">{label}</label>
      {editable ? (
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={`rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 ${
            monospace ? "font-mono" : ""
          }`}
        />
      ) : (
        <div
          className={`rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-700 ${
            monospace ? "font-mono" : ""
          }`}
        >
          {value || "-"}
        </div>
      )}
    </div>
  );
}

function Card({ title, action, children }) {
  return (
    <div className="rounded-lg border bg-white p-4 shadow-sm">
      {title && (
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-medium">{title}</h3>
          {action}
        </div>
      )}

      {children}
    </div>
  );
}

function Modal({ children, title, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <div className="w-[500px] rounded-lg bg-white p-5 shadow-lg">
        <div className="mb-4 flex justify-between">
          <h3 className="font-semibold">{title}</h3>
          <X className="cursor-pointer" onClick={onClose} />
        </div>
        {children}
      </div>
    </div>
  );
}
