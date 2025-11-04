// src/pages/dashboard.jsx
import React, { useState } from "react";
import Residential from "../components/dashboardTabs/Residential.tsx";
import Commercial from "../components/dashboardTabs/Commercial.tsx";
import Farmlands from "../components/dashboardTabs/Farmlands.tsx";
import Industrial from "../components/dashboardTabs/Industrial.tsx";
import { Search, ChevronDown, LocateFixed } from "lucide-react";

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState("Residential");
    const [dropdownOpen, setDropdownOpen] = useState(false);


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
        <div className="flex flex-col bg-[#f9f9f9] ml-[250px]">
            {/* ---------- UPPER SECTION ---------- */}
            <div className="relative h-[370px] flex ">
                {/* Left Color Block */}
                <div className="w-1/6 bg-[#C7B08E] w-[368px]" />

                {/* Center Image */}
                <div className="w-1 flex items-center justify-center bg-[#00082A]">
                    <img
                        src="/assets/images/dashboardMain.svg"
                        alt="Dashboard Banner"
                        className="object-cover h-full w-full"
                    />
                </div>

                {/* Right Color Block */}
                <div className="w-1/6 bg-[#1E1E1E] w-[374px]" />
            </div>


            {/* ---------- FLOATING TABS SECTION ---------- */}
            <div className="absolute left-1/2 -translate-x-1/2 mt-[300px] ml-[149px] w-[1400px] h-[147px] bg-[#FCFCFC] rounded-[10px] shadow-lg">

                {/* Tabs (no background, no border) */}
                <div className="flex justify-around pt-[28px] ">
                    {["Residential", "Commercial", "Farmlands", "Industrial"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`text-center font-semibold text-[20px] transition-all duration-300 border-none bg-transparent ${activeTab === tab ? "text-[#CDA440]" : "text-gray-600"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Horizontal line */}
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-[#E5E5E5]" />
            

            {/* Search bar section */}
            <div className="flex items-center justify-around mt-[40px] px-10">
                {/* Dropdown - aligned to left */}
                <div className="relative flex-shrink-0 ">
                    <button
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                        className="flex items-center gap-2 rounded-lg text-sm text-[#656565] font-medium bg-transparent border-none"
                    >
                        All {activeTab}
                        <ChevronDown
                            size={14}
                            className={`text-gray-500 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""
                                }`}
                        />
                    </button>

                    {dropdownOpen && (
                        <div className="absolute left-0 mt-2 bg-white rounded-lg shadow-lg w-44 z-20">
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

                {/* Search box */}
                <div className="flex items-center bg-transparent rounded-lg px-3 py-2 w-[70%]">
                    <Search size={18} className="text-[#656565] mr-2" />
                    <input
                        type="text"
                        placeholder="Search for locations"
                        className="w-full outline-none text-sm text-gray-700 placeholder-gray-400 bg-transparent border-none"
                    />
                </div>

                {/* Right-side icons */}
                <div className="flex items-center gap-10">
                    <button className="gap-10 rounded-full border-none  ">
                        <LocateFixed size={16} className="text-[#00082A]" />
                    </button>
                    <button className="bg-[#00082A] text-[#FFFFFF] px-8 py-4 rounded-[6px] font-bold border-none">
                        Search
                    </button>
                </div>
            </div>
        </div>
         {/* ---------- TAB CONTENT SECTION ---------- */}
      <div className="mt-[500px] px-10">{renderTabContent()}</div>
        </div >
        

    );
};

export default Dashboard;
