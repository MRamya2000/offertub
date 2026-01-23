import { Heart, Maximize2 } from "lucide-react";
import { useState, useEffect } from "react";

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
  main_image_filenames?: string | null;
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
}

interface ApiResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: IndustrialProperty[];
}

const Industrial = () => {
  const [properties, setProperties] = useState<IndustrialProperty[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 8; // properties per page

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        "http://offertub-backend.caterhealth.in/api/project-owner/industrial/get-all-properties/"
      );

      if (!response.ok) throw new Error("Failed to fetch properties");

      const data: ApiResponse = await response.json();
      setProperties(data.results);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      console.error("Error fetching properties:", err);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price: number) => {
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(1)} Cr`;
    if (price >= 100000) return `₹${(price / 100000).toFixed(0)} L`;
    return `₹${price.toLocaleString()}`;
  };

  const formatPricePerSqFt = (price: number) =>
    `₹${Math.round(price).toLocaleString()}/Sq Ft`;

  const getImageUrl = (imageKey?: string | null) =>
    imageKey
      ? `http://offertub-backend.caterhealth.in/media/${imageKey}`
      : "/assets/images/placeholder-property.jpg";

  const getDisplayArea = (property: IndustrialProperty) => {
    switch (property.sqft_calc_type) {
      case "total_built_up_area":
        return property.total_built_up_area;
      case "total_land_area":
        return property.total_land_area;
      case "total_carpet_area":
        return property.total_carpet_area || property.total_built_up_area;
      case "total_super_built_up_area":
        return property.total_super_built_up_area || property.total_built_up_area;
      default:
        return property.total_built_up_area;
    }
  };

  const getPropertyTypeLabel = (type: string) => {
    const typeLabels: { [key: string]: string } = {
      warehouses: "Warehouse",
      logistics_park: "Logistics Park",
      industrial_shed: "Industrial Shed",
      cold_storage: "Cold Storage",
      manufacturing_unit: "Manufacturing Unit",
    };
    return typeLabels[type] || type.replace(/_/g, " ");
  };

  const getPropertyTags = (property: IndustrialProperty) => {
    const tags: string[] = [];

    if (property.property_type === "warehouses" && property.warehouse_type) {
      tags.push(property.warehouse_type.replace(/_/g, " "));
    } else if (property.property_type === "logistics_park" && property.no_of_warehouses_sheds) {
      tags.push(`${property.no_of_warehouses_sheds} Sheds`);
    } else if (property.property_type === "industrial_shed" && property.shed_structure_type) {
      tags.push(property.shed_structure_type.replace(/_/g, " ").toUpperCase());
    } else if (property.property_type === "cold_storage") {
      tags.push("Cold Storage");
    }

    if (property.clear_height_ft) tags.push(`${property.clear_height_ft}ft Height`);
    else if (property.shed_height_at_eve_ft) tags.push(`${property.shed_height_at_eve_ft}ft Height`);
    else if (property.loading_docks) tags.push(`${property.loading_docks} Docks`);

    if (tags.length < 2) {
      if (property.operations_24_7 === "yes" || property.access_24_7 === "yes") tags.push("24/7 Operations");
      else if (property.cctv_surveilance === "yes" || property.security_features) tags.push("CCTV");
      else if (property.crane_provision === "yes") tags.push("Crane");
    }

    return tags.slice(0, 2);
  };

  // Pagination calculations
  const totalPages = Math.ceil(properties.length / perPage);
  const currentProperties = properties.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center w-full bg-[#F9F9F9] mt-[42px] px-4 min-h-[400px]">
        <div className="text-[#656565] text-xl font-medium">Loading properties...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center w-full bg-[#F9F9F9] mt-[42px] px-4 min-h-[400px]">
        <div className="text-red-500 text-xl font-medium">Error: {error}</div>
        <button
          onClick={fetchProperties}
          className="mt-4 px-6 py-2 bg-[#000A35] text-white rounded-lg hover:bg-[#000A35]/90"
        >
          Retry
        </button>
      </div>
    );
  }

  if (properties.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center w-full bg-[#F9F9F9] mt-[42px] px-4 min-h-[400px]">
        <div className="text-[#656565] text-xl font-medium">
          No industrial properties available at the moment.
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center w-full bg-[#F9F9F9] mt-[42px] px-4">
      {/* Properties Grid */}
      <div className="grid 2xl:grid-cols-4 xl:grid-cols-3 lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-2 gap-x-[14px] gap-y-[16px] justify-items-center w-full max-w-[1600px]">
        {currentProperties.map((property) => (
          <div
            key={property.property_id}
            className="relative bg-white bg-[url('/assets/images/residental_bg_img.svg')] bg-cover bg-center rounded-[10px] shadow-[0_0_15px_0_rgba(0,0,0,0.15)] 
            hover:shadow-[0_4px_20px_rgba(0,0,0,0.15)] transition-all duration-300 w-full max-w-[400px] min-h-[138px] flex p-[14px] gap-[10px] items-start cursor-pointer group"
          >
            {/* Property Image */}
            <img
              src={getImageUrl(property.main_image_filenames)}
              alt={property.property_name}
              className="object-cover rounded-[8px] flex-shrink-0 w-[130px] h-auto"
            />

            {/* Content */}
            <div className="flex flex-col justify-between flex-1 overflow-hidden h-auto">
              <div>
                <p className="text-[#656565] font-medium text-[14px]">{property.developer_name}</p>
                <p className="text-[#000A35] font-semibold text-[16px] truncate">{property.property_name}</p>
              </div>

              <div className="flex gap-[6px] flex-wrap mt-1">
                {getPropertyTags(property).map((tag, index) => (
                  <div key={index} className="bg-[#000A35] text-white text-[10px] px-[6px] py-[2px] rounded-[12px] font-medium">
                    {tag}
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-end mt-1">
                <div className="flex flex-col">
                  <p className="text-[#808080] font-medium text-[12px]">{formatPricePerSqFt(property.price_per_sqft)}</p>
                  <div className="flex items-center gap-[4px] text-[#808080] mt-1">
                    <Maximize2 size={14} />
                    <span className="text-[14px] font-medium">{getDisplayArea(property).toLocaleString()} Sq Ft</span>
                  </div>
                </div>
                <p className="text-[#000A35] font-semibold text-[20px]">{formatPrice(property.total_price)}</p>
              </div>
            </div>

            {/* Favorite Heart */}
            <button className="absolute top-[10px] right-[10px] z-10">
              <Heart size={18} className="text-[#CDA440] hover:fill-[#CDA440]" />
            </button>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex gap-3 mt-8 mb-10">
        <button
          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Previous
        </button>
        <span className="px-4 py-2">
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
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
