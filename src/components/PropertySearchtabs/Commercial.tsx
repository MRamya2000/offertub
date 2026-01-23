import { Heart, Maximize2 } from "lucide-react";
import { useState, useEffect } from "react";

interface CommercialProperty {
  property_id: number;
  property_name: string;
  property_category: string;
  property_type: string;
  developer_name: string;
  city: string;
  state: string;
  total_carpet_area: number;
  total_super_built_up_area: number;
  total_price: number;
  price_per_sqft: number;
  sqft_calc_type: string;
  fitout_status: string | null;
  total_floors_in_building: number;
  unit_on_floor: number;
  washrooms: number;
  parking_spaces: number;
  construction_status: string;
  main_image_filenames?: string | null;
  minimum_seats?: number | null;
  maximum_seats?: number | null;
  no_of_cabins?: number | null;
  no_of_meeting_rooms?: number | null;
  no_of_conference_rooms?: number | null;
  central_air_conditioning?: string | null;
  shop_located_inside?: string | null;
  ceiling_height_ft?: number | null;
  property_on_floor?: string | null;
  suitable_for_business_types?: string | null;
  display_Window_available?: string | null;
  street_visibility?: string | null;
  upload_urls: string[];
}

interface ApiResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: CommercialProperty[];
}

const Commercial = () => {
  const [properties, setProperties] = useState<CommercialProperty[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 8; // properties per page

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        "http://offertub-backend.caterhealth.in/api/project-owner/commercial/get-all-properties/"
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

  const formatPricePerSqFt = (price: number) => {
    return `₹${Math.round(price).toLocaleString()}/Sq Ft`;
  };

  const getImageUrl = (imageKey: string | null | undefined) => {
    if (!imageKey) return "/assets/images/placeholder-property.jpg";
    return `http://offertub-backend.caterhealth.in/media/${imageKey}`;
  };

  const getDisplayArea = (property: CommercialProperty) => {
    switch (property.sqft_calc_type) {
      case "total_super_built_up_area":
        return property.total_super_built_up_area;
      case "total_carpet_area":
        return property.total_carpet_area;
      default:
        return property.total_super_built_up_area;
    }
  };

  const getFitoutStatusLabel = (status: string | null) => {
    if (!status) return null;
    const statusLabels: { [key: string]: string } = {
      bareshell: "Bare Shell",
      warmshell: "Warm Shell",
      "fully fitted": "Fully Fitted",
      "coworking space": "Co-working Space",
    };
    return statusLabels[status.toLowerCase()] || status;
  };

  const getPropertyTags = (property: CommercialProperty) => {
    const tags: string[] = [];

    const fitoutLabel = getFitoutStatusLabel(property.fitout_status);
    if (fitoutLabel) tags.push(fitoutLabel);

    if (property.washrooms) tags.push(`${property.washrooms} Washrooms`);

    if (property.property_type === "office space" && property.no_of_cabins) {
      tags.push(`${property.no_of_cabins} Cabins`);
    }

    if (property.property_on_floor) tags.push(`${property.property_on_floor} Floor`);

    return tags.slice(0, 3);
  };

  

  // Pagination logic
  const totalPages = Math.ceil(properties.length / perPage);
  const currentProperties = properties.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        Loading properties...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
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
        No commercial properties available.
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center w-full bg-[#F9F9F9] mt-[42px] px-4">
      <div className="grid 2xl:grid-cols-4 xl:grid-cols-3 lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-2 gap-x-[14px] gap-y-[16px] w-full max-w-[1600px]">
        {currentProperties.map((property) => (
          <div
            key={property.property_id}
            className="relative bg-white rounded-[10px] shadow-[0_0_15px_rgba(0,0,0,0.15)] w-full max-w-[400px] min-h-[138px] flex p-[14px] gap-[10px]"
          >
            <img
              src={getImageUrl(property.main_image_filenames)}
              alt={property.property_name}
              className="object-cover rounded-[8px] w-[130px] h-[100px]"
            />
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

            <button className="absolute top-[10px] right-[10px]">
              <Heart size={18} className="text-[#CDA440]" />
            </button>
          </div>
        ))}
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
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Commercial;
