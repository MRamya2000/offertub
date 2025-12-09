// import  { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';
// import Footer from '../components/layouts/footer';

// import Image1 from "../../public/assets/images/propertytypeicon.svg"

export default function LakesideVillasDashboard() {
  // const [activeMenu, setActiveMenu] = useState('Dashboard');

  

const projectDetails = [
  {
    image: "/public/assets/images/propertyeicon.svg",
    label: 'Property Type',
    value: 'Commercial'
  },
  {
   image: "/public/assets/images/locationicon.svg",
    label: 'Location',
    value: '123 Maple Avenue Street...'
  },
  {
   image: "/public/assets/images/projectstatusicom.svg",
    label: 'Project Status',
    value: 'Under Construction'
  },
  {
    image: "/public/assets/images/launchdateicon.svg",
    label: 'Launch Date',
    value: 'March 2026'
  },
  {
   image: "/public/assets/images/registrationicon.svg",
    label: 'RERA Registration',
    value: 'RERA/GGM/450/2024'
  }
];

  const propertyStats = [
    { value: '4', label: 'Bedrooms' },
    { value: '3', label: 'Baths' },
    { value: '1800', label: 'Sq Feet' },
    { value: '1222', label: '₹/Sq Ft' }
  ];

  const statistics = [
    { value: '5.2', label: 'Total Land Area' },
    { value: '4', label: 'Towers' },
    { value: '356', label: 'Total Units' },
    { value: '65%', label: 'Open Space' },
    { value: 'G+15', label: 'Total Floors' },
    { value: '450', label: 'Parking Spaces' }
  ];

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

  const connectivityData = [
    { name: 'Metro Station', distance: '5 km away' },
    { name: 'National Highway 4', distance: '2 km away' },
    { name: 'IGI Airport', distance: '15 km away' },
    { name: 'Cyber City', distance: '8 km away' }
  ];

  const nearbyFacilities = [
    { name: 'Schools', distance: '5 km away' },
    { name: 'Hospitals', distance: '2 km away' },
    { name: 'Shopping', distance: '15 km away' },
    { name: 'Entertainment', distance: '8 km away' }
  ];

  return (
    <div className="flex h-screen  mt-5">
      {/* Main Content */}
      <div className="flex-1 overflow-auto ">
        {/* Header */}
        <div className="bg-white  px-9 ml-[250px] mr-[20px] mb-[-10px] ">
          <div className="text-lg  text-gray-500 ">
            Dashboard <span className="text-gray-400 ">{'>'}</span> <span className="text-gray-800 font-medium">Project</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6   ml-[250px] mr-[20px]">
          {/* Property Card Section */}
          <div className="flex gap-6 ">
            {/* Property Image Card */}
            <div className="flex-1 bg-gradient-to-br from-blue-100 to-blue-200 rounded-3xl overflow-hidden shadow-lg relative  " style={{ height: '580px'  }}>
              <img
                src="/assets/images/lakeside.svg"
                alt="Lakeside Villa"
                className="w-full h-full object-cover "
              />
              <button className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-4 rounded-full shadow-xl transition-all">
                <ChevronLeft size={24} className="text-gray-700" />
              </button>
              <button className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-4 rounded-full shadow-xl transition-all">
                <ChevronRight size={24} className="text-gray-700" />
              </button>
            </div>

            {/* Right Info Card */}
            <div className="w-[500px] bg-white rounded-3xl shadow-[0_-4px_25px_rgba(0,0,0,0.1),0_4px_25px_rgba(0,0,0,0.1)] p-8 flex flex-col ">
              {/* Header */}
              <div className="mb-4">
                <div className="text-[20px] font-bold  text-gray-600 mb-2 flex items-center gap-1">

                  Aqua Realty <span>→</span>
                </div>
                <h1 className="text-4xl font-bold text-gray-900">Lakeside Villas</h1>
              </div>

              {/* Property Stats Grid */}
              <div className="grid grid-cols-4 gap-6 mb-6">
                {propertyStats.map((stat, idx) => (
                  <div key={idx}>
                    <div className="text-4xl font-bold text-[#5767AF] mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-500">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Price */}
              <div className="mb-8 flex flex-row items-center gap-2">
                <div className="text-5xl font-bold text-gray-900 leading-tight">₹2.2 Cr</div>
                <div className="text-sm font-bold text-gray-500 mt-[16px]">Quoted Price</div>
              </div>
              {/* Project Owner Section */}
            
             <div className="flex-col items-center gap-3 flex-1 bg-[#000A350D] rounded-3xl   px-3 py-3 mb-6 mt-5 ">
                    <div className="flex flex-row justify-between items-center ">
                    <img
                      src="../../public/assets/images/Ellipse.svg"
                      alt="Aqua Realty"
                       className="w-10 h-10 object-cover border-2 border outline outline-1 outline-[#000A35] rounded-[20px] "
                    />
                    <h2 className="text-[15px] text-[#656565] ml-2">Project Owner</h2>
                  </div>
                  <div className="flex-1 min-w-0 flex flex-row mt-2 gap-5">
                      <div className='flex flex-col justify-betweem '>
                          <div className="font-semibold text-gray-900 mb-1">Aqua Realty</div>
                          <div className="text-xs text-gray-500 leading-relaxed">
                            We offer luxurious properties that redefine comfort and curates stunning homes.
                          </div>
                       </div>
                      <button className="text-sm border border-[#00082A] px-4 py-1.5 rounded-full hover:bg-gray-50 transition-colors flex-shrink-0 w-[10] h-full mt-3">
                       Contact
                     </button>
                  </div>     
              </div>
                  
            

              {/* Action Buttons */}
              <div className="flex items-center gap-4  ">
                <button className="mr-2">
                  <Heart size={24} className='w-10 h-10 text-[#C69A31] fill-[#C69A31]'/>
                </button>
                <button className="flex-1 bg-[#0A1628] hover:bg-[#162038] text-[#e0c57e] py-3.5 rounded-full font-medium transition-colors text-lg">
                  Show Interest
                </button>
              </div>
            </div>
          </div>

          {/* Project Details Section */}
         <div className="bg-white rounded-3xl shadow-[0_-4px_25px_rgba(0,0,0,0.1),0_4px_25px_rgba(0,0,0,0.1)] p-5">
            <div className="grid grid-cols-5 gap-4 py-4">
              {projectDetails.map((detail, idx) => (
                <div key={idx} className="flex items-center gap-2 mr-18">
                 <div className="h-10 w-2 border-l-2 border-gray-350"></div>
                  <div className="flex-shrink-0">
                    {/* <detail.icon size={40} className="text-gray-700" strokeWidth={1.5} />  */}
                      <img 
                        src={detail.image}
                        alt=""
                        className="w-12 h-12 object-cover rounded"
                      />
                  </div>
                  
                  <div className="min-w-0 flex-col">
                    <div className="text-xs text-gray-500 mb-1">{detail.label}</div>
                    <div className="text-[#000A35] text-[18px] truncate">
                      {detail.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Statistics Section */}
          <div className="grid grid-cols-6 gap-8">
            {statistics.map((stat, idx) => (
              <div key={idx} className="bg-white rounded-3xl shadow-[0_-4px_25px_rgba(0,0,0,0.1),0_4px_25px_rgba(0,0,0,0.1)] py-5 px-4 text-center mt-3">
                <div className="text-4xl font-bold text-[#5767AF] mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-[#808080]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Worldclass Amenities Section */}
          <div className="bg-white rounded-3xl shadow-[0_-4px_25px_rgba(0,0,0,0.1),0_4px_25px_rgba(0,0,0,0.1)] p-8 ">
            <h2 className="text-4xl font-bold text-[#000A35] mb-8 mt-2">Worldclass Amenities</h2>
            
            <div className="grid grid-cols-4 gap-8">
              {amenitiesData.map((category, idx) => (
                <div key={idx}>
                  <h3 className="text-lg font-semibold text-[#000A35] mb-4">
                    {category.title}
                  </h3>
                  <ul className="space-y-2">
                    {category.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-2 text-gray-700">
                        <span className="text-gray-400 ">•</span>
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Prime Location Section */}
          <div className="bg-white rounded-3xl shadow-[0_-4px_25px_rgba(0,0,0,0.1),0_4px_25px_rgba(0,0,0,0.1)] p-8">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Prime Location</h2>
            
            {/* Connectivity */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold [#000A35] mb-4">Connectivity</h3>
              <div className="grid grid-cols-4 gap-6">
                {connectivityData.map((item, idx) => (
                  <div key={idx}>
                    <div className="text-4xl font-bold text-[#5767AF] mb-1">
                      {item.name}
                    </div>
                    <div className="text-sm text-gray-500">{item.distance}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Nearby Facilities */}
            <div>
              <h3 className="text-lg font-semibold text-[#000A35] mb-4">Nearby Facilities</h3> 
              <div className="grid grid-cols-4 gap-6">
                {nearbyFacilities.map((item, idx) => (
                  <div key={idx}>
                    <div className="text-4xl font-bold text-[#B38F38] mb-1">
                      {item.name}
                    </div>
                    <div className="text-sm text-gray-500">{item.distance}</div>
                  </div>
                ))}
              </div> 
            </div>
          </div>
        </div>

       
      </div>
      
    </div>
    
  );
}