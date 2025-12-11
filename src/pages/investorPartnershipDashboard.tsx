import React, { useState } from 'react';
import { Eye, Heart, Target, Wallet, MapPin, Share2, Shield } from 'lucide-react';
// import Sidebar from '../components/layouts/sidebar';

interface StatsCard {
    icon: React.ReactNode;
    value: string;
    label: string;
    badge: string;
    bgColor: string;
    iconColor: string;
    badgeColor: string;
}

interface ProjectCard {
    id: number;
    image: string;
    title: string;
    location: string;
    badges: { label: string; color: string }[];
    rating: string;
    ticketSize: string;
    partnershipType: string;
    expectedReturns: string;
    timeline: string;
    fundingStatus: number;
    fundingLabel: string;
    seekingAmount: string;
    highlights: string[];
    detailInfo: string;
}

const InvestorPartnershipDashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'all' | 'my'>('all');

    const statsCards: StatsCard[] = [
        {
            icon: <Eye className="w-5 h-5" />,
            value: '24',
            label: 'Projects Viewed',
            badge: 'Last 90 days',
            bgColor: 'bg-[#F5F5F5]',    
            iconColor: 'text-[#C69A31]',
            badgeColor: 'text-[#656565]'
        },
        {
            icon: <Heart className="w-5 h-5" />,
            value: '5',
            label: 'Expressions of Interest',
            badge: 'Active',
            bgColor: 'bg-[#F5F5F5]',
            iconColor: 'text-[#C69A31]',
            badgeColor: 'text-[#656565]'
        },
        {
            icon: <Target className="w-5 h-5" />,
            value: '12',
            label: 'Matched Projects',
            badge: 'AI Matched',
            bgColor: 'bg-[#FFF9E6]',     
            iconColor: 'text-[#C69A31]',
            badgeColor: 'text-[#C69A31]'
        },
        {
            icon: <Wallet className="w-5 h-5" />,
            value: '₹25 Cr',
            label: 'Investment Capacity',
            badge: 'Available',
            bgColor: 'bg-[#E8F5E9]',            
            iconColor: 'text-[#2E7D32]',
            badgeColor: 'text-[#2E7D32]'
        }
    ];

    const projectCards: ProjectCard[] = [
        {
            id: 1,
            image: '/assets/images/whitefield_banglore.jpg',
            title: 'Whitefield, Bangalore',
            location: 'Whitefield, Bangalore',
            badges: [
                { label: 'Residential', color: 'bg-[#C69A31] text-white' },
                { label: 'Construction', color: 'bg-white text-[#000A35]' }
            ],
            rating: '8.5/10',
            ticketSize: '₹10-15 Cr',
            partnershipType: 'Equity',
            expectedReturns: '18-22% p.a.',
            timeline: '36 months',
            fundingStatus: 60,
            fundingLabel: '60% committed',
            seekingAmount: 'Seeking ₹80 Cr',
            highlights: ['RERA approved', 'Established developer', 'Prime location'],
            detailInfo: 'Detailed information shared after mutual interest'
        },
        {
            id: 2,
            image: '/assets/images/bandra_mumbai.jpg',
            title: 'Bandra, Mumbai',
            location: 'Bandra, Mumbai',
            badges: [
                { label: 'Commercial', color: 'bg-[#C69A31] text-white' },
                { label: 'Approval', color: 'bg-white text-[#000A35]' }
            ],
            rating: '9.2/10',
            ticketSize: '₹20-30 Cr',
            partnershipType: 'Hybrid',
            expectedReturns: '22-28% p.a.',
            timeline: '48 months',
            fundingStatus: 45,
            fundingLabel: '45% committed',
            seekingAmount: 'Seeking ₹60 Cr',
            highlights: ['Strategic location', 'Premium segment', 'Pre-leasing active'],
            detailInfo: 'Detailed information shared after mutual interest'
        },
        {
            id: 3,
            image: '/assets/images/HITECcity_hyderabad.jpg',
            title: 'HITEC City, Hyderabad',
            location: 'HITEC City, Hyderabad',
            badges: [
                { label: 'Mixed-Use', color: 'bg-[#C69A31] text-white' },
                { label: 'Near Completion', color: 'bg-white text-[#000A35]' }
            ],
            rating: '7.8/10',
            ticketSize: '₹8-12 Cr',
            partnershipType: 'Debt',
            expectedReturns: '15-18% p.a.',
            timeline: '24 months',
            fundingStatus: 70,
            fundingLabel: '70% committed',
            seekingAmount: 'Seeking ₹35 Cr',
            highlights: ['IT corridor', 'Low risk', 'Quick exit'],
            detailInfo: 'Detailed information shared after mutual interest'
        }
    ];

    return (
        <div className="flex min-h-screen bg-[#FFFFFF]">
            <div className="flex-1 ml-0 lg:ml-60">
                <div className="">
                    <div className=" max-w-[1600px] mx-auto px-6 lg:px-8 py-6">
                        <h1 className="text-[clamp(20px,2.2vw,28px)] font-semibold text-[#000A35]">
                            Project Partnerships
                        </h1>
                    </div>
                    <hr className='border-[#E5E5E5]' />

                    {/* Top Stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-8 mb-8 max-w-[1600px] mx-auto px-6 lg:px-8">
                        {statsCards.map((card, i) => (
                            <div
                                key={i}
                                className={`rounded-xl p-6 border shadow-sm flex flex-col justify-between transition-shadow duration-200 ${card.bgColor}`}>
                                {/* Icon + Badge */}
                                <div className="flex justify-between items-start mb-4">
                                    {/* Icon container */}
                                    <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center">
                                        <span className={card.iconColor}>{card.icon}</span>
                                    </div>
                                    <span className={`text-xs font-medium ${card.badgeColor}`}>
                                        {card.badge}
                                    </span>
                                </div>
                                {/* Value */}
                                <div className="text-[28px] font-semibold text-[#0A142F] leading-tight">
                                    {card.value}
                                </div>
                                {/* Label */}
                                <div className="text-sm text-[#656565] mt-1">
                                    {card.label}
                                </div>
                            </div>
                        ))}
                    </div>
                    <hr className='border-[#E5E5E5]' />

                    {/* Recommended header */}
                    <div className="bg-[#FCFCFC]">
                    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 max-w-[1600px] mx-auto px-6 lg:px-8 py-8 ">
                        <div>
                            <h2 className="text-lg lg:text-xl font-semibold text-[#000A35]">
                                Recommended Based on Your Preferences
                            </h2>
                            <div className="mt-2 inline-flex px-3 py-1 rounded-md bg-[#C69A31] text-[#FFFFFF] text-sm font-medium">
                                <span className="text-xs">OT MATCHED</span>
                            </div>
                            <span className="text-sm text-[#656565]">These projects align with your investment profile</span>
                        </div>

                        <div className="ml-auto flex gap-3">
                            <button
                                onClick={() => setActiveTab('all')}
                                className={`px-4 py-2 rounded-lg text-sm font-medium bg-white border-2 border-[#C69A31] text-[#C69A31] `}>
                                View All Projects
                            </button>
                            <button
                                onClick={() => setActiveTab('my')}
                                className={`px-4 py-2 rounded-lg text-sm font-medium bg-white border-1 border-[#E5E5E5] text-[#E5E5E5]' : 'bg-white border border-gray-200 text-slate-700'}`}>
                                My Applications
                            </button>
                        </div>
                    </div>

                    {/* Projects grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 max-w-[1600px] mx-auto px-6 lg:px-8 py-8">
                        {projectCards.map((project) => (
                            <article key={project.id} className="rounded-xl border bg-white border-[#E5E5E5] overflow-hidden shadow-sm hover:shadow-md transition-all duration-200">
                                {/* image */}
                                <div className="relative h-48 md:h-52 lg:h-48 xl:h-56 bg-slate-100">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src =
                                                'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="1200" height="600"%3E%3Crect fill="%23e6e7eb" width="1200" height="600" /%3E%3Ctext fill="%23999" x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="36"%3EProject Image%3C/text%3E%3C/svg%3E';
                                        }}
                                    />

                                    {/* badges */}
                                    <div className="absolute top-3 left-3 flex items-center gap-2">
                                        {project.badges.map((b, idx) => (
                                            <span
                                                key={idx}
                                                className={`${b.color} text-xs font-medium px-2 py-1 rounded-md `}
                                                style={b.color.includes('border') ? { padding: '6px 10px' } : undefined}
                                            >
                                                {b.label}
                                            </span>
                                        ))}
                                    </div>

                                    {/* rating pill */}
                                    <div className="absolute top-3 right-3">
                                        <div className="bg-white px-3 py-1 rounded-lg flex items-center gap-2 text-sm font-semibold shadow-sm">
                                            <span className="text-[#C69A31] ">★</span>
                                            <span className='text-[#000A35]'>{project.rating}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* content */}
                                <div className="p-5">
                                    <div className="flex items-start gap-2">
                                        <MapPin size={16} className="text-[#C69A31]" />
                                        <div>
                                            <div className="text-sm font-semibold text-[#000A35]">{project.location}</div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
                                        <div>
                                            <div className="text-xs text-[#656565]">Ticket Size</div>
                                            <div className="text-sm font-semibold text-[#000A35]">{project.ticketSize}</div>
                                        </div>
                                        <div>
                                            <div className="text-xs text-[#656565]">Partnership Type</div>
                                            <div className="text-sm font-semibold text-[#000A35]">{project.partnershipType}</div>
                                        </div>
                                        <div>
                                            <div className="text-xs text-[#656565]">Expected Returns</div>
                                            <div className="text-sm font-semibold text-[#2E7D32]">{project.expectedReturns}</div>
                                        </div>
                                        <div>
                                            <div className="text-xs text-[#656565]">Timeline</div>
                                            <div className="text-sm font-semibold text-[#000A35]">{project.timeline}</div>
                                        </div>
                                    </div>

                                    {/* funding */}
                                    <div className="mt-4">
                                        <div className="flex items-center justify-between text-xs text-[#656565] mb-2">
                                            <span>Funding Status</span>
                                            <span className="text-xs font-semibold text-[#C69A31]">{project.fundingLabel}</span>
                                        </div>
                                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-[#C69A31] "
                                                style={{ width: `${project.fundingStatus}%` }}
                                            />
                                        </div>
                                        <div className="text-xs text-slate-500 mt-2">{project.seekingAmount}</div>
                                    </div>

                                    {/* highlights */}
                                    <div className="mt-4">
                                        <div className="text-xs font-semibold text-[#000A35] mb-2">Key Highlights:</div>
                                        <div className="space-y-2">
                                            {project.highlights.map((h, i) => (
                                                <div key={i} className="flex items-center gap-3">
                                                    <div className="w-2 h-2 rounded-full border-2 border-[#C69A31]" />
                                                    <div className="text-xs text-[#656565]">{h}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* info box */}
                                    <div className="mt-4">
                                        <div className="bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg p-3 flex items-start gap-3 text-xs text-slate-600">
                                            <Shield size={16} className="text-[#656565]" />
                                            <div className='text-[#656565]'>{project.detailInfo}</div>
                                        </div>
                                    </div>

                                    {/* actions */}
                                    <div className="mt-4 flex items-center gap-3">
                                        <button className="flex-1 bg-[#C69A31] text-white py-3 rounded-lg font-semibold text-sm transition-colors">
                                            Express Interest
                                        </button>
                                        <button className="w-10 h-10 rounded-md border border-[#E5E5E5] flex items-center justify-center bg-white">
                                            <Share2 size={18} className="text-[#656565]" />
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="h-10" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InvestorPartnershipDashboard;
