import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const menu = [
    { icon: "🏠", path: "/", title: "Dashboard" },
    { icon: "🎯", path: "/leads", title: "Leads" },
    { icon: "💼", path: "/deals", title: "Deals" },
    { icon: "🏢", path: "/accounts", title: "Accounts" },
    { icon: "👤", path: "/contacts", title: "Contacts" },
    { icon: "📜", path: "/products", title: "Products" },
    { icon: "👮", path: "/users", title: "Users" },
    { icon: "✅", path: "/tasks", title: "Tasks" },
    { icon: "📞", path: "/calls", title: "Calls" },
    { icon: "✉️", path: "/emails", title: "Emails" },
  ];

  return (
    <aside className="fixed top-0 left-0 w-[60px] h-full bg-white border-r flex flex-col items-center pt-16 space-y-3">
      {menu.map((item, i) => {
        const isActive = location.pathname === item.path;

        return (
          <Link
            key={i}
            to={item.path}
            className={`group relative flex items-center justify-center w-full py-2 transition-colors ${
              isActive ? "text-blue-600" : "text-gray-500 hover:text-blue-600"
            }`}
          >
            {/* Active Indicator Bar */}
            {isActive && (
              <div className="absolute left-0 w-[3px] h-6 bg-blue-600 rounded-r-full" />
            )}

            {/* Icon */}
            <span className="text-xl z-10">{item.icon}</span>

            {/* Visual Hover Tooltip */}
            <div className="absolute left-14 px-2 py-1 ml-2 bg-gray-900 text-white text-xs font-medium rounded-md 
                            whitespace-nowrap opacity-0 translate-x-[-10px] pointer-events-none
                            transition-all duration-200 
                            group-hover:opacity-100 group-hover:translate-x-0">
              {item.title}
              
              {/* Tooltip Arrow */}
              <div className="absolute top-1/2 -left-1 -translate-y-1/2 border-y-4 border-y-transparent border-r-4 border-r-gray-900" />
            </div>
          </Link>
        );
      })}
    </aside>
  );
}