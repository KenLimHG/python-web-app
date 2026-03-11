// File: frontend/src/pages/Dashboard.jsx

import { useState, useEffect } from "react";
import axios from "axios";

function Dashboard() {
  const [apiStatus, setApiStatus] = useState("Checking...");

  useEffect(() => {
    axios
      .get("/api/health")
      .then((response) => {
        setApiStatus(response.data.message);
      })
      .catch(() => {
        setApiStatus("❌ Could not reach API");
      });
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-white">Dashboard</h1>
      <p className="text-gray-400 mt-2">Welcome back. Here is your overview.</p>
      <div className="mt-6 bg-gray-900 border border-gray-800 rounded-xl p-4 inline-block">
        <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">
          API Status
        </p>
        <p className="text-white font-medium">{apiStatus}</p>
      </div>
    </div>
  );
}

export default Dashboard;
