import React, { useState } from "react";
import { User, Circle, FileText, ChevronRight } from "lucide-react";
import RegistrationForm from "../components/InvestorTabs/investorRegistration";
import ValidationForm from "../components/InvestorTabs/FinancialValidation";
import ProfileForm from "../components/InvestorTabs/InvestmentProfile";
import CircleAllocationForm from "../components/InvestorTabs/CircleAllocation";

type TabType = "registration" | "validation" | "profile" | "circle";

export default function InvestorRegistrationPage() {
  const [activeTab, setActiveTab] = useState<TabType>("registration");

  const tabs = [
    { id: "registration" as TabType, label: "Registration", icon: User },
    { id: "validation" as TabType, label: "Validation", icon: FileText },
    { id: "profile" as TabType, label: "Profile", icon: User },
    { id: "circle" as TabType, label: "Circle Allocation", icon: Circle },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case "registration":
        return <RegistrationForm />;
      case "validation":
        return <ValidationForm />;
      case "profile":
        return <ProfileForm />;
      case "circle":
        return <CircleAllocationForm />;
      default:
        return <RegistrationForm />;
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#FAFAFA] flex font-inter">
      {/* LEFT LOGO PANEL */}
      <div className="w-[260px] flex flex-col items-center pt-10">
        <img src="/assets/images/dashboardLogo.svg" alt="Logo" className="h-24 mb-6" />
      </div>

      {/* RIGHT MAIN CONTENT */}
      <div className="flex-1 flex flex-col items-center">
        
        <div className="w-full max-w-6xl bg-white shadow-md rounded-xl py-5 justify-center mt-10 flex items-center gap-4 text-base">
          <div className="px-5 py-2.5 rounded-lg bg-gray-50 text-gray-500 text-xl flex items-center gap-8 font-semibold">
            {tabs.map((tab, index) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <React.Fragment key={tab.id}>
                  <button
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-5 py-2.5 rounded-lg  flex items-center gap-2 font-semibold transition-colors ${
                      isActive
                        ? "bg-[#5B67CA] text-white"
                        : "bg-gray-50 text-gray-500 hover:bg-gray-100"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </button>

                  {index < tabs.length - 1 && (
                    <ChevronRight width={22} height={22} color="#D1D5DB" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* TAB CONTENT */}
        <div className="w-full max-w-6xl">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}