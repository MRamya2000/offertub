// import React, { useState, useEffect } from 'react';
// import { Heart, Menu, X } from 'lucide-react';

// interface Property {
//   id: string;
//   builder: string;
//   project: string;
//   title: string;
//   bedrooms: number;
//   bathrooms: number;
//   area: number;
//   pricePerSqFt: number;
//   originalPrice: string;
//   discountedPrice: string;
//   discount: string;
//   offerValidTill: string;
//   savings: string;
//   availability: string;
//   image: string;
// }

// const EarlyBirdOffers: React.FC = () => {
//   const [properties, setProperties] = useState<Property[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   useEffect(() => {
//     const fetchProperties = async () => {
//       try {
//         await new Promise(resolve => setTimeout(resolve, 1000));
        
//         const jsonData = [
//           {
//             id: '1',
//             builder: 'Oakwood Builders',
//             project: 'Riverfront Properties',
//             title: 'Riverside Bungalows',
//             bedrooms: 4,
//             bathrooms: 3,
//             area: 2200,
//             pricePerSqFt: 9091,
//             originalPrice: '₹2.5 Cr',
//             discountedPrice: '₹2.0 Cr',
//             discount: '20% OFF',
//             offerValidTill: 'Dec 31, 2025',
//             savings: 'Save ₹50 Lakhs on investing',
//             availability: 'Limited time and units',
//             image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=400&h=300&fit=crop'
//           },
//           {
//             id: '2',
//             builder: 'Sunrise Estates',
//             project: 'The Grand Villas',
//             title: 'Luxury Apartments',
//             bedrooms: 5,
//             bathrooms: 4,
//             area: 2800,
//             pricePerSqFt: 11364,
//             originalPrice: '₹3.2 Cr',
//             discountedPrice: '₹2.7 Cr',
//             discount: '15% OFF',
//             offerValidTill: 'Jan 15, 2026',
//             savings: 'Save ₹75 Lakhs on investing',
//             availability: 'Limited availability',
//             image: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=400&h=300&fit=crop'
//           },
//           {
//             id: '3',
//             builder: 'Sunrise Estates',
//             project: 'The Serane Heights',
//             title: 'Modern Condominiums',
//             bedrooms: 3,
//             bathrooms: 2,
//             area: 1800,
//             pricePerSqFt: 9000,
//             originalPrice: '₹1.62 Cr',
//             discountedPrice: '₹1.45 Cr',
//             discount: '10% OFF',
//             offerValidTill: 'Dec 31, 2025',
//             savings: 'Save ₹18 Lakhs on investing',
//             availability: 'Limited availability',
//             image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&h=300&fit=crop'
//           },
//           {
//             id: '4',
//             builder: 'Sunrise Estates',
//             project: 'The Urban Retreat',
//             title: 'Contemporary Lofts',
//             bedrooms: 2,
//             bathrooms: 2,
//             area: 1200,
//             pricePerSqFt: 8500,
//             originalPrice: '₹1.02 Cr',
//             discountedPrice: '₹95 Lakhs',
//             discount: '5% OFF',
//             offerValidTill: 'Mar 30, 2026',
//             savings: 'Save ₹5 Lakhs on investing',
//             availability: 'Limited availability',
//             image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop'
//           }
//         ];

//         setProperties(jsonData);
//         setLoading(false);
//       } catch (error) {
//         console.error('Error fetching properties:', error);
//         setLoading(false);
//       }
//     };

//     fetchProperties();
//   }, []);

//   const groupedProperties = properties.reduce((acc, property) => {
//     if (!acc[property.builder]) {
//       acc[property.builder] = [];
//     }
//     acc[property.builder].push(property);
//     return acc;
//   }, {} as Record<string, Property[]>);

//   return (
//     <div className="min-h-screen bg-gray-50 ml-[150px] mr-[20px] mb-[-10px]">
      
//       {/* Mobile Menu Overlay */}
//       {isMobileMenuOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
//           onClick={() => setIsMobileMenuOpen(false)}
//         ></div>
//       )}

//       {/* Main Content Container */}
//       <div className="lg:ml-[100px] lg:mr-[20px]">
//         <div className="p-3 sm:p-4 md:p-6 lg:p-8 pt-16 lg:pt-8">
//           <h1 className="text-xl sm:text-1xl font-bold text-gray-800 mb-4 sm:mb-6">Early Bird</h1>

//           {loading ? (
//             <div className="flex justify-center items-center h-64">
//               <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
//             </div>
//           ) : (
//             <>
//               {Object.entries(groupedProperties).map(([builder, props]) => (
//                 <div key={builder} className="mb-6 sm:mb-8 border border-gray-200 rounded-xl p-3 sm:p-4 md:p-6 bg-white shadow-sm w-[1900px] max-w-full">
//                     {/* <div className="border-b border-gray-300  sm:pb-4 mb-4 sm:mb-6">
                   
//                     </div> */}
//                      <h2 className="text-base sm:text-lg font-semibold text-gray-800">
//                         {builder}
//                     </h2>
//                     <div className="mt-2 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
//                         {props.map((property) => (
//                         <div key={property.id} className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-300 w-[400px] max-w-[500px]  sm:m-3">
//                             {/* EARLY BIRD Badge - Now attached to main card div */}
//                             <div 
//                             className="absolute top-0 left-0 text-white px-3 py-2 rounded-tr-0 rounded-br-2xl rounded-bl-sm rounded-tl-sm shadow-lg z-10"
//                             style={{ 
//                                 background: 'linear-gradient(180deg, #C69A31 0%, #E8C468 100%)',
//                                 width: '100px'
//                             }}
//                             >
//                             <div className="text-center">
//                                 <div className="text-[10px] sm:text-[11px] font-bold tracking-wider">EARLY BIRD</div>
//                                 <div className="text-xs sm:text-sm font-bold mt-0.5">{property.discount}</div>
//                             </div>
//                             </div>
                            
//                             {/* Card Content */}
//                             <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 p-3 sm:p-4 w-full">
//                             {/* Image Section - REMOVED badge from here */}
//                             <div className="relative w-full sm:w-32 md:w-36 h-40 sm:h-44 flex-shrink-0">
//                                 <img 
//                                 src={property.image} 
//                                 alt={property.title}
//                                 className="w-full h-full object-cover rounded-lg sm:rounded-xl"
//                                 />
//                                 {/* REMOVED: EARLY BIRD badge from here */}
//                             </div>

//                             {/* Content Section - Now takes full remaining width */}
//                             <div className="flex-1 flex flex-col min-w-0 w-full">
//                                 <div className="flex justify-between items-start mb-2 gap-2 w-full">
//                                 <div className="flex-1 w-[250px] max-w-auto">
//                                     <p className="text-[10px] sm:text-[11px] text-gray-600 mb-0.5 w-full overflow-visible whitespace-normal">{property.project}</p>
//                                     <h3 className="text-sm sm:text-base font-bold text-gray-900 leading-tight mb-2 w-full overflow-visible whitespace-normal">{property.title}</h3>
//                                 </div>
//                                 <button className="flex-shrink-0">
//                                     <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-[#C69A31] hover:fill-[#C69A31] transition-all" />
//                                 </button>
//                                 </div>

//                                 <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-2 sm:mb-2.5 w-full">
//                                 <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 bg-slate-900 text-white text-[9px] sm:text-[10px] rounded-full font-semibold whitespace-nowrap">
//                                     {property.bedrooms} Bedroom
//                                 </span>
//                                 <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 bg-slate-900 text-white text-[9px] sm:text-[10px] rounded-full font-semibold whitespace-nowrap">
//                                     {property.bathrooms} Bath
//                                 </span>
//                                 </div>

//                                 <div className="flex items-center gap-1.5 mb-1 sm:mb-1.5 w-full">
//                                 <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gray-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5" />
//                                 </svg>
//                                 <span className="text-[10px] sm:text-xs text-gray-700 font-medium">{property.area} Sq Ft</span>
//                                 </div>

//                                 <div className="text-[10px] sm:text-[11px] text-gray-600 mb-2 sm:mb-2.5 w-full">
//                                 ₹{property.pricePerSqFt.toLocaleString()}/Sq Ft
//                                 </div>

//                                 <div className="flex items-baseline gap-2 mb-auto w-full">
//                                 <span className="text-[10px] sm:text-xs text-gray-500 line-through">{property.originalPrice}</span>
//                                 <span className="text-lg sm:text-xl font-bold text-gray-900">{property.discountedPrice}</span>
//                                 </div>
//                             </div>
//                             </div>

//                             {/* Bottom Section */}
//                            <div className="px-3 sm:px-4 pb-3 sm:pb-4 flex flex-col justify-between items-start bg-gradient-to-b from-[#FFF9E6] to-[#FFF5D6] w-full h-auto border-t border-[#E8C468]/30">
//                             <div className="flex flex-row justify-between items-center w-full mb-1">
//                                 <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] text-amber-700 font-semibold flex-1 min-w-0">
//                            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" fill="none" stroke="#C69A31" strokeWidth="2" viewBox="0 0 24 24">
//                             <circle cx="12" cy="12" r="10" stroke="#C69A31" fill="none" />
//                             <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
//                             </svg>
//                                 <span className="line-clamp-1 text-[#000A35]">Offer valid till {property.offerValidTill}</span>
//                                 </div>
                                
//                                 <button className="flex-shrink-0 bg-[#C69A31] text-white py-1.5 sm:py-2 px-4 rounded-md sm:rounded-lg text-[10px] sm:text-xs font-bold hover:bg-[#D4A93C] transition-all shadow-md hover:shadow-lg ml-3 sm:ml-3 whitespace-nowrap mt-2">
//                                     INVEST NOW
//                                     </button>
//                             </div>
                            
//                             <p className="text-[9px] sm:text-[10px] text-gray-600 leading-relaxed w-full text-start mt-1">
//                                 • {property.savings} • {property.availability}
//                             </p>
//                             </div>
//                         </div>
//                         ))}
//                     </div>
//                 </div>
//               ))}
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EarlyBirdOffers;

import React, { useState, useEffect } from 'react';
import { Heart, } from 'lucide-react';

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
  const [loading, setLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        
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
          }
        ];

        setProperties(jsonData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching properties:', error);
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  const groupedProperties = properties.reduce((acc, property) => {
    if (!acc[property.builder]) {
      acc[property.builder] = [];
    }
    acc[property.builder].push(property);
    return acc;
  }, {} as Record<string, Property[]>);

  return (
    <div className="min-h-screen bg-gray-50 ml-[150px] mr-[20px] mb-[-10px]">
      
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}

      {/* Main Content Container */}
      <div className="lg:ml-[100px] lg:mr-[20px]">
        <div className="p-3 sm:p-4 md:p-6 lg:p-8 pt-16 lg:pt-8">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-4 sm:mb-6">Early Bird</h1>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
            </div>
          ) : (
            <>
              {Object.entries(groupedProperties).map(([builder, props]) => (
                <div key={builder} className="mb-6 sm:mb-8 md:mb-10 border border-gray-200 rounded-xl p-3 sm:p-4 md:p-6 bg-white shadow-sm w-full max-w-full">
                  <div className="border-b border-gray-300 pb-3 sm:pb-4 mb-4 sm:mb-6">
                    <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800">
                      {builder}
                    </h2>
                  </div>
                  
                  {/* Responsive Grid - Tablet: 1 col, Laptop: 2 col, Laptop L: 3 col */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
                    {props.map((property) => (
                      <div key={property.id} className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-300 w-full max-w-full md:max-w-[500px] lg:max-w-[500px] xl:max-w-[500px] m-2 sm:m-3">
                        {/* EARLY BIRD Badge - Now attached to main card div */}
                        <div 
                          className="absolute top-0 left-0 text-white px-2 sm:px-3 py-1.5 sm:py-2 rounded-tr-0 rounded-br-2xl rounded-bl-sm rounded-tl-sm shadow-lg z-10"
                          style={{ 
                            background: 'linear-gradient(180deg, #C69A31 0%, #E8C468 100%)',
                            width: '80px sm:w-[90px] md:w-[100px]'
                          }}
                        >
                          <div className="text-center">
                            <div className="text-[9px] sm:text-[10px] md:text-[11px] font-bold tracking-wider">EARLY BIRD</div>
                            <div className="text-[10px] sm:text-xs md:text-sm font-bold mt-0.5">{property.discount}</div>
                          </div>
                        </div>
                        
                        {/* Card Content */}
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 p-3 sm:p-4 w-full">
                          {/* Image Section - REMOVED badge from here */}
                          <div className="relative w-full sm:w-32 md:w-36 lg:w-36 xl:w-36 h-40 sm:h-44 flex-shrink-0">
                            <img 
                              src={property.image} 
                              alt={property.title}
                              className="w-full h-full object-cover rounded-lg sm:rounded-xl"
                            />
                            {/* REMOVED: EARLY BIRD badge from here */}
                          </div>

                          {/* Content Section - Now takes full remaining width */}
                          <div className="flex-1 flex flex-col min-w-0 w-full">
                            <div className="flex justify-between items-start mb-2 gap-2 w-full">
                              <div className="flex-1 w-[250px] max-w-auto">
                                <p className="text-[10px] sm:text-[11px] md:text-[12px] text-gray-600 mb-0.5 w-full overflow-visible whitespace-normal">{property.project}</p>
                                <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-900 leading-tight mb-2 w-full overflow-visible whitespace-normal">{property.title}</h3>
                              </div>
                              <button className="flex-shrink-0">
                                <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 hover:fill-amber-500 transition-all" />
                              </button>
                            </div>

                            <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-2 sm:mb-2.5 w-full">
                              <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 bg-slate-900 text-white text-[9px] sm:text-[10px] md:text-[11px] rounded-full font-semibold whitespace-nowrap">
                                {property.bedrooms} Bedroom
                              </span>
                              <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 bg-slate-900 text-white text-[9px] sm:text-[10px] md:text-[11px] rounded-full font-semibold whitespace-nowrap">
                                {property.bathrooms} Bath
                              </span>
                            </div>

                            <div className="flex items-center gap-1.5 mb-1 sm:mb-1.5 w-full">
                              <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gray-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5" />
                              </svg>
                              <span className="text-[10px] sm:text-xs md:text-sm text-gray-700 font-medium">{property.area} Sq Ft</span>
                            </div>

                            <div className="text-[10px] sm:text-[11px] md:text-[12px] text-gray-600 mb-2 sm:mb-2.5 w-full">
                              ₹{property.pricePerSqFt.toLocaleString()}/Sq Ft
                            </div>

                            <div className="flex items-baseline gap-2 mb-auto w-full">
                              <span className="text-[10px] sm:text-xs md:text-sm text-gray-500 line-through">{property.originalPrice}</span>
                              <span className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">{property.discountedPrice}</span>
                            </div>
                          </div>
                        </div>

                        {/* Bottom Section */}
                        <div className="px-3 sm:px-4 md:px-4 pb-3 sm:pb-4 flex flex-col justify-between items-start bg-gradient-to-b from-[#FFF9E6] to-[#FFF5D6] w-full h-auto border-t border-[#E8C468]/30">
                          <div className="flex flex-row justify-between items-center w-full mb-1">
                            <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] md:text-[12px] text-amber-700 font-semibold flex-1 min-w-0">
                              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" fill="none" stroke="#C69A31" strokeWidth="2" viewBox="0 0 24 24">
                                <circle cx="12" cy="12" r="10" stroke="#C69A31" fill="none" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
                              </svg>
                              <span className="line-clamp-1 text-[#000A35]">Offer valid till {property.offerValidTill}</span>
                            </div>
                            
                            <button className="flex-shrink-0 bg-[#C69A31] text-white py-1 sm:py-1.5 md:py-2 px-3 rounded-md sm:rounded-lg text-[9px] sm:text-[10px] md:text-xs font-bold hover:bg-[#D4A93C] transition-all shadow-md hover:shadow-lg ml-3 sm:ml-3 whitespace-nowrap mt-2">
                              INVEST NOW
                            </button>
                          </div>
                          
                          <p className="text-[9px] sm:text-[10px] md:text-[11px] text-gray-600 leading-relaxed w-full text-start mt-1">
                            • {property.savings} • {property.availability}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default EarlyBirdOffers;