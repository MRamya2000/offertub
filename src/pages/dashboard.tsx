// src/pages/dashboard.tsx
import React, { useState } from "react";
import Sidebar from "../components/layouts/sidebar";
import Residential from "../components/dashboardTabs/Residential";
import Commercial from "../components/dashboardTabs/Commercial";
import Farmlands from "../components/dashboardTabs/Farmlands";
import Industrial from "../components/dashboardTabs/Industrial";
import { Search, ChevronDown, LocateFixed } from "lucide-react";

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("Residential");
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  const renderTabContent = () => {
    switch (activeTab) {
      case "Commercial":
        return <Commercial />;
      case "Farmlands":
        return <Farmlands />;
      case "Industrial":
        return <Industrial />;
      default:
        return <Residential />;
    }
  };

  return (
    <>
      {/* ✅ SIDEBAR COMPONENT */}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* ✅ MAIN DASHBOARD CONTAINER */}
      <div
        className={`flex flex-col bg-[#f9f9f9] min-h-screen transition-all duration-300
          ${isSidebarOpen ? "translate-x-[250px]" : "translate-x-0"}
          lg:translate-x-0 lg:ml-[250px]
        `}
      >
        {/* ---------- UPPER SECTION ---------- */}
<div className="relative flex w-full h-[370px]">
  {/* Left Color Block */}
  <div
    className="
      hidden lg:block bg-[#C7B08E] flex-shrink-0
      2xl:w-[368px] xl:w-[320px] lg:w-[260px]
    "
  />

  {/* Center Image */}
  <div className="flex-1 bg-[#00082A] overflow-hidden">
    <img
      src="/assets/images/dashboardMain.svg"
      alt="Dashboard Banner"
      className="object-cover w-full h-full"
    />
  </div>

  {/* Right Color Block */}
  <div
    className="
      hidden lg:block bg-[#1E1E1E] flex-shrink-0
      2xl:w-[374px] xl:w-[320px] lg:w-[260px]
    "
  />
</div>


        {/* ---------- FLOATING TABS SECTION ---------- */}
        <div className="relative left-1/2 -translate-x-1/2 w-[1400px] h-[147px] mt-[-71px] bg-[#FCFCFC] rounded-[10px] shadow-[3px_6px_6px_0px_rgba(0,0,0,0.2)] z-20 max-w-full sm:w-[95%]">
          {/* Tabs Section */}
          <div className="flex justify-around pt-[24px] flex-wrap">
            {["Residential", "Commercial", "Farmlands", "Industrial"].map(
              (tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative text-center font-semibold text-[20px] tracking-wide transition-all duration-300 border-none bg-transparent ${
                    activeTab === tab ? "text-[#000A35]" : "text-[#00082A]"
                  }`}
                >
                  {tab}
                  {/* Underline for active tab */}
                  {activeTab === tab && (
                    <span className="absolute left-1/2 -translate-x-1/2 bottom-[-16px] w-[120px] h-[4px] bg-[#CDA440] rounded-full"></span>
                  )}
                </button>
              )
            )}
          </div>

          {/* Horizontal divider */}
          <div className="w-full h-[1px] bg-[#D9D9D9] mt-[16px]" />

          {/* Search Section */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-[32px]">
            {/* Dropdown */}
            <div className="relative flex items-center">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 text-[14px] text-[#656565] font-medium bg-transparent border-none"
              >
                All {activeTab}
                <ChevronDown
                  size={14}
                  className={`text-gray-500 transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown Menu */}
              {dropdownOpen && (
                <div className="absolute top-[30px] left-0 bg-white rounded-lg shadow-lg w-44 z-30">
                  {["All " + activeTab, "Option 1", "Option 2", "Option 3"].map(
                    (option) => (
                      <div
                        key={option}
                        onClick={() => {
                          console.log("Selected:", option);
                          setDropdownOpen(false);
                        }}
                        className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                      >
                        {option}
                      </div>
                    )
                  )}
                </div>
              )}
            </div>

            {/* Vertical Line */}
            <div className="hidden sm:block w-[1px] h-[76px] bg-[#D9D9D9]" />

            {/* Search Input */}
            <div className="flex items-center w-full sm:w-[60%]">
              <Search size={18} className="text-[#656565] mr-2" />
              <input
                type="text"
                placeholder="Search for locations"
                className="w-full text-sm outline-none bg-transparent placeholder-[#A1A1A1]"
              />
            </div>

            {/* Locate Icon */}
            <button className="flex items-center justify-center w-[40px] h-[40px] bg-[#F4F4F4] rounded-full">
              <LocateFixed size={18} className="text-[#00082A]" />
            </button>

            {/* Search Button */}
            <button className="w-[110px] h-[42px] bg-[#00082A] text-[#FFFFFF] font-semibold text-[14px] rounded-[6px]">
              Search
            </button>
          </div>
        </div>

        {/* ---------- TAB CONTENT SECTION ---------- */}
        <div className=" px-4 sm:px-8">{renderTabContent()}</div>

        {/* ---------- FOOTER ---------- */}
        <footer className="flex flex-col items-center font-medium h-[51px] mt-8">
          <div className="w-full h-[1px] bg-[#D9D9D9]" />
          <p className="text-[10px] text-[#5A5A5A] pt-[20px]">
            ALL RIGHTS RESERVED. OFFERTUB 2025
          </p>
        </footer>
      </div>
    </>
  );
};

export default Dashboard;
