import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import "./index.css";
import Sidebar from "./components/layouts/sidebar.tsx";
import Dashboard from "./pages/dashboard.tsx";
import LandingPage from "./pages/home.tsx";

function AppContent() {
  const location = useLocation();
  const hideSidebar = location.pathname === "/home";

  return (
    <div className="flex h-screen overflow-hidden m-0">
      {!hideSidebar && <Sidebar />}
      <main className="flex-1 overflow-auto">
        <Routes>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/home" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </main>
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
