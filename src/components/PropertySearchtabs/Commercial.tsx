import { Heart, Maximize2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

interface CommercialProperty {
  property_id: number;
  property_name: string;
  property_category: string;
  property_type: string;
  developer_name: string;
  rera_registration_number: string;
  legal_status: string;
  survey_number: string;
  address_line_1: string;
  address_line_2: string | null;
  city: string;
  state: string;
  pincode: string;
  landmark: string | null;
  google_maps_pin: string;
  latitude: number;
  longitude: number;
  total_carpet_area: number;
  total_super_built_up_area: number;
  type_of_office: string;
  total_price: number;
  total_office_units: number;
  total_floors: number;
  minimum_no_of_seats: number | null;
  maximum_no_of_seats: number | null;
  no_of_cabins: number | null;
  no_of_meeting_rooms: number | null;
  washrooms: number;
  conference_rooms: number | null;
  reception_area: string | null;
  pantry_type: string;
  furnishing: string;
  central_air_conditioning: string;
  oxygen_duct: string;
  ups: string;
  no_of_stair_cases: number;
  lifts: number;
  parking: string;
  operational_start_date: string;
  construction_status: string;
  launch_date: string;
  price_per_sqft: number;
  sqft_calc_type: string;
  construction_status_of_walls: string;
  doors_constructed: boolean;
  type_of_flooring: string | null;
  your_floor: number | null;
  total_land_area: number | null;
  total_built_up_area: number | null;
  shop_located_inside: string | null;
  entrance_width_ft: number | null;
  sealing_height_ft: number | null;
  property_on_floor: number | null;
  located: string | null;
  parking_type: string | null;
  suitable_for_business_types: string | null;
  main_image_filenames: string | null;
  general_search: boolean;
  ot_exclusive: boolean;
  pre_launch: boolean;
  syndicate_open_for_investment: number;
  uds_yoy_in_percentage: number | null;
  uds_percentage: number | null;
  early_bird_offer_start_date: string;
  early_bird_offer_end_date: string;
  early_bird_description: string;
  early_bird_price: number;
  post_early_bird_price: number;
  early_bird_offer_percentage: number;
  investment_lock_in_period_years: number;
  guaranteed_return_percentage_per_annum: number;
  guarantee_certificate_key: string;
  return_structure: string;
  terms_and_conditions: string;
  guarantee_provider: string;
  gr_price_per_year: number;
  gr_profit_amount: number;
  created_at: string;
  updated_at: string;
}

const Commercial = () => {
  const [properties, setProperties] = useState<CommercialProperty[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      
      // Get token from localStorage or sessionStorage
      const accessToken = 
        localStorage.getItem('access_token') || 
        sessionStorage.getItem('access_token');
      
      const tokenType = 
        localStorage.getItem('token_type') || 
        sessionStorage.getItem('token_type') || 
        'Bearer';

      if (!accessToken) {
        setError("No authentication token found. Redirecting to login...");
        setTimeout(() => navigate('/builder-login'), 2000);
        return;
      }

      const response = await fetch(
        "http://offertub-backend.caterhealth.in/api/project-owner/commercial/upload-property/",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `${tokenType} ${accessToken}`,
          },
        }
      );

      if (!response.ok) {
        if (response.status === 401) {
          setError("Session expired. Redirecting to login...");
          // Clear stored tokens
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          sessionStorage.removeItem('access_token');
          sessionStorage.removeItem('refresh_token');
          setTimeout(() => navigate('/builder-login'), 2000);
          return;
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setProperties(data.results || []);
      setError(null);
    } catch (err: any) {
      console.error("Error fetching commercial properties:", err);
      setError(err.message || "Failed to load properties. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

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
    // Construct the full S3 URL
    return `http://offertub-backend.caterhealth.in/media/${imageKey}`;
  };

  // Get display area based on sqft_calc_type
  const getDisplayArea = (property: CommercialProperty) => {
    if (property.sqft_calc_type === "total_super_built_up_area") {
      return property.total_super_built_up_area;
    } else if (property.sqft_calc_type === "total_carpet_area") {
      return property.total_carpet_area;
    }
    return property.total_super_built_up_area;
  };

  // Get property type label
  const getPropertyTypeLabel = (type: string) => {
    const typeLabels: { [key: string]: string } = {
      "bareshell": "Bare Shell",
      "warmshell": "Warm Shell",
      "coworking": "Co-working",
      "fullyfurnished": "Fully Furnished"
    };
    return typeLabels[type] || type;
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center w-full bg-[#F9F9F9] mt-[42px] px-4 min-h-[400px]">
        <div className="text-[#000A35] text-xl font-semibold">Loading commercial properties...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center w-full bg-[#F9F9F9] mt-[42px] px-4 min-h-[400px]">
        <div className="text-red-500 text-xl font-semibold mb-4">{error}</div>
        <button
          onClick={fetchProperties}
          className="px-6 py-2 bg-[#C8A042] text-white rounded-lg hover:bg-[#B8922E] transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  if (properties.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center w-full bg-[#F9F9F9] mt-[42px] px-4 min-h-[400px]">
        <div className="text-[#656565] text-xl font-medium">No commercial properties available at the moment.</div>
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
                  <span>{getPropertyTypeLabel(property.type_of_office)}</span>
                </div>
                <div className="flex items-center gap-[4px] bg-[#000A35] text-white text-[10px] xl:text-[9px] lg:text-[9px] px-[6px] py-[2px] rounded-[12px] font-medium">
                  <span>{property.total_office_units} Units</span>
                </div>
                <div className="flex items-center gap-[4px] bg-[#000A35] text-white text-[10px] xl:text-[9px] lg:text-[9px] px-[6px] py-[2px] rounded-[12px] font-medium">
                  <span>{property.total_floors} Floors</span>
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
                e.stopPropagation(); // Prevent card click when clicking heart
                // Add to favorites logic here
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

export default Commercial;