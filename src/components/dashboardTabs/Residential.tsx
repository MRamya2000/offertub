import React from "react";
import { Heart } from "lucide-react";

const Residential = () => {
  const properties = [
    {
      id: 1,
      image: "/assets/images/property1.svg",
      company: "Aqua Realty",
      title: "Lakeside Villas",
      bedrooms: 4,
      bathrooms: 3,
      sqft: "1800 Sq Ft",
      price: "₹2.2 Cr",
    },
    {
      id: 2,
      image: "/assets/images/property2.svg",
      company: "Mountain Views Realty",
      title: "Hilltop Retreat",
      bedrooms: 5,
      bathrooms: 4,
      sqft: "2500 Sq Ft",
      price: "₹3.5 Cr",
    },
    {
      id: 3,
      image: "/assets/images/property3.svg",
      company: "Skyline Developments",
      title: "Urban Heights",
      bedrooms: 2,
      bathrooms: 2,
      sqft: "800 Sq Ft",
      price: "On Request",
    },
    {
      id: 4,
      image: "/assets/images/property4.svg",
      company: "Bloom Realty",
      title: "Garden Grove",
      bedrooms: 4,
      bathrooms: 3,
      sqft: "1600 Sq Ft",
      price: "₹1.8 Cr",
    },
    {
      id: 5,
      image: "/assets/images/property5.svg",
      company: "Coastal Realty",
      title: "Seaside Apartments",
      bedrooms: 3,
      bathrooms: 2,
      sqft: "1200 Sq Ft",
      price: "₹1.1 Cr",
    },
    {
      id: 6,
      image: "/assets/images/property6.svg",
      company: "Metropolitan Realty",
      title: "Cityscape Condos",
      bedrooms: 1,
      bathrooms: 1,
      sqft: "600 Sq Ft",
      price: "₹75 L",
    },
    {
      id: 7,
      image: "/assets/images/property7.svg",
      company: "Woodland Realty",
      title: "Cottage Lane",
      bedrooms: 3,
      bathrooms: 2,
      sqft: "1500 Sq Ft",
      price: "₹1.6 Cr",
    },
    {
      id: 8,
      image: "/assets/images/property8.svg",
      company: "Riverfront Properties",
      title: "Riverside Bungalows",
      bedrooms: 4,
      bathrooms: 3,
      sqft: "2200 Sq Ft",
      price: "₹2.0 Cr",
    },
    {
      id: 9,
      image: "/assets/images/property9.svg",
      company: "Mountain View Properties",
      title: "Hilltop Villas",
      bedrooms: 4,
      bathrooms: 3,
      sqft: "2500 Sq Ft",
      price: "₹2.5 Cr",
    },
    {
      id: 10,
      image: "/assets/images/property10.svg",
      company: "Urban Living Co.",
      title: "City Center Flats",
      bedrooms: 3,
      bathrooms: 2,
      sqft: "900 Sq Ft",
      price: "On Request",
    },
    {
      id: 11,
      image: "/assets/images/property11.svg",
      company: "Nature Homes",
      title: "Lakeside Bungalows",
      bedrooms: 3,
      bathrooms: 2,
      sqft: "1800 Sq Ft",
      price: "₹1.8 Cr",
    },
    {
      id: 12,
      image: "/assets/images/property12.svg",
      company: "Metro Living",
      title: "Downtown Studios",
      bedrooms: 1,
      bathrooms: 1,
      sqft: "600 Sq Ft",
      price: "₹55 L",
    },
  ];

  return (
    <section className="relative bg-[#F9F9F9] pb-10 pt-8 px-10 lg:px-16">
      {/* --- GRID --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {properties.map((p) => (
          <article
            key={p.id}
            className="bg-white rounded-[14px] shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-[#F0F0F0]"
          >
            {/* Image */}
            <div className="relative h-[180px] w-full">
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-full object-cover"
              />
              <button className="absolute top-3 right-3 bg-white/70 backdrop-blur-sm p-2 rounded-full shadow-sm hover:bg-white">
                <Heart size={16} className="text-[#CDA440]" />
              </button>
            </div>

            {/* Info */}
            <div className="p-4 flex flex-col justify-between h-[150px]">
              <div>
                <h4 className="text-[#00082A] text-base font-semibold leading-tight">
                  {p.company}
                </h4>
                <p className="text-[#00082A] text-[15px] font-bold leading-tight">
                  {p.title}
                </p>

                <div className="flex gap-2 mt-2">
                  <span className="bg-[#ECECEC] text-[#00082A] text-xs font-semibold px-2 py-[2px] rounded">
                    {p.bedrooms} Bedroom
                  </span>
                  <span className="bg-[#ECECEC] text-[#00082A] text-xs font-semibold px-2 py-[2px] rounded">
                    {p.bathrooms} Bath
                  </span>
                </div>

                <p className="text-[#6B6B6B] text-xs mt-1">{p.sqft}</p>
              </div>

              <div className="text-right text-[#00082A] text-lg font-bold">
                {p.price}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* --- View More --- */}
      <div className="flex justify-center mt-10">
        <button className="flex items-center gap-2 text-[#00082A] font-medium hover:underline">
          View more properties
          <span className="text-xl">↓</span>
        </button>
      </div>

      {/* --- Footer --- */}
      <p className="text-center text-xs text-gray-500 mt-6">
        ALL RIGHTS RESERVED. OFFERTUB 2025
      </p>
    </section>
  );
};

export default Residential;
