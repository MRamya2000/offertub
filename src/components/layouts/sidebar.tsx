// import { useState } from "react";
import React from "react";
import { NavLink } from "react-router-dom";
import { Home, CircleUser, Building2, Settings, Menu } from "lucide-react";

import FeaturedIcon from "../../assets/images/icon-park-outline_weixin-cards-offers.svg?react";
import SyndicateIcon from "../../assets/images/lets-icons_form-light.svg?react";
import ProjectIcon from "../../assets/images/lets-icons_form-light.svg?react";
import ValueAddedIcon from "../../assets/images/lets-icons_form-light.svg?react";

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const menuItems = [
    { name: "Property Search", icon: Home, path: "/property-search" },
    { name: "Asset Management", icon: Settings, path: "/asset-management" },
    { name: "Early Bird Offers", icon: FeaturedIcon, path: "/earlybirdoffers" },
    { name: "Featured Properties", icon: Building2, path: "/featured-properties" },
    { name: "Syndicate Co-Invest", icon: SyndicateIcon, path: "/syndicate-coinvest" },
    { name: "UDS", icon: SyndicateIcon, path: "/uds" },
    { name: "Project Partnerships", icon: ProjectIcon, path: "/project-partnerships" },
    { name: "Value Added Services", icon: ValueAddedIcon, path: "/value-added-services" },
  ];

  return (
    <>
      {/* ✅ MOBILE TOP BAR */}
      <div className="lg:hidden fixed top-0 left-0 w-full bg-[#00082A] z-[1000] flex items-center justify-between px-4 py-4">
        <NavLink to="/mydashboard">
          <img
            src="/assets/images/OfferTub-Logo.svg"
            alt="Logo"
            className="w-[120px]"
          />
        </NavLink>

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
          <NavLink to="/mydashboard">
            <img
              src="/assets/images/OfferTub-Logo.svg"
              alt="Logo"
              className="w-[120px]"
            />
          </NavLink>
        </div>

        {/* ✅ MENU */}
        <nav className="px-[12px] lg:gap-2 lg-xl:gap-0 xl:gap-0 flex flex-col sm:pt-[57px] pt-[56px] lg:pt-0">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `group flex items-center gap-[10px] text-[16px] px-[10px] py-[14px] rounded-[10px] transition-all
                  ${isActive
                    ? "bg-gradient-to-r from-[#DDC17D] via-[#FFE6AA] to-[#C69A31] text-[#00082A] font-semibold"
                    : "text-[#cfcfcf] hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`
                        w-5 h-5 transition-all [&_*]:stroke-current
                        ${isActive ? "text-black" : ""}
                      `}
                    />
                    <span>{item.name}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-auto px-[20px] pb-[40px]">
          <NavLink
            to="/mydashboard"
            className={({ isActive }) =>
              ` flex items-center gap-[10px] text-[16px] px-[10px] py-[12px] rounded-[10px] transition-all
                  ${isActive
                ? "bg-gradient-to-r from-[#DDC17D] via-[#FFE6AA] to-[#C69A31] text-[#00082A] font-semibold"
                : "text-[#cfcfcf] hover:text-white"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <CircleUser
                  size={30}
                  className={`${isActive ? "text-black" : ""}`}
                />
                <span>Profile</span>
              </>
            )}
          </NavLink>
        </div>
      </div>
    </>
  );
};

export default Sidebar;