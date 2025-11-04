import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import image1 from "../../assets/images/asset_icon.png";

import {
  Home,
  Settings,
  NotebookText, // Placeholder for icon
  Building2,
  Handshake, // Placeholder for icon
  Layers,
  Shapes,
  CircleUser,
} from "lucide-react";

const Sidebar = () => {
  // Set a default active item that matches the screenshot context
  const [activeItem, setActiveItem] = useState("Dashboard");

  const menuItems = [
    { name: "Dashboard", icon: <Home size={18} />, path: "" },
    { name: "Asset Management", icon: <Settings size={18} /> },
    { name: "Featured Offers", icon: <NotebookText size={18} /> },
    { name: "Featured Properties", icon: <Building2 size={18} /> },
    { name: "Syndicate Co-Invest", icon: <Handshake size={18} /> },
    { name: "Project Partnerships", icon: <Layers size={18} /> },
    { name: "Value Added Services", icon: <Shapes size={18} /> },
  ];

  return (
    <div className="flex flex-col justify-between h-screen w-[250px] bg-[#00082A] text-black fixed"> 
      {/* Logo Section */}
      <div>
        <div className="flex flex-col items-center py-6 pt-[50px] mb-[32px]">
          <img
            src="/assets/images/dashboardLogo.svg"
            alt="Offertub Logo"
            className="w-[120px] h-auto"
          />
        </div>

        {/* Menu Items */}
        {/* Adjusted spacing to space-y-3 and removed outer px-4 from nav */}
        {/* put this inside your sidebar component */}
        <nav className="px-[12px] flex flex-col ">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={`/${item.name.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setActiveItem(item.name)}
              className="block w-full no-underline" // keep link block-level & full width
            >
              {/* inner block controls padding, rounded corners and the active background */}
              <div
                className={`flex items-center gap-[6px] text-[14px] text-[#cfcfcf] transition-all duration-300  rounded-[10px]
          px-[8px] py-[17px]
          ${activeItem === item.name ? "text-[#00082A] font-medium" : "text-black/80 hover:text-black "}`}
                style={
                  activeItem === item.name
                    ? {
                      background:
                        "linear-gradient(90deg, #DDC17D 37.98%, #FFE6AA 51.91%, #C69A31 100%)",
                    }
                    : {}
                }
              >
                <span className={`${activeItem === item.name ? "text-[#00082A]" : "text-balck/80"}`}>
                  {item.icon}
                </span>
                <span className={`${activeItem === item.name ? "text-[#00082A]" : "text-balck/80"}`}>{item.name}</span>
              </div>
            </NavLink>
          ))}
        </nav>


      </div>

      {/* Profile Section */}
      <div className="pl-[24px] pb-[40px] gap-[8px]"> {/* Used mt-auto to push to bottom if content is short */}
        <NavLink
          to="/profile"
          // Using similar styling for the profile link
          className="flex items-center gap-[8px] text-white/90 hover:text-white no-underline text-[#E0C57E]"
        >
          <CircleUser size={30} />
          <span>Profile</span>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;