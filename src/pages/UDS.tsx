import React, { useState, useEffect, useCallback } from "react";
import { Heart, TrendingUp, MapPin, Search, Filter } from "lucide-react";

// ============================================================================
// CONFIGURATION
// ============================================================================
const API_BASE_URL = "http://offertub-backend.caterhealth.in/api/project-owner";
const API_ENDPOINT = `${API_BASE_URL}/uds/get-all-properties/`;

// ============================================================================
// TYPES
// ============================================================================
interface Summary {
    total_properties: number;
    avg_price_per_sqft: number;
    avg_appreciation: number;
    clear_titles: number;
}

interface Property {
    property_id: number;
    property_category: 'residential' | 'commercial' | 'industrial';
    property_name: string;
    developer_name: string;
    property_type: string;
    image: string | null;
    total_land_area_acres: string | null;
    total_built_up_area: number | null;
    uds_area: number | null;
    uds_percentage: number | null;
    legal_status: string;
    price_per_sqft: number;
    total_price: number;
}

interface APIResponse {
    summary: Summary;
    results: {
        residential: Property[];
        commercial: Property[];
        industrial: Property[];
    };
}

type PropertyCategory = 'all' | 'residential' | 'commercial' | 'industrial';

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================
const formatCurrencyInCrores = (amount: number): string => {
    const crores = amount / 10000000;
    return `₹${crores.toFixed(2)} Cr`;
};

const formatArea = (sqft: number | null): string => {
    if (!sqft) return 'N/A';
    return `${sqft.toLocaleString('en-IN')} Sq Ft`;
};

const formatPercentage = (value: number | null): string => {
    if (value === null || value === undefined) return 'N/A';
    return `${value}%`;
};

// ============================================================================
// CUSTOM HOOKS
// ============================================================================

// Hook for fetching UDS data
const useUDSData = () => {
    const [data, setData] = useState<APIResponse | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchData = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const response = await fetch(API_ENDPOINT, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const jsonData: APIResponse = await response.json();
            setData(jsonData);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to fetch data';
            setError(errorMessage);
            console.error('Error fetching UDS data:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const allProperties = data ? [
        ...data.results.residential,
        ...data.results.commercial,
        ...data.results.industrial,
    ] : [];

    return { data, allProperties, loading, error, refetch: fetchData };
};

// Hook for managing favorites
const useFavorites = () => {
    const [favorites, setFavorites] = useState<Set<number>>(() => {
        const saved = localStorage.getItem('uds_favorites');
        return saved ? new Set(JSON.parse(saved)) : new Set();
    });

    const toggleFavorite = useCallback((propertyId: number) => {
        setFavorites(prev => {
            const newFavorites = new Set(prev);
            if (newFavorites.has(propertyId)) {
                newFavorites.delete(propertyId);
            } else {
                newFavorites.add(propertyId);
            }
            localStorage.setItem('uds_favorites', JSON.stringify([...newFavorites]));
            return newFavorites;
        });
    }, []);

    const isFavorite = useCallback((propertyId: number) => {
        return favorites.has(propertyId);
    }, [favorites]);

    return { toggleFavorite, isFavorite };
};

// Hook for sorting properties
const useSortedProperties = (properties: Property[], sortBy: string) => {
    return [...properties].sort((a, b) => {
        switch (sortBy) {
            case 'price_asc':
                return a.total_price - b.total_price;
            case 'price_desc':
                return b.total_price - a.total_price;
            case 'name_asc':
                return a.property_name.localeCompare(b.property_name);
            case 'name_desc':
                return b.property_name.localeCompare(a.property_name);
            case 'uds_desc':
                return (b.uds_percentage || 0) - (a.uds_percentage || 0);
            default:
                return 0;
        }
    });
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function UDSPage() {
    const { data, allProperties, loading, error, refetch } = useUDSData();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<PropertyCategory>('all');
    const [sortBy, setSortBy] = useState('name_asc');

    // Filter properties based on search and category
    const filteredProperties = allProperties.filter(property => {
        const matchesSearch = !searchQuery || 
            property.property_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            property.developer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            property.property_type.toLowerCase().includes(searchQuery.toLowerCase());
        
        const matchesCategory = selectedCategory === 'all' || 
            property.property_category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    // Sort filtered properties
    const sortedProperties = useSortedProperties(filteredProperties, sortBy);

    if (loading) {
        return (
            <div className="w-full min-h-screen flex items-center justify-center bg-[#F5F6FA]">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#000A35] mx-auto mb-4"></div>
                    <p className="text-[#656565]">Loading properties...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="w-full min-h-screen flex items-center justify-center bg-[#F5F6FA]">
                <div className="text-center max-w-md">
                    <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-4">
                        <h3 className="text-red-800 font-semibold mb-2">Error Loading Properties</h3>
                        <p className="text-red-600 text-sm">{error}</p>
                    </div>
                    <button
                        onClick={refetch}
                        className="bg-[#000A35] text-white px-6 py-2 rounded-lg hover:bg-[#001952] transition-colors"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    if (!data) {
        return null;
    }

    return (
        <div className="w-full min-h-screen flex bg-[#F5F6FA]">
            {/* Main Content Area */}
            <div className="ml-0 sm:ml-0 md:ml-[200px] lg:ml-[250px] xl:ml-[250px] flex-1 p-6">
                <UDSHeader />
                <StatsSection summary={data.summary} />
                
                {/* Search and Filter Bar */}
                {/* <FilterBar
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    selectedCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                    sortBy={sortBy}
                    onSortChange={setSortBy}
                    totalResults={sortedProperties.length}
                /> */}

                <PropertyGrid properties={sortedProperties} />
            </div>
        </div>
    );
}

// ============================================================================
// HEADER COMPONENT
// ============================================================================
const UDSHeader = () => {
    return (
        <div className="mb-6">
            <h1 className="text-[22px] font-semibold text-[#000A35] mb-1">
                Undivided Share of Land (UDS)
            </h1>
            <p className="text-[13px] text-[#656565]">
                Explore properties with detailed land ownership information
            </p>
        </div>
    );
};

// ============================================================================
// STATS SECTION COMPONENT
// ============================================================================
interface StatsSectionProps {
    summary: Summary;
}

const StatsSection: React.FC<StatsSectionProps> = ({ summary }) => {
    const stats = [
        {
            label: "Total Properties",
            value: summary.total_properties.toString(),
            bgColor: "bg-[#EBEBEB]",
            border: "border border-[#E8C46833]"
        },
        {
            label: "Avg. Appreciation",
            value: formatPercentage(summary.avg_appreciation),
            bgColor: "bg-[#E8F5E9]",
            valueColor: "text-[#2E7D32]",
            border: "border border-[#4CAF5033]"
        },
        {
            label: "Clear Titles",
            value: formatPercentage(summary.clear_titles),
            bgColor: "bg-[#EBEBEB]",
            border: "border border-[#E8C46833]"
        },
        {
            label: "Avg. Price/Sq Ft",
            value: summary.avg_price_per_sqft 
                ? `₹${summary.avg_price_per_sqft.toLocaleString('en-IN')}`
                : "N/A",
            bgColor: "bg-[#E3F2FD]",
            border: "border border-[#2196F333]"
        }
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 mb-6">
            {stats.map((stat, index) => (
                <div
                    key={index}
                    className={`${stat.bgColor} ${stat.border} rounded-[12px] p-5 shadow-sm`}
                >
                    <p className="text-[12px] text-[#656565] mb-2">{stat.label}</p>
                    <p className={`text-[32px] font-bold ${stat.valueColor || 'text-[#000A35]'}`}>
                        {stat.value}
                    </p>
                </div>
            ))}
        </div>
    );
};

// ============================================================================
// FILTER BAR COMPONENT
// ============================================================================
interface FilterBarProps {
    searchQuery: string;
    onSearchChange: (query: string) => void;
    selectedCategory: PropertyCategory;
    onCategoryChange: (category: PropertyCategory) => void;
    sortBy: string;
    onSortChange: (sort: string) => void;
    totalResults: number;
}

// const FilterBar: React.FC<FilterBarProps> = ({
//     searchQuery,
//     onSearchChange,
//     selectedCategory,
//     onCategoryChange,
//     sortBy,
//     onSortChange,
//     totalResults
// }) => {
//     return (
//         <div className="bg-white rounded-[12px] shadow-sm p-4 mb-6">
//             <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
//                 {/* Search */}
//                 <div className="relative flex-1 max-w-md">
//                     <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#656565]" size={18} />
//                     <input
//                         type="text"
//                         placeholder="Search properties..."
//                         value={searchQuery}
//                         onChange={(e) => onSearchChange(e.target.value)}
//                         className="w-full pl-10 pr-4 py-2 border border-[#E5E5E5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#000A35] focus:border-transparent"
//                     />
//                 </div>

//                 <div className="flex flex-wrap gap-3 items-center">
//                     {/* Category Filter */}
//                     <div className="flex items-center gap-2">
//                         <Filter size={16} className="text-[#656565]" />
//                         <select
//                             value={selectedCategory}
//                             onChange={(e) => onCategoryChange(e.target.value as PropertyCategory)}
//                             className="px-3 py-2 border border-[#E5E5E5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#000A35] text-sm"
//                         >
//                             <option value="all">All Categories</option>
//                             <option value="residential">Residential</option>
//                             <option value="commercial">Commercial</option>
//                             <option value="industrial">Industrial</option>
//                         </select>
//                     </div>

//                     {/* Sort */}
//                     <select
//                         value={sortBy}
//                         onChange={(e) => onSortChange(e.target.value)}
//                         className="px-3 py-2 border border-[#E5E5E5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#000A35] text-sm"
//                     >
//                         <option value="name_asc">Name (A-Z)</option>
//                         <option value="name_desc">Name (Z-A)</option>
//                         <option value="price_asc">Price (Low-High)</option>
//                         <option value="price_desc">Price (High-Low)</option>
//                         <option value="uds_desc">UDS % (High-Low)</option>
//                     </select>

//                     {/* Results Count */}
//                     <span className="text-sm text-[#656565]">
//                         {totalResults} {totalResults === 1 ? 'property' : 'properties'}
//                     </span>
//                 </div>
//             </div>
//         </div>
//     );
// };

// ============================================================================
// PROPERTY GRID COMPONENT
// ============================================================================
interface PropertyGridProps {
    properties: Property[];
}

const PropertyGrid: React.FC<PropertyGridProps> = ({ properties }) => {
    if (properties.length === 0) {
        return (
            <div className="text-center py-12 bg-white rounded-[12px]">
                <p className="text-[#656565] text-lg mb-2">No properties found</p>
                <p className="text-[#999999] text-sm">Try adjusting your search or filters</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5">
            {properties.map((property) => (
                <UDSPropertyCard 
                    key={`${property.property_category}-${property.property_id}`} 
                    property={property} 
                />
            ))}
        </div>
    );
};

// ============================================================================
// PROPERTY CARD COMPONENT
// ============================================================================
interface UDSPropertyCardProps {
    property: Property;
}

const UDSPropertyCard: React.FC<UDSPropertyCardProps> = ({ property }) => {
    const { isFavorite, toggleFavorite } = useFavorites();
    const propertyIsFavorite = isFavorite(property.property_id);

    // Format values
    const udsBadge = property.uds_percentage 
        ? `${property.uds_percentage}% UDS` 
        : "UDS N/A";

    const appreciationBadge = "+18% YoY"; // You can add this field to backend if needed

    const defaultImage = "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400";
    const imageUrl = property.image || defaultImage;

    const legalStatusColor = property.legal_status?.toLowerCase() === "clear title" 
        ? "text-[#2E7D32]" 
        : "text-[#000A35]";

    return (
        <div className="bg-white rounded-[12px] shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300">
            {/* Image Section with Badges and Heart */}
            <div className="relative">
                <img
                    src={imageUrl}
                    alt={property.property_name}
                    className="w-full h-[180px] object-cover"
                    onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = defaultImage;
                    }}
                />

                {/* UDS Badge - Bottom Left */}
                <div className="absolute bottom-3 left-3">
                    <span className="text-white text-[10px] font-semibold px-2.5 py-2 rounded-[6px] bg-gradient-to-b from-[#C69A31] to-[#E8C468]">
                        {udsBadge}
                    </span>
                </div>

                {/* Appreciation Badge - Bottom Right */}
                <div className="absolute bottom-3 right-3">
                    <span className="bg-[#2E7D32E5] text-white text-[10px] font-semibold px-2.5 py-1 rounded-[5px] flex items-center gap-1">
                        <TrendingUp size={10} />
                        {appreciationBadge}
                    </span>
                </div>

                {/* Heart - Top Right */}
                <button
                    onClick={() => toggleFavorite(property.property_id)}
                    className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors"
                >
                    <Heart
                        size={16}
                        className={`${propertyIsFavorite ? 'fill-red-500 text-red-500' : 'text-[#C69A31]'} transition-colors`}
                    />
                </button>
            </div>

            {/* Content Section */}
            <div className="p-4">
                {/* Company Name */}
                <p className="text-[11px] text-[#656565] mb-1">
                    {property.developer_name || "Developer N/A"}
                </p>

                {/* Title */}
                <h3 className="text-[15px] font-semibold text-[#000A35] mb-4">
                    {property.property_name}
                </h3>

                {/* Property Details Grid - 2x2 */}
                <div className="grid grid-cols-2 gap-x-4 gap-y-3 mb-4">
                    {/* Total Land */}
                    <div className="flex items-start gap-2">
                        <img 
                            src="assets/images/UDS-Icon1.svg" 
                            alt="Land Icon" 
                            className="w-[15px] h-[15px] mt-0.5" 
                        />
                        <div>
                            <p className="text-[10px] text-[#999999]">Total Land</p>
                            <p className="text-[12px] font-medium text-[#000A35]">
                                {property.total_land_area_acres || "N/A"}
                            </p>
                        </div>
                    </div>

                    {/* Built Up Area */}
                    <div className="flex items-start gap-2">
                        <img 
                            src="assets/images/PixelarticonsScale.svg" 
                            alt="Area Icon" 
                            className="w-[15px] h-[15px] mt-0.5" 
                        />
                        <div>
                            <p className="text-[10px] text-[#999999]">Built-up Area</p>
                            <p className="text-[12px] font-medium text-[#000A35]">
                                {formatArea(property.total_built_up_area)}
                            </p>
                        </div>
                    </div>

                    {/* Survey No */}
                    {/* <div className="flex items-start gap-2">
                        <MapPin className="w-[15px] h-[15px] mt-0.5" color="#999999" />
                        <div>
                            <p className="text-[10px] text-[#999999]">Survey No.</p>
                            <p className="text-[12px] font-medium text-[#000A35]">N/A</p>
                        </div>
                    </div> */}

                    {/* Legal Status */}
                    <div className="flex items-start gap-2">
                        <img 
                            src="assets/images/UDS-icon2.svg" 
                            alt="Title Icon" 
                            className="w-[15px] h-[15px] mt-0.5" 
                        />
                        <div>
                            <p className="text-[10px] text-[#999999]">Legal Status</p>
                            <p className={`text-[12px] font-medium ${legalStatusColor}`}>
                                {property.legal_status || "N/A"}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-[#E5E5E5] mb-3"></div>
                
                <div className="flex flex-row justify-between items-center">
                    <div className="flex justify-between items-center mb-4">
                        <div>
                            <p className="text-[10px] text-[#656565] mb-0.5">
                                ₹{property.price_per_sqft?.toLocaleString('en-IN')}/Sq Ft
                            </p>
                            <p className="text-[18px] font-bold text-[#000A35]">
                                {formatCurrencyInCrores(property.total_price)}
                            </p>
                        </div>
                    </div>

                    <button className="bg-[#000A35] hover:bg-[#001952] text-white text-[10px] font-semibold px-3 py-2 rounded-[6px] transition-colors">
                        VIEW DETAILS
                    </button>
                </div>
            </div>
        </div>
    );
};