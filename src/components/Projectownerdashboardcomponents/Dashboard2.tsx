// src/pages/tabs/DashboardTab.tsx
import React from 'react';
import {
  FolderOpen,
  TrendingUp,
  Users,
  Activity,
  Plus,
  Eye,
  UserCheck,
  MessageSquare,
  Upload,
  Phone,
  ArrowUp
} from 'lucide-react';

interface StatCardProps {
  icon: React.ReactNode;
  value: string | number;
  label: string;
  trend?: number;
  details?: {
    label: string;
    value: string | number;
    color?: string;
  }[];
  progressBar?: {
    committed: string;
    inDiscussion: string;
  };
  badge?: number;
}

const StatCard: React.FC<StatCardProps> = ({
  icon,
  value,
  label,
  trend,
  details,
  progressBar,
  badge
}) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 relative">
      {/* Icon and Trend/Badge */}
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
          {icon}
        </div>
        {trend && (
          <div className="flex items-center gap-1 text-green-600 text-sm font-medium">
            <ArrowUp className="w-4 h-4" />
            +{trend}
          </div>
        )}
        {badge && (
          <div className="w-6 h-6 rounded-full bg-red-500 text-white text-xs font-semibold flex items-center justify-center">
            {badge}
          </div>
        )}
      </div>

      {/* Value */}
      <div className="text-3xl font-bold text-gray-900 mb-2">{value}</div>

      {/* Label */}
      <div className="text-sm text-gray-600 mb-4">{label}</div>

      {/* Details */}
      {details && (
        <div className="space-y-2">
          {details.map((detail, index) => (
            <div key={index} className="flex items-center justify-between text-sm">
              <span className="text-gray-600">{detail.label}</span>
              <span
                className={`font-semibold ${
                  detail.color === 'green'
                    ? 'text-green-600'
                    : detail.color === 'orange'
                    ? 'text-orange-600'
                    : detail.color === 'red'
                    ? 'text-red-600'
                    : 'text-gray-900'
                }`}
              >
                {detail.value}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Progress Bar */}
      {progressBar && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Committed:</span>
            <span className="font-semibold text-gray-900">{progressBar.committed}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">In Discussion:</span>
            <span className="font-semibold text-yellow-600">{progressBar.inDiscussion}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div className="bg-green-500 h-2 rounded-full" style={{ width: '70%' }}></div>
          </div>
        </div>
      )}
    </div>
  );
};

interface QuickActionProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  isPrimary?: boolean;
  badge?: number;
}

const QuickAction: React.FC<QuickActionProps> = ({
  icon,
  label,
  onClick,
  isPrimary,
  badge
}) => {
  return (
    <button
      onClick={onClick}
      className={`relative rounded-xl p-6 transition-all duration-200 hover:shadow-md ${
        isPrimary
          ? 'bg-gradient-to-br from-yellow-500 to-yellow-600 text-white hover:from-yellow-600 hover:to-yellow-700'
          : 'bg-white border border-gray-100 hover:border-gray-200'
      }`}
    >
      {badge && (
        <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-red-500 text-white text-xs font-semibold flex items-center justify-center">
          {badge}
        </div>
      )}
      <div
        className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 mx-auto ${
          isPrimary
            ? 'bg-white/20'
            : 'bg-gradient-to-br from-blue-50 to-purple-50'
        }`}
      >
        {icon}
      </div>
      <div
        className={`text-sm font-medium ${
          isPrimary ? 'text-white' : 'text-gray-900'
        }`}
      >
        {label}
      </div>
    </button>
  );
};

const DashboardTab: React.FC = () => {
  const stats = [
    {
      icon: <FolderOpen className="w-6 h-6 text-yellow-600" />,
      value: 8,
      label: 'Projects Listed',
      trend: 2,
      details: [
        { label: 'Live:', value: 5, color: 'green' },
        { label: 'Review:', value: 2, color: 'orange' },
        { label: 'Draft:', value: 1 }
      ]
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-blue-600" />,
      value: '₹150 Cr',
      label: 'Total Funding Requested',
      progressBar: {
        committed: '₹85',
        inDiscussion: '₹10 Cr'
      }
    },
    {
      icon: <Users className="w-6 h-6 text-purple-600" />,
      value: 47,
      label: 'Total Expressions of Interest',
      trend: 12,
      details: [
        { label: 'This Week:', value: 12 },
        { label: 'Pending Response:', value: 8, color: 'orange' },
        { label: 'Meetings Scheduled:', value: 5, color: 'green' }
      ]
    },
    {
      icon: <Activity className="w-6 h-6 text-orange-600" />,
      value: 23,
      label: 'Active Investor Leads',
      badge: 5,
      details: [
        { label: 'High Quality:', value: 15 },
        { label: 'Action Needed:', value: 5, color: 'red' }
      ]
    }
  ];

  const quickActions = [
    {
      icon: <Plus className="w-6 h-6" />,
      label: 'List New Project',
      onClick: () => console.log('List New Project'),
      isPrimary: true
    },
    {
      icon: <FolderOpen className="w-6 h-6 text-yellow-600" />,
      label: 'View All Projects',
      onClick: () => console.log('View All Projects')
    },
    {
      icon: <UserCheck className="w-6 h-6 text-blue-600" />,
      label: 'Investor Interest',
      onClick: () => console.log('Investor Interest')
    },
    {
      icon: <MessageSquare className="w-6 h-6 text-purple-600" />,
      label: 'Messages',
      onClick: () => console.log('Messages'),
      badge: 3
    },
    {
      icon: <Upload className="w-6 h-6 text-green-600" />,
      label: 'Upload Documents',
      onClick: () => console.log('Upload Documents')
    },
    {
      icon: <Phone className="w-6 h-6 text-indigo-600" />,
      label: 'Schedule Call',
      onClick: () => console.log('Schedule Call')
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#0A1628] to-[#1a2744] text-white">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-12 py-12">
          <h1 className="text-4xl font-bold mb-2">Welcome Back, Vamsi</h1>
          <p className="text-gray-300">Here's what's happening with your projects today</p>
        </div>
      </div>

      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {quickActions.map((action, index) => (
              <QuickAction key={index} {...action} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardTab;