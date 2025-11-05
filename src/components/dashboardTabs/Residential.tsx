import React from "react";
import { Heart } from "lucide-react";

const Residential = () => {
  const properties = [
    {
      id: 1,
      title: "Lakeside Villas",
      company: "Aqua Realty",
      image: "/assets/images/property1.svg",
      bg: "/assets/images/card-bg.svg",
      bedrooms: 4,
      bathrooms: 3,
      sqft: "1800 Sq Ft",
      price: "₹2.2 Cr",
    },
    {
      id: 2,
      title: "Hilltop Retreat",
      company: "Mountain Views Realty",
      image: "/assets/images/property2.svg",
      bg: "/assets/images/card-bg.svg",
      bedrooms: 5,
      bathrooms: 4,
      sqft: "2500 Sq Ft",
      price: "₹3.5 Cr",
    },
    {
      id: 3,
      title: "Urban Heights",
      company: "Skyline Developments",
      image: "/assets/images/property3.svg",
      bg: "/assets/images/card-bg.svg",
      bedrooms: 2,
      bathrooms: 2,
      sqft: "800 Sq Ft",
      price: "On Request",
    },
    {
      id: 4,
      title: "Garden Grove",
      company: "Bloom Realty",
      image: "/assets/images/property4.svg",
      bg: "/assets/images/card-bg.svg",
      bedrooms: 4,
      bathrooms: 3,
      sqft: "1600 Sq Ft",
      price: "₹1.8 Cr",
    },
    {
      id: 5,
      title: "Seaside Apartments",
      company: "Coastal Realty",
      image: "/assets/images/property5.svg",
      bg: "/assets/images/card-bg.svg",
      bedrooms: 3,
      bathrooms: 2,
      sqft: "1200 Sq Ft",
      price: "₹1.1 Cr",
    },
    {
      id: 6,
      title: "Cityscape Condos",
      company: "Metropolitan Realty",
      image: "/assets/images/property6.svg",
      bg: "/assets/images/card-bg.svg",
      bedrooms: 1,
      bathrooms: 1,
      sqft: "600 Sq Ft",
      price: "₹75 L",
    },
    {
      id: 7,
      title: "Cottage Lane",
      company: "Woodland Realty",
      image: "/assets/images/property7.svg",
      bg: "/assets/images/card-bg.svg",
      bedrooms: 3,
      bathrooms: 2,
      sqft: "1500 Sq Ft",
      price: "₹1.6 Cr",
    },
    {
      id: 8,
      title: "Riverside Bungalows",
      company: "Riverfront Properties",
      image: "/assets/images/property8.svg",
      bg: "/assets/images/card-bg.svg",
      bedrooms: 4,
      bathrooms: 3,
      sqft: "2200 Sq Ft",
      price: "₹2.0 Cr",
    },
    {
      id: 9,
      title: "Hilltop Villas",
      company: "Mountain View Properties",
      image: "/assets/images/property9.svg",
      bg: "/assets/images/card-bg.svg",
      bedrooms: 4,
      bathrooms: 3,
      sqft: "2500 Sq Ft",
      price: "₹2.5 Cr",
    },
    {
      id: 10,
      title: "City Center Flats",
      company: "Urban Living Co.",
      image: "/assets/images/property10.svg",
      bg: "/assets/images/card-bg.svg",
      bedrooms: 3,
      bathrooms: 2,
      sqft: "900 Sq Ft",
      price: "On Request",
    },
    {
      id: 11,
      title: "Lakeside Bungalows",
      company: "Nature Homes",
      image: "/assets/images/property11.svg",
      bg: "/assets/images/card-bg.svg",
      bedrooms: 3,
      bathrooms: 2,
      sqft: "1800 Sq Ft",
      price: "₹1.8 Cr",
    },
    {
      id: 12,
      title: "Downtown Studios",
      company: "Metro Living",
      image: "/assets/images/property12.svg",
      bg: "/assets/images/card-bg.svg",
      bedrooms: 1,
      bathrooms: 1,
      sqft: "600 Sq Ft",
      price: "₹55 L",
    },
  ];

  return (
    <div className="bg-[#F9F9F9] flex flex-col items-center justify-start w-full overflow-hidden">
      {/* Property Grid */}
      <div
        className="grid grid-cols-4 justify-center"
        style={{
          width: "1400px",
          columnGap: "14px", // X-axis gap
          rowGap: "18px",    // Y-axis gap
          marginTop: "0px",  // directly below floating tab
        }}
      >
        {properties.map((property) => (
          <div
            key={property.id}
            className="relative w-[400px] h-[138px] rounded-[12px] shadow-md hover:shadow-lg transition-all duration-300 bg-cover bg-center bg-no-repeat flex items-center overflow-hidden"
            style={{
              backgroundImage: `url(${property.bg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Property Image */}
            <div className="flex items-center">
              <img
                src={property.image}
                alt={property.title}
                className="object-cover rounded-[8px]"
                style={{
                  width: "130px",
                  height: "110px",
                  margin: "14px",
                }}
              />
            </div>

            {/* Property Info */}
            <div className="flex flex-col justify-center w-full px-3 pr-6">
              <h3 className="text-[15px] font-semibold text-[#00082A] leading-tight">
                {property.company}
              </h3>
              <p className="text-[13px] text-[#00082A] font-medium">
                {property.title}
              </p>

              <div className="flex flex-wrap gap-2 mt-1">
                <span className="bg-[#E8E8E8] text-[#00082A] text-[10px] font-semibold px-2 py-[2px] rounded">
                  {property.bedrooms} Bedroom
                </span>
                <span className="bg-[#E8E8E8] text-[#00082A] text-[10px] font-semibold px-2 py-[2px] rounded">
                  {property.bathrooms} Bath
                </span>
              </div>

              <p className="text-[11px] text-gray-600 mt-[4px]">
                {property.sqft}
              </p>
            </div>

            {/* Price */}
            <div className="absolute right-5 bottom-3 text-[#00082A] font-bold text-[16px]">
              {property.price}
            </div>

            {/* Favourite Icon */}
            <button className="absolute top-2 right-2 bg-white/80 p-[6px] rounded-full shadow hover:bg-white transition">
              <Heart size={14} className="text-[#CDA440]" />
            </button>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-gray-500 mt-4 mb-4">
        ALL RIGHTS RESERVED. OFFERTUB 2025
      </div>
    </div>
  );
};

export default Residential;
