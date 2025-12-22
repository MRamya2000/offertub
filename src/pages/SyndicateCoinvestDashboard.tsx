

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
      <div className="w-full mx-auto h-[80px] bg-[#FCFCFC] rounded-[10px] shadow-[3px_6px_6px_0px_rgba(0,0,0,0.2)] z-20 max-w-[95%] 
      px-8 mt-[-30px] md:max-w-[850px] md:px-12 md:mt-[-50px] lg:max-w-[950px] lg:px-16 xl:max-w-[clamp(900px,75vw,1500px)] xl:px-0 xl:mt-[-45px]">
        {/* Search Section */}
        <div className="w-full box-border flex items-center justify-between px-[34px] pt-[17px]">
          {/* Search Input */}
          <div className="flex items-center flex-1 min-w-0 mt-[0.8px] mr-4">
            <Search size={18} className="text-[#1E1E1E] mr-2 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search for Syndicate Properties"
              className="w-full text-sm outline-none bg-transparent placeholder-[#A1A1A1] min-w-0"
            />
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-6 flex-shrink-0 mt-[0.8px]">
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


      
