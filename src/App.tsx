import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import "./index.css";
import PropertySearch from "./pages/PropertySearch.tsx";
import LandingPage from "./pages/home.tsx";
import Sidebar from "./components/layouts/sidebar.tsx";
import InvestorRegistrationPage from "./pages/auth/InvestorRegistrationPage.tsx";
import SignupPage from "./pages/auth/signup.tsx";
import SigninPage from "./pages/auth/signin.tsx";
import LoginPage from "./pages/auth/InvestorLogin.tsx";
import LakesideVillasDashboard from '././pages/LakesideVillasDashboard.tsx';
import SyndicateCoinvestDashboard from "./pages/SyndicateCoinvestDashboard.tsx";
import SyndicateResidential from "./components/SyndicateResidential.tsx";
import MyDashboard from "./pages/MyDashboard.tsx";
import UploadNewProperty from "./pages/UploadNewProperty.tsx";
import FeaturedProperties from "./pages/featuredproperties.tsx";
import EarlyBirdOffers from "./pages/EarlyBirdOffers.tsx";
import UDSPage from "./pages/UDS.tsx";
import InvestorEnrollment from "./pages/ProjectPartnershipInvestor.tsx";
import Footer from "./components/layouts/footer.tsx";
import ProjectPartnerships from "./pages/ProjectPartnerships.tsx";
import AssetManagement from "./pages/AssetManagement.tsx";
import EmailVerification from "./components/InvestorTabs/EmailVerification.tsx";
import ProjectOwnerPartnership from "./pages/ProjectPartnershipProjectOwner.tsx";
import InvestorPartnershipDashboard from "./pages/investorPartnershipDashboard.tsx";
import Partnerships from "./pages/Partnerships.tsx";
import BuilderLogin from './pages/auth/BuilderLogin';
import BuilderRegistrationPage from "./pages/auth/BuilderRegistrationPage.tsx";
import ContactForm from "./pages/ContactForm.tsx";
import ForgotPassword from "./pages/auth/ForgotPassword.tsx";
import MainLayout from "./pages/dashboardpropjectpartnershipprojectowner.tsx";
function AppContent() {
  const location = useLocation();
  const hideSidebar = location.pathname === "/home" || location.pathname === "/investor-registration" || location.pathname === "/signup" || location.pathname === "/signin" || location.pathname === "/login" || location.pathname === "/builder-registration" || location.pathname === "/builder-login" || location.pathname === "/project-partnership-investor" || location.pathname === "/project-partnership-project-owner" || location.pathname === "/verify-email" || location.pathname === "/projectowner-dashboard"; 
  const hideFooter = location.pathname === "/project-partnership-investor" || location.pathname === "/project-partnership-project-owner" || location.pathname === "/login" || location.pathname === "/signup" || location.pathname === "/signin" || location.pathname === "/home" || location.pathname === "/builder-registration" || location.pathname === "/builder-login" || location.pathname === "/verify-email"|| location.pathname === "/projectowner-dashboard" ;
  const [isOpen, setIsOpen] = useState(true);
 
  return (
    <div className="flex h-screen m-0 flex-col">
      {!hideSidebar && (
        <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
      )}
      <main className="flex-1 overflow-auto">
 
        <Routes>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/home" element={<LandingPage />} />
          <Route path="/property-search" element={<PropertySearch />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/signin" element={<SigninPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/investor-registration" element={<InvestorRegistrationPage />} />
          <Route path="/verify-email" element={<EmailVerification />} />
          <Route path="/lakeside-villas" element={<LakesideVillasDashboard />} />
          <Route path="/syndicate-coinvest" element={<SyndicateCoinvestDashboard />} />
          <Route path="/syndicate-residential" element={<SyndicateResidential />} />
          <Route path="/mydashboard" element={<MyDashboard />} />
          <Route path="/earlybirdoffers" element={<EarlyBirdOffers />} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
          <Route path="/upload-property" element={<UploadNewProperty />} />
          <Route path="/featured-properties" element={<FeaturedProperties />} />
          <Route path="/uds" element={<UDSPage />} />
          <Route path="/project-partnership-investor" element={<InvestorEnrollment />} />
          <Route path="/project-partnerships" element={<ProjectPartnerships />} />
          <Route path="/asset-management" element={<AssetManagement />} />
          <Route path="/project-partnership-project-owner" element={<ProjectOwnerPartnership />} />
          <Route path="/investor-partnership-dashboard" element={<InvestorPartnershipDashboard />} />
          <Route path="/partnerships" element={<Partnerships />} />
          <Route path="/builder-login" element={<BuilderLogin />} />
          <Route path="/builder-registration" element={<BuilderRegistrationPage />} />
          <Route path="/contact-us" element={<ContactForm />} />
          <Route path="/contact" element={<ContactForm isOpen={true} onClose={() => { }} />} />
          <Route path="/forgot-password" element={<ForgotPassword isOpen={true} onClose={() => { }} />} />
          <Route path="/projectowner-dashboard" element={<MainLayout />} />
        </Routes>
      </main>
      {!hideFooter && (<Footer />)}
 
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
 