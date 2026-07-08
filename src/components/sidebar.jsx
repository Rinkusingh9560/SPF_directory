import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  // ==========================================
  // Logged In User Role
  // Replace this with your logged-in user role
  // ==========================================
  const currentUserRole = "purchase";
  // const currentUserRole = user.role;

  // ==========================================
  // Role Permissions
  // ==========================================
  const ROLE_PERMISSIONS = {
    sales: {
      dashboard: true,
      customers: true,
      opportunities: true,
      deals: true,
      users: false,
    },

    purchase: {
      dashboard: true,
      customers: false,
      opportunities: false,
      deals: true,
      users: false,
    },

    finance: {
      dashboard: true,
      customers: false,
      opportunities: false,
      deals: true,
      users: false,
    },

    admin: {
      dashboard: true,
      customers: true,
      opportunities: true,
      deals: true,
      users: true,
    },
  };

  const permissions = ROLE_PERMISSIONS[currentUserRole];

  // ==========================================
  // Sidebar Menu
  // ==========================================
  const menu = [
    {
      icon: "🏠",
      path: "/",
      title: "Dashboard",
      visible: permissions.dashboard,
    },
    {
      icon: "🏢",
      path: "/accounts",
      title: "Customers DBM",
      visible: permissions.customers,
    },
    {
      icon: "🎯",
      path: "/leads",
      title: "Opportunities",
      visible: permissions.opportunities,
    },
    {
      icon: "💼",
      path: "/deals",
      title: "Deals",
      visible: permissions.deals,
    },
    {
      icon: "👮",
      path: "/users",
      title: "Users",
      visible: permissions.users,
    },
  ];

  return (
    <aside className="fixed top-0 left-0 z-30 w-[60px] h-full bg-white border-r flex flex-col items-center pt-16 space-y-3">

      {menu
        .filter((item) => item.visible)
        .map((item, index) => {
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={index}
              to={item.path}
              className={`group relative flex items-center justify-center w-full py-2 transition-colors ${
                isActive
                  ? "text-blue-600"
                  : "text-gray-500 hover:text-blue-600"
              }`}
            >
              {/* Active Indicator */}
              {isActive && (
                <div className="absolute left-0 w-[3px] h-6 bg-blue-600 rounded-r-full" />
              )}

              {/* Icon */}
              <span className="text-xl z-10">{item.icon}</span>

              {/* Tooltip */}
              <div
                className="
                  absolute left-14 ml-2
                  px-2 py-1
                  bg-gray-900
                  text-white
                  text-xs
                  font-medium
                  rounded-md
                  whitespace-nowrap
                  opacity-0
                  -translate-x-2
                  pointer-events-none
                  transition-all
                  duration-200
                  group-hover:opacity-100
                  group-hover:translate-x-0
                "
              >
                {item.title}

                <div className="absolute top-1/2 -left-1 -translate-y-1/2 border-y-4 border-y-transparent border-r-4 border-r-gray-900" />
              </div>
            </Link>
          );
        })}
    </aside>
  );
}