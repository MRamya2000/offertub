import React from 'react';

export default function OfferTubLanding() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gray-700">
      {/* Background Image Container - You can add your image here */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("YOUR_IMAGE_URL_HERE")',
          filter: 'brightness(0.7)'
        }}
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>

      

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-8 text-center">
        {/* Logo */}
        <div className="mb-16">
          <div className="flex flex-col items-center">
            <div className="text-yellow-600 mb-2">
              <svg width="80" height="80" viewBox="0 0 100 100" fill="currentColor">
                <path d="M35 20 L35 80 M65 20 L65 80 M20 35 L80 35 M30 25 L30 75 M70 25 L70 75 M50 15 L50 85" 
                      stroke="currentColor" strokeWidth="4" fill="none"/>
                <rect x="40" y="25" width="20" height="50" rx="2"/>
                <path d="M30 20 L50 10 L70 20" strokeWidth="3" fill="none"/>
              </svg>
            </div>
            <h1 className="text-yellow-600 text-2xl font-serif tracking-widest">OFFERTUB</h1>
          </div>
        </div>

        {/* Main Heading */}
        <div className="space-y-4 max-w-6xl">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif text-yellow-600 leading-tight">
            An Exclusive Club of
          </h2>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
            Bespoke
          </h2>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
            Real Estate Excellence
          </h2>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif text-yellow-600 leading-tight">
            Designed for
          </h2>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif text-white leading-tight">
            The Distinguished Few
          </h2>
        </div>

        {/* Buttons */}
        <div className="flex gap-6 mt-16">
          <button className="px-12 py-4 text-lg border-2 border-yellow-600 text-yellow-600 rounded hover:bg-yellow-600 hover:text-gray-900 transition-all duration-300 font-medium">
            Login
          </button>
          <button className="px-12 py-4 text-lg bg-yellow-600 text-gray-900 rounded hover:bg-yellow-500 transition-all duration-300 font-medium">
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}