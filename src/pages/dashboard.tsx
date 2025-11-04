// src/pages/dashboard.jsx
import React, { useState } from "react";
import Residential from "../components/dashboardTabs/Residential.tsx";
import Commercial from "../components/dashboardTabs/Commercial.tsx";
import Farmlands from "../components/dashboardTabs/Farmlands.tsx";
import Industrial from "../components/dashboardTabs/Industrial.tsx";
import { Search, ChevronDown, LocateFixed } from "lucide-react";

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState("Residential");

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
            <div className="absolute left-1/2 -translate-x-1/2 mt-[301px] ml-[149px] w-[1400px] h-[147px]  bg-[#FCFCFC] rounded-[10px]">
                {/* Tabs */}
                <div className="flex justify-around pt-[28px] bg-white">
                    {["Residential", "Commercial", "Farmlands", "Industrial"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`flex-1 py-4 text-center font-medium text-[15px] transition-all duration-300 border-none ${activeTab === tab
                                ? " border-b-[#CDA440]"
                                : "text-gray-600"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Search bar section */}
                <div className="flex items-center justify-center gap-3 p-4 border-none focus-outline-none">
                    {/* Dropdown (no border) */}
                    <div className="relative group">
                        <button className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-700 font-medium">
                            All {activeTab}
                            <ChevronDown size={16} className="text-gray-500" />
                        </button>

                        {/* Dropdown Menu */}
                        <div className="absolute left-0 mt-2 hidden group-hover:block bg-white rounded-lg shadow-lg w-44 z-20">
                            {["All " + activeTab, "Option 1", "Option 2", "Option 3"].map(
                                (option) => (
                                    <div
                                        key={option}
                                        className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                                    >
                                        {option}
                                    </div>
                                )
                            )}
                        </div>
                    </div>

                    {/* Search box (no borders, clean look) */}
                    <div className="flex items-center bg-transparent rounded-lg px-3 py-2 w-[60%] focus-within:ring-0">
                        <Search size={18} className="text-gray-400 mr-2" />
                        <input
                            type="text"
                            placeholder="Search for locations"
                            className="w-full outline-none text-sm text-gray-700 placeholder-gray-400"
                        />
                    </div>

                    {/* Locate icon (no border, minimal) */}
                    <button className="p-2 rounded-lg">
                        <LocateFixed size={20} className="text-[#00082A]" />
                    </button>

                    {/* Search button (solid #00082A) */}
                    <button className="bg-[#00082A] text-white px-6 py-2 rounded-lg font-medium">
                        Search
                    </button>
                </div>
            </div>



            {/* ---------- TAB CONTENT SECTION ---------- */}
            <div className="mt-10 px-10">{renderTabContent()}</div>
        </div>
    );
};

export default Dashboard;
