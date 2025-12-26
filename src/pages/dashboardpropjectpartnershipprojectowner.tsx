// src/pages/MainLayout.tsx
import React, { useState } from 'react';
import { Bell } from 'lucide-react';
import DashboardTab from '../components/Projectownerdashboardcomponents/Dashboard2';
import MyProjectsTab from '../components/Projectownerdashboardcomponents/myprojects';
import InvestorsTab from '../components/Projectownerdashboardcomponents/investorsDashboard2';
import MessagesTab from '../components/Projectownerdashboardcomponents/messages';
import AnalyticsTab from '../components/Projectownerdashboardcomponents/Analytics';

type TabType = 'dashboard' | 'my-projects' | 'investors' | 'messages' | 'analytics';

const MainLayout: React.FC = () => {
    const [activeTab, setActiveTab] = useState<TabType>('dashboard');

    const tabs = [
        { id: 'dashboard' as TabType, label: 'Dashboard' },
        { id: 'my-projects' as TabType, label: 'My Projects' },
        { id: 'investors' as TabType, label: 'Investors' },
        { id: 'messages' as TabType, label: 'Messages' },
        { id: 'analytics' as TabType, label: 'Analytics' }
    ];

    const renderTabContent = () => {
        switch (activeTab) {
            case 'dashboard':
                return <DashboardTab />;
            case 'my-projects':
                return <MyProjectsTab />;
            case 'investors':
                return <InvestorsTab />;
            case 'messages':
                return <MessagesTab />;
            case 'analytics':
                return <AnalyticsTab />;
            default:
                return <DashboardTab />;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-[#000A35] border-b border-gray-800">
                <div className="max-w-[1920px] mx-auto px-6 lg:px-12">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo and Navigation */}
                        <div className="flex items-center gap-12">
                            {/* Logo */}
                            <div className="flex items-center gap-2">
                                <img src="/assets/images/OfferTubLogo3.svg"
                                    alt="OffertubLogo3"
                                    className="w-[40px] h-[40px] object-contain   " ></img>
                                <span className="text-white font-semibold text-xl">OfferTub</span>
                            </div>

                            {/* Navigation Tabs */}
                            <nav className="hidden md:flex items-center gap-8">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`text-sm font-medium transition-colors relative py-5 ${activeTab === tab.id
                                                ? 'text-[#C69A31]'
                                                : 'text-gray-400 hover:text-white'
                                            }`}
                                    >
                                        {tab.label}
                                        {activeTab === tab.id && (
                                            <div className="absolute  left-0 right-0 h-0.5 "></div>
                                        )}
                                    </button>
                                ))}
                            </nav>
                        </div>

                        {/* Right Side */}
                        <div className="flex items-center gap-4">
                            {/* Notifications */}
                            <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
                                <Bell className="w-5 h-5" />
                                <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#C69A31] rounded-full"></div>
                            </button>

                            {/* User Profile */}
                            <div className="flex items-center gap-3">
                                <div className="text-right hidden sm:block">
                                    <div className="text-sm font-medium text-white">Welcome back</div>
                                    <div className="text-xs text-gray-400">Last login: 2 hours ago</div>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center">
                                    <span className="text-white font-semibold text-sm">V</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Tab Navigation */}
            <div className="md:hidden bg-white border-b border-gray-200">
                <div className="max-w-[1920px] mx-auto px-4">
                    <div className="flex overflow-x-auto">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex-shrink-0 px-4 py-3 text-sm font-medium transition-colors relative ${activeTab === tab.id
                                        ? 'text-yellow-600'
                                        : 'text-gray-600 hover:text-gray-900'
                                    }`}
                            >
                                {tab.label}
                                {activeTab === tab.id && (
                                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-500"></div>
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <main>{renderTabContent()}</main>
        </div>
    );
};

export default MainLayout;