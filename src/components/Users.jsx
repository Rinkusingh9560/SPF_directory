import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import AddUserDrawer from "./AddUserDrawer";

import {
  Download,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "lucide-react";

const usersData = [
  {
    usr_id: 1,
    usr_employee_id: "EMP001",
    usr_name: "Rinku Singh",
    usr_contact: "+91 9650394795",
    usr_email: "rinku@company.com",
    usr_department: "Sales",
    usr_last_updated: "08 Jul 2026 10:45 AM",
  },
  {
    usr_id: 2,
    usr_employee_id: "EMP002",
    usr_name: "Akshay Mehta",
    usr_contact: "+91 9876543210",
    usr_email: "akshay@company.com",
    usr_department: "Purchase",
    usr_last_updated: "07 Jul 2026 04:30 PM",
  },
  {
    usr_id: 3,
    usr_employee_id: "EMP003",
    usr_name: "Rohit Sharma",
    usr_contact: "+91 9988776655",
    usr_email: "rohit@company.com",
    usr_department: "Finance",
    usr_last_updated: "06 Jul 2026 12:10 PM",
  },
  {
    usr_id: 4,
    usr_employee_id: "EMP004",
    usr_name: "Anjali Verma",
    usr_contact: "+91 9876543211",
    usr_email: "anjali@company.com",
    usr_department: "Sales",
    usr_last_updated: "05 Jul 2026 09:00 AM",
  },
];

export default function Users() {
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [selected, setSelected] = useState([]);
  const [toast, setToast] = useState("");
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [activeDropdownId, setActiveDropdownId] = useState(null);

  const filters = ["All", "Sales", "Purchase", "Finance"];

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdownId(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filtered = usersData.filter((user) => {
    const matchesSearch =
      user.usr_name.toLowerCase().includes(search.toLowerCase()) ||
      user.usr_employee_id.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      activeFilter === "All" ? true : user.usr_department === activeFilter;

    return matchesSearch && matchesFilter;
  });

  const toggleSelectAll = (e) => {
    if (e.target.checked) {
      setSelected(filtered.map((user) => user.usr_id));
    } else {
      setSelected([]);
    }
  };

  const toggleRow = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const selectedUsers = filtered.filter((user) => selected.includes(user.usr_id));

  const handleExport = () => {
    console.log(selectedUsers);
    setToast("Users exported successfully ✅");
    setTimeout(() => setToast(""), 2000);
  };

  return (
    <div className="ml-[60px] pt-16 p-6 bg-[#F1F5F9] min-h-screen">
      {/* TOAST */}
      {toast && (
        <div className="fixed top-20 right-6 bg-black text-white px-4 py-2 rounded shadow z-50 text-sm">
          {toast}
        </div>
      )}

      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800">Users</h1>
          <p className="text-sm text-slate-500 mt-1">
            Users &gt; List | Total Users: {filtered.length}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* <button
            onClick={handleExport}
            className="px-3 py-2 border border-slate-200 rounded-lg flex items-center gap-2 bg-white hover:bg-slate-50 text-sm"
          >
            <Download size={14} />
            Export
          </button> */}
          <button
            onClick={() => setIsAddUserOpen(true)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium"
          >
            + Add User
          </button>
        </div>
      </div>

      {/* FILTER + SEARCH */}
      <div className="bg-white border border-slate-200 rounded-lg p-3 mb-4">
        <div className="flex items-center gap-3 flex-wrap">
          <input
            type="text"
            className="flex-1 min-w-[250px] px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Search by Employee ID or User Name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {filters.map((item) => (
            <button
              key={item}
              onClick={() => { setActiveFilter(item); setSelected([]); }}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                activeFilter === item
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {item === "All" ? "All Users" : item}
            </button>
          ))}
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-visible">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
            <tr>
              <th className="p-3 w-12 text-center">
                <input
                  type="checkbox"
                  onChange={toggleSelectAll}
                  checked={filtered.length > 0 && selected.length === filtered.length}
                  className="cursor-pointer"
                />
              </th>
              <th className="p-3 text-left">Employee ID</th>
              <th className="p-3 text-left">User Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Contact</th>
              <th className="p-3 text-left">Department</th>
              <th className="p-3 text-left">Last Updated</th>
              <th className="p-3 w-16 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="py-16 text-center text-slate-500 font-medium">
                  No Users Found
                </td>
              </tr>
            )}

            {filtered.map((user) => (
              <tr
                key={user.usr_id}
                onClick={() => navigate(`/users/${user.usr_id}`)}
                className="border-b border-slate-100 hover:bg-slate-50 transition cursor-pointer"
              >
                <td className="p-3 text-center" onClick={(e) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={selected.includes(user.usr_id)}
                    onChange={() => toggleRow(user.usr_id)}
                    className="cursor-pointer"
                  />
                </td>

                <td className="p-3">
                  <span className="font-semibold text-slate-800">
                    {user.usr_employee_id}
                  </span>
                </td>

                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-semibold text-sm flex-shrink-0">
                      {user.usr_name
                        .split(" ")
                        .map((x) => x[0])
                        .join("")
                        .substring(0, 2)}
                    </div>
                    <div>
                      <div className="font-semibold text-slate-800">{user.usr_name}</div>
                      <div className="text-xs text-slate-400 font-medium">Employee</div>
                    </div>
                  </div>
                </td>

                <td className="p-3 text-slate-700">{user.usr_email}</td>
                <td className="p-3 text-slate-700">{user.usr_contact}</td>

                <td className="p-3">
                  <span className="inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full border bg-blue-50 text-blue-700 border-blue-200">
                    {user.usr_department}
                  </span>
                </td>

                <td className="p-3 text-slate-600 text-xs">{user.usr_last_updated}</td>

                {/* DROPDOWN MENU */}
                <td className="p-3 text-center" onClick={(e) => e.stopPropagation()}>
                  <div className="relative inline-block text-left" ref={activeDropdownId === user.usr_id ? dropdownRef : null}>
                    <button
                      className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition"
                      onClick={() => setActiveDropdownId(activeDropdownId === user.usr_id ? null : user.usr_id)}
                    >
                      <MoreHorizontal size={16} />
                    </button>

                    {activeDropdownId === user.usr_id && (
                      <div className="absolute right-0 mt-1.5 w-40 bg-white border border-slate-200 rounded-xl shadow-xl z-50 py-1.5 animate-in fade-in slide-in-from-top-1 duration-100">
                        <button
                          className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 text-left"
                          onClick={() => {
                            setActiveDropdownId(null);
                            console.log("Edit details for user:", user);
                          }}
                        >
                          <Pencil size={13} className="text-blue-600" />
                          <span>Edit User</span>
                        </button>

                        <div className="h-[1px] bg-slate-100 my-1"></div>

                        <button
                          className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 text-left"
                          onClick={() => {
                            setActiveDropdownId(null);
                            if (window.confirm(`Are you sure you want to delete ${user.usr_name}?`)) {
                              console.log("Deleted User ID:", user.usr_id);
                            }
                          }}
                        >
                          <Trash2 size={13} />
                          <span>Delete User</span>
                        </button>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ADD USER DRAWER */}
      <AddUserDrawer
        isOpen={isAddUserOpen}
        onClose={() => setIsAddUserOpen(false)}
      />
    </div>
  );
}