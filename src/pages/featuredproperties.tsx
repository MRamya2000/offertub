// FeaturedProperties.tsx
import React from "react";
import { Heart } from "lucide-react";

interface Property {
  id: string;
  title: string;
  category: string;
  image: string;
  guaranteedReturns: string;
  returnRate: string;
  sqft: string;
  bedrooms: number;
  bathrooms: number;
  price: string;
  earnings: {
    amount: string;
    period: string;
  };
  fileDetails: {
    type: string;
    lockIn: string;
  };
  benefits: string[];
  isFavorite?: boolean;
}

// Static data
const FEATURED_PROPERTIES: Property[] = [
  {
    id: "1",
    title: "Elite Residency",
    category: "Luxury Apartments",
    image: "/assets/images/property-1.jpg",
    guaranteedReturns: "GUARANTEED RETURNS",
    returnRate: "8% P.A.",
    sqft: "1800 Sq Ft",
    bedrooms: 3,
    bathrooms: 2,
    price: "₹2.0 Cr",
    earnings: {
      amount: "₹80 Lakhs",
      period: "over 5 years",
    },
    fileDetails: {
      type: "FH Lakhs/year",
      lockIn: "Lock-in: 5 years",
    },
    benefits: [
      "Returns guaranteed by developer",
      "Tax benefits applicable",
    ],
    isFavorite: false,
  },
  {
    id: "2",
    title: "Elite Residency",
    category: "Luxury Apartments",
    image: "/assets/images/property-2.jpg",
    guaranteedReturns: "GUARANTEED RETURNS",
    returnRate: "8% P.A.",
    sqft: "1800 Sq Ft",
    bedrooms: 3,
    bathrooms: 2,
    price: "₹2.0 Cr",
    earnings: {
      amount: "₹80 Lakhs",
      period: "over 5 years",
    },
    fileDetails: {
      type: "FH Lakhs/year",
      lockIn: "Lock-in: 5 years",
    },
    benefits: [
      "Returns guaranteed by developer",
      "Tax benefits applicable",
    ],
    isFavorite: false,
  },
  {
    id: "3",
    title: "Elite Residency",
    category: "Luxury Apartments",
    image: "/assets/images/property-3.jpg",
    guaranteedReturns: "GUARANTEED RETURNS",
    returnRate: "8% P.A.",
    sqft: "1800 Sq Ft",
    bedrooms: 3,
    bathrooms: 2,
    price: "₹2.0 Cr",
    earnings: {
      amount: "₹80 Lakhs",
      period: "over 5 years",
    },
    fileDetails: {
      type: "FH Lakhs/year",
      lockIn: "Lock-in: 5 years",
    },
    benefits: [
      "Returns guaranteed by developer",
      "Tax benefits applicable",
    ],
    isFavorite: false,
  },
];

const FeaturedProperties: React.FC = () => {
  const [properties, setProperties] = React.useState<Property[]>(FEATURED_PROPERTIES);

  const toggleFavorite = (id: string) => {
    setProperties((prev) =>
      prev.map((property) =>
        property.id === id
          ? { ...property, isFavorite: !property.isFavorite }
          : property
      )
    );
  };

  const handleInvestNow = (propertyId: string) => {
    console.log("Invest in property:", propertyId);
    // Add navigation or modal logic here
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Featured</h1>
      </div>

      {/* Properties Grid */}
      <div className="px-4 sm:px-6 lg:px-8 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {properties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onToggleFavorite={toggleFavorite}
              onInvest={handleInvestNow}
            />
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-auto py-6 text-center text-sm text-gray-500 border-t">
        ALL RIGHTS RESERVED. OFFERTUB 2025
      </footer>
    </div>
  );
};

interface PropertyCardProps {
  property: Property;
  onToggleFavorite: (id: string) => void;
  onInvest: (id: string) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onToggleFavorite,
  onInvest,
}) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-lg transition-shadow">
      {/* Image Section */}
      <div className="relative h-48 sm:h-56">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover"
        />
        
        {/* Guaranteed Returns Badge */}
        <div className="absolute top-3 left-3 bg-green-600 text-white px-3 py-2 rounded-lg shadow-md">
          <div className="text-[10px] font-semibold tracking-wide">
            {property.guaranteedReturns}
          </div>
          <div className="text-sm font-bold">{property.returnRate}</div>
        </div>

        {/* Favorite Button */}
        <button
          onClick={() => onToggleFavorite(property.id)}
          className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors shadow-md"
          aria-label="Add to favorites"
        >
          <Heart
            size={18}
            className={`transition-colors ${
              property.isFavorite
                ? "fill-red-500 text-red-500"
                : "text-gray-400"
            }`}
          />
        </button>
      </div>

      {/* Content Section */}
      <div className="p-4">
        {/* Category & Title */}
        <div className="mb-3">
          <p className="text-xs text-gray-500 mb-1">{property.category}</p>
          <h3 className="text-lg font-bold text-gray-900">{property.title}</h3>
        </div>

        {/* Property Details */}
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          {/* Square Feet */}
          <div className="flex items-center gap-1 text-sm text-gray-600">
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
              />
            </svg>
            <span>{property.sqft}</span>
          </div>

          {/* Bedrooms */}
          <div className="bg-[#00082A] text-white px-3 py-1 rounded-full text-xs font-medium">
            {property.bedrooms} Bedroom
          </div>

          {/* Bathrooms */}
          <div className="bg-[#00082A] text-white px-3 py-1 rounded-full text-xs font-medium">
            {property.bathrooms} Bath
          </div>
        </div>

        {/* Price */}
        <div className="mb-4">
          <p className="text-xs text-gray-500 mb-1">STARTING AT</p>
          <p className="text-2xl font-bold text-gray-900">{property.price}</p>
        </div>

        {/* Earnings Info */}
        <div className="flex items-start gap-2 mb-3">
          <svg
            className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
            />
          </svg>
          <p className="text-sm text-gray-700">
            Earn <span className="font-semibold">{property.earnings.amount}</span>{" "}
            {property.earnings.period}
          </p>
        </div>

        {/* File Details */}
        <div className="flex items-center gap-2 mb-3 text-sm text-gray-600">
          <svg
            className="w-4 h-4 flex-shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <span>
            {property.fileDetails.type} • {property.fileDetails.lockIn}
          </span>
        </div>

        {/* Benefits */}
        <div className="mb-4 space-y-1">
          {property.benefits.map((benefit, index) => (
            <p key={index} className="text-xs text-gray-600">
              • {benefit}
            </p>
          ))}
        </div>

        {/* Invest Button */}
        <button
          onClick={() => onInvest(property.id)}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors"
        >
          INVEST NOW
        </button>
      </div>
    </div>
  );
};

export default FeaturedProperties;