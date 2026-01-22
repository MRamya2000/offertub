import { Heart, Maximize2 } from "lucide-react";
// import { useNavigate } from "react-router-dom";
import { useState } from "react";

interface FarmlandProperty {
  property_id: number;
  property_name: string;
  property_category: string;
  property_type: string;
  developer_name: string;
  total_land_area: number;
  total_price: number;
  price_per_sqft: number;
  sqft_calc_type: string;
  soil_type: string;
  water_source: string;
  total_plots: number;
  main_image_filenames: string | null;
}

const Farmlands = () => {
  // const navigate = useNavigate();
  
  // Static data for demonstration
  const [properties] = useState<FarmlandProperty[]>([
    {
      property_id: 1,
      property_name: "Green Valley Farmland",
      property_category: "Farmlands",
      property_type: "agricultural",
      developer_name: "Nature Estates",
      total_land_area: 43560,
      total_price: 12000000,
      price_per_sqft: 275,
      sqft_calc_type: "total_land_area",
      soil_type: "Red Soil",
      water_source: "Borewell",
      total_plots: 20,
      main_image_filenames: null,
    },
    {
      property_id: 2,
      property_name: "Sunrise Agricultural Land",
      property_category: "Farmlands",
      property_type: "mixed_farming",
      developer_name: "Agro Developers",
      total_land_area: 87120,
      total_price: 25000000,
      price_per_sqft: 287,
      sqft_calc_type: "total_land_area",
      soil_type: "Black Soil",
      water_source: "Canal & Borewell",
      total_plots: 40,
      main_image_filenames: null,
    },
    {
      property_id: 3,
      property_name: "Organic Farmland Estate",
      property_category: "Farmlands",
      property_type: "organic_farming",
      developer_name: "EcoLand Projects",
      total_land_area: 65340,
      total_price: 18500000,
      price_per_sqft: 283,
      sqft_calc_type: "total_land_area",
      soil_type: "Loamy Soil",
      water_source: "River & Borewell",
      total_plots: 30,
      main_image_filenames: null,
    },
    {
      property_id: 4,
      property_name: "Heritage Farm Plots",
      property_category: "Farmlands",
      property_type: "plantation",
      developer_name: "Green Haven",
      total_land_area: 108900,
      total_price: 32000000,
      price_per_sqft: 294,
      sqft_calc_type: "total_land_area",
      soil_type: "Red & Black Soil",
      water_source: "Lake & Canal",
      total_plots: 50,
      main_image_filenames: null,
    },
    {
      property_id: 5,
      property_name: "Mountain View Farmland",
      property_category: "Farmlands",
      property_type: "agricultural",
      developer_name: "Hill Estates",
      total_land_area: 54450,
      total_price: 15000000,
      price_per_sqft: 275,
      sqft_calc_type: "total_land_area",
      soil_type: "Clay Soil",
      water_source: "Borewell",
      total_plots: 25,
      main_image_filenames: null,
    },
    {
      property_id: 6,
      property_name: "Riverside Agricultural Plots",
      property_category: "Farmlands",
      property_type: "mixed_farming",
      developer_name: "River Valley Developers",
      total_land_area: 130680,
      total_price: 38000000,
      price_per_sqft: 291,
      sqft_calc_type: "total_land_area",
      soil_type: "Alluvial Soil",
      water_source: "River & Canal",
      total_plots: 60,
      main_image_filenames: null,
    },
  ]);

  // Format price for display
  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(1)} Cr`;
    } else if (price >= 100000) {
      return `₹${(price / 100000).toFixed(0)} L`;
    }
    return `₹${price.toLocaleString()}`;
  };

  // Format price per sqft
  const formatPricePerSqFt = (price: number) => {
    return `₹${price.toLocaleString()}/Sq Ft`;
  };

  // Get image URL from S3 key
  const getImageUrl = (imageKey: string | null) => {
    if (!imageKey) {
      return "/assets/images/placeholder-property.jpg"; // Fallback image
    }
    return `http://offertub-backend.caterhealth.in/media/${imageKey}`;
  };

  // Get display area
  const getDisplayArea = (property: FarmlandProperty) => {
    return property.total_land_area;
  };

  // Get property type label
  const getPropertyTypeLabel = (type: string) => {
    const typeLabels: { [key: string]: string } = {
      "agricultural": "Agricultural",
      "mixed_farming": "Mixed Farming",
      "organic_farming": "Organic",
      "plantation": "Plantation"
    };
    return typeLabels[type] || type;
  };

  if (properties.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center w-full bg-[#F9F9F9] mt-[42px] px-4 min-h-[400px]">
        <div className="text-[#656565] text-xl font-medium">No farmland properties available at the moment.</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center w-full bg-[#F9F9F9] mt-[42px] px-4">
      {/* Responsive Grid */}
      <div
        className="grid 2xl:grid-cols-4 xl:grid-cols-3 lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-2 gap-x-[14px] gap-y-[16px] justify-items-center w-full max-w-[1600px]">
        {properties.map((property) => (
          <div
            key={property.property_id}
            className="relative bg-[#FFFFFF] bg-[url('/assets/images/residental_bg_img.svg')] bg-cover bg-center bg-no-repeat rounded-[10px] shadow-[0_0_15px_0_rgba(0,0,0,0.15)] 
              transition-all duration-300 w-full max-w-[400px] min-h-[138px] h-auto flex p-[14px] gap-[10px] items-start 2xl:scale-100 xl:scale-[0.96] lg:scale-[0.93] md:scale-[0.9] xl:p-[12px] lg:p-[10px] md:p-[8px]">
            {/* Property Image */}
            <img
              src={getImageUrl(property.main_image_filenames)}
              alt={property.property_name}
              className="object-cover rounded-[8px] flex-shrink-0 w-[130px] h-auto 2xl:h-[110px] xl:w-[120px] lg:w-[110px] md:w-[100px] sm:w-[90px] max-w-[130px] min-w-[80px]"
            />

            {/* Content Section */}
            <div className="flex flex-col justify-between flex-1 overflow-hidden h-auto">
              <div>
                <p className="text-[#656565] font-medium text-[14px] xl:text-[13px] lg:text-[12px] md:text-[12px]">
                  {property.developer_name}
                </p>
                <p className="text-[#000A35] font-semibold text-[16px] xl:text-[15px] lg:text-[14px] md:text-[13px] truncate">
                  {property.property_name}
                </p>
              </div>

              <div className="flex gap-[6px] flex-wrap mt-1">
                <div className="flex items-center gap-[4px] bg-[#000A35] text-white text-[10px] xl:text-[9px] lg:text-[9px] px-[6px] py-[2px] rounded-[12px] font-medium">
                  <span>{getPropertyTypeLabel(property.property_type)}</span>
                </div>
                <div className="flex items-center gap-[4px] bg-[#000A35] text-white text-[10px] xl:text-[9px] lg:text-[9px] px-[6px] py-[2px] rounded-[12px] font-medium">
                  <span>{property.soil_type}</span>
                </div>
                <div className="flex items-center gap-[4px] bg-[#000A35] text-white text-[10px] xl:text-[9px] lg:text-[9px] px-[6px] py-[2px] rounded-[12px] font-medium">
                  <span>{property.total_plots} Plots</span>
                </div>
              </div>

              {/* Area and Price Section */}
              <div className="flex justify-between items-end">
                <div className="flex flex-col">
                  <p className="text-[#808080] font-medium text-[12px] xl:text-[11px] lg:text-[11px]">
                    {formatPricePerSqFt(property.price_per_sqft)}
                  </p>
                  <div className="flex items-center gap-[4px] text-[#808080] mt-1">
                    <Maximize2 size={14} className="xl:w-[13px] lg:w-[12px]" />
                    <span className="text-[14px] xl:text-[13px] lg:text-[12px] font-medium text-[#808080] mb-[-2px]">
                      {getDisplayArea(property).toLocaleString()} Sq Ft
                    </span>
                  </div>
                </div>
                <p className="text-[#000A35] font-semibold text-[20px] xl:text-[18px] lg:text-[16px] md:text-[15px] mb-[-6px] whitespace-nowrap">
                  {formatPrice(property.total_price)}
                </p>
              </div>
            </div>

            {/* Favorite (Heart) Icon */}
            <button 
              className="absolute top-[10px] right-[10px]"
              onClick={(e) => {
                e.stopPropagation();
                console.log("Added to favorites:", property.property_id);
              }}
            >
              <Heart size={18} className="text-[#CDA440] hover:fill-[#C69A31]" />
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

export default Farmlands;