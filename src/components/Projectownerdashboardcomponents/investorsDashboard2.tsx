// src/pages/tabs/InvestorsTab.tsx
import React from 'react';

const InvestorsTab: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#0A1628] to-[#1a2744] text-white">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-12 py-12">
          <h1 className="text-4xl font-bold mb-2">Investors</h1>
          <p className="text-gray-300">Connect with potential investors and track interest</p>
        </div>
      </div>

      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 py-8">
        <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
          <p className="text-gray-600">Investors content will go here</p>
        </div>
      </div>
    </div>
  );
};

export default InvestorsTab;