import React from "react";
import { Calendar, Heart, TrendingUp } from "lucide-react";

export default function FeaturedPropertiesPage() {
    const properties = [
        {
            id: 1,
            badge: "GUARANTEED RETURNS\n8% P.A.",
            category: "Luxury Apartments",
            title: "Elite Residency",
            bedrooms: 3,
            bathrooms: 2,
            area: "1800 Sq Ft",
            pricePerSqFt: "₹111/sq ft",
            totalPrice: "₹2.0 Cr",
            earnings: "Earn ₹80 Lakhs over 5 years",
            yearlyReturn: "₹16 Lakhs/year • Lock-in: 5 years",
            taxBenefit: "Returns guaranteed by developer • Tax benefits applicable",
            image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400"
        },
        {
            id: 2,
            badge: "GUARANTEED RETURNS\n8% P.A.",
            category: "Luxury Apartments",
            title: "Elite Residency",
            bedrooms: 3,
            bathrooms: 2,
            area: "1800 Sq Ft",
            pricePerSqFt: "₹111/sq ft",
            totalPrice: "₹2.0 Cr",
            earnings: "Earn ₹80 Lakhs over 5 years",
            yearlyReturn: "₹16 Lakhs/year • Lock-in: 5 years",
            taxBenefit: "Returns guaranteed by developer • Tax benefits applicable",
            image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400"
        },
        {
            id: 3,
            badge: "GUARANTEED RETURNS\n8% P.A.",
            category: "Luxury Apartments",
            title: "Elite Residency",
            bedrooms: 3,
            bathrooms: 2,
            area: "1800 Sq Ft",
            pricePerSqFt: "₹111/sq ft",
            totalPrice: "₹2.0 Cr",
            earnings: "Earn ₹80 Lakhs over 5 years",
            yearlyReturn: "₹16 Lakhs/year • Lock-in: 5 years",
            taxBenefit: "Returns guaranteed by developer • Tax benefits applicable",
            image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400"
        }
    ];

    return (
        <div className="w-full min-h-screen flex flex-col bg-[#F5F6FA]">
            {/* Banner Section with Text Overlay */}
            <div className="relative ml-0 sm:ml-0 md:ml-[200px] lg:ml-[250px] xl:ml-[250px]">
                {/* Background Image */}
                <div className="flex items-center justify-center">
                    <img
                        src="/assets/images/guaranteedreturnsmainbg.svg"
                        alt="Guaranteed Returns Banner"
                        className="object-cover h-full w-full"
                    />
                </div>

                {/* Text Overlay */}
                <div className="absolute top-0 left-0 w-full h-full flex items-start justify-start pt-14 md:pt-16 lg:pt-20 pl-6 md:pl-8 lg:pl-10">
                    <div className="">
                        <h1 className="text-white text-[28px] md:text-[30px] lg:text-[30px] font-bold mb-3">
                            Guaranteed Returns
                        </h1>
                        <p className="text-white text-[10px] md:text-[12px] lg:text-[12px] leading-relaxed">
                            Investing with reputable builders offers security through guaranteed returns. They assure specific returns within a timeframe, minimizing risk. Choosing established developers provides peace of mind, <br/> knowing your investment is backed by solid guarantees, making it attractive for wealth growth.
                        </p>
                    </div>
                </div>
            </div>

            {/* Content Area - Optimized responsive margin for all resolutions */}
            <div className="ml-0 sm:ml-0 md:ml-[200px] lg:ml-[250px] xl:ml-[250px] flex-1 p-4 sm:p-5 md:p-6">
                {/* <h2 className="text-[18px] font-semibold text-[#00082A] mb-5">Featured</h2> */}

                {/* Property Cards Grid - Optimized for 1440px and all resolutions */}
                <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
                    {properties.map((property) => (
                        <PropertyCard key={property.id} {...property} />
                    ))}
                </div>
            </div>
        </div>
    );
}

/* Property Card Component - Optimized for 1440px with full responsiveness */
interface PropertyCardProps {
    badge: string;
    category: string;
    title: string;
    bedrooms: number;
    bathrooms: number;
    area: string;
    pricePerSqFt: string;
    totalPrice: string;
    earnings: string;
    yearlyReturn: string;
    taxBenefit: string;
    image: string;
}

const PropertyCard: React.FC<PropertyCardProps> = ({
    badge,
    category,
    title,
    bedrooms,
    bathrooms,
    area,
    pricePerSqFt,
    totalPrice,
    earnings,
    yearlyReturn,
    taxBenefit,
    image
}) => {
    return (
        <div className="w-full max-w-[400px] mx-auto bg-white rounded-[16px] shadow-md overflow-hidden flex flex-col hover:shadow-lg transition-shadow duration-300">
            {/* Top Section with Badge and Heart */}
            <div className="flex flex-col sm:flex-row p-4 gap-3 sm:gap-0 relative">
                {/* Image Section with Badge */}
                <div className="relative w-full sm:w-[50%] flex-shrink-0">
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-[180px] object-cover rounded-[10px]"
                    />

                    {/* Badge - Positioned at top-left corner of image */}
                    <div className="absolute -top-5 -left-5">
                        <div className="text-white text-[9px] font-semibold px-3 py-2 leading-tight whitespace-pre-line shadow-sm rounded-tl-[4px] rounded-br-[12px] bg-gradient-to-b from-[#2E7D32] to-[#4CAF50]">
                            {badge}
                        </div>
                    </div>
                </div>

                {/* Property Details */}
                <div className="flex-1 px-0 sm:px-4 pt-1 pb-3">
                    <p className="text-[11px] text-[#656565] mb-1">{category}</p>
                    <h3 className="text-[15px] font-semibold text-[#000A35] mb-2.5 line-clamp-1">{title}</h3>
                    
                    {/* Bedroom/Bath Tags */}
                    <div className="flex gap-2 mb-3 flex-wrap">
                        <span className="bg-[#000A35] text-white text-[10px] font-medium px-2.5 py-1 rounded-[12px] whitespace-nowrap">
                            {bedrooms} Bedroom
                        </span>
                        <span className="bg-[#000A35] text-white text-[10px] font-medium px-2.5 py-1 rounded-[12px] whitespace-nowrap">
                            {bathrooms} Bath
                        </span>
                    </div>

                    {/* Area with Icon */}
                    <div className="flex items-center gap-2 mb-1">
                        <img src="assets/images/PixelarticonsScale.svg" alt="Area Icon" className="w-[14px] h-[12px]" />
                        <span className="text-[12px] text-[#808080]">{area}</span>
                    </div>
                    <p className="text-[11px] text-[#808080] mb-3">{pricePerSqFt}</p>

                    {/* Total Price */}
                    <p className="text-[20px] font-bold text-[#000A35]">{totalPrice}</p>
                </div>

                {/* Heart Icon - Always in top-right */}
                <div className="absolute top-4 right-4">
                    <Heart 
                        size={20} 
                        className="text-[#C69A31] cursor-pointer hover:fill-[#C69A31] transition-all" 
                    />
                </div>
            </div>

            {/* Investment Info Section */}
            <div className="bg-[#E8F5E9] px-4 py-3 mt-auto">
                {/* Earnings */}
                <div className="flex items-center gap-2 mb-2.5">
                    <TrendingUp size={16} className="text-[#000A35]" />
                    <span className="text-[12px] font-semibold text-[#000A35]">{earnings}</span>
                </div>
                
                <div className="flex items-center justify-between">
                    <div className="flex-1">
                        {/* Calendar Info and Button - Responsive stacking */}
                        <div className="flex flex-col lg:flex-row lg:justify-between gap-2 lg:gap-0">
                            <div className="flex items-center gap-1.5 mb-0.5">
                                <Calendar size={12} className="text-[#2E7D32]" />
                                <p className="text-[10px] text-[#656565] font-medium">{yearlyReturn}</p>
                            </div>
                            
                            {/* Button - Responsive width */}
                            <button className="bg-[#2E7D32] hover:bg-[#159C5F] text-white text-[11px] font-semibold px-4 py-2 rounded-[8px] transition-colors whitespace-nowrap w-full lg:w-auto lg:ml-3">
                                INVEST NOW
                            </button>
                        </div>
                        <p className="text-[9px] text-[#656565] leading-tight mt-2">• {taxBenefit}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};