// src/components/Projectownerdashboardcomponents/myprojects.tsx
import React, { useState } from 'react';
import { Search, Grid3x3, List, Eye, Bookmark, Calendar, SquarePen, BarChart3, MoreVertical, Building2, CircleCheckBig, Users, Plus } from 'lucide-react';

interface Project {
    id: string;
    name: string;
    type: string;
    location: string;
    image: string;
    fundingAsk: string;
    interest: number;
    completed: string;
    views: number;
    messages: number;
    documents: number;
    status: 'Live' | 'Under Review' | 'Draft';
    hasNewInterest: boolean;
    verification: 'RERA Verified' | 'Verified';
    progress: number;
}

const MyProjectsTab: React.FC = () => {
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All Status');
    const [typeFilter, setTypeFilter] = useState('All Types');
    const [sortFilter, setSortFilter] = useState('Recent');

    // Sample project data
    const projects: Project[] = [
        {
            id: '1',
            name: 'Skyline Residences',
            type: 'Residential',
            location: 'Gachibowli, Hyderabad',
            image: '/assets/images/myprojects/SkylineResidences.svg',
            fundingAsk: '₹25 Cr',
            interest: 12,
            completed: '₹15',
            views: 156,
            messages: 23,
            documents: 5,
            status: 'Live',
            hasNewInterest: true,
            verification: 'RERA Verified',
            progress: 85
        },
        {
            id: '2',
            name: 'Tech Park Plaza',
            type: 'Commercial',
            location: 'Hitec City, Hyderabad',
            image: '/assets/images/myprojects/TechParkPlaza.svg',
            fundingAsk: '₹50',
            interest: 18,
            completed: '₹30',
            views: 234,
            messages: 45,
            documents: 8,
            status: 'Live',
            hasNewInterest: true,
            verification: 'RERA Verified',
            progress: 92
        },
        {
            id: '3',
            name: 'Green Valley Villas',
            type: 'Residential',
            location: 'Kompally, Hyderabad',
            image: '/assets/images/myprojects/GreenValleyVillas.svg',
            fundingAsk: '₹35 Cr',
            interest: 8,
            completed: '₹12 Cr',
            views: 98,
            messages: 18,
            documents: 3,
            status: 'Under Review',
            hasNewInterest: false,
            verification: 'RERA Verified',
            progress: 75
        },
        {
            id: '4',
            name: 'Metro Heights',
            type: 'Mixed Use',
            location: 'Madhapur, Hyderabad',
            image: '/assets/images/myprojects/MetroHeights.svg',
            fundingAsk: '₹45 Cr',
            interest: 15,
            completed: '₹25 Cr',
            views: 187,
            messages: 34,
            documents: 6,
            status: 'Live',
            hasNewInterest: true,
            verification: 'RERA Verified',
            progress: 88
        },
        {
            id: '5',
            name: 'Palm Gardens',
            type: 'Plotted',
            location: 'Shamirpet, Hyderabad',
            image: '/assets/images/myprojects/PalmGardens.svg',
            fundingAsk: '₹20',
            interest: 6,
            completed: '₹8 Cr',
            views: 67,
            messages: 12,
            documents: 2,
            status: 'Under Review',
            hasNewInterest: false,
            verification: 'RERA Verified',
            progress: 60
        },
        {
            id: '6',
            name: 'Corporate Hub',
            type: 'Commercial',
            location: 'Financial District, Hyderabad',
            image: '/assets/images/myprojects/CorporateHub.svg',
            fundingAsk: '₹60 Cr',
            interest: 0,
            completed: '₹0 Cr',
            views: 12,
            messages: 3,
            documents: 0,
            status: 'Draft',
            hasNewInterest: false,
            verification: 'RERA Verified',
            progress: 45
        }
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Live':
                return 'bg-[#E8F5E9] text-[#2E7D32] border-[#2E7D32]';
            case 'Under Review':
                return 'bg-[#FFF3E0] text-[#E65100] border-[#E65100]';
            case 'Draft':
                return 'bg-[#F3F4F6] text-[#656565] border-[#656565]';
            default:
                return 'bg-[#F3F4F6] text-[#656565] border-[#656565]';
        }
    };

    return (
        <div className="min-h-screen bg-[#F8F9FA]">
            {/* Hero Section */}
            <div className="bg-[#000A35] text-white">
                <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 py-3">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                            <p className="text-sm text-[#FFFFFF99]">Manage all your listed projects and track performance</p>
                        </div>
                        <button className="bg-[#C69A31] hover:bg-[#B58A21] text-white px-5 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 text-sm w-full sm:w-auto">
                            <Plus className="w-4 h-4 text-[#FFFFFF]" />
                            Add New Project
                        </button>
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="bg-white border-b border-[#E5E5E5]">
                <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 py-5">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                        {/* Total Projects */}
                        <div className="bg-white p-4 rounded-2xl border border-[#E5E5E5] hover:shadow-md transition-shadow">
                            <div className="flex items-start justify-between mb-2.5">
                                <div className="text-sm text-[#656565] font-medium">Total Projects</div>
                                <div className="w-9 h-9 rounded-lg flex items-center justify-center">
                                    <Building2 className="w-8 h-6 text-[#C69A31]" />
                                </div>
                            </div>
                            <div className="text-2xl font-bold text-[#000A35]">6</div>
                        </div>

                        {/* Live Projects */}
                        <div className="bg-white p-4 rounded-2xl border border-[#E5E5E5] hover:shadow-md transition-shadow">
                            <div className="flex items-start justify-between mb-2.5">
                                <div className="text-sm text-[#656565] font-medium">Live Projects</div>
                                <div className="w-9 h-9 rounded-lg flex items-center justify-center">
                                    <CircleCheckBig className="w-8 h-6 text-[#2E7D32]" />
                                </div>
                            </div>
                            <div className="text-2xl font-bold text-[#000A35]">3</div>
                        </div>

                        {/* Total Interest */}
                        <div className="bg-white p-4 rounded-2xl border border-[#E5E5E5] hover:shadow-md transition-shadow">
                            <div className="flex items-start justify-between mb-2.5">
                                <div className="text-sm text-[#656565] font-medium">Total Interest</div>
                                <div className="w-9 h-9 rounded-lg flex items-center justify-center">
                                    <Users className="w-8 h-6 text-[#7B1FA2]" />
                                </div>
                            </div>
                            <div className="text-2xl font-bold text-[#000A35]">58</div>
                        </div>

                        {/* Total Views */}
                        <div className="bg-white p-4 rounded-xl border border-[#E5E5E5] hover:shadow-md transition-shadow">
                            <div className="flex items-start justify-between mb-2.5">
                                <div className="text-sm text-[#656565] font-medium">Total Views</div>
                                <div className="w-9 h-9 rounded-lg flex items-center justify-center">
                                    <Eye className="w-8 h-6 text-[#1976D2]" />
                                </div>
                            </div>
                            <div className="text-2xl font-bold text-[#000A35]">754</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters and Search */}
            <div className="bg-white border-b border-[#E5E5E5]">
                <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex flex-col lg:flex-row lg:items-center gap-3">
                        {/* Search - Fixed width matching Figma */}
                        <div className="relative w-full lg:w-[420px]">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#656565]" />
                            <input
                                type="text"
                                placeholder="Search projects..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 border border-[#E5E5E5] rounded-lg focus:ring-2 focus:ring-[#C69A31] focus:border-transparent outline-none text-sm text-[#111827] placeholder:text-[#0A0A0A80]"
                            />
                        </div>

                        {/* Filters */}
                        <div className="flex flex-wrap lg:flex-nowrap items-center gap-3 ">
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="px-4 py-2.5 border border-[#E5E5E5] rounded-lg focus:ring-2 focus:ring-[#C69A31] focus:border-transparent outline-none text-sm bg-white text-[#0A0A0A] min-w-[130px]"
                            >
                                <option>All Status</option>
                                <option>Live</option>
                                <option>Under Review</option>
                                <option>Draft</option>
                            </select>

                            <select
                                value={typeFilter}
                                onChange={(e) => setTypeFilter(e.target.value)}
                                className="px-4 py-2.5 border border-[#E5E5E5] rounded-lg focus:ring-2 focus:ring-[#C69A31] focus:border-transparent outline-none text-sm bg-white text-[#0A0A0A] min-w-[130px]"
                            >
                                <option>All Types</option>
                                <option>Residential</option>
                                <option>Commercial</option>
                                <option>Mixed Use</option>
                                <option>Plotted</option>
                            </select>

                            <select
                                value={sortFilter}
                                onChange={(e) => setSortFilter(e.target.value)}
                                className="px-4 py-2.5 border border-[#E5E5E5] rounded-lg focus:ring-2 focus:ring-[#C69A31] focus:border-transparent outline-none text-sm bg-white text-[#0A0A0A] min-w-[130px]"
                            >
                                <option>Recent</option>
                                <option>Most Views</option>
                                <option>Most Interest</option>
                                <option>Alphabetical</option>
                            </select>
                        </div>
                        {/* View Toggle */}
                        <div className="flex items-center gap-1 bg-[#F3F4F6] p-1 rounded-lg lg:ml-auto w-max">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`p-2 rounded transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm' : 'text-[#6B7280] hover:text-[#111827]'}`}
                            >
                                <Grid3x3 className="w-4 h-4 text-[#656565]" />
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={`p-2 rounded transition-all ${viewMode === 'list' ? 'bg-white shadow-sm' : 'text-[#6B7280] hover:text-[#111827]'}`}
                            >
                                <List className="w-4 h-4 text-[#656565]" />
                            </button>
                        </div>

                    </div>
                </div>
            </div>

            {/* Projects Grid */}
            <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 py-8">
                <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'} gap-6`}>
                    {projects.map((project) => (
                        <div key={project.id} className="bg-white rounded-xl border border-[#E5E5E5] overflow-hidden hover:shadow-lg transition-shadow">
                            {/* Project Image */}
                            <div className="relative h-52 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.name}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect width="400" height="300" fill="%23ddd"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="18" fill="%23999"%3EProject Image%3C/text%3E%3C/svg%3E';
                                    }}
                                />
                                {/* New Interest Badge - Top Left */}
                                {project.hasNewInterest && (
                                    <div className="absolute top-3 left-3">
                                        <span className="px-3 py-1 text-xs font-medium rounded-lg bg-[#DC2626] text-[#FFFFFF] opacity-60">
                                            New Interest
                                        </span>
                                    </div>
                                )}
                                {/* Status Badge - Top Right */}
                                <div className="absolute top-3 right-3">
                                    <span className={`px-3 py-1 text-xs font-medium rounded-lg border ${getStatusColor(project.status)}`}>
                                        {project.status}
                                    </span>
                                </div>
                            </div>

                            {/* Project Details */}
                            <div className="p-5">
                                {/* Project Name */}
                                <h3 className="text-xl font-semibold text-[#000A35] mb-2">{project.name}</h3>

                                {/* Type Badge - Same color for all */}
                                <span className="inline-block px-3 py-1 text-xs font-medium rounded-lg bg-[#E3F2FD] text-[#1976D2] mb-3">
                                    {project.type}
                                </span>

                                {/* Location */}
                                <div className="flex items-start gap-2 text-sm text-[#656565] mb-4">
                                    <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <span>{project.location}</span>
                                </div>

                                {/* Financial Info */}
                                <div className="mb-4 bg-[#F8F9FA] p-2 rounded-xl">
                                    <div className="grid grid-cols-3 gap-3 pb-2">
                                        <div>
                                            <div className="text-xs text-[#656565] mb-1">Funding Ask</div>
                                            <div className="text-sm font-semibold text-[#000A35]">{project.fundingAsk}</div>
                                        </div>
                                        <div>
                                            <div className="text-xs text-[#656565] mb-1">Interest</div>
                                            <div className="text-sm font-semibold text-[#7B1FA2]">{project.interest}</div>
                                        </div>
                                        <div>
                                            <div className="text-xs text-[#656565] mb-1">Completed</div>
                                            <div className="text-sm font-semibold text-[#2E7D32]">{project.completed}</div>
                                        </div>
                                    </div>
                                    {/* Green Progress Bar */}
                                    <div className="w-full h-1.5 bg-[#F8F9FA] rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-[#2E7D32] rounded-full transition-all"
                                            style={{ width: `${project.progress}%` }}
                                        ></div>
                                    </div>
                                </div>

                                {/* Stats */}
                                <div className="flex items-center justify-between mb-4 text-sm text-[#656565]">
                                    <div className="flex items-center gap-1.5">
                                        <Eye className="w-4 h-4" />
                                        <span>{project.views}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Bookmark className="w-4 h-4" />
                                        <span>{project.messages}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Calendar className="w-4 h-4" />
                                        <span>{project.documents}</span>
                                    </div>
                                </div>

                                {/* Verification Badge and Progress */}
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-1 text-xs text-[#059669]">
                                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        <span className="font-medium">{project.verification}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-20 h-1.5 bg-[#F3F4F6] rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-[#C69A31] rounded-full transition-all"
                                                style={{ width: `${project.progress}%` }}
                                            ></div>
                                        </div>
                                        <span className="text-xs font-medium text-[#6B7280]">{project.progress}%</span>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-2">
                                    <button className="flex-1 bg-[#C69A31] hover:bg-[#B58A21] text-white py-2.5 rounded-lg font-medium transition-colors text-sm">
                                        View Details
                                    </button>
                                    <button className="p-2.5 border border-[#E5E5E5] rounded-lg hover:bg-[#F9FAFB] transition-colors">
                                        <SquarePen className="w-4 h-4 text-[#656565]" />
                                    </button>
                                    <button className="p-2.5 border border-[#E5E5E5] rounded-lg hover:bg-[#F9FAFB] transition-colors">
                                        <BarChart3 className="w-4 h-4 text-[#656565]" />
                                    </button>
                                    <button className="p-2.5 border border-[#E5E5E5] rounded-lg hover:bg-[#F9FAFB] transition-colors">
                                        <MoreVertical className="w-4 h-4 text-[#656565]" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MyProjectsTab;