// File: frontend/src/components/Layout.jsx

import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

function Layout() {
  return (
    <div className="flex h-screen bg-gray-950 overflow-hidden">
      {/* Sidebar — locked to the left, never scrolls */}
      <div className="flex-shrink-0">
        <Sidebar />
      </div>

      {/* Main Content Area — scrolls independently */}
      <main className="flex-1 overflow-y-auto p-8">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
