import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { User, Circle, FileText, ChevronRight } from "lucide-react";
import RegistrationForm from "../../components/InvestorTabs/InvestorRegistrationform";
import ValidationForm from "../../components/InvestorTabs/FinancialValidation";
import ProfileForm from "../../components/InvestorTabs/InvestmentProfile";
import CircleAllocationForm from "../../components/InvestorTabs/CircleAllocation";

type TabType = "registration" | "validation" | "profile" | "circle";

export default function InvestorRegistrationPage() {
  const [searchParams] = useSearchParams();
  const tabFromUrl = searchParams.get("tab") as TabType;
  
  const [activeTab, setActiveTab] = useState<TabType>(tabFromUrl || "registration");
  const [registrationToken, setRegistrationToken] = useState<string | null>(null);

  // Update active tab when URL changes
  useEffect(() => {
    if (tabFromUrl) {
      setActiveTab(tabFromUrl);
    }
  }, [tabFromUrl]);

  // Check for stored token on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('access_token');
    if (storedToken) {
      setRegistrationToken(storedToken);
    }
  }, []);

  const tabs = [
    { id: "registration" as TabType, label: "Registration", icon: User },
    { id: "validation" as TabType, label: "Validation", icon: FileText },
    { id: "profile" as TabType, label: "Profile", icon: User },
    { id: "circle" as TabType, label: "Circle Allocation", icon: Circle },
  ];

  const handleRegistrationSuccess = (token?: string) => {
    if (token) {
      console.log("Registration successful, received token");
      setRegistrationToken(token);
    }
    setActiveTab("validation");
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "registration":
        return <RegistrationForm onRegistrationSuccess={handleRegistrationSuccess} />;
      case "validation":
        return <ValidationForm registrationToken={registrationToken || undefined} />;
      case "profile":
        return <ProfileForm />;
      case "circle":
        return <CircleAllocationForm />;
      default:
        return <RegistrationForm onRegistrationSuccess={handleRegistrationSuccess} />;
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#FAFAFA] flex  flex-col md:flex-row 
                    md:gap-12 lg:gap-20 lg-xl:gap-14 xl:gap-24" style={{ fontFamily:  "Onset, sans-serif" }}>

      {/* LEFT LOGO PANEL */}
      <a href="/property-search">
      <div className="md:w-[220px] lg:w-[240px] xl:w-[260px] w-full 
                      flex justify-center md:items-start items-center 
                      pt-6 md:pt-10">

        <img
          src="/assets/images/OfferTub-Logo.svg"
          alt="Logo"
          className="h-16 sm:h-20 md:h-24 mb-4 md:mb-6"
        />
      </div>
      </a>

      {/* RIGHT MAIN CONTENT */}
      <div className="flex-1 flex flex-col 
                      px-4  sm:px-6 md:px-0 
                      mr-auto w-full max-w-full">

        {/* TABS PANEL */}
        <div className="w-full max-w-[98%] sm:max-w-[95%] lg-xl:max-w-[85%] xl:max-w-6xl 
                        bg-white shadow-md rounded-xl py-4 sm:py-5  mt-4 sm:mt-6 md:mt-10
                        flex flex-wrap xl:flex-nowrap items-center gap-3 sm:gap-4 lg-xl:gap-10  justify-center">

          <div className="px-3 xl:px-5 lg-xl:px-4 py-2.5 rounded-lg bg-[#F4F7FC] text-gray-500 
                          text-base sm:text-lg lg-xl:text-lg xl:text-xl 
                          flex flex-wrap xl:flex-nowrap items-center 
                          gap-3 sm:gap-4 xl:gap-8   font-semibold">

            {tabs.map((tab, index) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <React.Fragment key={tab.id}>
                  <button
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 sm:px-4 xl:px-5 py-2 sm:py-2.5 
                                rounded-lg flex items-center gap-2 
                                font-bold transition-colors ${
                      isActive
                        ? "bg-[#5767AF] text-white"
                        : "bg-gray-50 text-gray-500 hover:bg-gray-100"
                    }`}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>{tab.label}</span>
                  </button>

                  {index < tabs.length - 1 && (
                    <ChevronRight
                      width={20}
                      height={20}
                      color="#646567ff"
                      className="hidden xl:block"
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* TAB CONTENT */}
        <div className="w-full max-w-[98%] sm:max-w-[95%] lg-xl:max-w-[85%] xl:max-w-6xl 
                        mt-4 md:mt-6">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}