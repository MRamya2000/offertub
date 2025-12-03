import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import "./index.css";
import Sidebar from "./components/layouts/sidebar.tsx";
import Dashboard from "./pages/dashboard.tsx";
import LandingPage from "./pages/home.tsx";
import Footer from "./components/layouts/footer.tsx";
import LakesideVillasDashboard from '././pages/LakesideVillasDashboard.tsx';
import SyndicateCoinvestDashboard from "./pages/SyndicateCoinvestDashboard.tsx";
import SyndicateResidential from "./components/dashboardTabs/SyndicateResidential.tsx";
import AssetManagementDashboard from "./pages/AssestManagemnetdashboard.tsx";

function AppContent() {
  const location = useLocation();
  const hideSidebar = location.pathname === "/home";

  return (
    <div className="flex h-screen m-0 flex-col">
      {!hideSidebar && <Sidebar />}
      <main className="flex-1 overflow-auto">
        <Routes>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/home" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/lakeside-villas" element={<LakesideVillasDashboard />} />
          <Route path="/syndicate-coinvest" element={<SyndicateCoinvestDashboard />} />
          <Route path="/syndicate-residential" element={<SyndicateResidential />} />
          <Route path="/asset-management" element={<AssetManagementDashboard/>} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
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