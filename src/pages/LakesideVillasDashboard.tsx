import { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, Play, Bed, Bath, ExternalLink, MapPin } from 'lucide-react';

export default function LakesideVillasDashboard() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('configuration');

  // Property images - 5 images + 1 video
  const propertyImages = [
    { type: 'image', src: "/assets/images/projectportfolio/projectportfoliomain.svg" },
    { type: 'image', src: "/assets/images/projectportfolio/projectportfoliomain.svg" },
    { type: 'image', src: "/assets/images/projectportfolio/projectportfoliomain.svg" },
    { type: 'image', src: "/assets/images/projectportfolio/projectportfoliomain.svg" },
    { type: 'image', src: "/assets/images/projectportfolio/projectportfoliomain.svg" },
    { type: 'video', src: "/assets/images/projectportfolio/propertyvideo.svg" }
  ];

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? propertyImages.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev === propertyImages.length - 1 ? 0 : prev + 1));
  };

  // 8 Project Detail Cards
  const projectDetails = [
    {
      image: "/assets/images/propertyeicon.svg",
      label: 'Property Type',
      value: 'Residential > Apartment',
      bgColor: 'bg-orange-50',
      type: 'normal'
    },
    {
      image: "/assets/images/locationicon.svg",
      label: 'Location',
      value: '123 Maple Avenue Street...',
      bgColor: 'bg-blue-50',
      type: 'location',
      link: 'Get Directions'
    },
    {
      image: "/assets/images/projectstatusicom.svg",
      label: 'Construction Status',
      value: 'Under Construction',
      bgColor: 'bg-orange-50',
      type: 'status',
      statusColor: 'bg-[#B8845F]'
    },
    {
      image: "/assets/images/launchdateicon.svg",
      label: 'Launch Date',
      value: 'March 2026',
      bgColor: 'bg-blue-50',
      type: 'normal'
    },
    {
      image: "/assets/images/registrationicon.svg",
      label: 'RERA Registration',
      value: 'RERA/GGM/450/2024',
      bgColor: 'bg-green-50',
      type: 'normal'
    },
    {
      image: "/assets/images/propertyeicon.svg",
      label: 'Possession Date',
      value: 'Dec 2026',
      bgColor: 'bg-purple-50',
      type: 'normal'
    },
    {
      image: "/assets/images/propertyeicon.svg",
      label: 'Property Age',
      value: 'Under Construction',
      bgColor: 'bg-pink-50',
      type: 'normal'
    },
    {
      image: "/assets/images/propertyeicon.svg",
      label: 'Ownership Type',
      value: 'Freehold',
      bgColor: 'bg-green-50',
      type: 'status',
      statusColor: 'bg-[#2E7D32]'
    }
  ];

  const propertyStats = [
    { value: '4', label: 'Bedrooms' },
    { value: '3', label: 'Baths' },
    { value: '1800', label: 'Sq Feet' },
    { value: '1222', label: '₹/Sq Ft' }
  ];

  // Tags below price
  // const propertyTags = [
  //   { text: 'Ready to Move', bgColor: 'bg-green-100', textColor: 'text-green-700' },
  //   { text: 'Verified', bgColor: 'bg-blue-100', textColor: 'text-blue-700' }
  // ];

  const statistics = [
    { value: '5.2', label: 'Total Land Area (Acres)' },
    { value: '356', label: 'Total Units' },
    { value: 'G+25', label: 'Total Floors' }
  ];

  const statistics2 = [
    { value: '1800', label: 'Latest Area (Sq Ft)' },
    { value: '2000', label: 'Min Carpet Area (Sq Ft)' },
    { value: '2200', label: 'Latest Built-up Area (Sq Ft)' }
  ];

  // Configuration Tab Data - Restructured like Area Details
  const configurationData = [
    { label: 'BHK', value: '4 Bedroom', label2: 'Bathrooms', value2: '3' },
    { label: 'Tower', value: '2', label2: 'Total Units in Project', value2: '350' },
    { label: 'Floors', value: '35', label2: 'Properties Facing', value2: 'East' }
  ];

  // Area Details Tab Data
  const areaDetailsData = [
    { label: 'Carpet Area', value: '1800 Sq Ft', label2: 'Built-up Area', value2: '2000 Sq Ft' },
    { label: 'Super Built-up Area', value: '2200 Sq Ft', label2: 'Total Land Area', value2: '5.2 Acres' }
  ];

  // Furnishing Tab Data
  const furnishingData = {
    status: 'Semi-Furnished',
    options: ['Wardrobes', 'Lights', 'Fans'],
    furniture: ['Modular Kitchen']
  };

  // Amenities Tab Data
  const amenitiesData = [
    {
      title: 'Recreation & Wellness',
      items: [
        'Clubhouse (12,000 sq.ft.)',
        'Olympic-size Swimming Pool',
        'Fully-equipped Gymnasium',
        'Yoga & Meditation Deck',
        'Indoor Games Room',
        'Children\'s Play Area'
      ]
    },
    {
      title: 'Sports Facilities',
      items: [
        'Badminton Court',
        'Tennis Court',
        'Basketball Court',
        'Jogging Track (500m)',
        'Cricket Practice Nets'
      ]
    },
    {
      title: 'Security & Services',
      items: [
        '24/7 CCTV Surveillance',
        'Trained Security Personnel',
        '100% Power Backup',
        'High-speed Elevators',
        'Visitor Parking',
        'Intercom Facility'
      ]
    },
    {
      title: 'Eco-Friendly Features',
      items: [
        'Rainwater Harvesting',
        'Sewage Treatment Plant',
        'Landscaped Gardens',
        'Solar Street Lights',
        'Waste Management System'
      ]
    }
  ];

  // Connectivity - Single icon for all cards
  const connectivityData = [
    { name: 'Metro Station', distance: '5 km' },
    { name: 'National Highway 4', distance: '2 km' },
    { name: 'IGI Airport', distance: '15 km' },
    { name: 'Cyber City', distance: '8 km' }
  ];

  const nearbyFacilities = [
    { name: 'Schools', distance: '5 km' },
    { name: 'Hospitals', distance: '2 km' },
    { name: 'Shopping', distance: '15 km' },
    { name: 'Entertainment', distance: '8 km' }
  ];

  const floorPlans = [
    "/assets/images/projectportfolio/floorplan.svg",
    "/assets/images/projectportfolio/floorplan.svg",
    "/assets/images/projectportfolio/floorplan.svg"
  ];

  const similarProperties = [
    {
      id: 1,
      image: "/assets/images/projectportfolio/projectportfoliomain.svg",
      tag: 'FEATURED',
      builder: 'Aqua Realty',
      name: 'Lakeside Villas',
      beds: 2,
      baths: 3,
      area: '1800 Sq Ft',
      pricePerSqFt: '₹1222/Sq Ft',
      price: '₹2.2 Cr'
    },
    {
      id: 2,
      image: "/assets/images/projectportfolio/projectportfoliomain.svg",
      tag: 'FEATURED',
      builder: 'Aqua Realty',
      name: 'Lakeside Villas',
      beds: 2,
      baths: 3,
      area: '1800 Sq Ft',
      pricePerSqFt: '₹1222/Sq Ft',
      price: '₹2.2 Cr'
    },
    {
      id: 3,
      image: "/assets/images/projectportfolio/projectportfoliomain.svg",
      tag: 'FEATURED',
      builder: 'Aqua Realty',
      name: 'Lakeside Villas',
      beds: 2,
      baths: 3,
      area: '1800 Sq Ft',
      pricePerSqFt: '₹1222/Sq Ft',
      price: '₹2.2 Cr'
    },
    {
      id: 4,
      image: "/assets/images/projectportfolio/projectportfoliomain.svg",
      tag: 'FEATURED',
      builder: 'Aqua Realty',
      name: 'Lakeside Villas',
      beds: 2,
      baths: 3,
      area: '1800 Sq Ft',
      pricePerSqFt: '₹1222/Sq Ft',
      price: '₹2.2 Cr'
    }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'configuration':
        return (
          <div className="space-y-6 py-6">
            {configurationData.map((item, idx) => (
              <div key={idx} className="grid grid-cols-2 gap-12">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 text-base">{item.label}</span>
                  <span className="text-[#000A35] font-semibold text-base">{item.value}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 text-base">{item.label2}</span>
                  <span className="text-[#000A35] font-semibold text-base">{item.value2}</span>
                </div>
              </div>
            ))}
          </div>
        );

      case 'areaDetails':
        return (
          <div className="space-y-6 py-6">
            {areaDetailsData.map((item, idx) => (
              <div key={idx} className="grid grid-cols-2 gap-12">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 text-base">{item.label}</span>
                  <span className="text-[#000A35] font-semibold text-base">{item.value}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 text-base">{item.label2}</span>
                  <span className="text-[#000A35] font-semibold text-base">{item.value2}</span>
                </div>
              </div>
            ))}
          </div>
        );

      case 'furnishing':
        return (
          <div className="py-6">
            <div className="mb-6">
              <div className="text-sm text-gray-500 mb-3">Furnishing Status</div>
              <div className="text-[#000A35] font-semibold text-lg">{furnishingData.status}</div>
            </div>
            <div className="mb-6">
              <div className="text-sm text-gray-500 mb-3">Furnishing Options</div>
              <div className="flex gap-3">
                {furnishingData.options.map((option, idx) => (
                  <span
                    key={idx}
                    className="px-5 py-2 bg-gray-100 rounded-lg text-sm text-gray-700 font-medium"
                  >
                    {option}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-3">Modular Kitchen</div>
              <div className="flex gap-3">
                {furnishingData.furniture.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-5 py-2 bg-gray-100 rounded-lg text-sm text-gray-700 font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );

      case 'amenities':
        return (
          <div className="grid grid-cols-4 gap-8 py-6">
            {amenitiesData.map((category, idx) => (
              <div key={idx}>
                <h3 className="text-base font-semibold text-[#000A35] mb-4">{category.title}</h3>
                <ul className="space-y-2.5">
                  {category.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-2 text-gray-700">
                      <span className="text-gray-400 mt-0.5">•</span>
                      <span className="text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen mt-5 bg-white">
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="px-9 ml-[250px] mr-[20px] mb-2 pt-2 border-b border-[#0000001A]">
          <div className="text-base text-gray-500">
            Dashboard <span className="text-[#4A5565]">{'>'}</span>{' '}
            <span className="text-[#0A1628] font-semibold">Project</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6 ml-[250px] mr-[20px]">
          {/* Property Card Section */}
          <div className="flex flex-col xl:flex-row gap-6">
            {/* Property Image Gallery - No card wrapper, starts from left */}
            <div className="flex-1 lg:max-w-[65%]">
              {/* Main Image - Increased size */}
              <div className="relative h-[400px] sm:h-[500px] lg:h-[580px] rounded-xl overflow-hidden mb-4">
                <img
                  src={propertyImages[currentImageIndex].src}
                  alt="Property"
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={handlePrevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all"
                >
                  <ChevronLeft size={20} className="text-gray-700" />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all"
                >
                  <ChevronRight size={20} className="text-gray-700" />
                </button>
                <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1.5 rounded-lg text-sm font-medium">
                  1/{propertyImages.length}
                </div>
              </div>

              {/* Thumbnail Navigation */}
              <div className="flex gap-3 mb-3 overflow-x-auto pb-2">
                {propertyImages.map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`flex-shrink-0 w-[75px] h-[75px] lg:w-[85px] lg:h-[85px] rounded-l overflow-hidden cursor-pointer border-2 transition-all ${currentImageIndex === idx ? 'border-[#D4AF37]' : 'border-gray-200'
                      }`}
                  >
                    {item.type === 'video' ? (
                      <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                        <Play size={24} className="text-gray-600" fill="currentColor" />
                      </div>
                    ) : (
                      <img src={item.src} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                    )}
                  </div>
                ))}
              </div>

              {/* View All Photos - Below thumbnails */}
              <button className="text-[#0A1628] font-semibold text-sm hover:underline flex items-center gap-1">
                View All Photos ({propertyImages.length}) →
              </button>
            </div>

            {/* Right Info Card - Extends to right edge, shadow at top */}
            <div className="w-full h-full lg:w-[35%] lg:flex-shrink-0 bg-white rounded-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.08),0_4px_20px_rgba(0,0,0,0.08)] p-6 lg:p-8 flex flex-col">
              {/* Header */}
              <div className="mb-5">
                <div className="text-base lg:text-lg font-semibold text-gray-600 mb-2 flex items-center gap-2">
                  Aqua Realty <span className="text-[#656565]">→</span>
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-semibold text-[#000A35] leading-tight">
                  Lakeside Villas
                </h1>
              </div>

              {/* Property Stats Grid */}
              <div className="grid grid-cols-4 gap-4 lg:gap-6 mb-7">
                {propertyStats.map((stat, idx) => (
                  <div key={idx}>
                    <div className="text-2xl sm:text-3xl lg:text-[38px] font-bold text-[#5767AF] leading-none mb-2">
                      {stat.value}
                    </div>
                    <div className="text-xs lg:text-sm text-[#808080] leading-tight">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Price */}
              <div className="mb-4">
                <div className="flex items-baseline gap-3 flex-wrap">
                  <div className="text-3xl sm:text-4xl lg:text-[46px] font-semibold text-[#000A35] leading-none">
                    ₹2.2 Cr
                  </div>
                  <div className="text-sm font-medium text-[#656565]">Quoted Price</div>
                </div>
              </div>

              {/* Property Tags - 3 tags from Figma */}
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-4 py-2 rounded-full text-xs font-medium bg-[#000A35] text-[#FFFFFF]">
                  Apartment
                </span>
                <span className="px-4 py-2 rounded-full text-xs font-medium bg-[#626C97] text-[#FFFFFF]">
                  Under-Construction
                </span>
                <span className="px-4 py-2 rounded-full text-xs font-medium bg-[#B2B2B2] text-[#FFFFFF]">
                  Semi-Furnished
                </span>
              </div>

              {/* Project Owner Section */}
              <div className="bg-[#F5F7FA] rounded-2xl px-5 py-4 mb-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <img
                      src="/assets/images/Ellipse.svg"
                      alt="Aqua Realty"
                      className="w-11 h-11 rounded-full border-2 border-[#000A35]"
                    />
                  </div>
                  <div className="text-sm text-[#656565]">Project Owner</div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-[#00082A] mb-1.5 text-base lg:text-xl">Aqua Realty</div>
                    <div className="text-xs lg:text-sm text-[#656565] leading-relaxed">
                      We offer luxurious properties that redefine comfort and curates stunning homes.
                    </div>
                  </div>
                  <button className="text-sm text-[#000A35] border-2 border-[#00082A] px-5 py-2 rounded-full hover:bg-gray-50 transition-colors font-medium flex-shrink-0">
                    Contact
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-4 mt-auto">
                <button className="flex-shrink-0">
                  <Heart size={24} className="w-11 h-11 text-[#C69A31] fill-[#C69A31]" />
                </button>
                <button className="flex-1 bg-[#00082A] hover:bg-[#162038] text-[#E0C57E] py-4 rounded-full font-medium transition-colors text-base lg:text-lg">
                  Show Interest
                </button>
              </div>
            </div>
          </div>

          {/* Project Details Section - 8 Individual Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {projectDetails.map((detail, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl shadow-md p-4 flex items-center gap-3 border border-gray-100"
              >
                <div className={`flex-shrink-0 p-2 rounded-lg ${detail.bgColor}`}>
                  <img src={detail.image} alt="" className="w-8 h-8" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs text-[#6A7282] mb-1">{detail.label}</div>

                  {/* Normal value */}
                  {detail.type === 'normal' && (
                    <div className="text-[#000A35] text-sm font-medium truncate">
                      {detail.value}
                    </div>
                  )}

                  {/* Location with Get Directions link */}
                  {detail.type === 'location' && (
                    <div>
                      <div className="text-[#000A35] text-sm font-medium truncate mb-1">
                        {detail.value}
                      </div>
                      <a
                        href="#"
                        className="text-[#5767AF] text-xs font-medium hover:underline"
                        onClick={(e) => {
                          e.preventDefault();
                          // Add your navigation logic here
                        }}
                      >
                        {detail.link}
                      </a>
                    </div>
                  )}

                  {/* Status with colored badge */}
                  {detail.type === 'status' && (
                    <span className={`inline-block px-3 py-1 rounded-full text-white text-xs font-semibold ${detail.statusColor}`}>
                      {detail.value}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Project Statistics */}
          <div className="bg-white rounded-2xl pt-6">
            <h2 className="text-2xl font-bold text-[#000A35] mb-5">Project Statistics</h2>
            <div className="grid grid-cols-3 gap-6 mb-6">
              {statistics.map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl shadow-md border border-gray-100 py-6 px-6 text-center"
                >
                  <div className="text-[40px] font-bold text-[#5767AF] leading-none mb-3">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-6">
              {statistics2.map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl shadow-md border border-gray-100 py-6 px-6 text-center"
                >
                  <div className="text-[40px] font-bold text-[#5767AF] leading-none mb-3">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Property Specifications with Tabs */}
          <div className='pt-6'>
            <h2 className="text-2xl font-bold text-[#000A35] mb-4">Property Specifications</h2>

            {/* Tabs with white bg and border */}
            <div className="bg-white rounded-t-2xl border border-gray-200 p-6 pb-0">
              <div className="flex gap-8 border-b border-gray-200">
                <button
                  onClick={() => setActiveTab('configuration')}
                  className={`pb-3 px-1 font-medium transition-all text-base ${activeTab === 'configuration'
                    ? 'text-[#B38F38] border-b-2 border-[#B38F38]'
                    : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                  Configuration
                </button>
                <button
                  onClick={() => setActiveTab('areaDetails')}
                  className={`pb-3 px-1 font-medium transition-all text-base ${activeTab === 'areaDetails'
                    ? 'text-[#B38F38] border-b-2 border-[#B38F38]'
                    : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                  Area Details
                </button>
                <button
                  onClick={() => setActiveTab('furnishing')}
                  className={`pb-3 px-1 font-medium transition-all text-base ${activeTab === 'furnishing'
                    ? 'text-[#B38F38] border-b-2 border-[#B38F38]'
                    : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                  Furnishing
                </button>
                <button
                  onClick={() => setActiveTab('amenities')}
                  className={`pb-3 px-1 font-medium transition-all text-base ${activeTab === 'amenities'
                    ? 'text-[#B38F38] border-b-2 border-[#B38F38]'
                    : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                  Amenities
                </button>
              </div>
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-b-2xl border border-t-0 border-gray-200 p-6 pt-2">
              <div className="min-h-[200px]">{renderTabContent()}</div>
            </div>
          </div>

          {/* Floor Plans Section */}
          <div className="bg-[#F9FAFB] p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-[#000A35]">Floor Plans</h2>
              <button className="bg-[#0A1628] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-[#162038] transition-colors flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M14 10v2.667A1.333 1.333 0 0112.667 14H3.333A1.333 1.333 0 012 12.667V10m8.667-5.333L8 2 5.333 4.667M8 2v8.667"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Download All Plans
              </button>
            </div>
            <div className="grid grid-cols-3 gap-6">
              {floorPlans.map((plan, idx) => (
                <div
                  key={idx}
                  className=" rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow bg-white"
                >
                  <img src={plan} alt={`Floor Plan ${idx + 1}`} className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Property Video Tour */}
          <div className="bg-white p-8">
            <h2 className="text-2xl font-bold text-[#000A35] mb-6">Property Video Tour</h2>
            <div className="relative rounded-xl overflow-hidden h-[380px] ">
              <img
                src="/assets/images/projectportfolio/propertyvideo.svg"
                alt="Video Thumbnail"
                className="w-full h-full object-cover"
              />
              {/* <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <button className="bg-[#B38F38] hover:bg-[#9a7a2e] text-white rounded-full p-6 shadow-2xl transition-all hover:scale-105">
                  <Play size={32} fill="white" />
                </button>
              </div> */}
            </div>
          </div>

          {/* Prime Location Section */}
          <div className="bg-[#F9FAFB] p-8">
            <h2 className="text-2xl font-bold text-[#000A35] mb-8">Prime Location</h2>

            {/* Connectivity - Single icon, cards with white bg */}
            <div className="mb-8">
              <h3 className="text-base font-semibold text-[#000A35] mb-6">Connectivity</h3>
              <div className="grid grid-cols-4 gap-4">
                {connectivityData.map((item, idx) => (
                  <div key={idx} className="bg-white rounded-xl shadow-md p-4 flex items-start gap-3">
                    <div className="flex-shrink-0 bg-blue-50 p-2 rounded-lg">
                      <MapPin size={24} className="text-[#5767AF]" />
                    </div>
                    <div className="flex-1">
                      <div className="text-base font-semibold text-[#000A35] mb-1">{item.name}</div>
                      <div className="text-sm text-gray-500">{item.distance}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Nearby Facilities - Individual cards with white bg */}
            <div className="mb-8">
              <h3 className="text-base font-semibold text-[#000A35] mb-6">Nearby Facilities</h3>
              <div className="grid grid-cols-4 gap-4">
                {nearbyFacilities.map((item, idx) => (
                  <div key={idx} className="bg-white rounded-xl shadow-md p-4">
                    <div className="text-lg font-bold text-[#B38F38] mb-1">{item.name}</div>
                    <div className="text-sm text-gray-500">{item.distance}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map */}
            <div className="relative rounded-xl overflow-hidden h-[340px] bg-gray-200">
              <img
                src="/assets/images/projectportfolio/maps.svg"
                alt="Location Map"
                className="w-full h-full object-cover"
              />
              <button className="absolute top-4 right-4 bg-white px-4 py-2 rounded-lg shadow-lg border border-gray-200 text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2">
                <MapPin size={16} className="text-gray-600" />
                Get Directions
              </button>
            </div>
          </div>

          {/* About the Builder */}
          <div className="bg-white border border-gray-200 rounded-t-2xl shadow-[0_4px_12px_rgba(0,0,0,0.08)] p-8">
            <h2 className="text-2xl font-bold text-[#000A35] mb-6">About the Builder</h2>

            <div className="flex gap-6 mb-8">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 rounded-xl border border-gray-200 overflow-hidden bg-white p-2">
                  <img
                    src="/assets/images/projectportfolio/projectportfoliomain.svg"
                    alt="OfferTub"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-[#000A35] mb-2">Aqua Realty</h3>
                <p className="text-sm text-gray-500 mb-2">Building Dreams Since</p>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Aqua is entering real estate sector/market with 30+ completed projects across India. Known for
                  premier residential and commercial constructions with world-class amenities and fitting defining.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-[40px] font-bold text-[#B38F38] leading-none mb-2">50</div>
                <div className="text-sm text-gray-600">Total Projects</div>
              </div>
              <div className="text-center">
                <div className="text-[40px] font-bold text-[#B38F38] leading-none mb-2">30+</div>
                <div className="text-sm text-gray-600">Years of Experience</div>
              </div>
              <div className="text-center">
                <div className="text-[40px] font-bold text-[#B38F38] leading-none mb-2">10.0</div>
                <div className="text-sm text-gray-600">CAGR Growth</div>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 bg-[#0A1628] text-white py-2.5 rounded-full font-semibold hover:bg-[#162038] transition-colors text-sm">
                View All Projects by Aqua
              </button>
              <button className="flex-1 border-2 border-[#B38F38] text-[#B38F38] py-2.5 rounded-full font-semibold hover:bg-[#B38F38] hover:text-white transition-colors text-sm">
                Contact Builder
              </button>
              <button className="px-6 border border-gray-300 py-2.5 rounded-full font-medium hover:bg-gray-50 transition-colors text-sm flex items-center gap-2">
                Visit Website
                <ExternalLink size={14} />
              </button>
            </div>
          </div>

          {/* Similar Properties You May Like */}
          <div className="bg-[#F9FAFB] p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-[#000A35]">Similar Properties You May Like</h2>
              <a href="#" className="text-[#B38F38] font-semibold hover:underline text-base flex items-center gap-1">
                View All Properties <span>→</span>
              </a>
            </div>

            <div className="grid grid-cols-4 gap-6">
              {similarProperties.map((property) => (
                <div
                  key={property.id}
                  className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-gray-100"
                >
                  <div className="relative h-56">
                    <img src={property.image} alt={property.name} className="w-full h-full object-cover" />
                    <div className="absolute top-3 left-3 bg-[#0A1628] text-white px-3 py-1.5 rounded-full text-xs font-semibold">
                      {property.tag}
                    </div>
                    <button className="absolute top-3 right-3 bg-white/90 p-2 rounded-full hover:bg-white transition-all">
                      <Heart size={18} className="text-gray-600" />
                    </button>
                  </div>
                  <div className="p-5">
                    <div className="text-sm text-gray-500 mb-1">{property.builder}</div>
                    <h3 className="font-bold text-[#000A35] mb-3 text-lg">{property.name}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <div className="flex items-center gap-1">
                        <Bed size={16} />
                        <span>{property.beds}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Bath size={16} />
                        <span>{property.baths}</span>
                      </div>
                      <span>{property.area}</span>
                    </div>
                    <div className="text-sm text-gray-500 mb-2">{property.pricePerSqFt}</div>
                    <div className="text-2xl font-bold text-[#0A1628]">{property.price}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
