
import React, { useState, useEffect, type JSX } from 'react';
import { Eye, Edit, ArrowLeft, ArrowRight,Info  } from 'lucide-react';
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

interface LoadingState {
  stats: boolean;
  properties: boolean;
  documents: boolean;
  activities: boolean;
  notifications: boolean;
  finance: boolean;
}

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

export default function AssetManagementDashboard(): JSX.Element {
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
  
  const [loading, setLoading] = useState<LoadingState>({
    stats: true,
    properties: true,
    documents: true,
    activities: true,
    notifications: true,
    finance: true
  });

  // Fetch all data on component mount
  useEffect(() => {
    const loadAllData = async (): Promise<void> => {
      try {
        setLoading({
          stats: true,
          properties: true,
          documents: true,
          activities: true,
          notifications: true,
          finance: true
        });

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
        setLoading({
          stats: false,
          properties: false,
          documents: false,
          activities: false,
          notifications: false,
          finance: false
        });
      }
    };

    loadAllData();
  }, []);

  // Function to render trend arrow based on trend type
  const renderTrendArrow = (trend: 'up' | 'down' | null): string => {
    if (trend === 'up') {
      return '↗';
    } else if (trend === 'down') {
      return '↘';
    }
    return '';
  };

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
    <div className="flex h-screen bg-gray-50">
      {/* Main Content */}
      <div className="flex-1 flex ml-[250px]">
        <div className="flex-1">
          {/* Header */}
          <div className="px-8 py-4 flex justify-between items-center">
            <h1 className="text-xl font-semibold">Profile</h1>
            <div className="flex items-center gap-4">
              <span className="text-lg font-medium">December 2025</span>
              <button className="text-gray-600 hover:text-gray-900">▼</button>
            </div>
          </div>

          <div className="p-8">
            {/* SECTION 1: Stats Cards Only */}
            <div className="grid grid-cols-4 gap-6 mb-10">
              {loading.stats ? (
                // Loading skeleton
                Array(4).fill(0).map((_, index) => (
                  <div key={index} className="bg-[#9c9c9c] rounded-lg p-6 animate-pulse">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="h-4 bg-gray-300 rounded w-24"></div>
                      <div className="h-4 bg-gray-300 rounded w-4"></div>
                    </div>
                    <div className="h-8 bg-gray-300 rounded mb-2"></div>
                    <div className="h-4 bg-gray-300 rounded w-16"></div>
                  </div>
                ))
              ) : (
                // Actual stats cards
                statsData.map((stat) => (
                  <div key={stat.id} className={`${stat.bgColor} rounded-lg p-6 flex-1 min-w-[200px]`}>
                    <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm text-gray-600">{stat.title}</span>
                  <Info 
                    size={18}
                    fill="#3f3f3f"
                    className="text-[#c9c9c9] "
                  />
                    </div>
                    <div className='flex flex-row justify-between gap-3 mt-2'>
                      <div className={`text-2xl font-bold ${stat.showPercentage ? 'mb-1' : ''}`}>
                        {stat.value}
                      </div>
                      {stat.showPercentage && (
                        <div className={`text-sm ${
                          stat.trend === 'up' ? 'text-green-600' : 
                          stat.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                        } flex items-center gap-1`}>
                          {stat.percentage} {renderTrendArrow(stat.trend)}
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>

          
            {/* SECTION 2: Chart + Properties in one row */}
              <div className="grid grid-cols-[78%_22%] gap-8 mb-8">
                {/* Chart Section - 78% width */}
                <div className="border-[1px] bg-gray-100 text-gray-700 
                                border border-gray-300 
                                rounded-lg shadow-md  ">
                  <div className="bg-[#f9f9f9] rounded-lg p-6 h-full">
                    <div className="flex items-center gap-6 mb-6  pb-4">
                          {/* Tabs Section */}
                          <div className="flex gap-8">
                            <button 
                              className={`pb-1 ${activeTab === 'Total Investment' ? 'border-b-2 border-blue-600 font-semibold text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                              onClick={() => setActiveTab('Total Investment')}
                            >
                              Total Investment
                            </button>
                            <button 
                              className={`pb-1 ${activeTab === 'Cashflow' ? 'border-b-2 border-blue-600 font-semibold text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                              onClick={() => setActiveTab('Cashflow')}
                            >
                              Cashflow
                            </button>
                            <button 
                              className={`pb-1 ${activeTab === 'Returns' ? 'border-b-2 border-blue-600 font-semibold text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                              onClick={() => setActiveTab('Returns')}
                            >
                              Returns
                            </button>
                          </div>
                          <div className='w-[2px] h-4 bg-gray-300'>
                          </div>
                          
                          {/* Legend Section */}
                          <div className="flex gap-6 items-center text-sm">
                            <div className="flex items-center gap-2">
                              <span className="w-3 h-3 bg-[#aaaaaa] rounded-full"></span>
                              <span className="text-gray-600">This year</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="w-3 h-3 bg-[#799dd4] rounded-full"></span>
                              <span className="text-gray-600">Last year</span>
                            </div>
                          </div>
                        </div>

                    {/* Recharts Line Chart */}
                  <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={[
                        { month: 'Jan', thisYear: 12, lastYear: 2 },
                        { month: 'Feb', thisYear: 13, lastYear: 14 },
                        { month: 'Mar', thisYear: 4, lastYear: 15 },
                        { month: 'May', thisYear: 17, lastYear: 24 },
                        { month: 'Jun', thisYear: 18, lastYear: 20 },
                        { month: 'Jul', thisYear: 23, lastYear: 10 },
                        { month: 'Aug', thisYear: 29, lastYear: 19 },
                        { month: 'Oct', thisYear: 22, lastYear: 19 },
                        { month: 'Nov', thisYear: 20, lastYear: 26 },
                        { month: 'Dec', thisYear: 20, lastYear: 30 },
                      ]}
                      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis 
                        dataKey="month" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#6b7280', fontSize: 12 }}
                      />
                      <YAxis 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#6b7280', fontSize: 12 }}
                        domain={[0, 30]}
                        ticks={[0, 10, 20, 30]}
                        tickFormatter={(value) => `${value} Cr`}
                      />
                      <Tooltip />
                      <Line 
                        type="linear" 
                        dataKey="thisYear" 
                        stroke="#aaaaaa" 
                        strokeWidth={1.5}
                        dot={false}
                      />
                      <Line 
                        type="linear" 
                        dataKey="lastYear" 
                        stroke="#799dd4" 
                        strokeWidth={1.5}
                        strokeDasharray="5 5"
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                  </div>
                </div>

                {/* Properties Section - 22% width (keep your existing code) */}
                <div className="border-[1px] rounded-[10px] 
                 mr-[35px] bg-gray-100 text-gray-700 
                                border border-gray-300 
                                rounded-lg shadow-md ">
                  <div className="bg-[#f9f9f9] rounded-lg p-4 h-full">
                    <h3 className="font-semibold mb-3">All Properties</h3>
                    {loading.properties ? (
                      <div className="space-y-3">
                        {Array(6).fill(0).map((_, index) => (
                          <div key={index} className="flex justify-between items-center py-2 animate-pulse">
                            <div className="h-4 bg-gray-300 rounded w-20"></div>
                            <div className="h-4 bg-gray-300 rounded w-12"></div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {propertiesData.map((prop) => (
                          <div key={prop.id} className="flex justify-between py-2 px-2">
                            <span className="text-sm">{prop.name}</span>
                            <span className="text-sm font-medium">{prop.value} →</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

            {/* SECTION 3: Document Management + Finance Breakdown in one row */}
            <div className="grid grid-cols-3 gap-7  ">
              {/* Document Management - Takes 2/3 width */}
              <div className="col-span-2 bg-gray-100 text-gray-700 
                                border border-gray-300 
                                rounded-lg shadow-md   ">
              <div className="bg-[#f9f9f9] rounded-lg  w-full">
                <h2 className="text-lg font-semibold mb-4 p-4">Document Management</h2>
              
                {loading.documents ? (
                  <div className="space-y-4 ">
                    {Array(3).fill(0).map((_, index) => (
                      <div key={index} className="animate-pulse border-b ">
                        <div className="h-4 bg-gray-300 rounded w-1/4 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/6 mb-3"></div>
                        <div className="grid grid-cols-6 gap-4">
                          <div className="h-3 bg-gray-200 rounded"></div>
                          <div className="h-3 bg-gray-200 rounded"></div>
                          <div className="h-3 bg-gray-200 rounded"></div>
                          <div className="h-3 bg-gray-200 rounded"></div>
                          <div className="h-6 bg-gray-200 rounded w-16"></div>
                          <div className="h-6 bg-gray-200 rounded w-12"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <>
                    <table className="w-full ">
                      <thead>
                        <tr className="border-b border-t text-left text-[15px] text-gray-600 items-center bg-[#f1f1f1]  ">
                          <th className=" pl-4 font-medium ">Property</th>
                          <th className="  font-medium">Document Type</th>
                          <th className=" font-medium">Upload Date</th>
                          <th className="  font-medium">Uploaded By</th>
                          <th className="  font-medium">Status</th>
                          <th className="  font-medium">Access Level</th>
                          <th className=""></th>
                        </tr>
                      </thead>
                      <tbody>
                        {documentsData.map((doc) => (
                          <tr key={doc.id} className="border-b ">
                            <td className="p-4 flex flex-col ">
                              <div className="font-medium">{doc.property}</div>
                              <div className="text-xs text-gray-500">{doc.code}</div>
                            </td>
                            <td className="py-4 text-sm">{doc.type}</td>
                            <td className="py-4 text-sm">{doc.date}</td>
                            <td className="py-4 text-sm">{doc.uploadedBy}</td>
                            <td className="py-4">
                              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                                {doc.status}
                              </span>
                            </td>
                            <td className="py-4 text-sm">{doc.access}</td>
                            <td className="py-4">
                              <div className="flex gap-2">
                                <button className="p-1 hover:bg-gray-100 rounded">
                                  <Eye size={16} />
                                </button>
                                <button className="p-1 hover:bg-gray-100 rounded">
                                  <Edit size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
              <div className="flex items-center justify-between mt-4 p-5">
                  <button 
                        disabled={!pagination.hasPrev}
                        className="flex items-center gap-2 px-4 py-2 
                                  bg-gray-100 text-gray-700 
                                  border border-gray-300 
                                  rounded-lg shadow-md 
                                  hover:bg-gray-200 hover:shadow-lg 
                                  disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ArrowLeft size={18} />
                        Previous
                  </button>

                      <div className="flex gap-2">
                        {generatePageNumbers().map((page, idx) => (
                          <button
                            key={idx}
                            className={`w-8 h-8 rounded hover:bg-gray-100 ${
                              page === currentPage ? 'bg-blue-600 text-white hover:bg-blue-700' : ''
                            } ${page === '...' ? 'cursor-default hover:bg-transparent' : ''}`}
                            onClick={() => handlePageChange(page)}
                            disabled={page === '...'}
                          >
                            {page}
                          </button>
                        ))}
                      </div>
                      <button 
                      disabled={!pagination.hasNext}
                      className="flex items-center gap-2 px-4 py-2 
                                bg-gray-100 text-gray-700 
                                border border-gray-300 
                                rounded-lg shadow-md 
                                hover:bg-gray-200 hover:shadow-lg 
                                disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Next
                      <ArrowRight size={18} />
                    </button>
                    </div>
                  </>
                )}
              </div>
              </div>

              {/* Finance Breakdown - Takes 1/3 width */}
              <div className="border-[1px] bg-gray-100 text-gray-700 
                                border border-gray-300 
                                rounded-lg shadow-md  ">
                <div className="bg-[#f9f9f9] rounded-lg p-4 border border-gray-200 h-full w-[]">
                  <h3 className="text-base font-semibold mb-6">Finance</h3>
                  {loading.finance ? (
                    // Finance loading skeleton
                    <div className="flex flex-row items-center">
                      <div className="relative mb-6 mr-5">
                        <div className="w-35 h-35 bg-gray-300 rounded-full animate-pulse"></div>
                      </div>
                      <div className="w-full mb-6">
                        {Array(4).fill(0).map((_, index) => (
                          <div key={index} className="flex items-center justify-between p-2 rounded-lg animate-pulse">
                            <div className="flex items-center gap-3">
                              <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                              <div className="h-3 bg-gray-300 rounded w-16"></div>
                            </div>
                            <div className="h-3 bg-gray-300 rounded w-8"></div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-row items-center">
                      <div className="relative mb-6 mr-5">
                        <svg width="145" height="145" viewBox="0 0 200 200">
                          {financeData.map((item, index) => {
                            const gapSize = 8; // Gap between segments
                            const circumference = 2 * Math.PI * 75;
                            const segmentLength = (item.percentage / 100) * circumference;
                            const dashArray = `${segmentLength - gapSize} ${circumference - segmentLength + gapSize}`;
                            const previousSegments = financeData.slice(0, index);
                            const offset = previousSegments.reduce((acc, curr) => {
                              return acc + (curr.percentage / 100) * circumference;
                            }, 0);
                            
                            return (
                              <circle 
                                key={item.id}
                                cx="100" 
                                cy="100" 
                                r="75" 
                                fill="none" 
                                stroke={item.color} 
                                strokeWidth="25" 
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

                        {/* Center percentage display with tooltip */}
                        {hoveredFinance !== null && (
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg shadow-lg text-center min-w-16 transition-all duration-300 ease-in-out">
                            <div className="text-md  font-bold w-3 h-5">{financeData[hoveredFinance].percentage}%</div>
                          </div> 
                        )}
                      </div>
                      
                      {/* Legend */}
                      <div className="w-full mb-6">
                        {financeData.map((item, idx) => (
                          <div 
                            key={item.id} 
                            className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 cursor-pointer"
                            onMouseEnter={() => setHoveredFinance(idx)}
                            onMouseLeave={() => setHoveredFinance(null)}
                          >
                            <div className="flex items-center gap-3">
                              <span 
                                className="w-2 h-2 rounded-full flex-shrink-0" 
                                style={{ backgroundColor: item.color }}
                              ></span>
                              <span className="text-xs text-gray-700">{item.category}</span>
                            </div>
                            <span className="text-xs font-semibold text-gray-900">{item.percentage}%</span>
                          </div>
                        ))}
                      </div>  
                    </div>
                  )}
                  
                  {/* Financial breakdown */}
                  <div className="pt-5 space-y-3  border-gray-200">
                    {financeData.map((item) => (
                      <div key={item.id} className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">{item.category}</span>
                        <span className="text-sm font-semibold text-gray-900">₹{item.amount.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Notifications & Activities */}
        <div className="w-72 bg-gray-50 border-l overflow-auto">
          <div className="p-6">
            {/* Notifications Section */}
            <div className="mb-8">
              <h3 className="text-base font-semibold mb-6">Notifications</h3>
              {loading.notifications ? (
                // Notifications loading skeleton
                <div className="space-y-6">
                  {Array(5).fill(0).map((_, index) => (
                    <div key={index} className="animate-pulse">
                      <div className="flex gap-3">
                        <div className="mt-0.5">
                          <div className="w-5 h-5 bg-gray-300 rounded"></div>
                        </div>
                        <div className="flex-1">
                          <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
                          <div className="h-3 bg-gray-200 rounded w-1/2 mb-2"></div>
                          <div className="h-3 bg-gray-200 rounded w-16"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-6">
                  {notificationsData.map((notif) => (
                    <div key={notif.id}>
                      <div className="flex gap-3">
                        <div className="mt-0.5 bg-[#EDEEFC] w-[24px] h-[24px] rounded-lg p-1 flex items-center justify-center">
                         <img src="/assets/images/BugBeetle.svg" alt="" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-sm mb-1">{notif.text}</div>
                          <div className="text-xs text-gray-500 mb-2">{notif.time}</div>
                          <button className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                            View Details
                            <span>→</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Activities Section */}
            <div className='mt-[25px]'>
              <h3 className="text-base font-semibold">Activities</h3>
              {loading.activities ? (
                // Activities loading skeleton
                <div className="space-y-5 mt-4">
                  {Array(5).fill(0).map((_, index) => (
                    <div key={index} className="animate-pulse">
                      <div className="h-4 bg-gray-300 rounded w-full mb-1"></div>
                      <div className="h-3 bg-gray-200 rounded w-16"></div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-5 mt-4">
                  {activitiesData.map((activity) => (
                    <div key={activity.id}>
                      <div className="font-normal text-sm mb-1">{activity.text}</div>
                      <div className="text-xs text-gray-500">{activity.time}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}