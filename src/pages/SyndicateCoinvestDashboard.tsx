
// // import React, { useState } from "react";
// import { Search,  LocateFixed } from "lucide-react";
// // import { Building2, MapPin, Clock, Calendar, FileCheck } from 'lucide-react';
// // import Residential from "../components/dashboardTabs/Residential";
// import SyndicateResidential from "../components/SyndicateResidential";

// const SyndicateCoinvestDashboard = () => {
   


//     return (
//         <div className="flex flex-col bg-[#f9f9f9] ml-[250px]">
//             {/* ---------- UPPER SECTION ---------- */}
//             <div className=" ">
//                 {/* Left Color Block */}
//                 {/* <div className="w-1/6 bg-[#C7B08E] w-[368px]" /> */}

//                 {/* Center Image */}
//                 <div className=" flex items-center justify-center ">
//                     <img
//                         src="/assets/images/syndicatemainbg.svg"
//                         alt="Dashboard Banner"
//                         className="object-cover h-full w-full"
//                     />
//                 </div>

//                 {/* Right Color Block */}
//                 <div className="w-1/6 bg-[#1E1E1E] w-[374px]" />
//             </div>

//             {/* ---------- FLOATING TABS SECTION ---------- */}
//             <div className="relative left-1/2 -translate-x-1/2  w-[1400px] h-[80px] mt-[-50px] bg-[#FCFCFC] rounded-[10px] shadow-[3px_6px_6px_0px_rgba(0,0,0,0.2)] z-20">

//                 {/* Tabs Section */}
               

//                 {/* Search Section */}
//                 <div className="flex items-center justify-between px-[34px] pt-[17px]">
//                     {/* Search Input */}
//                     <div className="flex items-center w-[60%] mt-1">
//                         <Search size={18} className="text-[#1E1E1E] mr-2" />
//                         <input
//                             type="text"
//                             placeholder="Search for Syndicate Properties"
//                             className="w-full text-sm outline-none bg-transparent placeholder-[#A1A1A1]"
//                         />
//                     </div>

//                    <div className="flex flex-row justify-between gap-6">
//                      {/* Loc ate Icon */}
//                     <button className="flex items-center justify-center w-[40px] h-[40px] bg-[#F4F4F4] rounded-full">
//                         <LocateFixed size={18} className="text-[#00082A]" />
//                     </button>

//                     {/* Search Button */}
//                     <button className="w-[110px] h-[42px] bg-[#00082A] text-[#FFFFFF] font-semibold text-[14px] rounded-[6px]">
//                         Search
//                     </button>
//                    </div>
//                 </div>
//             </div>

//               <SyndicateResidential/>

           
//         </div >
//     );
// };

// export default SyndicateCoinvestDashboard;

import { Search, LocateFixed } from "lucide-react";
import SyndicateResidential from "../components/SyndicateResidential";

const SyndicateCoinvestDashboard = () => {
  return (
    <div className="flex flex-col bg-white ml-[250px] max-[1440px]:ml-[250px] max-[1280px]:ml-[200px] max-[1024px]:ml-[0px]">
      {/* ---------- UPPER SECTION ---------- */}
      <div className="">
        {/* Center Image */}
        <div className="flex items-center justify-center">
          <img
            src="/assets/images/syndicatemainbg.svg"
            alt="Dashboard Banner"
            className="object-cover h-full w-full"
          />
        </div>

        {/* Right Color Block */}
        <div className="w-1/6 bg-[#1E1E1E] w-[374px]" />
      </div>

      {/* ---------- FLOATING TABS SECTION (Search box) ---------- */}
<div
  className="
    w-full mx-auto
    h-[80px] mt-[-50px]
    bg-[#FCFCFC] rounded-[10px]
    shadow-[3px_6px_6px_0px_rgba(0,0,0,0.2)] z-20

    /* 1920px+ screens */
    2xl:max-w-[1400px]
    2xl:px-0

    /* 1440px screens */
    xl:max-w-[1050px]
    xl:px-0
    
    /* 1280px screens */
    max-[1280px]:max-w-[1100px]
    max-[1280px]:px-16

    /* 1024px screens */
    max-[1024px]:max-w-[900px]
    max-[1024px]:px-12

    /* 768px screens */
    max-[768px]:max-w-[95%]
    max-[768px]:px-8
    max-[768px]:mt-[-30px]
  "
>
  {/* Search Section */}
  <div className="w-full box-border flex items-center justify-between px-[34px] pt-[17px]">
    {/* Search Input */}
    <div className="flex items-center flex-1 min-w-0 mt-1 mr-4">
      <Search size={18} className="text-[#1E1E1E] mr-2 flex-shrink-0" />
      <input
        type="text"
        placeholder="Search for Syndicate Properties"
        className="w-full text-sm outline-none bg-transparent placeholder-[#A1A1A1] min-w-0"
      />
    </div>

    {/* Buttons */}
    <div className="flex items-center gap-6 flex-shrink-0">
      <button className="flex items-center justify-center w-[40px] h-[40px] bg-[#F4F4F4] rounded-full">
        <LocateFixed size={18} className="text-[#00082A]" />
      </button>

      <button className="w-[110px] h-[42px] bg-[#00082A] text-[#FFFFFF] font-semibold text-[14px] rounded-[6px]">
        Search
      </button>
    </div>
  </div>
</div>



      <SyndicateResidential />
    </div>
  );
};

export default SyndicateCoinvestDashboard;
