import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useState } from "react";
import "./index.css";
// import Home from './pages/home.jsx';
import Sidebar from "./components/layouts/sidebar.tsx";
import Dashboard from "./pages/dashboard.tsx";
import OfferTubLanding from "./pages/home.tsx";
import Footer from "./components/layouts/footer.tsx";

function AppContent() {
  const location = useLocation();
  const hideSidebar = location.pathname === "/home"; // 👈 hide sidebar for /home

  return (
    <div className="flex h-screen m-0 flex-col">
      {/* Sidebar visible only if not on /home */}
      {!hideSidebar && <Sidebar />}

      <main className="flex-1 overflow-auto">
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/home" element={<OfferTubLanding />} />
        </Routes>
      </main>
      {/* <Footer/> */}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
