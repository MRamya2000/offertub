// src/pages/dashboard.jsx
import React, { useState } from "react";
import Residential from "../components/dashboardTabs/Residential.tsx";
import Commercial from "../components/dashboardTabs/Commercial.tsx";
import Farmlands from "../components/dashboardTabs/Farmlands.tsx";
import Industrial from "../components/dashboardTabs/Industrial.tsx";
import { Search, ChevronDown, LocateFixed } from "lucide-react";

import { Building2, MapPin, Clock, Calendar, FileCheck } from 'lucide-react';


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

     const projectDetails = [
    {
      icon: Building2,
      label: 'Property Type',
      value: 'Commercial'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: '123 Maple Avenue Street...'
    },
    {
      icon: Clock,
      label: 'Project Status',
      value: 'Under Construction'
    },
    {
      icon: Calendar,
      label: 'Launch Date',
      value: 'March 2026'
    },
    {
      icon: FileCheck,
      label: 'RERA Registration',
      value: 'RERA/GGM/450/2024'
    }
  ];

  const statistics = [
    { value: '5.2', label: 'Total Land Area' },
    { value: '4', label: 'Towers' },
    { value: '356', label: 'Total Units' },
    { value: '65%', label: 'Open Space' },
    { value: 'G+15', label: 'Total Floors' },
    { value: '450', label: 'Parking Spaces' }
  ];

    return (
        <div className="flex flex-col bg-[#f9f9f9] ml-[250px]">
            {/* ---------- UPPER SECTION ---------- */}
            <div className="relative h-[370px] flex ">
                {/* Left Color Block */}
                <div className="w-1/6 bg-[#C7B08E] w-[368px]" />

                {/* Center Image */}
                <div className=" flex items-center justify-center bg-[#00082A]">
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
            <div className="relative left-1/2 -translate-x-1/2  w-[1400px] h-[147px] mt-[-71px] bg-[#FCFCFC] rounded-[10px] shadow-[3px_6px_6px_0px_rgba(0,0,0,0.2)] z-20">

                {/* Tabs Section */}
                <div className="flex justify-around pt-[24px]">
                    {["Residential", "Commercial", "Farmlands", "Industrial"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`relative text-center font-semibold text-[20px] tracking-wide transition-all duration-300 border-none bg-transparent ${activeTab === tab ? "text-[-[#000A35]" : "text-[#00082A]"
                                }`}
                        >
                            {tab}
                            {/* Underline for active tab */}
                            {activeTab === tab && (
                                <span className="absolute left-1/2 -translate-x-1/2 bottom-[-16px] w-[120px] h-[4px] bg-[#CDA440] rounded-full"></span>
                            )}
                        </button>
                    ))}
                </div>

                {/* Horizontal divider */}
                <div className="w-full h-[1px] bg-[#D9D9D9] mt-[16px]" />

                {/* Search Section */}
                <div className="flex items-center justify-between px-[32px] pt-[px]">

                    {/* Dropdown */}
                    <div className="relative flex items-center">
                        <button
                            onClick={() => setDropdownOpen(!dropdownOpen)}
                            className="flex items-center gap-2 text-[14px] text-[#656565] font-medium bg-transparent border-none"
                        >
                            All {activeTab}
                            <ChevronDown
                                size={14}
                                className={`text-gray-500 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
                            />
                        </button>

                        {/* Dropdown Menu */}
                        {dropdownOpen && (
                            <div className="absolute top-[30px] left-0 bg-white rounded-lg shadow-lg w-44 z-30">
                                {["All " + activeTab, "Option 1", "Option 2", "Option 3"].map((option) => (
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
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Vertical Line */}
                    <div className="w-[1px] h-[76px] bg-[#D9D9D9]" />

                    {/* Search Input */}
                    <div className="flex items-center w-[60%]">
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
            <Residential/>

            

        </div >


    );
};

export default Dashboard;
