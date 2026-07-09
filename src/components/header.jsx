import React, { useState, useEffect, useRef } from "react";
import {
  Menu,
  Search,
  Plus,
  Megaphone,
  HelpCircle,
  Bell,
  LogOut,
  User,
  Settings
} from "lucide-react";

const Header = ({ title, icon }) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  /* Close profile dropdown when clicking outside */
  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    setProfileOpen(false);
    console.log("Logout triggered gracefully.");
    // Insert your authentication context clear actions or navigate to login page here
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-14 bg-white border-b border-[#E2E8F0] flex items-center px-4 justify-between">
      {/* LEFT SECTION */}
      <div className="flex items-center gap-x-4">
        {/* Hamburger Menu Toggle */}
        <button className="p-2 rounded hover:bg-gray-100 transition">
          <Menu className="w-5 h-5 text-[#1E293B]" />
        </button>

        {/* Brand System Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#007BFF] rounded flex items-center justify-center text-white font-bold text-sm">
            P
          </div>
          <div className="leading-tight">
            <div className="text-xs font-semibold text-[#1E293B]">Pseudo</div>
            <div className="text-sm text-gray-500">Services</div>
          </div>
        </div>

        {/* Structural Section Divider */}
        <div className="h-8 w-[1px] bg-[#E2E8F0] mx-2"></div>

        {/* Active Route Identifier Dashboard Label */}
        <div className="flex items-center gap-2">
          {icon}
          <span className="text-sm font-bold uppercase text-[#1E293B]">
            {title}
          </span>
        </div>
      </div>

      {/* CENTER SECTION: Global CRM Search Bar */}
      <div className="flex-1 max-w-xl mx-6">
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search across Leads, Deals and more..."
            className="w-full pl-9 pr-3 py-2 rounded-md border border-[#E2E8F0] focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-[#007BFF] text-sm"
          />
        </div>
      </div>

      {/* RIGHT SECTION: Quick Actions Bar */}
      <div className="flex items-center gap-x-4">
        {/* Rapid Capture Create Entity Action Button */}
        <button className="w-9 h-9 bg-[#007BFF] hover:bg-blue-700 text-white rounded flex items-center justify-center transition">
          <Plus className="w-5 h-5" />
        </button>

        {/* Broadcast System Trigger */}
        <button className="p-2 rounded hover:bg-gray-100 transition">
          <Megaphone className="w-5 h-5 text-[#1E293B]" />
        </button>

        {/* Documentation / Knowledge Support Center */}
        <button className="p-2 rounded hover:bg-gray-100 transition">
          <HelpCircle className="w-5 h-5 text-[#1E293B]" />
        </button>

        {/* Realtime Application Feeds & Notifications Toggle */}
        <div className="relative">
          <button className="p-2 rounded hover:bg-gray-100 transition">
            <Bell className="w-5 h-5 text-[#1E293B]" />
          </button>
          <span className="absolute -top-1 -right-1 bg-[#FBBF24] text-white text-[10px] px-1.5 rounded-full">
            1
          </span>
        </div>

        {/* Beautified Profile Dropdown Container */}
        <div className="relative flex items-center" ref={profileRef}>
          {/* Interactive Trigger Button */}
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="relative group flex items-center gap-x-2 focus:outline-none select-none p-1 rounded-lg hover:bg-slate-50 transition-all duration-200"
          >
            <div className={`w-9 h-9 rounded-xl font-bold flex items-center justify-center transition-all duration-200 shadow-sm ${
              profileOpen 
                ? "bg-[#007BFF] text-white ring-4 ring-blue-100" 
                : "bg-blue-50 text-[#007BFF] group-hover:bg-[#007BFF] group-hover:text-white"
            }`}>
              A
            </div>
            
            {/* Blinking Live System Status Pin Indicator */}
            <span className="absolute bottom-1 right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500 border border-white"></span>
            </span>
          </button>

          {/* Action Popover Interface Container */}
          {profileOpen && (
            <div className="absolute right-0 top-full mt-2.5 w-56 bg-white border border-slate-200 rounded-xl shadow-xl z-50 py-1.5 origin-top-right animate-in fade-in slide-in-from-top-2 duration-150 ease-out">
              {/* User Workspace Profile Card Meta Header */}
              <div className="mx-2 px-2.5 py-2.5 bg-slate-50 rounded-lg mb-1 flex flex-col gap-0.5">
                <div className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                  Akshay Kumar
                  <span className="bg-blue-100 text-[#007BFF] text-[9px] px-1.5 py-0.5 rounded-md font-bold uppercase tracking-wider">
                    Admin
                  </span>
                </div>
                <div className="text-[10px] text-slate-500 font-medium truncate">
                  akshay@pseudo.services
                </div>
              </div>

              {/* Functional Feature Items Nav List */}
              <div className="px-1.5 space-y-0.5">
                <button 
                  onClick={() => setProfileOpen(false)}
                  className="w-full flex items-center gap-2.5 px-2.5 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg text-left transition-all"
                >
                  <User size={14} className="text-slate-400" />
                  <span>My Profile</span>
                </button>

                <button 
                  onClick={() => setProfileOpen(false)}
                  className="w-full flex items-center gap-2.5 px-2.5 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg text-left transition-all"
                >
                  <Settings size={14} className="text-slate-400" />
                  <span>Account Settings</span>
                </button>
              </div>

              {/* Section Content Seperator */}
              <div className="h-[1px] bg-slate-100 my-1.5 mx-1.5"></div>

              {/* Destructive / App State Clearance Call out */}
              <div className="px-1.5">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 px-2.5 py-2 text-xs font-bold text-red-600 hover:bg-red-50 rounded-lg text-left transition-all"
                >
                  <LogOut size={14} className="text-red-500" />
                  <span>Log out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;