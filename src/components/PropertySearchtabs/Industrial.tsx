import { Heart, Maximize2 } from "lucide-react";
import { useState, useEffect } from "react";

/* ===================== TYPES ===================== */
interface IndustrialProperty {
  property_id: number;
  property_name: string;
  property_category: string;
  property_type: string;
  developer_name: string;
  city: string;
  state: string;
  total_land_area: number;
  total_built_up_area: number;
  total_carpet_area: number | null;
  total_super_built_up_area: number | null;
  total_price: number;
  price_per_sqft: number;
  sqft_calc_type: string;
  warehouse_type: string | null;
  clear_height_ft: number | null;
  construction_status: string;
  dock_type?: string | null;
  loading_docks?: string | null;
  access_24_7?: string | null;
  cctv_surveilance?: string | null;
  racking_sys_installed?: string | null;
  fire_supression_sys?: string | null;
  no_of_warehouses_sheds?: number | null;
  operations_24_7?: string | null;
  security_features?: string | null;
  shed_structure_type?: string | null;
  shed_height_at_eve_ft?: number | null;
  crane_provision?: string | null;
  ventillation_system?: string | null;
  manufacturing_type?: string | null;
  production_area_sqft?: number | null;
  storage_type?: string | null;
  temp_range_min?: number | null;
  temp_range_max?: number | null;
  loading_capacity_tons?: number | null;
  upload_urls: string[];
}

interface ApiResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: IndustrialProperty[];
}

/* ===================== COMPONENT ===================== */
const Industrial = () => {
  const [properties, setProperties] = useState<IndustrialProperty[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 8;

  useEffect(() => {
    fetchProperties();
  }, []);

  /* ===================== API ===================== */
  const fetchProperties = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://offertub-backend.caterhealth.in/api/project-owner/industrial/get-all-properties/"
      );

      if (!response.ok) throw new Error("Failed to fetch properties");

      const data: ApiResponse = await response.json();
      setProperties(data.results || []);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  /* ===================== HELPERS ===================== */
  const formatPrice = (price: number) => {
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(1)} Cr`;
    if (price >= 100000) return `₹${(price / 100000).toFixed(0)} L`;
    return `₹${price.toLocaleString()}`;
  };

  const formatPricePerSqFt = (price: number) =>
    `₹${Math.round(price).toLocaleString()}/Sq Ft`;

  const getImageUrl = (urls?: string[]): string | undefined => {
    if (!Array.isArray(urls)) return undefined;

    const validImageUrls = urls.filter((url) => {
      if (!url || url.trim() === "") return false;
      return /\.(jpg|jpeg|png|webp|gif)(\?.*)?$/i.test(url);
    });

    return validImageUrls.length > 0 ? validImageUrls[0].trim() : undefined;
  };

  const getDisplayArea = (property: IndustrialProperty) => {
    switch (property.sqft_calc_type) {
      case "total_land_area":
        return property.total_land_area || 0;
      case "total_carpet_area":
        return property.total_carpet_area || property.total_built_up_area || 0;
      case "total_super_built_up_area":
        return property.total_super_built_up_area || property.total_built_up_area || 0;
      case "total_built_up_area":
      default:
        return property.total_built_up_area || 0;
    }
  };

  const getPropertyTags = (property: IndustrialProperty) => {
    const tags: string[] = [];

    /* ================= WAREHOUSE ================= */
    if (property.property_type === "warehouses") {
      if (property.warehouse_type) {
        tags.push(property.warehouse_type.replace(/_/g, " "));
      }
      if (property.loading_capacity_tons) {
        tags.push(`${property.loading_capacity_tons} Tons`);
      }
    }

    /* ================= FACTORY / MANUFACTURING ================= */
    else if (property.property_type === "factory_manufacturing_unit") {
      if (property.manufacturing_type) {
        tags.push(property.manufacturing_type.replace(/_/g, " "));
      }
      if (property.production_area_sqft) {
        tags.push(`${property.production_area_sqft.toLocaleString()} Sq Ft`);
      }
    }

    /* ================= COLD STORAGE ================= */
    else if (property.property_type === "cold_storage") {
      if (property.storage_type) {
        tags.push(property.storage_type.replace(/_/g, " "));
      }
      if (
        property.temp_range_min !== null &&
        property.temp_range_max !== null
      ) {
        tags.push(
          `${property.temp_range_min}°C - ${property.temp_range_max}°C`
        );
      }
    }

    /* ================= EXISTING LOGIC (UNCHANGED) ================= */
    else if (
      property.property_type === "logistics_park" &&
      property.no_of_warehouses_sheds
    ) {
      tags.push(`${property.no_of_warehouses_sheds} Sheds`);
    } else if (
      property.property_type === "industrial_shed" &&
      property.shed_structure_type
    ) {
      tags.push(property.shed_structure_type.replace(/_/g, " ").toUpperCase());
    }

    /* ================= HEIGHT / DOCK INFO ================= */
    if (
      property.property_type === "industrial_shed" &&
      property.clear_height_ft
    ) {
      tags.push(`${property.clear_height_ft}ft Height`);
    }
    else if (
      property.property_type === "industrial_shed" &&
      property.shed_height_at_eve_ft
    ) {
      tags.push(`${property.shed_height_at_eve_ft}ft Height`);
    }
    else if (property.loading_docks) {
      tags.push(`${property.loading_docks} Docks`);
    }


    return tags.slice(0, 2);
  };
  const getPropertyTypeLabel = (type: string) => {
    const map: Record<string, string> = {
      factory_manufacturing_unit: "Manufacturing Unit",
      cold_storage: "Cold Storage",
      logistics_park: "Logistics Park",
      warehouses: "Warehouses",
      industrial_shed: "Industrial Shed"

    };
    return map[type] || type;
  };

  /* ===================== PAGINATION ===================== */
  const totalPages = Math.ceil(properties.length / perPage);
  const currentProperties = properties.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  /* ===================== STATES ===================== */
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
          className="mt-4 px-4 py-2 bg-[#000A35] text-white rounded"
        >
          Retry
        </button>
      </div>
    );
  }

  if (properties.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        No industrial properties available.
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
              className="relative bg-white rounded-[10px] shadow-[0_0_15px_rgba(0,0,0,0.15)] w-full max-w-[400px] min-h-[138px] flex p-[14px] gap-[10px]"
            >
              {/* background image layer */}
              <div className="absolute inset-0 bg-[url('/assets/images/commercial_bg_img.svg')] bg-cover bg-center rounded-[10px] opacity-10"></div>
              
              {/* IMAGE */}
              <div className="relative w-[130px] h-[120px] bg-gray-100 rounded-[8px]">
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={property.property_name}
                    loading="lazy"
                    className="w-full h-full object-cover rounded-[8px]"
                    onError={(e) => {
                      console.error('Image failed to load:', imageUrl);
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                    No Image
                  </div>
                )}
              </div>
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
                  {getPropertyTags(property).map((tag, idx) => (
                    <span
                      key={idx}
                      className="bg-[#000A35] text-white text-[10px] px-[6px] py-[2px] rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[#808080] text-[12px]">
                      {formatPricePerSqFt(property.price_per_sqft)}
                    </p>
                    <div className="flex items-center gap-[4px] text-[#808080]">
                      <Maximize2 size={14} />
                      <span className="text-[14px]">
                        {getDisplayArea(property).toLocaleString()} Sq Ft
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
                <Heart size={18} className="text-[#CDA440]" />
              </button>
            </div>
          );
        })}
      </div>

      {/* PAGINATION */}
      <div className="flex gap-3 mt-8 mb-10">
        <button
          onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Previous
        </button>
        <span className="px-4 py-2">
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Industrial;
