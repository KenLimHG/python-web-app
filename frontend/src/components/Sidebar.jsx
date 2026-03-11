// File: frontend/src/components/Sidebar.jsx

import { NavLink } from "react-router-dom";

// Navigation items — easy to add more pages here later
const navItems = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Borrowers", path: "/borrowers" },
  { label: "Loans", path: "/loans" },
  { label: "Payments", path: "/payments" },
];

function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-gray-900 border-r border-gray-800 flex flex-col">
      {/* App Logo / Name */}
      <div className="px-6 py-6 border-b border-gray-800">
        <h1 className="text-white font-bold text-xl tracking-tight">
          Apex System
        </h1>
        <p className="text-gray-500 text-xs mt-1 uppercase tracking-widest">
          Python Asset Management
        </p>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive
                ? "flex items-center px-3 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white"
                : "flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-400 hover:bg-gray-800 hover:text-white"
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="px-6 py-4 border-t border-gray-800">
        <p className="text-gray-600 text-xs">v1.0.0</p>
      </div>
    </div>
  );
}

export default Sidebar;
