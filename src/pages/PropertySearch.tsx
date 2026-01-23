// src/pages/dashboard.tsx
import { useState } from "react";
import { Upload } from "lucide-react";
import Sidebar from "../components/layouts/sidebar";
import Residential from "../components/PropertySearchtabs/Residential";
import Commercial from "../components/PropertySearchtabs/Commercial";
import Farmlands from "../components/PropertySearchtabs/Farmlands";
import Industrial from "../components/PropertySearchtabs/Industrial";
import { Search, ChevronDown, LocateFixed } from "lucide-react";
// const [selectedPropertyType, setSelectedPropertyType] = useState<string>("All");


const PropertySearch = () => {
  const [activeTab, setActiveTab] = useState("Residential");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  const renderTabContent = () => {
    switch (activeTab) {
      case "Commercial":
        return <Commercial />;
      case "Plots":
        return <Farmlands />;
      case "Industrial":
        return <Industrial />;
      default:
        return <Residential />;
    }
  };
  const getPropertyTypeOptions = (tab: string) => {
    const categoryLower = tab.toLowerCase();
    switch (categoryLower) {
      case 'residential':
        return [
          { value: 'Apartment/Flat', label: 'Apartment/Flat' },
          { value: 'Villa', label: 'Villa' },
          { value: 'Independent House', label: 'Independent House' },
          { value: 'Row House/Town House', label: 'Row House/Town House' },
          { value: 'PentHouse/Studio Apartment', label: 'Penthouse/Studio Apartment' },
          { value: 'Serviced Apartment', label: 'Serviced Apartment' }
        ];
      case 'commercial':
        return [
          { value: 'Office Space', label: 'Office Space' },
          { value: 'Retail Shop', label: 'Retail Shop' },
          { value: 'Showroom', label: 'Showroom' },
        ];
      case 'industrial':
        return [
          { value: 'Warehouse', label: 'Warehouse' },
          { value: 'Factory/Manufacturing Unit', label: 'Factory/Manufacturing Unit' },
          { value: 'Industrial Shed', label: 'Industrial Shed' },
          { value: 'Logistics Park', label: 'Logistics Park' },
          { value: 'Cold Storage', label: 'Cold Storage' },
        ];
      case 'plots': // your Farmlands tab
      case 'plot/farmlands':
        return [
          { value: 'Residential Plot', label: 'Residential Plot' },
          { value: 'Commercial Plot', label: 'Commercial Plot' },
          { value: 'Agricultural Land', label: 'Agricultural Land' },
          { value: 'Industrial Plot', label: 'Industrial Plot' }
        ];
      default:
        return [];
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
        <div className="relative z-20 flex justify-center -mt-[71px] px-4">
          <div className="w-full max-w-[1400px] bg-[#FCFCFC] rounded-[10px] shadow-[3px_6px_6px_0px_rgba(0,0,0,0.2)] flex flex-col">
            {/* Tabs Section */}
            <div className="flex justify-around pt-[24px] flex-wrap gap-y-4 px-4">
              {["Residential", "Commercial", "Plots", "Industrial"].map(
                (tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`relative text-center font-semibold text-[18px] sm:text-[20px] tracking-wide transition-all duration-300 border-none bg-transparent ${activeTab === tab ? "text-[#000A35]" : "text-[#00082A]"
                      }`}
                  >
                    {tab}
                    {/* Underline for active tab */}
                    {activeTab === tab && (
                      <span className="absolute left-1/2 -translate-x-1/2 bottom-[-16px] w-[100px] sm:w-[120px] h-[4px] bg-[#CDA440] rounded-full"></span>
                    )}
                  </button>
                )
              )}
            </div>

            {/* Horizontal divider */}
            <div className="w-full h-[1px] bg-[#D9D9D9] mt-[16px]" />

            {/* Search Section */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-[16px] sm:px-[24px] md:px-[32px] py-[10px]">
              {/* Dropdown */}
              <div className="relative flex items-center">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 text-[14px] text-[#656565] font-medium bg-transparent border-none"
                >
                  All {activeTab}
                  <ChevronDown
                    size={14}
                    className={`text-gray-500 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>

                {/* Dropdown Menu */}
                {/* Dropdown Menu */}
                {dropdownOpen && (
                  <div className="absolute top-[30px] left-0 bg-white rounded-lg shadow-lg w-44 z-30">
                    {/* Use dynamic options */}
                    {getPropertyTypeOptions(activeTab).map((option) => (
                      <div
                        key={option.value}
                        onClick={() => {
                          console.log("Selected:", option.value);
                          setDropdownOpen(false);
                        }}
                        className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                      >
                        {option.label}
                      </div>
                    ))}
                  </div>
                )}

              </div>

              {/* Vertical Line */}
              <div className="hidden sm:block w-[1px] h-[60px] bg-[#D9D9D9]" />

              {/* Search Input */}
              <div className="flex items-center flex-1 min-w-[200px] sm:min-w-[250px] md:min-w-[350px] max-w-[600px]">
                <Search size={18} className="text-[#656565] mr-2 2xl:-ml-20" />
                <input
                  type="text"
                  placeholder="Search for locations"
                  className="w-full text-sm outline-none bg-transparent placeholder-[#A1A1A1]"
                />
              </div>

              {/* Locate Icon */}
              <button className="flex items-center justify-center w-[40px] h-[40px] bg-[#F4F4F4] rounded-full flex-shrink-0">
                <LocateFixed size={18} className="text-[#00082A]" />
              </button>

              {/* Search Button */}
              <button className="w-[110px] h-[42px] bg-[#00082A] text-[#FFFFFF] font-semibold text-[14px] rounded-[6px] flex-shrink-0">
                Search
              </button>
            </div>
          </div>
        </div>
        <div className="flex justify-end item-end mr-10 mt-5 " >
          <a href="/upload-property">
            <button className="bg-[#C69A31] rounded-md text-sm px-4 py-2 text-white" >
              <Upload className="inline-block mr-2 w-4 h-4 " />
              Upload Property
            </button>
          </a>
        </div>

        {/* ---------- TAB CONTENT SECTION ---------- */}
        <div className=" px-4 sm:px-8">{renderTabContent()}</div>

       
      </div>``
    </>
  );
};

export default PropertySearch;
