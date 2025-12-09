<<<<<<< HEAD:src/components/dashboardTabs/SyndicateResidential.tsx
import React from "react";
import { Heart, Maximize2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const PropertyCard = () => {
  const properties = [
    {
      id: 1,
      title: "Aqua Realty",
      subtitle: "Lakeside Villas",
      bedrooms: 4,
      bathrooms: 3,
      price: "₹2.2 Cr",
      pricePerSqFt: "₹12222/Sq Ft",
      area: "1800 Sq Ft",
      image: "/assets/images/LakesideVillas.svg",
      progress: 65,
      investors: "10/24 Investors"
    },
    {
      id: 2,
      title: "Zenith Homes",
      subtitle: "Sunset Apartments",
      bedrooms: 5,
      bathrooms: 4,
      price: "₹3.5 Cr",
      pricePerSqFt: "₹11,000/Sq Ft",
      area: "1650 Sq Ft",
      image: "/assets/images/hilltopRetreat.svg",
      progress: 70,
      investors: "8/16 Investors"
    },
    {
      id: 3,
      title: "Skyline Developments",
      subtitle: "Urban Heights",
      bedrooms: 2,
      bathrooms: 2,
      price: "₹3.0 Cr",
      pricePerSqFt: "₹11,250/Sq Ft",
      area: "800 Sq Ft",
      image: "/assets/images/urbanHeights.svg",
      progress: 45,
      investors: "8/15 Investors"
    },
    {
      id: 4,
      title: "Bloom Realty",
      subtitle: "Garden Grove",
      bedrooms: 4,
      bathrooms: 3,
      price: "₹1.8 Cr",
      pricePerSqFt: "₹11,600/Sq Ft",
      area: "1600 Sq Ft",
      image: "/assets/images/gardenGrove.svg",
      progress: 80,
      investors: "22/25 Investors"
    }
  ];
  const navigate = useNavigate();
  

  return (
    <div className="flex flex-col items-center w-full bg-[#F9F9F9] mt-[42px] px-4">
      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-4 gap-4 md:gap-6 lg:gap-8 w-full max-w-[1920px] mx-auto">
        {properties.map((property) => (
          <div
            key={property.id}
            className="relative bg-[url('/assets/images/residental_bg_img.svg')] bg-cover bg-center bg-no-repeat
             rounded-[15px] shadow-[0_-4px_25px_rgba(0,0,0,0.1),0_4px_25px_rgba(0,0,0,0.1)] 
             w-full max-w-[380px] mx-auto 
             sm:max-w-[320px] 
             md:max-w-[340px] 
             lg:max-w-[360px] 
             xl:max-w-[380px] 
             2xl:max-w-[400px]
             flex flex-col p-3 sm:p-4 md:p-[14px] gap-3 sm:gap-[10px] cursor-pointer hover:scale-[1.02] transition-transform duration-300"
          >
            <div className="flex gap-3 sm:gap-[10px]">
              {/* Property Image - Responsive */}
              <img
                src={property.image}
                alt={property.title}
                onClick={(e) => {
                  e.stopPropagation();
                  navigate("/lakeside-villas");
                }}
                className="w-[100px] h-[90px] sm:w-[110px] sm:h-[100px] md:w-[120px] md:h-[110px] lg:w-[130px] lg:h-[110px] object-cover rounded-[8px] cursor-pointer"
              />

              {/* Content Section */}
              <div className="flex flex-col justify-between flex-1">
                <div>
                  <p className="text-xs sm:text-[12px] md:text-[13px] lg:text-[14px] text-[#656565] font-medium">{property.title}</p>
                  <p className="text-sm sm:text-[14px] md:text-[15px] lg:text-[16px] font-semibold text-[#000A35]">{property.subtitle}</p>
                </div>

                <div className="flex gap-1 sm:gap-[6px] flex-wrap">
                  <div className="flex items-center gap-1 sm:gap-[4px] bg-[#000A35] text-white text-[8px] sm:text-[9px] md:text-[10px] px-2 sm:px-[6px] py-[2px] rounded-[12px] font-medium">
                    <span>{property.bedrooms} Bed</span>
                  </div>
                  <div className="flex items-center gap-1 sm:gap-[4px] bg-[#000A35] text-white text-[8px] sm:text-[9px] md:text-[10px] px-2 sm:px-[6px] py-[2px] rounded-[12px] font-medium">
                    <span>{property.bathrooms} Bath</span>
                  </div>
                </div>

                {/* Area and Price Section - Responsive */}
                <div className="flex justify-between items-end mt-1 sm:mt-0">
                  <div className="flex flex-col gap-1">
                    <p className="text-[10px] sm:text-[11px] md:text-[12px] text-[#808080] font-medium">
                      {property.pricePerSqFt}
                    </p>
                    <div className="flex items-center gap-1 sm:gap-[4px] text-[#808080]">
                      <Maximize2 size={14} className="sm:w-4 sm:h-4" />
                      <span className="text-[12px] sm:text-[13px] md:text-[14px] font-medium text-[#808080]">{property.area}</span>
                    </div>
                  </div>
                  <p className="text-[16px] sm:text-[18px] md:text-[20px] font-semibold text-[#000A35]">{property.price}</p>
                </div>
              </div>

              {/* Favorite (Heart) Icon */}
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                }}
                className="absolute top-2 sm:top-[10px] right-2 sm:right-[10px]"
              >
                <Heart size={16} className="sm:w-4 sm:h-4 md:w-[18px] md:h-[18px] text-[#C69A31]" fill="currentColor" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="mb-1 sm:mb-2">
              <div className="relative bg-[#D9D9D9] rounded-full h-1.5 sm:h-2 overflow-hidden">
                <div
                  className="absolute left-0 top-0 bottom-0 bg-[#C69A31] rounded-full transition-all duration-700"
                  style={{ width: `${property.progress}%` }}
                />
              </div>
            </div>

            {/* Investors Info and Button - Responsive */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-4">
              {/* Investors Info */}
              <div>
                <p className="text-[11px] sm:text-[12px] md:text-[13px] font-semibold text-[#808080]">{property.investors}</p>
                <p className="text-[13px] sm:text-[14px] md:text-[15px] text-[#000A35]">Join other investors!</p>
              </div>

              {/* View Details Button */}
              <button className="px-4 py-1 sm:px-5 sm:py-1 border border-[#00082A] text-[#000A35] rounded-full bg-white shadow-sm hover:bg-[#0F1A3D] hover:text-white transition-all duration-300 whitespace-nowrap text-[11px] sm:text-[12px] font-medium self-start sm:self-auto">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* View More Button - Responsive */}
      <div className="mt-6 sm:mt-8 md:mt-[34px] mb-6 sm:mb-8 md:mb-[43px] flex flex-col items-center font-medium">
        <p className="cursor-pointer flex items-center gap-1 sm:gap-[6px] text-[14px] sm:text-[15px] md:text-[16px] text-[#5A5A5A]">
          View more properties <span className="text-lg">↓</span>
        </p>
      </div>
    </div>
  );
};

=======

import React from "react";
import { Heart, Maximize2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const PropertyCard = () => {
  const properties = [
    {
      id: 1,
      title: "Aqua Realty",
      subtitle: "Lakeside Villas",
      bedrooms: 4,
      bathrooms: 3,
      price: "₹2.2 Cr",
      pricePerSqFt: "₹12222/Sq Ft",
      area: "1800 Sq Ft",
      image: "/assets/images/LakesideVillas.svg",
      progress: 65,
      investors: "10/24 Investors"
    },
    {
      id: 2,
      title: "Zenith Homes",
      subtitle: "Sunset Apartments",
      bedrooms: 5,
      bathrooms: 4,
      price: "₹3.5 Cr",
      pricePerSqFt: "₹11,000/Sq Ft",
      area: "1650 Sq Ft",
      image: "/assets/images/hilltopRetreat.svg",
      progress: 70,
      investors: "8/16 Investors"
    },
    {
      id: 3,
      title: "Skyline Developments",
      subtitle: "Urban Heights",
      bedrooms: 2,
      bathrooms: 2,
      price: "₹3.0 Cr",
      pricePerSqFt: "₹11,250/Sq Ft",
      area: "800 Sq Ft",
      image: "/assets/images/urbanHeights.svg",
      progress: 45,
      investors: "8/15 Investors"
    },
    {
      id: 4,
      title: "Bloom Realty",
      subtitle: "Garden Grove",
      bedrooms: 4,
      bathrooms: 3,
      price: "₹1.8 Cr",
      pricePerSqFt: "₹11,600/Sq Ft",
      area: "1600 Sq Ft",
      image: "/assets/images/gardenGrove.svg",
      progress: 80,
      investors: "22/25 Investors"
    }
  ];
  const navigate = useNavigate();
  

  return (
    <div className="flex flex-col items-center w-full bg-[#F9F9F9] mt-[42px] ">
      <div className="grid grid-cols-4 gap-x-[14px] gap-y-[16px] ">
        {properties.map((property) => (
          <div
            key={property.id}
            className="relative bg-[url('/assets/images/residental_bg_img.svg')] bg-cover bg-center bg-no-repeat
             rounded-[15px] shadow-[0_-4px_25px_rgba(0,0,0,0.1),0_4px_25px_rgba(0,0,0,0.1)] 
              w-[380px] flex flex-col p-[14px] gap-[10px] cursor-pointer"
          >
            <div className="flex gap-[10px]">
              {/* Property Image */}
              <img
          src={property.image}
          alt={property.title}
          onClick={(e) => {
            e.stopPropagation(); // Prevent triggering parent div's navigate
            navigate("/lakeside-villas"); // Navigate to LakesideVillasDashboard
          }}
          className="w-[130px] h-[110px] object-cover rounded-[8px] cursor-pointer"
        />

              {/* Content Section */}
              <div className="flex flex-col justify-between flex-1">
                <div>
                  <p className="text-[14px] text-[#656565] font-medium">{property.title}</p>
                  <p className="text-[16px] font-semibold text-[#000A35]">{property.subtitle}</p>
                </div>

                <div className="flex gap-[6px]">
                  <div className="flex items-center gap-[4px] bg-[#000A35] text-white text-[10px] px-[6px] py-[2px] rounded-[12px] font-medium">
                    <span>{property.bedrooms} Bedroom</span>
                  </div>
                  <div className="flex items-center gap-[4px] bg-[#000A35] text-white text-[10px] px-[6px] py-[2px] rounded-[12px] font-medium">
                    <span>{property.bathrooms} Bath</span>
                  </div>
                </div>

                {/* Area and Price Section */}
                <div className="flex justify-between items-end">
                  <div className="flex flex-col gap-[px]">
                    <p className="text-[12px] text-[#808080] font-medium">
                      {property.pricePerSqFt}
                    </p>
                    <div className="flex items-center gap-[4px] text-[#808080]">
                      <Maximize2 size={16} />
                      <span className="text-[14px] font-medium text-[#808080] mb-[-2px]">{property.area}</span>
                    </div>
                  </div>
                  <p className="text-[20px] font-semibold text-[#000A35] mb-[-4px]">{property.price}</p>
                </div>
              </div>

              {/* Favorite (Heart) Icon */}
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                }}
                className="absolute top-[10px] right-[10px]"
              >
                <Heart size={18} className="text-[#C69A31]" fill="currentColor" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="mb-2">
              <div className="relative bg-[#D9D9D9] rounded-full h-2 overflow-hidden">
                <div
                  className="absolute left-0 top-0 bottom-0 bg-[#C69A31] rounded-full transition-all duration-700"
                  style={{ width: `${property.progress}%` }}
                />
              </div>
            </div>

            {/* Investors Info and Button */}
            <div className="flex flex-row justify-between items-center gap-4">
              {/* Investors Info */}
              <div>
                <p className="text-[13px] font-semibold text-[#808080]">{property.investors}</p>
                <p className="text-[15px] text-[#000A35] mt-1">Join other investors!</p>
              </div>

              {/* View Details Button */}
              <button className="px-5 py-1 mt-3 border border-[#00082A] text-[#000A35] rounded-full bg-white shadow-sm hover:bg-[#0F1A3D] hover:text-white transition-all duration-300 whitespace-nowrap text-[12px] font-medium">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-[34px] mb-[43px] flex flex-col items-center font-medium">
        <p className="cursor-pointer flex items-center gap-[6px] text-[16px] text-[#5A5A5A]">
          View more properties <span>↓</span>
        </p>
      </div>
      
    </div>
     
  );
};

>>>>>>> 29ead7c589d4a7c465ad9b421b297e6a7cf8cbe6:src/components/PropertySearchtabs/SyndicateResidential.tsx
export default PropertyCard;