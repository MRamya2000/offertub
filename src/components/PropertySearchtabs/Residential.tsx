
import { Heart, Maximize2 } from "lucide-react";
// import { useNavigate } from "react-router-dom";


const Residential = () => {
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
    },
    {
      id: 2,
      title: "Mountain Views Realty",
      subtitle: "Hilltop Retreat",
      bedrooms: 5,
      bathrooms: 4,
      price: "₹3.5 Cr",
      pricePerSqFt: "₹14000/Sq Ft",
      area: "2500 Sq Ft",
      image: "/assets/images/hilltopRetreat.svg",
    },
    {
      id: 3,
      title: "Skyline Developments",
      subtitle: "Urban Heights",
      bedrooms: 2,
      bathrooms: 2,
      price: "On Request",
      pricePerSqFt: "₹11250/Sq Ft",
      area: "800 Sq Ft",
      image: "/assets/images/urbanHeights.svg",
    },
    {
      id: 4,
      title: "Bloom Realty",
      subtitle: "Garden Grove",
      bedrooms: 4,
      bathrooms: 3,
      price: "₹1.8 Cr",
      pricePerSqFt: "₹11600/Sq Ft",
      area: "1600 Sq Ft",
      image: "/assets/images/gardenGrove.svg",
    },
    {
      id: 5,
      title: "Coastal Realty",
      subtitle: "Seaside Apartments",
      bedrooms: 3,
      bathrooms: 2,
      price: "₹1.1 Cr",
      pricePerSqFt: "₹9167/Sq Ft",
      area: "1200 Sq Ft",
      image: "/assets/images/seasideApartments.svg",
    },
    {
      id: 6,
      title: "Metropolitan Realty",
      subtitle: "Cityscape Condos",
      bedrooms: 1,
      bathrooms: 1,
      price: "₹75 L",
      pricePerSqFt: "₹12500/Sq Ft",
      area: "600 Sq Ft",
      image: "/assets/images/cityscapeCondos.svg",
    },
    {
      id: 7,
      title: "Woodland Realty",
      subtitle: "Cottage Lane",
      bedrooms: 3,
      bathrooms: 2,
      price: "₹1.6 Cr",
      pricePerSqFt: "₹10667/Sq Ft",
      area: "1500 Sq Ft",
      image: "/assets/images/cottageLane.svg",
    },
    {
      id: 8,
      title: "Riverfront Properties",
      subtitle: "Riverside Bungalows",
      bedrooms: 4,
      bathrooms: 3,
      price: "₹2.0 Cr",
      pricePerSqFt: "₹9091/Sq Ft",
      area: "2200 Sq Ft",
      image: "/assets/images/riversideBungalows.svg",
    },
    {
      id: 9,
      title: "Mountain View Properties",
      subtitle: "Hilltop Villas",
      bedrooms: 4,
      bathrooms: 3,
      price: "₹2.5 Cr",
      pricePerSqFt: "₹10000/Sq Ft",
      area: "2500 Sq Ft",
      image: "/assets/images/hilltopVillas.svg",
    },
    {
      id: 10,
      title: "Urban Living Co.",
      subtitle: "City Center Flats",
      bedrooms: 3,
      bathrooms: 2,
      price: "On Request",
      pricePerSqFt: "₹8889/Sq Ft",
      area: "900 Sq Ft",
      image: "/assets/images/cityCenterFlats.svg",
    },
    {
      id: 11,
      title: "Nature Homes",
      subtitle: "Lakeside Bungalows",
      bedrooms: 3,
      bathrooms: 2,
      price: "₹1.8 Cr",
      pricePerSqFt: "₹10000/Sq Ft",
      area: "1800 Sq Ft",
      image: "/assets/images/lakesideBungalows.svg",
    },
    {
      id: 12,
      title: "Metro Living",
      subtitle: "Downtown Studios",
      bedrooms: 1,
      bathrooms: 1,
      price: "₹55 L",
      pricePerSqFt: "₹9167/Sq Ft",
      area: "600 Sq Ft",
      image: "/assets/images/downtownStudios.svg",
    },
  ];
// const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center w-full bg-[#F9F9F9] mt-[42px] px-4">
      {/* Responsive Grid */}
      <div
        className="
          grid 
          2xl:grid-cols-4 
          xl:grid-cols-3 
          lg:grid-cols-2 
          md:grid-cols-2 
          sm:grid-cols-2 
          gap-x-[14px] gap-y-[16px] 
          justify-items-center
          w-full max-w-[1600px]
        "
      >
        {properties.map((property) => (
          <div
            key={property.id}
            className="
              relative 
              bg-[#FFFFFF] 
              bg-[url('/assets/images/residental_bg_img.svg')] 
              bg-cover bg-center bg-no-repeat 
              rounded-[10px] 
              shadow-[0_0_15px_0_rgba(0,0,0,0.15)] 
              transition-all duration-300 
              w-full max-w-[400px] min-h-[138px] h-auto
              flex p-[14px] gap-[10px] items-start
              2xl:scale-100 xl:scale-[0.96] lg:scale-[0.93] md:scale-[0.9]
              xl:p-[12px] lg:p-[10px] md:p-[8px]
            "
          >
            {/* Property Image */}
            <img
              src={property.image}
              alt={property.title}
              className="
                object-cover rounded-[8px] flex-shrink-0
                w-[130px] h-auto 2xl:h-[110px]
                xl:w-[120px] lg:w-[110px] md:w-[100px] sm:w-[90px]
                max-w-[130px] min-w-[80px]
              "
            />

            {/* Content Section */}
            <div className="flex flex-col justify-between flex-1 overflow-hidden h-auto">
              <div>
                <p className="text-[#656565] font-medium text-[14px] xl:text-[13px] lg:text-[12px] md:text-[12px]">
                  {property.title}
                </p>
                <p className="text-[#000A35] font-semibold text-[16px] xl:text-[15px] lg:text-[14px] md:text-[13px] truncate">
                  {property.subtitle}
                </p>
              </div>

              <div className="flex gap-[6px] flex-wrap mt-1">
                <div className="flex items-center gap-[4px] bg-[#000A35] text-white text-[10px] xl:text-[9px] lg:text-[9px] px-[6px] py-[2px] rounded-[12px] font-medium">
                  <span>{property.bedrooms} Bedroom</span>
                </div>
                <div className="flex items-center gap-[4px] bg-[#000A35] text-white text-[10px] xl:text-[9px] lg:text-[9px] px-[6px] py-[2px] rounded-[12px] font-medium">
                  <span>{property.bathrooms} Bath</span>
                </div>
              </div>

              {/* Area and Price Section */}
              <div className="flex justify-between items-end">
                <div className="flex flex-col">
                  <p className="text-[#808080] font-medium text-[12px] xl:text-[11px] lg:text-[11px] mt-1">
                    {property.pricePerSqFt}
                  </p>
                  <div className="flex items-center gap-[4px] text-[#808080] mt-1">
                    <Maximize2 size={14} className="xl:w-[13px] lg:w-[12px]" />
                    <span className="text-[14px] xl:text-[13px] lg:text-[12px] font-medium text-[#808080] mb-[-2px]">
                      {property.area}
                    </span>
                  </div>
                </div>
                <p className="text-[#000A35] font-semibold text-[20px] xl:text-[18px] lg:text-[16px] md:text-[15px] mb-[-6px] whitespace-nowrap">
                  {property.price}
                </p>
              </div>
            </div>

            {/* Favorite (Heart) Icon */}
            <button className="absolute top-[10px] right-[10px]">
              <Heart size={18} className="text-[#CDA440]" />
            </button>
          </div>
        ))}
      </div>

      {/* Footer Text */}
      <div className="mt-[34px] mb-[43px] flex flex-col items-center font-medium">
        <p className="cursor-pointer flex items-center gap-[6px] text-[16px] text-[#5A5A5A]">
          View more properties <span>↓</span>
        </p>
      </div>
    </div>
  );
};

export default Residential;
