
import { useState, useEffect, type JSX } from 'react';
import { Eye, Pen, ArrowLeft, ArrowRight,Info,TrendingUp  ,ChevronDown} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Type Definitions
interface StatItem {
  id: number;
  title: string;
  value: string;
  percentage: string | null;
  showPercentage: boolean;
  bgColor: string;
  trend: 'up' | 'down' | null;
}

interface Property {
  id: number;
  name: string;
  value: string;
}

interface Document {
  id: number;
  property: string;
  code: string;
  type: string;
  date: string;
  uploadedBy: string;
  status: string;
  access: string;
}

interface Activity {
  id: number;
  text: string;
  time: string;
}

interface Notification {
  id: number;
  text: string;
  time: string;
}

interface FinanceItem {
  id: number;
  category: string;
  amount: number;
  percentage: number;
  color: string;
}

interface Pagination {
  currentPage: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

interface StatsResponse {
  stats: StatItem[];
}

interface PropertiesResponse {
  properties: Property[];
}

interface DocumentsResponse {
  documents: Document[];
  pagination: Pagination;
}

interface ActivitiesResponse {
  activities: Activity[];
}

interface NotificationsResponse {
  notifications: Notification[];
}

interface FinanceResponse {
  finance: FinanceItem[];
}

//    

// Mock API functions with proper return types
const fetchStatsData = async (): Promise<StatsResponse> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        stats: [
          {
            id: 1,
            title: "Total Portfolio Value",
            value: "₹71,00,00,000",
            percentage: "+11.01%",
            showPercentage: true,
            bgColor: "bg-[#E6EBFF]",
            trend: "up"
          },
          {
            id: 2,
            title: "Total Cashflow",
            value: "₹85,50,00,000",
            percentage: "+11.01%",
            showPercentage: true,
            bgColor: "bg-[#E6EBFF]",
            trend: "up"
          },
          {
            id: 3,
            title: "Overall ROI",
            value: "₹25,50,00,000",
            percentage: "+11.01%",
            showPercentage: true,
            bgColor: "bg-[#E6EBFF]",
            trend: "up"
          },
          {
            id: 4,
            title: "Active Investments",
            value: "20",
            percentage: null,
            showPercentage: false,
            bgColor: "bg-[#E6EBFF]",
            trend: null
          }
        ]
      });
    }, 500);
  });
};

const fetchPropertiesData = async (): Promise<PropertiesResponse> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        properties: [
          { id: 1, name: 'EverNest', value: '20 Cr' },
          { id: 2, name: 'Golden Acres', value: '15 Cr' },
          { id: 3, name: 'Serene Vista', value: '10 Cr' },
          { id: 4, name: 'Tranquil Homes', value: '8 Cr' },
          { id: 5, name: 'Elite Residences', value: '5 Cr' },
          { id: 6, name: 'Prime Estates', value: '2 Cr' }
        ]
      });
    }, 300);
  });
};

const fetchDocumentsData = async (): Promise<DocumentsResponse> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        documents: [
          { 
            id: 1, 
            property: 'Whitefield Commercial Plaza', 
            code: 'DOC0001', 
            type: 'Lease Agreement', 
            date: '2025-06-10', 
            uploadedBy: 'Project Owner', 
            status: 'Active', 
            access: 'Private' 
          },
          { 
            id: 2, 
            property: 'HSR Layout Villa', 
            code: 'DOC0002', 
            type: 'Title Deed', 
            date: '2025-06-09', 
            uploadedBy: 'OfferTub Staff', 
            status: 'Active', 
            access: 'Owner' 
          },
          { 
            id: 3, 
            property: 'MG Road Retail Space', 
            code: 'DOC0003', 
            type: 'Tax Assessment', 
            date: '2025-06-08', 
            uploadedBy: 'Accountant', 
            status: 'Active', 
            access: 'Private' 
          }
        ],
        pagination: {
          currentPage: 1,
          totalPages: 10,
          hasNext: true,
          hasPrev: false
        }
      });
    }, 400);
  });
};

const fetchActivitiesData = async (): Promise<ActivitiesResponse> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        activities: [
          { id: 1, text: 'Joined Syndicate Co-Investment.', time: '2 hours ago' },
          { id: 2, text: 'Added Property to Asset Manage...', time: '2 hours ago' },
          { id: 3, text: 'UDS Property Purchase Confirmed.', time: '2 hours ago' },
          { id: 4, text: 'Expressed Interest in Builder Proj...', time: '2 hours ago' },
          { id: 5, text: 'Tax Consultation Scheduled.', time: '2 hours ago' }
        ]
      });
    }, 300);
  });
};

const fetchNotificationsData = async (): Promise<NotificationsResponse> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        notifications: [
          { id: 1, text: 'Rental Payment Received.', time: 'Nov 15, 2025, 10:30 AM' },
          { id: 2, text: 'Maintenance Request Submi...', time: 'Nov 16, 2025, 2:15 PM' },
          { id: 3, text: 'Lease Renewal Reminder.', time: 'Dec 1, 2025, 9:00 AM' },
          { id: 4, text: 'New Early Bird Offer.', time: 'Dec 5, 2025, 12:00 PM' },
          { id: 5, text: 'Your Monthly Portfolio Report', time: 'Dec 10, 2025, 11:00 AM' }
        ]
      });
    }, 400);
  });
};

const fetchFinanceData = async (): Promise<FinanceResponse> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        finance: [
          { id: 1, category: 'Income', amount: 2700000, percentage: 52.1, color: '#000000' },
          { id: 2, category: 'Operating Expenses', amount: 1106000, percentage: 22.8, color: '#6B7280' },
          { id: 3, category: 'Tax Obligations', amount: 77500, percentage: 13.9, color: '#60A5FA' },
          { id: 4, category: 'Capital Improvements', amount: 46000, percentage: 11.2, color: '#86EFAC' }
        ]
      });
    }, 350);
  });
};

export default function MyDashboard(): JSX.Element {
  const [activeTab, setActiveTab] = useState<string>('Total Investment');
  const [hoveredFinance, setHoveredFinance] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  
  // State for all data
  const [statsData, setStatsData] = useState<StatItem[]>([]);
  const [propertiesData, setPropertiesData] = useState<Property[]>([]);
  const [documentsData, setDocumentsData] = useState<Document[]>([]);
  const [activitiesData, setActivitiesData] = useState<Activity[]>([]);
  const [notificationsData, setNotificationsData] = useState<Notification[]>([]);
  const [financeData, setFinanceData] = useState<FinanceItem[]>([]);
  const [pagination, setPagination] = useState<Pagination>({
    currentPage: 1,
    totalPages: 10,
    hasNext: true,
    hasPrev: false
  });
  
  // const [ setLoading] = useState<LoadingState>({
  //   stats: true,
  //   properties: true,
  //   documents: true,
  //   activities: true,
  //   notifications: true,
  //   finance: true
  // });

  // Fetch all data on component mount
  useEffect(() => {
    const loadAllData = async (): Promise<void> => {
      try {
        // setLoading({
        //   stats: true,
        //   properties: true,
        //   documents: true,
        //   activities: true,
        //   notifications: true,
        //   finance: true
        // });

        const [
          statsResponse,
          propertiesResponse,
          documentsResponse,
          activitiesResponse,
          notificationsResponse,
          financeResponse
        ] = await Promise.all([
          fetchStatsData(),
          fetchPropertiesData(),
          fetchDocumentsData(),
          fetchActivitiesData(),
          fetchNotificationsData(),
          fetchFinanceData()
        ]);

        setStatsData(statsResponse.stats);
        setPropertiesData(propertiesResponse.properties);
        setDocumentsData(documentsResponse.documents);
        setActivitiesData(activitiesResponse.activities);
        setNotificationsData(notificationsResponse.notifications);
        setFinanceData(financeResponse.finance);
        setPagination(documentsResponse.pagination);

      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        // setLoading({
        //   stats: false,
        //   properties: false,
        //   documents: false,
        //   activities: false,
        //   notifications: false,
        //   finance: false
        // });
      }
    };

    loadAllData();
  }, []);

  // Function to render trend arrow based on trend type
  // const renderTrendArrow = (trend: 'up' | 'down' | null): string => {
  //   if (trend === 'up') {
  //     return '↗';
  //   } else if (trend === 'down') {
  //     return '↘';
  //   }
  //   return '';
  // };

  // Function to generate page numbers for pagination
  const generatePageNumbers = (): (number | string)[] => {
    const pages: (number | string)[] = [];
    const totalPages = pagination.totalPages;
    
    // Always show first 3 pages
    for (let i = 1; i <= Math.min(3, totalPages); i++) {
      pages.push(i);
    }
    
    // Add ellipsis if needed
    if (totalPages > 6) {
      pages.push('...');
    }
    
    // Add last 3 pages
    for (let i = Math.max(4, totalPages - 2); i <= totalPages; i++) {
      if (!pages.includes(i)) {
        pages.push(i);
      }
    }
    
    return pages;
  };

  // Handle page change
  const handlePageChange = (page: number | string): void => {
    if (typeof page === 'number') {
      setCurrentPage(page);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar placeholder */}
      <div className="w-[250px] bg-gray-800 flex-shrink-0" />

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 overflow-auto">
          {/* Header */}
          <div className="px-6 xl:px-8 py-4 flex justify-between items-center flex-shrink-0">
            <h1 className="text-lg xl:text-xl font-semibold">Profile</h1>
            <div className="flex items-center gap-3 xl:gap-4">
              <span className="text-base xl:text-lg font-medium">December 2025</span>          
                 <ChevronDown size={18} className="w-5 h-5"/>
            </div>
          </div>

          <div className="px-6 xl:px-8 pb-8">
            {/* SECTION 1: Stats Cards */}
            <div className="grid grid-cols-4 gap-4 xl:gap-6 mb-8 xl:mb-10">
              {statsData.map((stat) => (
                <div
                  key={stat.id}
                  className={`${stat.bgColor} rounded-lg p-4 xl:p-6 min-w-0 overflow-hidden flex flex-col justify-between`}
                >
                  <div className="flex items-center gap-2 mb-2 min-w-0 ">
                     <span className="text-sm text-[#1b1b1b] break-words whitespace-normal truncate">
                      {stat.title}
                    </span>
                      <Info
                        size={18}
                        fill="#3f3f3f"
                        className="text-[#c9c9c9] flex-shrink-0"
                      />
                    </div>


                  <div className="flex flex-col  2xl:flex-row 2xl:justify-between items-start  mt-1 min-w-0">
                         <div className="font-bold min-w-0 flex-1 text-[12px] 2xl:text-base">
                            {stat.value}
                          </div>

                          {stat.showPercentage && (
                            <div className="text-sm flex-shrink-0 whitespace-nowrap text-black-600 flex items-center gap-1 mt-[0.5px]">
                              {stat.percentage} <TrendingUp size={16} />
                            </div>
                          )}
                        </div>

                </div>
              ))}
            </div>

            {/* SECTION 2: Chart + Properties */}
            <div className="grid grid-cols-[1fr_280px] xl:grid-cols-[1fr_300px] gap-6 xl:gap-8 mb-8">
              {/* Chart Section */}
              <div className="bg-gray-100 border border-gray-300 rounded-lg shadow-md min-w-0 overflow-hidden">
                <div className="bg-[#f9f9f9] rounded-lg p-4 h-full">
                  <div className="flex items-center gap-4 mb-4 pb-3 flex-wrap">
                    {/* Tabs - Fixed font sizes for all resolutions */}
                    <div className="flex gap-4">
                      <button 
                        className={`pb-1 text-sm ${activeTab === 'Total Investment' ? 'border-b-2 border-blue-600 font-semibold text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                        onClick={() => setActiveTab('Total Investment')}
                      >
                        Total Investment
                      </button>
                      <button 
                        className={`pb-1 text-sm ${activeTab === 'Cashflow' ? 'border-b-2 border-blue-600 font-semibold text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                        onClick={() => setActiveTab('Cashflow')}
                      >
                        Cashflow
                      </button>
                      <button 
                        className={`pb-1 text-sm ${activeTab === 'Returns' ? 'border-b-2 border-blue-600 font-semibold text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                        onClick={() => setActiveTab('Returns')}
                      >
                        Returns
                      </button>
                    </div>
                    
                    {/* Vertical Separator */}
                    <div className="w-[1px] h-4 bg-gray-300 flex-shrink-0" />
                    
                    {/* Legend */}
                    <div className="flex gap-4 items-center text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-[#aaaaaa] rounded-full flex-shrink-0" />
                        <span className="text-gray-600 whitespace-nowrap">This year</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-[#799dd4] rounded-full flex-shrink-0" />
                        <span className="text-gray-600 whitespace-nowrap">Last year</span>
                      </div>
                    </div>
                  </div>

                  {/* Chart Container - Fixed height that works for all resolutions */}
                  <div className="h-56">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={[
                          { month: 'Jan', thisYear: 12, lastYear: 2 },
                          { month: 'Feb', thisYear: 13, lastYear: 14 },
                          { month: 'Mar', thisYear: 8, lastYear: 15 },
                          { month: 'May', thisYear: 17, lastYear: 24 },
                          { month: 'Jun', thisYear: 18, lastYear: 20 },
                          { month: 'Jul', thisYear: 23, lastYear: 10 },
                          { month: 'Aug', thisYear: 29, lastYear: 19 },
                          { month: 'Oct', thisYear: 22, lastYear: 19 },
                          { month: 'Nov', thisYear: 20, lastYear: 26 },
                          { month: 'Dec', thisYear: 20, lastYear: 30 },
                        ]}
                        margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
                      >
                        
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis 
                          dataKey="month" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fill: '#6b7280', fontSize: 11 }} 
                        />
                        <YAxis 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fill: '#6b7280', fontSize: 11 }} 
                          domain={[0, 30]} 
                          ticks={[0, 10, 20, 30]} 
                          tickFormatter={(value) => `${value} Cr`} 
                        />
                        <Tooltip />
                        <Line 
                          type="natural" 
                          dataKey="thisYear" 
                          stroke="#aaaaaa" 
                          strokeWidth={1.8} 
                          dot={false} 
                        />
                        {/* Uncomment for dashed line */}
                        {/* <Line type="linear" dataKey="lastYear" stroke="#799dd4" strokeWidth={1.5} strokeDasharray="5 5" dot={false} /> */}
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Properties Section */}
              <div className="bg-gray-100 border border-gray-300 rounded-lg shadow-md min-w-0 overflow-hidden">
                <div className="bg-[#f9f9f9] rounded-lg p-3 xl:p-4 h-full">
                  <h3 className="font-semibold text-sm xl:text-base mb-3">All Properties</h3>
                  <div className="space-y-2">
                    {propertiesData.map((prop) => (
                      <div key={prop.id} className="flex justify-between py-2 px-2">
                        <span className="text-xs xl:text-sm truncate">{prop.name}</span>
                        <span className="text-xs xl:text-sm font-medium flex-shrink-0">{prop.value} →</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 3: Document Management + Finance */}
            <div className="grid grid-cols-[1fr_320px] xl:grid-cols-[1fr_360px] gap-6 xl:gap-7">
              {/* Document Management */}
             <div className="bg-gray-100 border border-gray-300 rounded-lg shadow-md min-w-0 overflow-hidden">
                <div className="bg-[#f9f9f9] rounded-lg w-full">
                  <h2 className="text-base xl:text-lg font-semibold mb-3 xl:mb-4 p-3 xl:p-4">Document Management</h2>
                  
                  <div className="overflow-x-auto">
                    {/* CHANGE 1: Remove minimum width on 2xl screens */}
                    <table className="w-full min-w-[1024px] 2xl:min-w-full">
                      <thead>
                        <tr className="border-b border-t text-left text-xs xl:text-sm text-gray-600 bg-[#f1f1f1]">
                          {/* CHANGE 2: Add responsive width classes */}
                          <th className="pl-3 xl:pl-4 py-2 font-medium min-w-[150px] w-[22%] 2xl:w-[25%]">Property</th>
                          <th className="py-2 font-medium min-w-[100px] w-[15%] 2xl:w-[14%]">Doc Type</th>
                          <th className="py-2 font-medium min-w-[100px] w-[12%] 2xl:w-[13%]">Upload Date</th>
                          <th className="py-2 font-medium min-w-[120px] w-[18%] 2xl:w-[17%]">Uploaded By</th>
                          <th className="py-2 font-medium min-w-[90px] w-[11%] 2xl:w-[12%]">Status</th>
                          <th className="py-2 font-medium min-w-[90px] w-[11%] 2xl:w-[12%]">Access</th>
                          <th className="py-2 font-medium min-w-[70px] w-[11%] 2xl:w-[12%]" />
                        </tr>
                      </thead>
                      <tbody>
                        {documentsData.map((doc) => (
                          <tr key={doc.id} className="border-b hover:bg-gray-50 transition-colors duration-150">
                            {/* CHANGE 3: Mirror width classes in table cells */}
                            <td className="p-3 xl:p-4 min-w-[150px] w-[22%] 2xl:w-[20%]">
                              <div className="font-medium text-xs xl:text-[13px] break-words">
                                {doc.property}
                              </div>
                              <div className="text-xs text-gray-500">{doc.code}</div>
                            </td>
                            <td className="py-3 xl:py-4 text-xs xl:text-[13px] min-w-[100px] w-[15%] 2xl:w-[14%]">{doc.type}</td>
                            <td className="py-3 xl:py-4 text-xs xl:text-[13px] min-w-[100px] w-[12%] 2xl:w-[13%]">{doc.date}</td>
                            <td className="py-3 xl:py-4 text-xs xl:text-[13px] truncate min-w-[120px] w-[18%] 2xl:w-[17%]">{doc.uploadedBy}</td>
                            <td className="py-3 xl:py-4 min-w-[90px] w-[11%] 2xl:w-[12%]">
                              <span className="inline-flex px-2 xl:px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                                {doc.status}
                              </span>
                            </td>
                            <td className="py-3 xl:py-4 text-xs xl:text-sm min-w-[90px] w-[11%] 2xl:w-[12%]">{doc.access}</td>
                            <td className="py-3 xl:py-4 min-w-[70px] w-[11%] 2xl:w-[12%]">
                              <div className="flex gap-1 xl:gap-2">
                                <button className="p-1 hover:bg-gray-100 rounded transition-colors duration-150">
                                  <Eye size={14} className="xl:w-4 xl:h-4" />
                                </button>
                                <button className="p-1 hover:bg-gray-100 rounded transition-colors duration-150">
                                  <Pen size={16} className="text-[#535862]" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Pagination remains unchanged */}
                 <div className="flex flex-col sm:flex-row items-center justify-between mt-4 p-4 gap-3">
                    <button 
                      disabled={!pagination.hasPrev} 
                      className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 border border-gray-300 rounded-lg text-sm hover:bg-gray-200 hover:shadow-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto justify-center flex-shrink-0"
                    >
                      <ArrowLeft size={16} />
                      Previous
                    </button>
                    
                    {/* Fixed scroll container - limited width */}
                    <div className="overflow-x-auto w-full sm:w-[300px] lg:w-[400px]">
                      <div className="flex gap-1 justify-center min-w-max mx-auto">
                        {generatePageNumbers().map((page, idx) => (
                          <button 
                            key={idx} 
                            className={`w-8 h-8 text-sm rounded hover:bg-gray-100 transition-colors duration-150 flex items-center justify-center flex-shrink-0 ${
                              page === currentPage ? 'bg-blue-600 text-white hover:bg-blue-700' : ''
                            } ${
                              page === '...' ? 'cursor-default hover:bg-transparent' : ''
                            }`}
                            onClick={() => handlePageChange(page)}
                            disabled={page === '...'}
                          >
                            {page}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button 
                      disabled={!pagination.hasNext} 
                      className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 border border-gray-300 rounded-lg text-sm hover:bg-gray-200 hover:shadow-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto justify-center flex-shrink-0"
                    >
                      Next
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Finance Breakdown */}
              <div className="bg-gray-100 border border-gray-300 rounded-lg shadow-md min-w-0 overflow-hidden">
                <div className="bg-[#f9f9f9] rounded-lg p-3 xl:p-4 h-full">
                  <h3 className="text-sm xl:text-base font-semibold mb-4 xl:mb-6">Finance</h3>
                  
                  <div className="flex flex-row items-center justify-between">
                    <div className="relative mb-4 xl:mb-6">
                      <svg width="120" height="120" viewBox="0 0 200 200" className="xl:w-[145px] xl:h-[145px]">
                        {financeData.map((item, index) => {
                          const gapSize = 8;
                          const circumference = 2 * Math.PI * 75;
                          const segmentLength = (item.percentage / 100) * circumference;
                          const dashArray = `${segmentLength - gapSize} ${circumference - segmentLength + gapSize}`;
                          const previousSegments = financeData.slice(0, index);
                          const offset = previousSegments.reduce((acc, curr) => acc + (curr.percentage / 100) * circumference, 0);
                          
                          return (
                            <circle 
                              key={item.id}
                              cx="100" cy="100" r="75" fill="none" 
                              stroke={item.color} strokeWidth="40"
                              strokeLinecap="butt"
                              strokeDasharray={dashArray} 
                              strokeDashoffset={-offset}
                              transform="rotate(-90 100 100)"
                              className="transition-all duration-300 cursor-pointer"
                              onMouseEnter={() => setHoveredFinance(index)}
                              onMouseLeave={() => setHoveredFinance(null)}
                              style={{ 
                                opacity: hoveredFinance === null || hoveredFinance === index ? 1 : 0.3,
                                strokeWidth: hoveredFinance === index ? '50' : '40'
                              }}
                            />
                          );
                        })}
                      </svg>

                      {hoveredFinance !== null && (
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gray-900 text-white px-2 xl:px-3 py-1 xl:py-2 rounded-lg shadow-lg text-center">
                          <div className="text-sm xl:text-md font-bold">{financeData[hoveredFinance].percentage}%</div>
                        </div>
                      )}
                    </div>
                    
                    {/* Legend */}
                    <div className="w-full mb-4 xl:mb-6">
                      {financeData.map((item, idx) => (
                        <div 
                          key={item.id} 
                          className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 cursor-pointer"
                          onMouseEnter={() => setHoveredFinance(idx)}
                          onMouseLeave={() => setHoveredFinance(null)}
                        >
                          <div className="flex items-center gap-2 xl:gap-3 min-w-0">
                            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                            <span className="text-xs xl:text-[11px] text-gray-700 truncate">{item.category}</span>
                          </div>
                          <span className="text-xs xl:text-[11px] font-semibold text-gray-900 flex-shrink-0">{item.percentage}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Financial breakdown */}
                  <div className="pt-3 xl:pt-5 space-y-2 xl:space-y-3 border-t border-gray-200">
                    {financeData.map((item) => (
                      <div key={item.id} className="flex justify-between items-center">
                        <span className="text-xs xl:text-sm text-gray-700 truncate">{item.category}</span>
                        <span className="text-xs xl:text-sm font-semibold text-gray-900 flex-shrink-0">₹{item.amount.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Notifications & Activities */}
        <div className="w-64 xl:w-72 bg-gray-50 border-l overflow-auto flex-shrink-0">
          <div className="p-4 xl:p-6">
            {/* Notifications */}
            <div className="mb-6 xl:mb-8">
              <h3 className="text-sm xl:text-base font-semibold mb-4 xl:mb-6">Notifications</h3>
              <div className="space-y-4 xl:space-y-6">
                {notificationsData.map((notif) => (
                  <div key={notif.id}>
                    <div className="flex gap-2 xl:gap-3">
                      <div className="mt-0.5 bg-[#EDEEFC] w-5 h-5 xl:w-6 xl:h-6 rounded-lg p-1 flex items-center justify-center flex-shrink-0">
                      <img src="/assets/images/BugBeetle.svg" alt="" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-xs xl:text-sm mb-1 break-words">{notif.text}</div>
                        <div className="text-xs text-gray-500 mb-1 xl:mb-2">{notif.time}</div>
                        <button className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                          View Details
                          <span>→</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activities */}
            <div className="mt-4 xl:mt-6">
              <h3 className="text-sm xl:text-base font-semibold mb-4">Activities</h3>
              <div className="space-y-3 xl:space-y-5">
                {activitiesData.map((activity) => (
                  <div key={activity.id}>
                    <div className="font-normal text-xs xl:text-sm mb-1 break-words">{activity.text}</div>
                    <div className="text-xs text-gray-500">{activity.time}</div>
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