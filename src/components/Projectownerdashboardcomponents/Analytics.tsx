// src/components/Projectownerdashboardcomponents/Analytics.tsx
import React, { useState } from 'react';
import { Eye, Users, Calendar, TrendingUp, ChevronDown, Download, FileText, BarChart3, TrendingDown, ArrowDown, ArrowUp, Clock, ArrowUpRight, AlertCircle, Target, File, User2 } from 'lucide-react';

const AnalyticsTab: React.FC = () => {
  const [projectFilter, setProjectFilter] = useState('All Projects');
  const [timeFilter, setTimeFilter] = useState('Last 30 days');
  const [activeTab, setActiveTab] = useState<'Views' | 'Interest'>('Views');

  // Stats data
  const stats = [
    {
      icon: Eye,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      value: '234',
      label: 'Total Views',
      subtitle: 'In last 30 days',
      trend: '+15%',
      trendUp: true
    },
    {
      icon: Users,
      iconBg: 'bg-yellow-100',
      iconColor: 'text-yellow-600',
      value: '18',
      label: 'Investor Interest',
      subtitle: 'Total expressions',
      trend: '+22%',
      trendUp: true
    },
    {
      icon: Calendar,
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
      value: '7',
      label: 'Meetings Scheduled',
      subtitle: 'Scheduled & completed',
      trend: '+8%',
      trendUp: true
    },
    {
      icon: TrendingUp,
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
      value: '7.7%',
      label: 'Interest Rate',
      subtitle: 'Conversion rate',
      trend: '+18%',
      trendUp: true
    }
  ];

  // Funnel data
  const funnelData = [
    { label: 'Project Views', value: 234, percentage: 100, color: 'bg-[#E3F2FD]',valueColor:"text-[#1976D2]" },
    { label: 'Detail Page Visits', value: 156, percentage: 67, color: 'bg-[#FFF9E6]',valueColor:"text-[#C69A31]" },
    { label: 'Document Views', value: 89, percentage: 38, color: 'bg-[#F3F3F5]' ,valueColor:"text-[#7B1FA2]"},
    { label: 'Saved/Favorited', value: 45, percentage: 19, color: 'bg-[#FFF3E0]',valueColor:"text-[#E65100]" },
    { label: 'Expressed Interest', value: 18, percentage: 8, color: 'bg-[#E8F5E9]',valueColor:"text-[#2E7D32]" },
    { label: 'NDA Signed', value: 7, percentage: 3, color: 'bg-[#E8F5E9]',valueColor:"text-[#2E7D32]" },
    { label: 'Committed', value: 1, percentage: 0.4, color: 'bg-[#FFFBEE]',valueColor:"text-[#DC2626]" }
  ];

  // Circle distribution data
  const circleDistribution = [
    { name: 'Elite Circle', count: 7, percentage: 40, color: '#C69A31', barColor: 'bg-[#C69A31]' },
    { name: 'Regal Circle', count: 6, percentage: 35, color: '#8B4789', barColor: 'bg-[#8B4789]' },
    { name: 'Imperial Circle', count: 3, percentage: 15, color: '#DC143C', barColor: 'bg-[#DC143C]' },
    { name: 'Aspire Circle', count: 2, percentage: 10, color: '#4A90E2', barColor: 'bg-[#4A90E2]' }
  ];

  // Most viewed documents
  const documents = [
    { name: 'RERA Certificate', icon: FileText, views: 67 },
    { name: 'Master Plan', icon: FileText, views: 54 },
    { name: 'Financial Projections', icon: FileText, views: 48 },
    { name: 'Floor Plans', icon: FileText, views: 45 },
    { name: 'CA Report', icon: FileText, views: 38 }
  ];

  // Benchmarking data
  const benchmarks = [
    {
      category: 'Views',
      metrics: [
        { label: 'Your Project', value: '234', highlight: false },
        { label: 'Similar Projects', value: '189', highlight: false },
        { label: 'Industry Avg', value: '156', highlight: false }
      ]
    },
    {
      category: 'Interest Rate',
      metrics: [
        { label: 'Your Project', value: '7.7%', highlight: true },
        { label: 'Similar Projects', value: '5.2%', highlight: false },
        { label: 'Industry Avg', value: '4.8%', highlight: false }
      ]
    },
    {
      category: 'Avg Time on Page',
      metrics: [
        { label: 'Your Project', value: '4:32', highlight: true },
        { label: 'Similar Projects', value: '3:15', highlight: false },
        { label: 'Industry Avg', value: '2:45', highlight: false }
      ]
    }
  ];

  // Insights & Recommendations
  const insights = [
    {
      icon: ArrowUp,
      iconBg: 'bg-green-500',
      title: 'Strong Location Appeal',
      description: 'Your project receives 24% more views than average - Excellent location is driving high interest',
      type: 'positive'
    },
    {
      icon: Clock,
      iconBg: 'bg-orange-500',
      title: 'Improve NDA Conversion',
      description: 'Interest rate is high but NDA signing is slow - Consider clearer terms and faster response times',
      type: 'warning'
    },
    {
      icon: Users,
      iconBg: 'bg-yellow-600',
      title: 'Target Elite Circle',
      description: 'Elite Circle investors show highest interest (40%) - Focus marketing efforts on this segment',
      type: 'info'
    },
    {
      icon: FileText,
      iconBg: 'bg-blue-500',
      title: 'Document Accessibility',
      description: 'Document download rate could improve - Ensure all key documents are easily accessible and well-organized',
      type: 'info'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-[#000A35]  text-white">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-12 py-8">
          <div className="flex items-center justify-between mb-2">
            <div>
              
              <p className="text-[#FFFFFF99]">Track your project's performance and investor engagement metrics</p>
            </div>
            <div className="flex items-center gap-4">
              {/* Project Filter */}
              <div className="relative">
                <select
                  value={projectFilter}
                  onChange={(e) => setProjectFilter(e.target.value)}
                  className="appearance-none bg-white/10 border border-white/20 text-white px-4 py-2.5 pr-10 rounded-lg focus:ring-2 focus:ring-white/30 cursor-pointer"
                >
                  <option>All Projects</option>
                  <option>Skyline Residences</option>
                  <option>Tech Park Plaza</option>
                  <option>Green Valley Villas</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white w-5 h-5 pointer-events-none" />
              </div>

              {/* Time Filter */}
              <div className="relative">
                <select
                  value={timeFilter}
                  onChange={(e) => setTimeFilter(e.target.value)}
                  className="appearance-none bg-white/10 border border-white/20 text-white px-4 py-2.5 pr-10 rounded-lg focus:ring-2 focus:ring-white/30 cursor-pointer"
                >
                  <option>Last 30 days</option>
                  <option>Last 7 days</option>
                  <option>Last 90 days</option>
                  <option>All Time</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white w-5 h-5 pointer-events-none" />
              </div>

              {/* Export Button */}
              <button className="bg-[#C69A31] hover:bg-[#B58A21] text-white px-6 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2">
                <Download className="w-5 h-5" />
                Export Report
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-start justify-between mb-4">
                <div className={`${stat.iconBg} p-3 rounded-lg`}>
                  <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
                </div>
                <div className={`flex items-center gap-1 ${stat.trendUp ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.trendUp ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
                  <span className="text-sm font-semibold">{stat.trend}</span>
                </div>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
              <p className="text-sm font-medium text-gray-900">{stat.label}</p>
              <p className="text-xs text-gray-500 mt-1">{stat.subtitle}</p>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Views & Interest Trend Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Views & Interest Trend</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveTab('Views')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'Views'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                >
                  Views
                </button>
                <button
                  onClick={() => setActiveTab('Interest')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'Interest'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                >
                  Interest
                </button>
              </div>
            </div>

            {/* Chart Placeholder */}
            <div className="h-80 bg-gradient-to-b from-[#E3F2FD] to-[#FFFFFF] rounded-lg flex items-end justify-around p-8">
              {/* Simple bar chart representation */}
              <div className="flex-1 flex items-end justify-around h-full">
                {[60, 75, 85, 70].map((height, idx) => (
                  <div key={idx} className="flex flex-col items-center justify-end flex-1 mx-2">
                    <div
                      className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg transition-all hover:from-blue-600 hover:to-blue-500"
                      style={{ height: `${height}%` }}
                    ></div>
                    <span className="text-xs text-gray-600 mt-2">Week {idx + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Investor Engagement Funnel */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Investor Engagement Funnel</h2>
            <div className="space-y-4">
              {funnelData.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">{item.label}</span>
                    <div className="flex items-center gap-2">
                      <span className={`${item.valueColor} text-sm font-bold `}>{item.value}</span>
                      <span className="text-xs text-gray-500">({item.percentage}%)</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`${item.color} h-2 rounded-full transition-all`}
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Second Row Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Investor Circle Distribution */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Investor Circle Distribution</h2>
            <div className="space-y-4">
              {circleDistribution.map((circle, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">{circle.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold" style={{ color: circle.color }}>
                        {circle.count}
                      </span>
                      <span className="text-xs  font-medium" style={{ color: circle.color }}>({circle.percentage}%)</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`${circle.barColor} h-2 rounded-full transition-all`}
                      style={{ width: `${circle.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Most Viewed Documents */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Most Viewed Documents</h2>
            <div className="space-y-4">
              {documents.map((doc, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className=" p-2 rounded">
                      <doc.icon className="w-5 h-5 text-yellow-600" />
                    </div>
                    <span className="text-sm font-medium text-gray-900">{doc.name}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Eye className="w-4 h-4" />
                    <span className="text-sm font-semibold">{doc.views}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Benchmarking */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Benchmarking</h2>
            <div className="space-y-6">
              {benchmarks.map((benchmark, index) => (
                <div key={index}>
                  <h3 className="text-sm font-medium text-gray-700 mb-3">{benchmark.category}</h3>
                  <div className="space-y-2">
                    {benchmark.metrics.map((metric, idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">{metric.label}</span>
                        <span
                          className={`text-sm font-bold ${metric.highlight ? 'text-green-600' : 'text-gray-900'
                            }`}
                        >
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <div className="mt-4 p-3 bg-[#E8F5E9] rounded-lg flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-xs text-[#2E7D32] font-medium">
                  Better than 78% of similar projects
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Insights & Recommendations */}
        <div className="bg-gradient-to-b from-[#000A35] to-[#1A2F5F] rounded-xl p-8 shadow-lg">
          <div className="flex items-center gap-3 mb-6">
            <BarChart3 className="w-6 h-6 text-white" />
            <h2 className="text-xl font-bold text-white">Performance Insights & Recommendations</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {insights.map((insight, index) => (
              <div
                key={index}
                className="bg-[#FFFFFF1A] border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className={`${insight.iconBg} p-3 rounded-lg flex-shrink-0`}>
                    <insight.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">{insight.title}</h3>
                    <p className="text-sm text-gray-300 leading-relaxed">{insight.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsTab;