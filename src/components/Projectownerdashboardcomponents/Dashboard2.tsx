
import React from 'react';
import { TrendingUp,ArrowUp, Users, Activity, FolderOpen, Plus, Upload, Calendar, BarChart3, Phone, Mail, MessageCircle,MessageSquare, Eye, CheckCircle, AlertCircle, Info, Clock, CircleUser } from 'lucide-react';

// Types
interface Stats {
  projectsListed: {
    total: number;
    change: number;
    live: number;
    review: number;
    draft: number;
  };
  totalFunding: {
    total: string;
    committed: string;
    inDiscussion: string;
    percentage: number;
  };
  expressionsOfInterest: {
    total: number;
    change: number;
    thisWeek: number;
    pendingResponse: number;
    meetingsScheduled: number;
  };
  activeInvestorLeads: {
    total: number;
    notifications: number;
    highQuality: number;
    actionNeeded: number;
  };
}

interface RecentActivity {
  id: string;
  type: 'view' | 'interest' | 'upload' | 'meeting';
  message: string;
  timestamp: string;
  icon: string;
}

interface RelationshipManager {
  name: string;
  title: string;
  status: 'online' | 'offline' | 'busy';
  avatar: string;
}

interface Project {
  id: string;
  name: string;
  views: number;
  interest: number;
  fundingAsk: string;
  status: 'Live' | 'Under Review' | 'Draft';
}

interface ScheduleItem {
  id: string;
  type: 'Site Visit' | 'Investor Meeting' | 'Document Submission';
  project: string;
  date: string;
  time: string;
  color: 'yellow' | 'green' | 'orange' | 'blue';
}



interface DashboardData {
  userName: string;
  stats: Stats;
  recentActivities: RecentActivity[];
  relationshipManager: RelationshipManager;
  topProjects: Project[];
  schedule: ScheduleItem[];
}

const DashboardTab: React.FC = () => {
  // Static data in JSON format
  const data: DashboardData = {
    userName: 'Vamsi',
    stats: {
      projectsListed: {
        total: 8,
        change: 2,
        live: 5,
        review: 2,
        draft: 1,
      },
      totalFunding: {
        total: '₹150 Cr',
        committed: '₹95 Cr',
        inDiscussion: '₹40 Cr',
        percentage: 63,
      },
      expressionsOfInterest: {
        total: 47,
        change: 12,
        thisWeek: 12,
        pendingResponse: 8,
        meetingsScheduled: 5,
      },
      activeInvestorLeads: {
        total: 23,
        notifications: 5,
        highQuality: 15,
        actionNeeded: 5,
      },
    },
    recentActivities: [
      {
        id: '1',
        type: 'view',
        message: 'New Investor viewed Project Alpha',
        timestamp: '2 hours ago',
        icon: 'eye',
      },
      {
        id: '2',
        type: 'interest',
        message: 'Expression of interest for Project Beta',
        timestamp: 'Yesterday',
        icon: 'users',
      },
      {
        id: '3',
        type: 'upload',
        message: 'Document uploaded for approval',
        timestamp: '2 days ago',
        icon: 'upload',
      },
      {
        id: '4',
        type: 'meeting',
        message: 'Meeting scheduled with Investor',
        timestamp: '3 days ago',
        icon: 'calendar',
      },
    ],
    relationshipManager: {
      name: 'Rajesh Kumar',
      title: 'Senior Relationship Manager',
      status: 'online',
      avatar: 'https://via.placeholder.com/100',
    },
    topProjects: [
      {
        id: '1',
        name: 'Project Alpha',
        views: 156,
        interest: 12,
        fundingAsk: '₹25 Cr',
        status: 'Live',
      },
      {
        id: '2',
        name: 'Project Beta',
        views: 98,
        interest: 8,
        fundingAsk: '₹18 Cr',
        status: 'Live',
      },
      {
        id: '3',
        name: 'Project Gamma',
        views: 45,
        interest: 3,
        fundingAsk: '₹35 Cr',
        status: 'Under Review',
      },
    ],
    schedule: [
      {
        id: '1',
        type: 'Site Visit',
        project: 'Project Alpha',
        date: '28-Dec-2024',
        time: '10:00 AM',
        color: 'yellow',
      },
      {
        id: '2',
        type: 'Investor Meeting',
        project: 'Project Beta',
        date: '29-Dec-2024',
        time: '2:00 PM',
        color: 'green',
      },
      {
        id: '3',
        type: 'Document Submission',
        project: 'Project Gamma',
        date: '30-Dec-2024',
        time: '5:00 PM',
        color: 'orange',
      },
    ],
    
  };

  // Event handlers for UI actions
  const handleQuickAction = (action: string) => {
    console.log(`Action triggered: ${action}`);
    // You can add any UI logic here without API calls
  };

  const handleContactRM = (method: 'call' | 'email' | 'whatsapp' | 'schedule') => {
    console.log(`Contact RM via: ${method}`);
    // You can add any UI logic here without API calls
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'view': return <Eye className="w-7 h-7 text-blue-600" />;
      case 'interest': return <Users className="w-7 h-7 text-green-600" />;
      case 'upload': return <Upload className="w-7 h-7 text-orange-600" />;
      case 'meeting': return <Calendar className="w-7 h-7 text-purple-600" />;
      default: return <Info className="w-7 h-7 text-gray-600" />;
    }
  };

  const getActivityBgColor = (type: string) => {
    switch (type) {
      case 'view': return 'bg-blue-100';
      case 'interest': return 'bg-green-100';
      case 'upload': return 'bg-orange-100';
      case 'meeting': return 'bg-purple-100';
      default: return 'bg-gray-100';
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning': return <AlertCircle className="w-5 h-5 text-[#FF9800] flex-shrink-0 mt-0.5" />;
      case 'info': return <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />;
      case 'success': return <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />;
      case 'error': return <Clock className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />;
      default: return <Info className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-5 md:p-7 lg:p-10">
      {/* Welcome Section */}
      <div className="bg-gradient-to-b from-[#000A35] to-[#1A2F5F] rounded-2xl p-6 md:p-8 mb-6 shadow-lg">
        <h1 className="text-2xl md:text-[40.45px] font-bold text-white mb-2">Welcome Back, {data.userName}</h1>
        <p className="text-blue-200 text-sm md:text-[20.22px]">Here's what's happening with your projects today</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-4 mb-6">
        {/* Projects Listed */}
        <div
           className="bg-white p-4 sm:p-5 lg:p-6 shadow-sm hover:shadow-md transition-shadow border border-[#E5E5E5] w-full relative"
          style={{
            borderRadius: "20.22px",
            borderWidth: "2.02px",
            opacity: 1,
          }}
        >
          <div className="flex justify-between items-start mb-4">
            <div className="bg-yellow-100 p-3 rounded-lg">
              <FolderOpen className="w-8 h-8 text-yellow-600" />
            </div>
            <div className="flex items-center text-green-600 text-sm">
              <ArrowUp className="w-6 h-6 mr-1" />
              <span className='text-lg'>+{data.stats.projectsListed.change}</span>
            </div>
          </div>
          <h3 className="text-[45.5px] font-bold text-gray-800 mb-1">{data.stats.projectsListed.total}</h3>
          <p className="text-gray-500 text-[17.7px] mb-3 font-['Onest']">Projects Listed</p>
          <div className="flex gap-2 text-xs">
            <span 
              className="bg-[#E8F5E9] text-[#2E7D32] rounded-[7.58px] flex items-center justify-center text-[12px] font-semibold"
              style={{
                width: '67.57604217529297px',
                height: '32.86372756958008px',
                padding: '4px 8px' // Equivalent to px-2 py-1
              }}
            >
              Live: {data.stats.projectsListed.live}
            </span>
            
            <span 
              className="bg-[#FFF3E0] text-[#E65100] rounded-[7.58px] flex items-center justify-center text-[12px] font-semibold "
              style={{
                width: '80px',
                height: '32.86372756958008px',
                padding: '4px 8px'
              }}
            >
              Review: {data.stats.projectsListed.review}
            </span>
            
            <span 
              className="bg-[#F5F5F5] text-[#656565] rounded-[7.58px] flex items-center justify-center text-[12px] font-semibold"
              style={{
                width: '67.57604217529297px',
                height: '32.86372756958008px',
                padding: '4px 8px'
              }}
            >
              Draft: {data.stats.projectsListed.draft}
            </span>
          </div>
        </div>

        {/* Total Funding */}
        <div  className="bg-white p-4 sm:p-5 lg:p-6 shadow-sm hover:shadow-md transition-shadow border border-[#E5E5E5] w-full"
          style={{
            borderRadius: "20.22px",
            borderWidth: "2.02px",
            opacity: 1,
          }}>
          <div className="flex justify-between items-start mb-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <TrendingUp className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <h3 className="text-[45.5px] font-bold text-gray-800 mb-1">{data.stats.totalFunding.total}</h3>
          <p className="text-gray-500 text-[17.7px] mb-3">Total Funding Requested</p>
          <div className="space-y-3">
            <div className="flex justify-between text-xs">
              <span className="text-gray-600 text-[15px]">Committed:</span>
              <span className="font-semibold text-[15px] text-[#2E7D32]">{data.stats.totalFunding.committed}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-600 text-[15px] ">In Discussion:</span>
              <span className="font-semibold text-[15px] text-[#FF9800]">{data.stats.totalFunding.inDiscussion}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full mt-5" style={{ width: `${data.stats.totalFunding.percentage}%` }}></div>
            </div>
          </div>
        </div>
        {/* Expressions of Interest */}
        <div className="bg-white p-4 sm:p-5 lg:p-6 shadow-sm hover:shadow-md transition-shadow border border-[#E5E5E5] w-full"
          style={{
            borderRadius: "20.22px",
            borderWidth: "2.02px",
            opacity: 1,
          }}>
          <div className="flex justify-between items-start mb-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <Users className="w-8 h-8 text-purple-600" />
            </div>
            <div className="flex items-center text-green-600 text-sm">
              <ArrowUp className="w-6 h-6 mr-1" />
              <span>+{data.stats.expressionsOfInterest.change}</span>
            </div>
          </div>
          <h3 className="text-[45.5px] font-bold text-gray-800 mb-1">{data.stats.expressionsOfInterest.total}</h3>
          <p className="text-gray-500 text-[17.7px] mb-3">Total Expressions of Interest</p>
          <div className="space-y-3 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-600 text-[15px]">This Week:</span>
              <span className="font-semibold text-[15px] text-[#000A35]">{data.stats.expressionsOfInterest.thisWeek}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 text-[15px]">Pending Response:</span>
              <span className="font-semibold text-[15px] text-[#DC2626]">{data.stats.expressionsOfInterest.pendingResponse}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 text-[15px] ">Meetings Scheduled:</span>
              <span className="font-semibold text-[15px] text-[#2E7D32]">{data.stats.expressionsOfInterest.meetingsScheduled}</span>
            </div>
          </div>
        </div>

        {/* Active Investor Leads */}
        <div  className="bg-white p-4 sm:p-5 lg:p-6 shadow-sm hover:shadow-md transition-shadow border border-[#E5E5E5] w-full relative"
          style={{
            borderRadius: "20.22px",
            borderWidth: "2.02px",
            opacity: 1,
          }}>
          {data.stats.activeInvestorLeads.notifications > 0 && (
            <div className="absolute top-4 right-4">
              <span className="bg-[#DC2626] text-white text-xs font-bold rounded-full w-7 h-7 flex items-center justify-center">
                {data.stats.activeInvestorLeads.notifications}
              </span>
            </div>
          )}
          <div className="bg-orange-100 p-3 rounded-lg w-fit mb-4">
            <Activity className="w-8 h-8 text-orange-600" />
          </div>
          <h3 className="text-[45.5px] font-bold text-gray-800 mb-1">{data.stats.activeInvestorLeads.total}</h3>
          <p className="text-gray-500 text-[17.7px] mb-3">Active Investor Leads</p>
          <div className="space-y-3 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-600 text-[15px]">High Quality:</span>
              <span className="font-semibold text-[15px] text-[#2E7D32] ">{data.stats.activeInvestorLeads.highQuality}</span>
            </div>
            <div className="flex justify-between ">
              <span className="text-gray-600 text-[15px]">Action Needed:</span>
              <span className="font-semibold text-[15px] text-[#DC2626]">{data.stats.activeInvestorLeads.actionNeeded}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 ">
          <button 
            onClick={() => handleQuickAction('list-project')} 
            className="text-white rounded-xl p-6 hover:shadow-lg transition-all flex flex-col items-center justify-center gap-2 min-h-[170px] border-[2.02px] border-[#E5E5E5]"
            style={{
              background: 'linear-gradient(180deg, #C69A31 0%, #B08828 100%)'
            }}
          >
            <div className='bg-[#FFFFFF33] w-13  h-13 rounded-xl p-3'>
               <Plus className="w-8 h-8" />
            </div>
            <span className="font-medium text-[17.7px] text-[#ffffff]">List New Project</span>
          </button>
          <button onClick={() => handleQuickAction('view-projects')} className="bg-white text-gray-700 rounded-xl p-6 hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 min-h-[170px] border-[2.02px] border-[#E5E5E5]">
            <div className='bg-[#FFF9E6] w-13  h-13 rounded-xl p-3'>
            <FolderOpen className="w-8 h-8 text-[#C69A31]" />
            </div>
            <span className="font-medium text-[17.7px] text-[#000A35]">View All Projects</span>
          </button>
          <button onClick={() => handleQuickAction('investor-interest')} className="bg-white text-gray-700 rounded-xl p-6 hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 min-h-[170px] border-[2.02px] border-[#E5E5E5]">
            <div className='bg-[#E3F2FD] w-13  h-13 rounded-xl p-3'>
              <Users className="w-8 h-8 text-[#1976D2]" />
            </div>
            <span className="font-medium text-[17.7px] text-[#000A35]">Investor Interest</span>
          </button>
          <button onClick={() => handleQuickAction('messages')} className="bg-white border-[2.02px] border-[#E5E5E5] text-gray-700 rounded-xl p-6 hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 min-h-[170px] relative">
            <div className='bg-[#F3E5F5] w-13  h-13 rounded-xl p-3'>
              <MessageCircle className="w-8 h-8 text-[#7B1FA2]" />
            </div>
            <span className="font-medium text-[17.7px] text-[#000A35]">Messages</span>
            <span className="absolute top-3 right-3 bg-[#DC2626] text-white text-xs font-bold rounded-full w-7 h-7 flex items-center justify-center">3</span>
          </button>
          <button onClick={() => handleQuickAction('upload-docs')} className="bg-white text-gray-700 rounded-xl p-6 hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 min-h-[170px] border-[2.02px] border-[#E5E5E5]">
            <div className='bg-[#FFF3E0] w-13  h-13 rounded-xl p-3'>
            <Upload className="w-8 h-8 text-[#E65100]" />
            </div>
            <span className="font-medium text-[17.7px] text-[#000A35]">Upload Documents</span>
          </button>
          <button onClick={() => handleQuickAction('schedule-meeting')} className="bg-white text-gray-700 rounded-xl p-6 hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 min-h-[170px] border-[2.02px] border-[#E5E5E5]">
            
            <div className='bg-[#E8F5E9] w-13  h-13 rounded-xl p-3'>
              <Calendar className="w-8 h-8 text-[#2E7D32]" />
            </div>
            <span className="font-medium text-[17.7px] text-[#000A35]">Schedule Meetings</span>
          </button>
          <button onClick={() => handleQuickAction('analytics')} className="bg-white text-gray-700 rounded-xl p-6 hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 min-h-[170px] border-[2.02px] border-[#E5E5E5]">
           
            <div className='bg-[#F3E5F5] w-13  h-13 rounded-xl p-3'>
               <BarChart3 className="w-8 h-8 text-[#7B1FA2]" />
            </div>
            <span className="font-medium text-[17.7px] text-[#000A35]">View Analytics</span>
          </button>
          <button onClick={() => handleQuickAction('contact-rm')} className="bg-white text-gray-700 rounded-xl p-6 hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 min-h-[170px] border-[2.02px] border-[#E5E5E5]">
            <div className='bg-[#E3F2FD] w-13 h-13 rounded-xl p-3'>
              <Phone className="w-8 h-8 text-[#1976D2]" />
            </div>
            <span className="font-medium text-[17.7px] text-[#000A35]">Contact RM</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border-[2.02px] border-[#E5E5E5]">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-[25.28px] font-bold text-[#000A35]">Recent Activity</h2>
            <button className="text-[#C69A31] text-[17.7px] hover:underline">View all activity</button>
          </div>
          <div className="space-y-6">
            {data.recentActivities.map((activity) => (
              <div key={activity.id} className="flex gap-4 items-start">
                <div className={`${getActivityBgColor(activity.type)} p-3 rounded-lg w-[50px] h-[50px] `}>
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1">
                  <p className="text-[#000A35] text-[17.7px] font-medium">{activity.message}</p>
                  <p className="text-[#656565] text-[15.17px]">{activity.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Relationship Manager */}
        <div
          className="rounded-xl p-6 shadow-lg text-white border-[2.02px] border-[#E5E5E5]"
          style={{
            background: "linear-gradient(180deg, #000A35 0%, #1A2F5F 100%)",
          }}
        >

          <h2 className="text-[22.75px] font-bold mb-6 text-[#FFFFFF]">Your Relationship Manager</h2>
          <div className="flex flex-col items-center mb-6">
            <div className="bg-[#C69A31] w-24 h-24 rounded-full flex items-center justify-center mb-3">
              <CircleUser className="w-14 h-14"/>
            </div>
            <h3 className="font-bold text-[20.22px]">{data.relationshipManager.name}</h3>
            <p className="text-blue-200 text-[15.17px]">{data.relationshipManager.title}</p>
            <div className="flex items-center gap-2 mt-2">
              <div className={`w-2 h-2 round ed-full ${data.relationshipManager.status === 'online' ? 'bg-green-400' : 'bg-gray-400'}`}></div>
              <span className="text-[15.17px] text-blue-200 capitalize">{data.relationshipManager.status}</span>
            </div>
          </div>
          <div className="space-y-3 ">
            <button onClick={() => handleContactRM('call')} className="w-full bg-[#C69A31] hover:bg-yellow-600 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2 ">
              <Phone className="w-4 h-4" />
              Call Now
            </button>
            <button onClick={() => handleContactRM('email')} className="w-full bg-[#FFFFFF1A] hover:bg-blue-600 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
              <Mail className="w-4 h-4" />
              Send Email
            </button>
            <button onClick={() => handleContactRM('whatsapp')} className="w-full bg-[#FFFFFF1A] hover:bg-blue-600 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
              <MessageSquare className="w-4 h-4" />
              WhatsApp
            </button>
            <button onClick={() => handleContactRM('schedule')} className="w-full bg-[#FFFFFF1A] hover:bg-blue-600 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
              <Calendar className="w-4 h-4" />
              Schedule Meeting
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Top Performing Projects */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border-[2.02px] border-[#E5E5E5]">
          <h2 className="text-[25.28px] font-bold text-[#000A35] mb-4">Top Performing Projects</h2>
          <div className="overflow-x-auto mt-10">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left text-[15.17px] font-semibold text-[#656565] pb-3">Project Name</th>
                  <th className="text-left text-[15.17px] font-semibold text-[#656565] pb-3">Views</th>
                  <th className="text-left text-[15.17px] font-semibold text-[#656565] pb-3">Interest</th>
                  <th className="text-left text-[15.17px] font-semibold text-[#656565] pb-3">Funding Ask</th>
                  <th className="text-left text-[15.17px] font-semibold text-[#656565] pb-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {data.topProjects.map((project) => (
                  <tr key={project.id} className="border-b last:border-b-0">
                    <td className="py-4 text-[17.7px] font-medium text-[#000A35]">{project.name}</td>
                    <td className="py-4 text-[17.7px] text-gray-600">{project.views}</td>
                    <td className="py-4 text-[17.7px] text-gray-600">{project.interest}</td>
                    <td className="py-4 text-[17.7px] text-[#000A35]">{project.fundingAsk}</td>
                    <td className="py-4">
                      <span className={`text-[15.17px] px-3 py-1 rounded-[10px] font-medium ${
                        project.status === 'Live' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                      }`}>
                        {project.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* This Week's Schedule */}
        <div className="bg-white rounded-xl p-6 shadow-sm border-[2.02px] border-[#E5E5E5]">
          <h2 className="text-[22.75px] font-bold text-[#000A35] mb-4">This Week's Schedule</h2>
          <div className="space-y-4">
            {data.schedule.map((item) => (
              <div
                key={item.id}
                className="pl-4 py-2 bg-[#F8F9FA] border-[1.02px] border-[#E5E5E5] rounded-[10px]"
              >
                <h4 className="text-[#C69A31] text-[16.43px] font-semibold mb-1">
                  {item.type}
                </h4>

                <p className="text-[#656565] text-[15.17px] font-medium">
                  {item.project}
                </p>

                {/* Date & Time in one row */}
                <div className="flex justify-between mt-1">
                  <p className="text-[#656565] text-[15.17px]">
                    {item.date}
                  </p>
                  <p className="text-[#000A35] text-[15.17px] font-semibold mr-4">
                    {item.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 text-[#C69A31] text-[17.7px] font-medium border-[2.02px] border-[#E5E5E5]  py-3 rounded-[10px] transition-colors flex items-center justify-center gap-2">View Full Calendar</button>
        </div>
      </div>

      {/* Priority Alerts */}
      <div className="bg-white rounded-xl p-6 shadow-sm border-[2.02px] border-[#E5E5E5]">
        <h2 className="text-[25.28px] font-bold text-[#000A35] mb-4">
          Priority Alerts & Notifications
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Alert 1 */}
          <div className="border-l-4 border-[#FF9800] bg-[#FFF3E0] p-4 rounded-[10px] flex gap-3">
            {getAlertIcon('warning')}
            <div>
              <p className="text-[16.43px] text-[#000A35]">
                Document expiry alert: RERA certificate expires in 15 days - Project Alpha
              </p>
            </div>
          </div>

          {/* Alert 2 */}
          <div className="border-l-4 border-[#1976D2] bg-[#E3F2FD] p-4 rounded-[10px] flex gap-3">
            {getAlertIcon('info')}
            <div>
              <p className="text-[16.43px] text-[#000A35]">
                New investor match for Project Beta - Review now
              </p>
            </div>
          </div>

          {/* Alert 3 */}
          <div className="border-l-4 border-[#2E7D32] bg-[#E8F5E9] p-4 rounded-[10px] flex gap-3">
            {getAlertIcon('success')}
            <div>
              <p className="text-[16.43px] text-[#000A35]">
                Project Gamma approved and now live!
              </p>
            </div>
          </div>

          {/* Alert 4 */}
          <div className="border-l-4 border-[#DC2626] bg-[#FFEBEE] p-4 rounded-[10px] flex gap-3">
            {getAlertIcon('error')}
            <div>
              <p className="text-[16.43px] text-[#000A35]">
                Respond to 3 investor queries - Due today
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardTab;
 