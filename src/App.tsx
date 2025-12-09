import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import "./index.css";
import Dashboard from "./pages/dashboard.tsx";
import LandingPage from "./pages/home.tsx";
import Sidebar from "./components/layouts/sidebar.tsx";
import LakesideVillasDashboard from '././pages/LakesideVillasDashboard.tsx';
import SyndicateCoinvestDashboard from "./pages/SyndicateCoinvestDashboard.tsx";
import SyndicateResidential from "./components/dashboardTabs/SyndicateResidential.tsx";
import AssetManagementDashboard from "./pages/AssestManagemnetdashboard.tsx";
import EarlyBirdOffers from "./pages/EarlyBirdOffers.tsx";

function AppContent() {
  const location = useLocation();
  const hideSidebar = location.pathname === "/home";
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="flex h-screen m-0 flex-col">
      {!hideSidebar && (
        <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} /> 
      )}
      <main className="flex-1 overflow-auto">
        
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/home" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/lakeside-villas" element={<LakesideVillasDashboard />} />
          <Route path="/syndicate-coinvest" element={<SyndicateCoinvestDashboard />} />
          <Route path="/syndicate-residential" element={<SyndicateResidential />} />
          <Route path="/asset-management" element={<AssetManagementDashboard/>} />
          <Route path="/earlybirdoffers" element= {<EarlyBirdOffers/>}/>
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