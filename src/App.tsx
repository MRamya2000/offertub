import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import "./index.css";
// import Sidebar from "./components/layouts/sidebar.tsx";
import Dashboard from "./pages/dashboard.tsx";
import LandingPage from "./pages/home.tsx";
import Sidebar from "./components/layouts/sidebar.tsx";
import InvestorRegistrationPage from "./pages/Registration.tsx";
// import Footer from "./components/layouts/footer.tsx";

function AppContent() {
  const location = useLocation();
  const hideSidebar = location.pathname === "/home"|| location.pathname === "/registration";;
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="flex h-screen m-0 flex-col">
      {!hideSidebar && (
        <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} /> // pass props
      )}
      <main className="flex-1 overflow-auto">
        
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/home" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/registration" element={<InvestorRegistrationPage />} />
          {/* <Route path="*" element={<Navigate to="/dashboard" />} /> */}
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
