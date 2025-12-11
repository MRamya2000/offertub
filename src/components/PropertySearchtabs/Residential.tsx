import { Heart, Maximize2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

interface Property {
  id: number;
  builder_company: string;
  building_name: string;
  property_type: string;
  location: string;
  project_status: string;
  bedrooms: number;
  baths: number;
  launch_date: string;
  rera_registration: string;
  total_land_area: string;
  towers: number;
  total_units: number;
  open_space_percent: string;
  total_floors: string;
  parking_spaces: number;
  sq_feet: number;
  price_per_sqft: string;
  quoted_price: string;
  image_url: string;
  created_at: string;
}

const Residential = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Set<number>>(new Set());
  const navigate = useNavigate();

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://127.0.0.1:8000/api/Residential-project-list/", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          // Add authorization header if needed
          // "Authorization": `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setProperties(data.results || []);
      setError(null);
    } catch (err) {
      console.error("Error fetching properties:", err);
      setError("Failed to load properties. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // Format price for display
  const formatPrice = (price: string) => {
    const numPrice = parseFloat(price);
    if (numPrice >= 10000000) {
      return `₹${(numPrice / 10000000).toFixed(1)} Cr`;
    } else if (numPrice >= 100000) {
      return `₹${(numPrice / 100000).toFixed(0)} L`;
    }
    return `₹${numPrice.toLocaleString()}`;
  };

  // Format price per sqft
  const formatPricePerSqFt = (price: string) => {
    const numPrice = parseFloat(price);
    return `₹${numPrice.toLocaleString()}/Sq Ft`;
  };

  // Handle image error - only fires once per image
  const handleImageError = (propertyId: number) => {
    if (!failedImages.has(propertyId)) {
      setFailedImages(prev => new Set(prev).add(propertyId));
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center w-full bg-[#F9F9F9] mt-[42px] px-4 min-h-[400px]">
        <div className="text-[#000A35] text-xl font-semibold">Loading properties...</div>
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
        <div className="text-[#656565] text-xl font-medium">No properties available at the moment.</div>
      </div>
    );
  }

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
              cursor-pointer hover:shadow-[0_0_20px_0_rgba(0,0,0,0.2)]
            "
            onClick={() => navigate(`/property/${property.id}`)}
          >
            {/* Property Image */}
            {!failedImages.has(property.id) && (
              <img
                src={property.image_url}
                alt={property.building_name}
                className="
                  object-cover rounded-[8px] flex-shrink-0
                  w-[130px] h-auto 2xl:h-[110px]
                  xl:w-[120px] lg:w-[110px] md:w-[100px] sm:w-[90px]
                  max-w-[130px] min-w-[80px]
                "
                onError={() => handleImageError(property.id)}
              />
            )}

            {/* Blank space if image failed */}
            {failedImages.has(property.id) && (
              <div className="
                rounded-[8px] flex-shrink-0
                w-[130px] h-auto 2xl:h-[110px]
                xl:w-[120px] lg:w-[110px] md:w-[100px] sm:w-[90px]
                max-w-[130px] min-w-[80px]
              " />
            )}

            {/* Content Section */}
            <div className="flex flex-col justify-between flex-1 overflow-hidden h-auto">
              <div>
                <p className="text-[#656565] font-medium text-[14px] xl:text-[13px] lg:text-[12px] md:text-[12px]">
                  {property.builder_company}
                </p>
                <p className="text-[#000A35] font-semibold text-[16px] xl:text-[15px] lg:text-[14px] md:text-[13px] truncate">
                  {property.building_name}
                </p>
              </div>

              <div className="flex gap-[6px] flex-wrap mt-1">
                <div className="flex items-center gap-[4px] bg-[#000A35] text-white text-[10px] xl:text-[9px] lg:text-[9px] px-[6px] py-[2px] rounded-[12px] font-medium">
                  <span>{property.bedrooms} Bedroom{property.bedrooms > 1 ? 's' : ''}</span>
                </div>
                <div className="flex items-center gap-[4px] bg-[#000A35] text-white text-[10px] xl:text-[9px] lg:text-[9px] px-[6px] py-[2px] rounded-[12px] font-medium">
                  <span>{property.baths} Bath{property.baths > 1 ? 's' : ''}</span>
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
                      {property.sq_feet} Sq Ft
                    </span>
                  </div>
                </div>
                <p className="text-[#000A35] font-semibold text-[20px] xl:text-[18px] lg:text-[16px] md:text-[15px] mb-[-6px] whitespace-nowrap">
                  {formatPrice(property.quoted_price)}
                </p>
              </div>
            </div>

            {/* Favorite (Heart) Icon */}
            <button 
              className="absolute top-[10px] right-[10px]"
              onClick={(e) => {
                e.stopPropagation(); // Prevent card click when clicking heart
                // Add to favorites logic here
                console.log("Added to favorites:", property.id);
              }}
            >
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