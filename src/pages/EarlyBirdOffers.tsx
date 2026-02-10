import React, { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';

interface Property {
  id: string;
  builder: string;
  project: string;
  title: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  pricePerSqFt: number;
  originalPrice: string;
  discountedPrice: string;
  discount: string;
  offerValidTill: string;
  savings: string;
  availability: string;
  image: string;
}

const EarlyBirdOffers: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>([]);

  useEffect(() => {
    const fetchProperties = () => {
      const jsonData = [
        {
          id: '1',
          builder: 'Oakwood Builders',
          project: 'Riverfront Properties',
          title: 'Riverside Bungalows',
          bedrooms: 4,
          bathrooms: 3,
          area: 2200,
          pricePerSqFt: 9091,
          originalPrice: '₹2.5 Cr',
          discountedPrice: '₹2.0 Cr',
          discount: '20% OFF',
          offerValidTill: 'Dec 31, 2025',
          savings: 'Save ₹50 Lakhs on investing',
          availability: 'Limited time and units',
          image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=400&h=300&fit=crop'
        },
        {
          id: '2',
          builder: 'Sunrise Estates',
          project: 'The Grand Villas',
          title: 'Luxury Apartments',
          bedrooms: 5,
          bathrooms: 4,
          area: 2800,
          pricePerSqFt: 11364,
          originalPrice: '₹3.2 Cr',
          discountedPrice: '₹2.7 Cr',
          discount: '15% OFF',
          offerValidTill: 'Jan 15, 2026',
          savings: 'Save ₹75 Lakhs on investing',
          availability: 'Limited availability',
          image: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=400&h=300&fit=crop'
        },
        {
          id: '3',
          builder: 'Sunrise Estates',
          project: 'The Serane Heights',
          title: 'Modern Condominiums',
          bedrooms: 3,
          bathrooms: 2,
          area: 1800,
          pricePerSqFt: 9000,
          originalPrice: '₹1.62 Cr',
          discountedPrice: '₹1.45 Cr',
          discount: '10% OFF',
          offerValidTill: 'Dec 31, 2025',
          savings: 'Save ₹18 Lakhs on investing',
          availability: 'Limited availability',
          image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&h=300&fit=crop'
        },
        {
          id: '4',
          builder: 'Sunrise Estates',
          project: 'The Urban Retreat',
          title: 'Contemporary Lofts',
          bedrooms: 2,
          bathrooms: 2,
          area: 1200,
          pricePerSqFt: 8500,
          originalPrice: '₹1.02 Cr',
          discountedPrice: '₹95 Lakhs',
          discount: '5% OFF',
          offerValidTill: 'Mar 30, 2026',
          savings: 'Save ₹5 Lakhs on investing',
          availability: 'Limited availability',
          image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop'
        },
      ];

      setProperties(jsonData);
    };

    fetchProperties();
  }, []);

  const groupedProperties = properties.reduce((acc, property) => {
    if (!acc[property.builder]) acc[property.builder] = [];
    acc[property.builder].push(property);
    return acc;
  }, {} as Record<string, Property[]>);

  return (
    <div className="min-h-screen bg-gray-50 ml-[250px] max-[1280px]:ml-[200px] max-[1024px]:ml-0">
      {/* Banner Section with Text Overlay */}
      <div className="relative w-full">
        {/* Background Image */}
        <div className="w-full">
          <img
            src="/assets/images/earlybirdmainbg.svg"
            alt="Early Bird Offers Banner"
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Text Overlay */}
        <div className="absolute top-0 left-0 w-full h-full flex items-start justify-start pt-14 md:pt-16 lg:pt-20 pl-6 md:pl-8 lg:pl-10">
          <div className="">
            <h1 className="text-white text-[28px] md:text-[30px] lg:text-[30px] font-bold mb-3">
              Early Bird Offers
            </h1>
            <p className="text-white text-[10px] md:text-[12px] lg:text-[12px]">
              Early bird offers from builders are fantastic promotions that reward investors who jump on a project early in its development. By seizing these opportunities, you can snag properties at lower prices or <br/> get exclusive access to top-tier units before they officially launch. This not only boosts your investment potential but also lets you be part of thrilling new developments right from the start.
            </p>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="w-full">
        <div className="p-3 sm:p-4 md:p-6 lg:p-8 w-full">
          {/* <h1 className="text-[16px] font-bold text-gray-800 mb-6">Early Bird</h1> */}

          <>
            {Object.entries(groupedProperties).map(([builder, props]) => (
              <div
                key={builder}
                className="mb-8 border border-gray-200 rounded-xl bg-white shadow-sm w-full"
              >
                <h2 className="text-lg font-semibold text-gray-800 p-4">
                  {builder}
                </h2>

                <hr className="border-t border-gray-200 mb-5" />

                {/* Oakwood Builders  and Sunrise Estates cards */}

                <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5 p-4 mb-5">
                  {props.map((property) => (
               <div key={property.id} className="relative overflow-hidden bg-gray-50 border border-gray-300 shadow-[0_4px_20px_rgba(156,163,175,0.55)] hover:shadow-[0_6px_28px_rgba(156,163,175,0.7)] transition-all duration-300 w-full max-w-[360px] xl:max-w-[380px] 2xl:max-w-[420px] mx-auto rounded-[16px] flex flex-col">
                  {/* EARLY BIRD TAG */}
                  <div
                    className="absolute top-0 left-0 text-white px-3 py-2 rounded-br-2xl shadow-lg z-10 w-[90px]"
                    style={{ background: 'linear-gradient(180deg, #C69A31 0%, #E8C468 100%)' }}
                  >
                    <div className="text-center text-[11px] font-bold">
                      EARLY BIRD
                    <div className="text-[11px]">{property.discount}</div>
                    </div>
                  </div>

                  {/* MAIN CONTENT (GROWS) */}
                  <div className="flex flex-col sm:flex-row gap-4 p-4 xl:gap-5 xl:p-3 flex-1">
                    {/* IMAGE */}
                    <div className="w-full sm:w-32 xl:w-28 2xl:w-42 aspect-[3/4] flex-shrink-0">
                      <img
                        src={property.image}
                        alt={property.title}
                        className="w-full h-full object-cover rounded-xl"
                      />
                    </div>

                    {/* DETAILS */}
                    <div className="flex-1 flex flex-col min-w-0">
                      {/* TITLE */}
                      <div className="flex justify-between items-start gap-2 mb-2 xl:mb-1.5">
                        <div className="min-w-0">
                          <p className="text-[10px] sm:text-[11px] xl:text-[10px] text-gray-600 mb-0.5">
                            {property.project}
                          </p>
                          <h3 className="text-sm sm:text-base xl:text-sm font-bold text-gray-900 leading-tight">
                            {property.title}
                          </h3>
                        </div>

                        <button className="flex-shrink-0">
                          <Heart className="w-4 h-4 xl:w-3.5 xl:h-3.5 text-[#C69A31] hover:fill-[#C69A31]" />
                        </button>
                      </div>

                      {/* TAGS */}
                      <div
                        className=" flex flex-wrap items-center gap-1.5 sm:gap-2 min-h-[24px] mb-2 xl:mb-1.5
                        "
                      >
                        <span className="inline-flex px-2 py-0.5 bg-slate-900 text-white text-[9px] sm:text-[10px] rounded-full font-semibold whitespace-nowrap">
                          {property.bedrooms} Bedroom
                        </span>
                        <span className="inline-flex px-2 py-0.5 bg-slate-900 text-white text-[9px] sm:text-[10px] rounded-full font-semibold whitespace-nowrap">
                          {property.bathrooms} Bath
                        </span>
                      </div>

                      {/* AREA */}
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <svg className="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M14 3h7v7h-2V6.41l-4.29 4.3-1.42-1.42L17.59 5H14V3ZM10 21H3v-7h2v3.59l4.29-4.3 1.42 1.42L6.41 19H10v2Z" />
                        </svg>
                        <span className="text-[10px] sm:text-xs text-gray-700 font-medium">
                          {property.area} Sq Ft
                        </span>
                      </div>

                      {/* PRICE / SQFT */}
                      <div className="text-[10px] sm:text-[11px] text-gray-600 mb-2">
                        ₹{property.pricePerSqFt.toLocaleString()}/Sq Ft
                      </div>

                      {/* PRICE */}
                      <div className="flex items-baseline gap-2 ">
                        <span className="text-[10px] sm:text-xs text-gray-500 line-through">
                          {property.originalPrice}
                        </span>
                        <span className="text-lg sm:text-xl xl:text-lg font-bold text-gray-900">
                          {property.discountedPrice}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* FOOTER (STICKS BOTTOM) */}
                  <div className="bg-gradient-to-b from-[#FFF9E6] to-[#FFF5D6] border-t border-[#E8C468]/30  px-4 py-3 xl:px-3 xl:py-2.5">
                    <div className="flex justify-between items-center gap-2 mb-1">
                      <div className="flex items-center gap-2 text-[10px] sm:text-[11px] text-amber-700 font-semibold min-w-0">
                        <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="#C69A31" strokeWidth="2" viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="10" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
                        </svg>
                        <span className="line-clamp-1 text-[#000A35]">
                          Offer valid till {property.offerValidTill}
                        </span>
                      </div>

                      <button className="bg-[#C69A31] text-white px-3 py-[8px] text-xs rounded-md shadow whitespace-nowrap transition duration-200 hover:bg-[#bea15b] flex-shrink-0">
                        INVEST NOW
                      </button>
                    </div>

                    <p className="text-[10px] text-gray-600 leading-relaxed">
                      • {property.savings} • {property.availability}
                    </p>
                  </div>
                </div>
                  ))}
                </div>
              </div>
            ))}
          </>
        </div>
      </div>
    </div>
  );
};

export default EarlyBirdOffers;