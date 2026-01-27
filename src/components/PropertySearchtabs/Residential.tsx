import { Heart, Maximize2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

/* ===================== TYPES ===================== */
interface Property {
  property_id: number;
  property_name: string;
  property_category: string;
  property_type: string;
  developer_name: string;
  legal_status: string;
  city: string;
  state: string;
  total_land_area: number;
  total_price: number;
  price_per_sqft: number;
  no_of_bedrooms: number;
  no_of_bathrooms: number;
  ot_exclusive: boolean;
  pre_launch: boolean;
  upload_urls: string[];
}

/* ===================== COMPONENT ===================== */
const Residential = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage] = useState(8); // number of properties per page
  const navigate = useNavigate();

  useEffect(() => {
    fetchProperties();
  }, []);

  /* ===================== API ===================== */
  const fetchProperties = async () => {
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
        "http://offertub-backend.caterhealth.in/api/project-owner/residential/get-all-properties/",
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `${tokenType} ${accessToken}`,
          },
        }
      );

      if (!response.ok) throw new Error("Failed to fetch properties");

      const data = await response.json();
      setProperties(data.results || []);
      setError(null);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  /* ===================== HELPERS ===================== */

  const getPropertyTypeLabel = (type: string) => {
  const map: Record<string, string> = {
    // Apartment / Flat
    "apartment": "Apartment",
    "flat": "Apartment",
    "apartment/flat": "Apartment",

    // Studio
    "studio": "Studio Apartment",
    "studio apartment": "Studio Apartment",

    // Serviced Apartment
    "serviced apartment": "Serviced Apartment",
    "servicedapartment": "Serviced Apartment",

    // Villa
    "villa": "Villa",

    // Penthouse
    "penthouse": "Penthouse",
    "penthouse/studio apartment": "Penthouse",

    // Row / Town House
    "row house": "Row House",
    "townhouse": "Row House",
    "row house/town house": "Row House",

    // Independent House
    "independent house": "Independent House",
    "independent_house": "Independent House",
  };

  return map[type?.toLowerCase()] || type;
};

  const formatPrice = (price: number) => {
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(1)} Cr`;
    if (price >= 100000) return `₹${(price / 100000).toFixed(0)} L`;
    return `₹${price.toLocaleString()}`;
  };

  const getImageUrl = (urls?: string[]): string | undefined => {
    if (!Array.isArray(urls)) return undefined;

    const validImageUrls = urls.filter((url) => {
      if (!url || url.trim() === "") return false;
      return /\.(jpg|jpeg|png|webp|gif)(\?.*)?$/i.test(url);
    });

    return validImageUrls.length > 0 ? validImageUrls[0].trim() : undefined;
  };

  const totalPages = Math.ceil(properties.length / perPage);
  const currentProperties = properties.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  /* ===================== LOADING & ERROR STATES ===================== */
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        Loading properties...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center min-h-[400px]">
        <p className="text-red-500">{error}</p>
        <button
          onClick={fetchProperties}
          className="mt-4 px-4 py-2 bg-[#C8A042] text-white rounded"
        >
          Retry
        </button>
      </div>
    );
  }

  if (properties.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        No properties found.
      </div>
    );
  }

  /* ===================== UI ===================== */
  return (
    <div className="flex flex-col items-center w-full bg-[#F9F9F9] mt-[42px] px-4">
      <div className="grid 2xl:grid-cols-4 xl:grid-cols-3 lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-2 gap-x-[14px] gap-y-[16px] w-full max-w-[1600px]">
        {currentProperties.map((property) => {
          const imageUrl = getImageUrl(property.upload_urls);
        return (
            <div
              key={property.property_id}
              className="relative bg-white bg-cover rounded-[10px] shadow-[0_0_15px_rgba(0,0,0,0.15)] w-full max-w-[400px] min-h-[138px] flex p-[14px] gap-[10px]"
            >
              {/* IMAGE */}
              <div className="relative w-[150px] h-[120px] bg-gray-100 rounded-[8px]">
                {imageUrl && (
                  <img
                    src={imageUrl}
                    alt={property.property_name}
                    loading="lazy"
                    className="w-full h-full object-cover rounded-[8px]"
                  />
                )}
              </div>
              {/* TYPE BADGE */}
                <span className="absolute bottom-[20px] left-[20px] bg-[#FFFFFF] text-[#000A35] text-[10px] px-[8px] py-[2px] rounded-[12px]">
                  {getPropertyTypeLabel(property.property_type)}
                </span>

              {/* CONTENT */}
              <div className="flex flex-col justify-between flex-1 overflow-hidden">
                <div>
                  <p className="text-[#656565] text-[14px] font-medium">
                    {property.developer_name}
                  </p>
                  <p className="text-[#000A35] text-[16px] font-semibold truncate">
                    {property.property_name}
                  </p>
                </div>

                <div className="flex gap-[6px] mt-1">
                  <span className="bg-[#000A35] text-white text-[10px] px-[6px] py-[2px] rounded-full">
                    {property.no_of_bedrooms} BHK
                  </span>
                  <span className="bg-[#000A35] text-white text-[10px] px-[6px] py-[2px] rounded-full">
                    {property.no_of_bathrooms} Bath
                  </span>
                </div>

                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[#808080] text-[12px]">
                      ₹{property.price_per_sqft.toLocaleString()}/Sq Ft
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

              {/* RIGHT BADGES */}
              <div className="absolute top-[10px] right-[10px] flex flex-col gap-[4px] items-end">
                {property.pre_launch && (
                  <span className="bg-[#C8A042] text-white text-[10px] px-[8px] py-[2px] rounded-full">
                    Pre Launch
                  </span>
                )}
                {property.ot_exclusive && (
                  <span className="bg-[#000A35] text-white text-[10px] px-[8px] py-[2px] rounded-full">
                    OT Exclusive
                  </span>
                )}
              </div>

              {/* HEART BUTTON */}
              <button className="absolute top-[10px] right-[10px] translate-x-[-4px]">
                <Heart size={18} className="text-[#CDA440]" />
              </button>
            </div>
          );
        })}
      </div>

      {/* ===================== PAGINATION ===================== */}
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

export default Residential;
