// File: frontend/src/App.jsx

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Borrowers from "./pages/Borrowers";
import Loans from "./pages/Loans";
import Payments from "./pages/Payments";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public route — no sidebar */}
        <Route path="/" element={<Landing />} />

        {/* App routes — wrapped in Layout (has sidebar) */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/borrowers" element={<Borrowers />} />
          <Route path="/loans" element={<Loans />} />
          <Route path="/payments" element={<Payments />} />
        </Route>

        {/* Catch-all for unknown URLs */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
