import { Heart, Maximize2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface FarmlandProperty {
  property_id: number;
  property_name: string;
  property_category: string;
  property_type: string;
  developer_name: string;
  total_land_area: number;
  total_price: number;
  price_per_sqft?: number;
  soil_type: string | null;
  water_source: string | null;
  main_image_filenames?: string | null;
  upload_urls: string[];
}

const Farmlands = () => {
  const [properties, setProperties] = useState<FarmlandProperty[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 8;
  const navigate = useNavigate();

  useEffect(() => {
    fetchFarmlands();
  }, []);

  const fetchFarmlands = async () => {
    try {
      setLoading(true);
      const accessToken =
        localStorage.getItem("access_token") ||
        sessionStorage.getItem("access_token");

      const tokenType =
        localStorage.getItem("token_type") ||
        sessionStorage.getItem("token_type") ||
        "Bearer";

      if (!accessToken) {
        navigate("/builder-login");
        return;
      }

      const response = await fetch(
        "http://offertub-backend.caterhealth.in/api/project-owner/farmland/get-all-properties/",
        {
          headers: {
            Authorization: `${tokenType} ${accessToken}`,
          },
        }
      );

      const data = await response.json();
      setProperties(data.results || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price: number) => {
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(1)} Cr`;
    if (price >= 100000) return `₹${(price / 100000).toFixed(0)} L`;
    return `₹${price.toLocaleString()}`;
  };

  const formatPricePerSqFt = (price?: number) =>
    price ? `₹${price.toLocaleString()}/Sq Ft` : "On Request";

  const getImageUrl = (urls?: string[]): string | undefined => {
    if (!Array.isArray(urls)) return undefined;

    const validImageUrls = urls.filter((url) => {
      if (!url || url.trim() === "") return false;
      return /\.(jpg|jpeg|png|webp|gif)(\?.*)?$/i.test(url);
    });

    return validImageUrls.length > 0 ? validImageUrls[0].trim() : undefined;
  };

  const getPropertyTypeLabel = (type: string) => {
    const map: Record<string, string> = {
      residential_plot: "Residential Plot",
      commercial_plot: "Commercial Plot",
      industrial_plot: "Industrial Plot",
      agricultural: "Agricultural Land",
    };
    return map[type] || type;
  };

  const totalPages = Math.ceil(properties.length / perPage);
  const currentProperties = properties.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        Loading farmlands...
      </div>
    );
  }

  if (properties.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        No farmlands available.
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center w-full bg-[#F9F9F9] mt-[42px] px-4">
      <div className="grid 2xl:grid-cols-4 xl:grid-cols-3 lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-2 gap-x-[14px] gap-y-[16px] w-full max-w-[1600px]">
        {currentProperties.map((property) => {
          const imageUrl = getImageUrl(property.upload_urls);

          return (
            <div
              key={property.property_id}
              className="relative bg-white bg-[url('/assets/images/residental_bg_img.svg')] bg-cover bg-center rounded-[10px] shadow-[0_0_15px_0_rgba(0,0,0,0.15)] w-full max-w-[400px] min-h-[138px] flex p-[14px] gap-[10px]"
            >

              {/* background image layer */}
              {/* <div className="absolute inset-0 bg-[url('/assets/images/residental_bg_img.svg')] bg-cover bg-center rounded-[10px] opacity-10"></div> */}
  
              {/* IMAGE + BADGES */}
              <div className="relative w-[130px] h-[100px] bg-gray-100 rounded-[8px] min-w-[80px]">
                {imageUrl && (
                  <img
                    src={imageUrl}   
                    alt={property.property_name}
                    loading="lazy"
                    className="object-cover rounded-[8px] w-full h-full"
                  />
                )}

                {/* TYPE BADGE */}
                <span className="absolute bottom-[6px] left-[6px] bg-[#000A35] text-white text-[10px] px-[8px] py-[2px] rounded-[12px]">
                  {getPropertyTypeLabel(property.property_type)}
                </span>

                {/* TOP RIGHT BADGES */}
                <div className="absolute top-[6px] right-[6px] flex flex-col gap-[4px]">
                  {property.soil_type && (
                    <span className="bg-white text-[#000A35] text-[9px] border border-[#000A35] px-[6px] py-[1px] rounded-[10px] text-center">
                      {property.soil_type}
                    </span>
                  )}
                  {property.water_source && (
                    <span className="bg-white text-[#000A35] text-[9px] border border-[#000A35] px-[6px] py-[1px] rounded-[10px] text-center">
                      {property.water_source}
                    </span>
                  )}
                </div>
              </div>

              {/* CONTENT */}
              <div className="flex flex-col justify-between flex-1">
                <div>
                  <p className="text-[#656565] text-[14px]">
                    {property.developer_name}
                  </p>
                  <p className="text-[#000A35] font-semibold text-[16px] truncate">
                    {property.property_name}
                  </p>
                </div>

                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[#808080] text-[12px]">
                      {formatPricePerSqFt(property.price_per_sqft)}
                    </p>
                    <div className="flex items-center gap-[4px] text-[#808080]">
                      <Maximize2 size={14} />
                      <span className="text-[14px]">
                        {property.total_land_area.toLocaleString()} Sq Ft
                      </span>
                    </div>
                  </div>
                  <p className="text-[#000A35] font-semibold text-[20px]">
                    {formatPrice(property.total_price)}
                  </p>
                </div>
              </div>

              {/* HEART */}
              <button className="absolute top-[10px] right-[10px]">
                <Heart
                  size={18}
                  className="text-[#CDA440] hover:fill-[#CDA440]"
                />
              </button>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      <div className="flex gap-3 mt-8 mb-10">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Previous
        </button>
        <span className="px-4 py-2">
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={() =>
            setCurrentPage((prev) => Math.min(prev + 1, totalPages))
          }
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Farmlands;
