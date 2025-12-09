// src/pages/SyndicateCoinvestDashboard.jsx
// import React, { useState } from "react";
import { Search,  LocateFixed } from "lucide-react";
// import { Building2, MapPin, Clock, Calendar, FileCheck } from 'lucide-react';
// import Residential from "../components/dashboardTabs/Residential";
import SyndicateResidential from "../components/PropertySearchtabs/SyndicateResidential";

const SyndicateCoinvestDashboard = () => {
   

   


    // const statistics = [
    //     { value: '5.2', label: 'Total Land Area' },
    //     { value: '4', label: 'Towers' },
    //     { value: '356', label: 'Total Units' },
    //     { value: '65%', label: 'Open Space' },
    //     { value: 'G+15', label: 'Total Floors' },
    //     { value: '450', label: 'Parking Spaces' }
    // ];

    return (
        <div className="flex flex-col bg-[#f9f9f9] ml-[250px]">
            {/* ---------- UPPER SECTION ---------- */}
            <div className=" ">
                {/* Left Color Block */}
                {/* <div className="w-1/6 bg-[#C7B08E] w-[368px]" /> */}

                {/* Center Image */}
                <div className=" flex items-center justify-center ">
                    <img
                        src="/assets/images/syndicatemainbg.svg"
                        alt="Dashboard Banner"
                        className="object-cover h-full w-full"
                    />
                </div>

                {/* Right Color Block */}
                <div className="w-1/6 bg-[#1E1E1E] w-[374px]" />
            </div>

            {/* ---------- FLOATING TABS SECTION ---------- */}
            <div className="relative left-1/2 -translate-x-1/2  w-[1400px] h-[80px] mt-[-50px] bg-[#FCFCFC] rounded-[10px] shadow-[3px_6px_6px_0px_rgba(0,0,0,0.2)] z-20">

                {/* Tabs Section */}
               

                {/* Search Section */}
                <div className="flex items-center justify-between px-[34px] pt-[17px]">
                    {/* Search Input */}
                    <div className="flex items-center w-[60%] mt-1">
                        <Search size={18} className="text-[#1E1E1E] mr-2" />
                        <input
                            type="text"
                            placeholder="Search for Syndicate Properties"
                            className="w-full text-sm outline-none bg-transparent placeholder-[#A1A1A1]"
                        />
                    </div>

                   <div className="flex flex-row justify-between gap-6">
                     {/* Loc ate Icon */}
                    <button className="flex items-center justify-center w-[40px] h-[40px] bg-[#F4F4F4] rounded-full">
                        <LocateFixed size={18} className="text-[#00082A]" />
                    </button>

                    {/* Search Button */}
                    <button className="w-[110px] h-[42px] bg-[#00082A] text-[#FFFFFF] font-semibold text-[14px] rounded-[6px]">
                        Search
                    </button>
                   </div>
                </div>
            </div>

              <SyndicateResidential/>

           
        </div >
    );
};

export default SyndicateCoinvestDashboard;