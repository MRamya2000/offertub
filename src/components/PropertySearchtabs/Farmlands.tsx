import { Heart, Maximize2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

// Define interface directly in the file (no external import needed)
interface FarmlandProperty {
  property_id: number;
  builder_company: string;
  land_name: string;
  property_type: string;
  location: string;
  project_status: string;
  launch_date: string;
  rera_registration: string;
  acreage: string;
  price_per_acre: string;
  quoted_price: string;
  soil_type: string;
  water_availability: string;
  main_image_filename: string | null;
  main_image_content_type: string | null;
  created_at?: string;
  updated_at?: string;
}

const Farmlands = () => {
  const [properties, setProperties] = useState<FarmlandProperty[]>([]);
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
        "http://offertub-backend.caterhealth.in/api/project-owner/farmland/upload-property/",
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
        if (response.status === 404) {
          setError("Farmlands endpoint not found. Please check with backend team.");
          return;
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Farmlands data received:", data);
      setProperties(data.results || []);
      setError(null);
    } catch (err: any) {
      console.error("Error fetching farmland properties:", err);
      setError(err.message || "Failed to load properties. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // Format price for display
  const formatPrice = (price: string | number) => {
    const priceNum = typeof price === 'string' ? parseFloat(price) : price;
    if (isNaN(priceNum)) return '₹0';
    
    if (priceNum >= 10000000) {
      return `₹${(priceNum / 10000000).toFixed(1)} Cr`;
    } else if (priceNum >= 100000) {
      return `₹${(priceNum / 100000).toFixed(0)} L`;
    }
    return `₹${priceNum.toLocaleString()}`;
  };

  // Format price per acre
  const formatPricePerAcre = (price: string | number) => {
    const priceNum = typeof price === 'string' ? parseFloat(price) : price;
    if (isNaN(priceNum)) return '₹0/Acre';
    return `₹${priceNum.toLocaleString()}/Acre`;
  };

  // Get image URL from S3 key
  const getImageUrl = (imageKey: string | null) => {
    if (!imageKey) {
      return "/assets/images/placeholder-property.jpg"; // Fallback image
    }
    // Construct the full S3 URL
    return `http://offertub-backend.caterhealth.in/media/${imageKey}`;
  };

  // Format acreage display
  const formatAcreage = (acreage: string | number) => {
    const acreageNum = typeof acreage === 'string' ? parseFloat(acreage) : acreage;
    if (isNaN(acreageNum)) return '0 Acres';
    return `${acreageNum.toFixed(2)} Acres`;
  };

  // Get status badge color
  const getStatusColor = (status: string) => {
    const statusLower = status?.toLowerCase() || '';
    if (statusLower === 'active') return 'bg-green-600';
    if (statusLower === 'sold') return 'bg-red-600';
    if (statusLower === 'reserved') return 'bg-orange-600';
    return 'bg-[#000A35]';
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center w-full bg-[#F9F9F9] mt-[42px] px-4 min-h-[400px]">
        <div className="text-[#000A35] text-xl font-semibold">Loading farmland properties...</div>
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
              src={getImageUrl(property.main_image_filename)}
              alt={property.land_name || 'Farmland'}
              className="object-cover rounded-[8px] flex-shrink-0 w-[130px] h-auto 2xl:h-[110px] xl:w-[120px] lg:w-[110px] md:w-[100px] sm:w-[90px] max-w-[130px] min-w-[80px]"
            />

            {/* Content Section */}
            <div className="flex flex-col justify-between flex-1 overflow-hidden h-auto">
              <div>
                <p className="text-[#656565] font-medium text-[14px] xl:text-[13px] lg:text-[12px] md:text-[12px]">
                  {property.builder_company || 'Developer'}
                </p>
                <p className="text-[#000A35] font-semibold text-[16px] xl:text-[15px] lg:text-[14px] md:text-[13px] truncate">
                  {property.land_name || 'Farmland'}
                </p>
              </div>

              <div className="flex gap-[6px] flex-wrap mt-1">
                <div className={`flex items-center gap-[4px] ${getStatusColor(property.project_status)} text-white text-[10px] xl:text-[9px] lg:text-[9px] px-[6px] py-[2px] rounded-[12px] font-medium`}>
                  <span>{property.project_status || 'Active'}</span>
                </div>
                <div className="flex items-center gap-[4px] bg-[#000A35] text-white text-[10px] xl:text-[9px] lg:text-[9px] px-[6px] py-[2px] rounded-[12px] font-medium">
                  <span>{property.soil_type || 'Soil Type'}</span>
                </div>
                {property.rera_registration && (
                  <div className="flex items-center gap-[4px] bg-[#000A35] text-white text-[10px] xl:text-[9px] lg:text-[9px] px-[6px] py-[2px] rounded-[12px] font-medium">
                    <span>RERA</span>
                  </div>
                )}
              </div>

              {/* Area and Price Section */}
              <div className="flex justify-between items-end">
                <div className="flex flex-col">
                  <p className="text-[#808080] font-medium text-[12px] xl:text-[11px] lg:text-[11px]">
                    {formatPricePerAcre(property.price_per_acre)}
                  </p>
                  <div className="flex items-center gap-[4px] text-[#808080] mt-1">
                    <Maximize2 size={14} className="xl:w-[13px] lg:w-[12px]" />
                    <span className="text-[14px] xl:text-[13px] lg:text-[12px] font-medium text-[#808080] mb-[-2px]">
                      {formatAcreage(property.acreage)}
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
                e.stopPropagation();
                console.log("Added to favorites:", property.property_id);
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

export default Farmlands;