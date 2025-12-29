// src/components/Projectownerdashboardcomponents/investorsDashboard2.tsx
import React, { useState } from 'react';
import { Search, ChevronDown, Users, Bell, Shield, MessageCircle, Calendar, Eye, Send, Share2, FileText, MapPin, TrendingUp, CheckCircle, DollarSign ,ChartColumn} from 'lucide-react';

interface InvestorInterest {
  id: string;
  investorId: string;
  circle: string;
  circleColor: string;
  status: 'NDA Signed' | 'Pending NDA' | 'New' | 'In Discussion' | 'Term Sheet';
  rating: number;
  expressedInterest: string;
  project: string;
  investmentCapacity: string;
  proposedInvestment: string;
  preferredStructure: string;
  investmentTimeline: string;
  pastInvestments: string;
  focus: string;
  ticket: string;
  interactionHistory: {
    event: string;
    date: string;
  }[];
  ndaSignedDate?: string;
}

const InvestorsTab: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [circleFilter, setCircleFilter] = useState('All Circles');
  const [sortBy, setSortBy] = useState('Recent');

  // Mock data matching the screenshots
  const investors: InvestorInterest[] = [
    {
      id: '1',
      investorId: 'ELT-INV-1234',
      circle: 'Elite Circle',
      circleColor: '#C69A31',
      status: 'NDA Signed',
      rating: 9.2,
      expressedInterest: '3 days ago',
      project: 'Skyline Residences',
      investmentCapacity: '₹10-25 Cr',
      proposedInvestment: '₹10 Cr',
      preferredStructure: 'Equity Partnership',
      investmentTimeline: 'Immediate',
      pastInvestments: '5 projects',
      focus: 'Hyderabad',
      ticket: '₹8-12 Cr',
      interactionHistory: [
        { event: 'NDA signed', date: '25-Dec-2024' },
        { event: 'Site visit scheduled', date: '23-Dec-2024' },
        { event: 'Expression of interest', date: '22-Dec-2024' },
        { event: 'Project viewed', date: '20-Dec-2024' }
      ],
      ndaSignedDate: '25-Dec-2024'
    },
    {
      id: '2',
      investorId: 'REG-INV-5678',
      circle: 'Regal Circle',
      circleColor: '#C69A31',
      status: 'Pending NDA',
      rating: 8.5,
      expressedInterest: '1 week ago',
      project: 'Tech Park Plaza',
      investmentCapacity: '₹25-50 Cr',
      proposedInvestment: '₹15 Cr',
      preferredStructure: 'Debt or Hybrid',
      investmentTimeline: '1-3 months',
      pastInvestments: '10 projects',
      focus: 'Pune',
      ticket: '₹15-20 Cr',
      interactionHistory: [
        { event: 'NDA request sent', date: '20-Dec-2024' },
        { event: 'Expression of interest', date: '18-Dec-2024' },
        { event: 'Project viewed', date: '15-Dec-2024' }
      ]
    },
    {
      id: '3',
      investorId: 'ASP-INV-9012',
      circle: 'Aspire Circle',
      circleColor: '#C69A31',
      status: 'New',
      rating: 8.8,
      expressedInterest: 'Today',
      project: 'Green Valley Villas',
      investmentCapacity: '₹5-10 Cr',
      proposedInvestment: '₹6 Cr',
      preferredStructure: 'To be discussed',
      investmentTimeline: '3-6 months',
      pastInvestments: '0 projects',
      focus: 'Hyderabad',
      ticket: '₹5-8 Cr',
      interactionHistory: [
        { event: 'Expression of interest', date: 'Today' }
      ]
    },
    {
      id: '4',
      investorId: 'ELT-INV-3456',
      circle: 'Elite Circle',
      circleColor: '#C69A31',
      status: 'In Discussion',
      rating: 8.9,
      expressedInterest: '5 days ago',
      project: 'Metro Heights',
      investmentCapacity: '₹15-30 Cr',
      proposedInvestment: '₹20 Cr',
      preferredStructure: 'Equity Partnership',
      investmentTimeline: 'Immediate',
      pastInvestments: '8 projects',
      focus: 'Hyderabad, Bangalore',
      ticket: '₹15-25 Cr',
      interactionHistory: [
        { event: 'Meeting scheduled', date: '28-Dec-2024' },
        { event: 'NDA signed', date: '20-Dec-2024' },
        { event: 'Due diligence documents shared', date: '22-Dec-2024' },
        { event: 'Expression of interest', date: '19-Dec-2024' }
      ],
      ndaSignedDate: '20-Dec-2024'
    },
    {
      id: '5',
      investorId: 'IMP-INV-7890',
      circle: 'Imperial Circle',
      circleColor: '#C69A31',
      status: 'Term Sheet',
      rating: 9.5,
      expressedInterest: '2 weeks ago',
      project: 'Tech Park Plaza',
      investmentCapacity: '₹50+ Cr',
      proposedInvestment: '₹35 Cr',
      preferredStructure: 'Hybrid Model',
      investmentTimeline: 'Immediate',
      pastInvestments: '15 projects',
      focus: 'Metro Cities',
      ticket: '₹30-50 Cr',
      interactionHistory: [
        { event: 'Term sheet discussion', date: '26-Dec-2024' },
        { event: 'Site visit completed', date: '23-Dec-2024' },
        { event: 'Financial review', date: '20-Dec-2024' },
        { event: 'NDA signed', date: '10-Dec-2024' }
      ],
      ndaSignedDate: '10-Dec-2024'
    }
  ];

  const stats = [
    { label: 'Total Interests', value: '5', icon: Users, color: 'text-yellow-600' , valueColor :"text-[#000A35]"},
    { label: 'New (Last 7 Days)', value: '1', icon: Bell, color: 'text-blue-600' , valueColor :"text-[#1976D2]" },
    { label: 'NDA Signed', value: '3', icon: Shield, color: 'text-green-600',  valueColor :"text-[#2E7D32]" },
    { label: 'In Discussion', value: '2', icon: MessageCircle, color: 'text-purple-600', valueColor :"text-[#7B1FA2]" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'NDA Signed':
        return 'bg-green-100 text-[#2E7D32] border-[#2E7D32]';
      case 'Pending NDA':
        return 'bg-orange-100 text-[#E65100] border-[#E65100]';
      case 'New':
        return 'bg-blue-100 text-[#1976D2] border-[#1976D2]';
      case 'In Discussion':
        return 'bg-purple-100 text-[#7B1FA2] border-[#7B1FA2]';
      case 'Term Sheet':
        return 'bg-emerald-100 text-[#2E7D32] border-[#2E7D32]';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getButtonConfig = (status: string) => {
    switch (status) {
      case 'NDA Signed':
        return {
          primary: { label: 'View Full Profile', icon: Eye, color: 'bg-[#C69A31] hover:bg-[#B58A21]' },
          secondary: { label: 'Schedule Meeting', icon: Calendar, color: 'bg-[#2E7D32] hover:bg-green-700' }
        };
      case 'Pending NDA':
      case 'New':
        return {
          primary: { label: 'Send NDA Request', icon: FileText, color: 'bg-blue-600 hover:bg-blue-700' },
          secondary: null
        };
      case 'In Discussion':
      case 'Term Sheet':
        return {
          primary: { label: 'View Full Profile', icon: Eye, color: 'bg-[#C69A31] hover:bg-[#B58A21]' },
          secondary: { label: 'Schedule Meeting', icon: Calendar, color: 'bg-green-600 hover:bg-green-700' }
        };
      default:
        return {
          primary: { label: 'View Full Profile', icon: Eye, color: 'bg-[#C69A31] hover:bg-[#B58A21]' },
          secondary: null
        };
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-[#000A35]  text-white">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-12 py-8">
          <div className="flex items-center justify-between mb-2">
           <p className="text-[#FFFFFF99]">Manage expressions of interest from verified investors</p>
            <button className="bg-[#C69A31] hover:bg-[#B58A21] text-white px-6 py-2.5 rounded-lg font-medium transition-colors">
              5 Active Interests
            </button>
          </div>
          
        </div>
      </div>

      {/* Stats Cards */}
      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 mt-4 ">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-4">{stat.label}</p>
                  <p className={`text-3xl font-bold ${stat.valueColor}`}>{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color} bg-opacity-10 -mt-3`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 pb-12">
        {/* Filters and Search */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by investor ID or project..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-[80%] pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-4 ">
              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="appearance-none px-4 py-2.5 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white cursor-pointer text-[#000A35]"
                >
                  <option>All Status</option>
                  <option>NDA Signed</option>
                  <option>Pending NDA</option>
                  <option>New</option>
                  <option>In Discussion</option>
                  <option>Term Sheet</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
              </div>

              <div className="relative">
                <select
                  value={circleFilter}
                  onChange={(e) => setCircleFilter(e.target.value)}
                  className="appearance-none px-4 py-2.5 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white cursor-pointer text-[#000A35]"
                >
                  <option>All Circles</option>
                  <option>Elite Circle</option>
                  <option>Regal Circle</option>
                  <option>Aspire Circle</option>
                  <option>Imperial Circle</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
              </div>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none px-4 py-2.5 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white cursor-pointer text-[#000A35]"
                >
                  <option>Sort by - Recent</option>
                  <option>Sort by - Rating</option>
                  <option>Sort by - Investment Size</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Investor Cards */}
        <div className="space-y-6">
          {investors.map((investor) => {
            const buttonConfig = getButtonConfig(investor.status);
            
            return (
              <div key={investor.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                {/* Card Header */}
                <div className="p-6 pb-4">
                  <div className="flex items-start justify-between mb-8">
                    <div className="flex items-start gap-4">
                      {/* Avatar */}
                      <div 
                        className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
                        style={{ backgroundColor: investor.circleColor }}
                      >
                        {investor.investorId.split('-')[0]}
                      </div>

                      {/* Investor Info */}
                      <div>
                        <div className="flex items-center gap-3 mb-4">
                          <h3 className="text-lg font-semibold text-[#000A35]">
                            Investor ID: {investor.investorId}
                          </h3>
                          <span className={`px-3 py-1 rounded-lg border text-xs font-medium ${getStatusColor(investor.status)}`}>
                            {investor.status}
                          </span>
                          <div className="flex items-center gap-1 bg-[#FFF9E6] rounded-md p-1">
                            <span className="text-[#C69A31]">★</span>
                            <span className="font-semibold text-[#C69A31]">{investor.rating}</span>
                            <span className="text-[#C69A31]">/10</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span style={{ color: investor.circleColor }} className="font-medium">
                            {investor.circle}
                          </span>
                          <span>•</span>
                          <span>Expressed interest {investor.expressedInterest}</span>
                          <span>•</span>
                          <span className='text-[#000A35]'>For: <span className="font-medium text-[#000A35]">{investor.project}</span></span>
                        </div>
                      </div>
                    </div>

                    {/* NDA Signed Badge */}
                    {investor.ndaSignedDate && (
                      <div className="flex items-center gap-2 bg-[#E8F5E9] px-4 py-2 rounded-lg">
                        <Shield className="w-5 h-5 text-[#2E7D32]" />
                        <span className="text-sm font-medium text-green-700">
                          NDA Signed {investor.ndaSignedDate}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Investment Details Grid */}
                  <div className="grid grid-cols-4 gap-6 mb-8">
                    <div>
                      <p className="text-xs text-gray-500 mb-2">Investment Capacity</p>
                      <p className="font-semibold text-[#000A35]">{investor.investmentCapacity}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Proposed Investment</p>
                      <p className="font-semibold text-[#000A35]">{investor.proposedInvestment}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Preferred Structure</p>
                      <p className="font-semibold text-[#000A35]">{investor.preferredStructure}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Investment Timeline</p>
                      <p className="font-semibold text-[#000A35]">{investor.investmentTimeline}</p>
                    </div>
                  </div>

                  {/* Additional Info */}
                  <div className="flex  items-center gap-60 text-sm text-gray-600 p-3  border-gray-200 bg-[#F8F9FA] rounded-lg mb-4">
                    <div className="flex items-center gap-4">
                      <ChartColumn className="w-4 h-4" />
                      <span>Past Investments: <span className=" text-[#000A35]">{investor.pastInvestments}</span></span>
                    </div>
                    <div className="flex items-center gap-4">
                      <MapPin className="w-4 h-4" />
                      <span>Focus: <span className=" text-[#000A35]">{investor.focus}</span></span>
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    </div>
                    <div className="flex items-center gap-4">

                       <DollarSign className="w-4 h-4" />
                      <span>Ticket: <span className="text-[#000A35]">{investor.ticket}</span></span>
                    </div>
                  </div>
                </div>

                {/* Interaction History */}
                <div className="px-6 py-4 ">
                  <h4 className="text-sm font-semibold text-[#000A35] mb-3">Interaction History</h4>
                  <div className="space-y-2">
                    {investor.interactionHistory.map((interaction, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-sm">
                        <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                        <span className="text-[#000A35]">{interaction.event}</span>
                        <span className="text-gray-500">•</span>
                        <span className="text-gray-500">{interaction.date}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="p-6 pt-4 flex gap-3">
                  {/* Primary Button */}
                  <button className={`flex-1 flex items-center justify-center gap-2 ${buttonConfig.primary.color} text-white px-6 py-3 rounded-lg font-medium transition-colors`}>
                    <buttonConfig.primary.icon className="w-5 h-5" />
                    {buttonConfig.primary.label}
                  </button>

                  {/* Secondary Button */}
                  {buttonConfig.secondary && (
                    <button className={`flex-1 flex items-center justify-center gap-2 ${buttonConfig.secondary.color} text-white px-6 py-3 rounded-lg font-medium transition-colors`}>
                      <buttonConfig.secondary.icon className="w-5 h-5" />
                      {buttonConfig.secondary.label}
                    </button>
                  )}

                  {/* Send Message Button */}
                  <button className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-[#000A35] px-6 py-3 rounded-lg font-medium border border-gray-300 transition-colors">
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>

                  {/* Share Documents Button */}
                  <button className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-[#000A35] px-6 py-3 rounded-lg font-medium border border-gray-300 transition-colors">
                    <Share2 className="w-5 h-5" />
                    Share Documents
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default InvestorsTab;