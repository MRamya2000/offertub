import React, { useState } from "react";
import { Heart, TrendingUp, MapPin } from "lucide-react";

export default function UDSPage() {
    return (
        <div className="w-full min-h-screen flex bg-[#F5F6FA]">
            {/* Main Content Area */}
            <div className="ml-0 sm:ml-0 md:ml-[200px] lg:ml-[250px] xl:ml-[250px] flex-1 p-6">
               
                <UDSHeader />
                <StatsSection />
                <PropertyGrid />
            </div>
        </div>
    );
}

/* ========== HEADER SECTION ========== */
const UDSHeader = () => {
    return (
        <div className="mb-6">
            <h1 className="text-[22px] font-semibold text-[#1A1A1A] mb-1">
                Undivided Share of Land (UDS)
            </h1>
            <p className="text-[13px] text-[#8A8A8A]">
                Explore properties with detailed land ownership information
            </p>
        </div>
    );
};

/* ========== STATS SECTION ========== */
const StatsSection = () => {
    const stats = [
        {
            label: "Total Properties",
            value: "156",
            bgColor: "bg-[#E8E8E8]"
        },
        {
            label: "Avg. Appreciation",
            value: "14.2%",
            bgColor: "bg-[#E8F5E9]",
            valueColor: "text-[#2E7D32]"
        },
        {
            label: "Clear Titles",
            value: "98%",
            bgColor: "bg-[#E8E8E8]"
        },
        {
            label: "Avg. Price/Sq Ft",
            value: "₹9,200",
            bgColor: "bg-[#E3F2FD]"
        }
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 mb-6">
            {stats.map((stat, index) => (
                <div
                    key={index}
                    className={`${stat.bgColor} rounded-[12px] p-5 shadow-sm`}
                >
                    <p className="text-[12px] text-[#6B6B6B] mb-2">{stat.label}</p>
                    <p className={`text-[32px] font-bold ${stat.valueColor || 'text-[#1A1A1A]'}`}>
                        {stat.value}
                    </p>
                </div>
            ))}
        </div>
    );
};

/* ========== PROPERTY GRID ========== */
const PropertyGrid = () => {
    const properties = [
        {
            id: 1,
            badge: "25% UDS",
            badgeColor: "bg-[#F9A825]",
            appreciationBadge: "+18% YoY",
            image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400",
            company: "Prestige Group",
            title: "Riverside Heights",
            acres: "4 Acres",
            sqft: "1800 Sq Ft",
            plotRatio: "42/1A",
            clearTitle: "Clear Title",
            pricePerSqFt: "₹8,500/Sq Ft",
            totalPrice: "₹1.53 Cr"
        },
        {
            id: 2,
            badge: "30% UDS",
            badgeColor: "bg-[#F9A825]",
            appreciationBadge: "+18% YoY",
            image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400",
            company: "Brigade Enterprises",
            title: "Green Valley Residences",
            acres: "5.2 Acres",
            sqft: "2200 Sq Ft",
            plotRatio: "68/2B",
            clearTitle: "Clear Title",
            pricePerSqFt: "₹9,200/Sq Ft",
            totalPrice: "₹2.02 Cr"
        },
        {
            id: 3,
            badge: "33% UDS",
            badgeColor: "bg-[#F9A825]",
            appreciationBadge: "+18% YoY",
            image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400",
            company: "Sobha Limited",
            title: "Lakewood Villas",
            acres: "3.5 Acres",
            sqft: "2600 Sq Ft",
            plotRatio: "125/1",
            clearTitle: "Clear Title",
            pricePerSqFt: "₹10,500/Sq Ft",
            totalPrice: "₹2.63 Cr"
        },
        {
            id: 4,
            badge: "22% UDS",
            badgeColor: "bg-[#F9A825]",
            appreciationBadge: "+18% YoY",
            image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400",
            company: "Lodha Group",
            title: "Skyline Towers",
            acres: "7.5 Acres",
            sqft: "1650 Sq Ft",
            plotRatio: "103/5",
            clearTitle: "Clear Title",
            pricePerSqFt: "₹9,500/Sq Ft",
            totalPrice: "₹1.57 Cr"
        },
        {
            id: 5,
            badge: "28% UDS",
            badgeColor: "bg-[#F9A825]",
            appreciationBadge: "+24% YoY",
            image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=400",
            company: "Godrej Properties",
            title: "Lakeview Apartments",
            acres: "4.8 Acres",
            sqft: "1900 Sq Ft",
            plotRatio: "56/2A",
            clearTitle: "Clear Title",
            pricePerSqFt: "₹8,900/Sq Ft",
            totalPrice: "₹1.69 Cr"
        }
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5">
            {properties.map((property) => (
                <UDSPropertyCard key={property.id} {...property} />
            ))}
        </div>
    );
};

/* ========== UDS PROPERTY CARD ========== */
interface UDSPropertyCardProps {
    badge: string;
    badgeColor: string;
    appreciationBadge: string;
    image: string;
    company: string;
    title: string;
    acres: string;
    sqft: string;
    plotRatio: string;
    clearTitle: string;
    pricePerSqFt: string;
    totalPrice: string;
}

const UDSPropertyCard: React.FC<UDSPropertyCardProps> = ({
    badge,
    badgeColor,
    appreciationBadge,
    image,
    company,
    title,
    acres,
    sqft,
    plotRatio,
    clearTitle,
    pricePerSqFt,
    totalPrice
}) => {
    const [isFavorite, setIsFavorite] = useState(false);

    return (
        <div className="bg-white rounded-[12px] shadow-sm border border-[#E5E5E5] overflow-hidden hover:shadow-md transition-shadow duration-300">
            {/* Image Section with Badges and Heart */}
            <div className="relative">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-[180px] object-cover"
                />

                {/* UDS Badge - Bottom Left */}
                <div className="absolute bottom-3 left-3">
                    <span className={`${badgeColor} text-white text-[10px] font-semibold px-2.5 py-1 rounded-[4px]`}>
                        {badge}
                    </span>
                </div>

                {/* Appreciation Badge - Bottom Right */}
                <div className="absolute bottom-3 right-3">
                    <span className="bg-[#2E7D32] text-white text-[10px] font-semibold px-2.5 py-1 rounded-[4px] flex items-center gap-1">
                        <TrendingUp size={10} />
                        {appreciationBadge}
                    </span>
                </div>

                {/* Heart - Top Right */}
                <button
                    onClick={() => setIsFavorite(!isFavorite)}
                    className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors"
                >
                    <Heart
                        size={16}
                        className={`${isFavorite ? 'fill-red-500 text-red-500' : 'text-[#C69A31]'} transition-colors`}
                    />
                </button>
            </div>

            {/* Content Section */}
            <div className="p-4">
                {/* Company Name */}
                <p className="text-[11px] text-[#8A8A8A] mb-1">{company}</p>

                {/* Title */}
                <h3 className="text-[15px] font-semibold text-[#1A1A1A] mb-4">
                    {title}
                </h3>

                {/* Property Details Grid - 2x2 */}
                <div className="grid grid-cols-2 gap-x-4 gap-y-3 mb-4">
                    {/* Acres */}
                    <div className="flex items-start gap-2">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[#6B6B6B] mt-0.5">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2" />
                        </svg>
                        <div>
                            <p className="text-[10px] text-[#8A8A8A]">Total Land</p>
                            <p className="text-[12px] font-medium text-[#1A1A1A]">{acres}</p>
                        </div>
                    </div>

                    {/* Built Up Area */}
                    <div className="flex items-start gap-2">
                        <img src="assets/images/PixelarticonsScale.svg" alt="Area Icon" className="w-[15px] h-[15px] mt-0.5" />
                        <div>
                            <p className="text-[10px] text-[#8A8A8A]">Built-up Area</p>
                            <p className="text-[12px] font-medium text-[#1A1A1A]">{sqft}</p>
                        </div>
                    </div>

                    {/* Plot Ratio */}
                    <div className="flex items-start gap-2">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[#6B6B6B] mt-0.5">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2" />
                        </svg>
                        <div>
                            <p className="text-[10px] text-[#8A8A8A]">Servey No.</p>
                            <p className="text-[12px] font-medium text-[#1A1A1A]">{plotRatio}</p>
                        </div>
                    </div>

                    {/* Clear Title */}
                    <div className="flex items-start gap-2">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[#2E7D32] mt-0.5">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <polyline points="22 4 12 14.01 9 11.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <div>
                            <p className="text-[10px] text-[#8A8A8A]">Legal Status</p>
                            <p className="text-[12px] font-medium text-[#2E7D32]">{clearTitle}</p>
                        </div>
                    </div>
                </div>


                <div className="border-t border-[#E5E5E5] mb-3"></div>
                <div className="flex flex-row justify-between items-center">
                    <div className="flex justify-between items-center mb-4">
                        <div>
                            <p className="text-[10px] text-[#8A8A8A] mb-0.5">{pricePerSqFt}</p>
                            <p className="text-[18px] font-bold text-[#000A35]">{totalPrice}</p>
                        </div>
                    </div>

                    <button className=" bg-[#000A35] hover:bg-[#001952] text-white text-[10px] font-semibold px-3 py-2 rounded-[6px] transition-colors">
                        VIEW DETAILS
                    </button>
                </div>
            </div>
        </div>
    );
};