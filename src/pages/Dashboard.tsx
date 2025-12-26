
import React, { useState, useEffect } from 'react';
import { TrendingUp, Users, Activity, FolderOpen, Plus, Upload, Calendar, BarChart3, Phone, Mail, MessageSquare, Eye, CheckCircle, AlertCircle, Info, Clock } from 'lucide-react';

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

interface Alert {
  id: string;
  type: 'warning' | 'info' | 'success' | 'error';
  message: string;
  color: 'yellow' | 'blue' | 'green' | 'red';
}

interface DashboardData {
  userName: string;
  stats: Stats;
  recentActivities: RecentActivity[];
  relationshipManager: RelationshipManager;
  topProjects: Project[];
  schedule: ScheduleItem[];
  alerts: Alert[];
}

const Dashboard: React.FC = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // API Configuration
//   const API_BASE_URL = 'https://api.offertub.com/v1'; // Replace with your actual API
  const API_ENDPOINTS = {
    dashboard: '/dashboard',
    stats: '/dashboard/stats',
    activities: '/dashboard/activities',
    projects: '/dashboard/projects',
    schedule: '/dashboard/schedule',
    alerts: '/dashboard/alerts',
  };

  // Fetch dashboard data
  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Replace with actual API call
      // const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.dashboard}`, {
      //   method: 'GET',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
      //   },
      // });
      // const result = await response.json();

      // Mock data for demonstration
      const result: DashboardData = {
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
            notifications: 3,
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
        alerts: [
          {
            id: '1',
            type: 'warning',
            message: 'Document expiry alert: RERA certificate expires in 15 days - Project Alpha',
            color: 'yellow',
          },
          {
            id: '2',
            type: 'info',
            message: 'New investor match for Project Beta - Review now',
            color: 'blue',
          },
          {
            id: '3',
            type: 'success',
            message: 'Project Gamma approved and now live!',
            color: 'green',
          },
          {
            id: '4',
            type: 'error',
            message: 'Respond to 3 investor queries - Due today',
            color: 'red',
          },
        ],
      };

      setData(result);
    } catch (err) {
      setError('Failed to load dashboard data. Please try again.');
      console.error('Dashboard fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  // API call functions
  const handleQuickAction = async (action: string) => {
    try {
      // Example API call for quick actions
      // await fetch(`${API_BASE_URL}/actions/${action}`, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
      //   },
      // });
      console.log(`Action triggered: ${action}`);
    } catch (err) {
      console.error('Action error:', err);
    }
  };

  const handleContactRM = async (method: 'call' | 'email' | 'whatsapp' | 'schedule') => {
    try {
      // await fetch(`${API_BASE_URL}/contact/rm`, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
      //   },
      //   body: JSON.stringify({ method }),
      // });
      console.log(`Contact RM via: ${method}`);
    } catch (err) {
      console.error('Contact error:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-gray-800 font-semibold mb-2">Error Loading Dashboard</p>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={fetchDashboardData}
            className="bg-blue-900 text-white px-6 py-2 rounded-lg hover:bg-blue-800 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'view': return <Eye className="w-5 h-5 text-blue-600" />;
      case 'interest': return <Users className="w-5 h-5 text-green-600" />;
      case 'upload': return <Upload className="w-5 h-5 text-orange-600" />;
      case 'meeting': return <Calendar className="w-5 h-5 text-purple-600" />;
      default: return <Info className="w-5 h-5 text-gray-600" />;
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
      case 'warning': return <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />;
      case 'info': return <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />;
      case 'success': return <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />;
      case 'error': return <Clock className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />;
      default: return <Info className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-5  md:p-7 lg:p-10">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 rounded-2xl p-6 md:p-8 mb-6 shadow-lg">
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Welcome Back, {data.userName}</h1>
        <p className="text-blue-200 text-sm md:text-base">Here's what's happening with your projects today</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6">
        {/* Projects Listed */}
        <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-yellow-100 p-3 rounded-lg">
              <FolderOpen className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="flex items-center text-green-600 text-sm">
              <TrendingUp className="w-4 h-4 mr-1" />
              <span>+{data.stats.projectsListed.change}</span>
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-800 mb-1">{data.stats.projectsListed.total}</h3>
          <p className="text-gray-500 text-sm mb-3">Projects Listed</p>
          <div className="flex gap-2 text-xs">
            <span className="bg-green-100 text-green-700 px-2 py-1 rounded">Live: {data.stats.projectsListed.live}</span>
            <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded">Review: {data.stats.projectsListed.review}</span>
            <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded">Draft: {data.stats.projectsListed.draft}</span>
          </div>
        </div>

        {/* Total Funding */}
        <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-800 mb-1">{data.stats.totalFunding.total}</h3>
          <p className="text-gray-500 text-sm mb-3">Total Funding Requested</p>
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-gray-600">Committed:</span>
              <span className="font-semibold">{data.stats.totalFunding.committed}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-600">In Discussion:</span>
              <span className="font-semibold">{data.stats.totalFunding.inDiscussion}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full" style={{ width: `${data.stats.totalFunding.percentage}%` }}></div>
            </div>
          </div>
        </div>

        {/* Expressions of Interest */}
        <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <div className="flex items-center text-green-600 text-sm">
              <TrendingUp className="w-4 h-4 mr-1" />
              <span>+{data.stats.expressionsOfInterest.change}</span>
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-800 mb-1">{data.stats.expressionsOfInterest.total}</h3>
          <p className="text-gray-500 text-sm mb-3">Total Expressions of Interest</p>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-600">This Week:</span>
              <span className="font-semibold">{data.stats.expressionsOfInterest.thisWeek}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Pending Response:</span>
              <span className="font-semibold">{data.stats.expressionsOfInterest.pendingResponse}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Meetings Scheduled:</span>
              <span className="font-semibold">{data.stats.expressionsOfInterest.meetingsScheduled}</span>
            </div>
          </div>
        </div>

        {/* Active Investor Leads */}
        <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow relative">
          {data.stats.activeInvestorLeads.notifications > 0 && (
            <div className="absolute top-4 right-4">
              <span className="bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {data.stats.activeInvestorLeads.notifications}
              </span>
            </div>
          )}
          <div className="bg-orange-100 p-3 rounded-lg w-fit mb-4">
            <Activity className="w-6 h-6 text-orange-600" />
          </div>
          <h3 className="text-3xl font-bold text-gray-800 mb-1">{data.stats.activeInvestorLeads.total}</h3>
          <p className="text-gray-500 text-sm mb-3">Active Investor Leads</p>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-600">High Quality:</span>
              <span className="font-semibold">{data.stats.activeInvestorLeads.highQuality}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Action Needed:</span>
              <span className="font-semibold">{data.stats.activeInvestorLeads.actionNeeded}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          <button onClick={() => handleQuickAction('list-project')} className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white rounded-xl p-6 hover:shadow-lg transition-all flex flex-col items-center justify-center gap-2 min-h-[120px]">
            <Plus className="w-8 h-8" />
            <span className="font-medium text-sm">List New Project</span>
          </button>
          <button onClick={() => handleQuickAction('view-projects')} className="bg-white text-gray-700 rounded-xl p-6 hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 min-h-[120px]">
            <FolderOpen className="w-8 h-8 text-yellow-600" />
            <span className="font-medium text-sm">View All Projects</span>
          </button>
          <button onClick={() => handleQuickAction('investor-interest')} className="bg-white text-gray-700 rounded-xl p-6 hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 min-h-[120px]">
            <Users className="w-8 h-8 text-blue-600" />
            <span className="font-medium text-sm">Investor Interest</span>
          </button>
          <button onClick={() => handleQuickAction('messages')} className="bg-white text-gray-700 rounded-xl p-6 hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 min-h-[120px] relative">
            <MessageSquare className="w-8 h-8 text-purple-600" />
            <span className="font-medium text-sm">Messages</span>
            <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">3</span>
          </button>
          <button onClick={() => handleQuickAction('upload-docs')} className="bg-white text-gray-700 rounded-xl p-6 hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 min-h-[120px]">
            <Upload className="w-8 h-8 text-orange-600" />
            <span className="font-medium text-sm">Upload Documents</span>
          </button>
          <button onClick={() => handleQuickAction('schedule-meeting')} className="bg-white text-gray-700 rounded-xl p-6 hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 min-h-[120px]">
            <Calendar className="w-8 h-8 text-green-600" />
            <span className="font-medium text-sm">Schedule Meetings</span>
          </button>
          <button onClick={() => handleQuickAction('analytics')} className="bg-white text-gray-700 rounded-xl p-6 hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 min-h-[120px]">
            <BarChart3 className="w-8 h-8 text-purple-600" />
            <span className="font-medium text-sm">View Analytics</span>
          </button>
          <button onClick={() => handleQuickAction('contact-rm')} className="bg-white text-gray-700 rounded-xl p-6 hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 min-h-[120px]">
            <Phone className="w-8 h-8 text-blue-600" />
            <span className="font-medium text-sm">Contact RM</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Recent Activity</h2>
            <button className="text-orange-500 text-sm hover:underline">View all activity</button>
          </div>
          <div className="space-y-4">
            {data.recentActivities.map((activity) => (
              <div key={activity.id} className="flex gap-4 items-start">
                <div className={`${getActivityBgColor(activity.type)} p-2 rounded-lg`}>
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1">
                  <p className="text-gray-800 text-sm font-medium">{activity.message}</p>
                  <p className="text-gray-500 text-xs">{activity.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Relationship Manager */}
        <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-xl p-6 shadow-lg text-white">
          <h2 className="text-lg font-bold mb-6">Your Relationship Manager</h2>
          <div className="flex flex-col items-center mb-6">
            <div className="bg-yellow-500 w-20 h-20 rounded-full flex items-center justify-center mb-3">
              <span className="text-3xl">👤</span>
            </div>
            <h3 className="font-bold text-lg">{data.relationshipManager.name}</h3>
            <p className="text-blue-200 text-sm">{data.relationshipManager.title}</p>
            <div className="flex items-center gap-2 mt-2">
              <div className={`w-2 h-2 rounded-full ${data.relationshipManager.status === 'online' ? 'bg-green-400' : 'bg-gray-400'}`}></div>
              <span className="text-xs text-blue-200 capitalize">{data.relationshipManager.status}</span>
            </div>
          </div>
          <div className="space-y-3">
            <button onClick={() => handleContactRM('call')} className="w-full bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
              <Phone className="w-4 h-4" />
              Call Now
            </button>
            <button onClick={() => handleContactRM('email')} className="w-full bg-blue-700 hover:bg-blue-600 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
              <Mail className="w-4 h-4" />
              Send Email
            </button>
            <button onClick={() => handleContactRM('whatsapp')} className="w-full bg-blue-700 hover:bg-blue-600 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
              <MessageSquare className="w-4 h-4" />
              WhatsApp
            </button>
            <button onClick={() => handleContactRM('schedule')} className="w-full bg-blue-700 hover:bg-blue-600 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
              <Calendar className="w-4 h-4" />
              Schedule Meeting
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Top Performing Projects */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Top Performing Projects</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left text-xs font-semibold text-gray-600 pb-3">Project Name</th>
                  <th className="text-left text-xs font-semibold text-gray-600 pb-3">Views</th>
                  <th className="text-left text-xs font-semibold text-gray-600 pb-3">Interest</th>
                  <th className="text-left text-xs font-semibold text-gray-600 pb-3">Funding Ask</th>
                  <th className="text-left text-xs font-semibold text-gray-600 pb-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {data.topProjects.map((project) => (
                  <tr key={project.id} className="border-b last:border-b-0">
                    <td className="py-4 text-sm font-medium text-gray-800">{project.name}</td>
                    <td className="py-4 text-sm text-gray-600">{project.views}</td>
                    <td className="py-4 text-sm text-gray-600">{project.interest}</td>
                    <td className="py-4 text-sm text-gray-600">{project.fundingAsk}</td>
                    <td className="py-4">
                      <span className={`text-xs px-3 py-1 rounded-full font-medium ${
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
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-4">This Week's Schedule</h2>
          <div className="space-y-4">
            {data.schedule.map((item) => (
              <div key={item.id} className={`border-l-4 border-${item.color}-500 pl-4 py-2`}>
                <h4 className={`text-${item.color}-600 text-xs font-semibold mb-1`}>{item.type}</h4>
                <p className="text-gray-800 text-sm font-medium">{item.project}</p>
                <p className="text-gray-500 text-xs">{item.date}</p>
                <p className="text-gray-800 text-sm font-semibold mt-1">{item.time}</p>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 text-orange-500 text-sm font-medium hover:underline">View Full Calendar</button>
        </div>
      </div>

      {/* Priority Alerts */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Priority Alerts & Notifications</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.alerts.map((alert) => (
            <div key={alert.id} className={`border-l-4 border-${alert.color}-500 bg-${alert.color}-50 p-4 rounded-r-lg flex gap-3`}>
              {getAlertIcon(alert.type)}
              <div>
                <p className="text-sm text-gray-800">{alert.message}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;