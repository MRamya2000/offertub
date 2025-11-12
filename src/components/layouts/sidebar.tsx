// import { useState } from "react";
import React from "react";
import { NavLink } from "react-router-dom";
import { Home, CircleUser, Building2, Settings, Menu } from "lucide-react";

import FeaturedIcon from "../../assets/images/icon-park-outline_weixin-cards-offers.svg?react";
import SyndicateIcon from "../../assets/images/lets-icons_form-light.svg?react";
import ProjectIcon from "../../assets/images/lets-icons_form-light.svg?react";
import ValueAddedIcon from "../../assets/images/lets-icons_form-light.svg?react";

// ✅ Add type for props
interface SidebarProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const [activeItem, setActiveItem] = React.useState("Dashboard");

  const menuItems = [
    { name: "Dashboard", icon: Home },
    { name: "Asset Management", icon: Settings },
    { name: "Featured Offers", icon: FeaturedIcon },
    { name: "Featured Properties", icon: Building2 },
    { name: "Syndicate Co-Invest", icon: SyndicateIcon },
    { name: "Project Partnerships", icon: ProjectIcon },
    { name: "Value Added Services", icon: ValueAddedIcon },
  ];

  return (
    <>
      {/* ✅ MOBILE TOP BAR */}
      <div className="lg:hidden fixed top-0 left-0 w-full bg-[#00082A] z-[1000] flex items-center justify-between px-4 py-4">
        <a href="/home">
        <img
          src="/assets/images/dashboardLogo.svg"
          alt="Logo"
          className="w-[120px]"
        />
        </a>
        {/* 🔥 This now updates parent state */}
        <button onClick={() => setIsOpen((prev) => !prev)}>
          <Menu size={28} className="text-white" />
        </button>
      </div>

      {/* ✅ SIDEBAR */}
      <div
        className={`
          fixed left-0 w-[250px] bg-[#00082A] text-white flex flex-col transition-transform duration-300
          top-[64px] h-[calc(100vh-64px)]
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          z-[900]
          lg:top-0 lg:h-screen lg:translate-x-0 lg:z-[50]
        `}
      >
        {/* ✅ DESKTOP LOGO */}
        <div className="hidden lg:flex flex-col items-center py-[50px]">
          <a href="/home">
          <img
            src="/assets/images/dashboardLogo.svg"
            alt="Logo"
            className="w-[120px]"
          />
          </a>
        </div>

        {/* ✅ MENU */}
        <nav className="px-[12px] lg:gap-2 lg-xl:gap-2 xl:gap-4 flex flex-col sm:pt-[57px] pt-[56px] lg:pt-0">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.name;

            return (
              <NavLink
                key={item.name}
                to={`/${item.name.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => setActiveItem(item.name)}
                className="block w-full"
              >
                <div
                  className={`group flex items-center gap-[10px] text-[16px] px-[10px] py-[14px] rounded-[10px] transition-all
                    ${
                      isActive
                        ? "bg-gradient-to-r from-[#DDC17D] via-[#FFE6AA] to-[#C69A31] text-[#00082A] font-semibold"
                        : "text-[#cfcfcf] hover:text-white"
                    }`}
                >
                  <Icon
                    className={`
                      w-5 h-5 transition-all [&_*]:stroke-current
                      ${isActive ? "text-black" : ""}
                    `}
                  />
                  <span>{item.name}</span>
                </div>
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-auto pl-[24px] pb-[40px]">
          <NavLink
            to="/profile"
            className="flex items-center gap-[8px] text-[#E0C57E] hover:text-white no-underline"
          >
            <CircleUser size={30} />
            <span>Profile</span>
          </NavLink>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
