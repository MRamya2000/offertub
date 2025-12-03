import React from "react";
import { TrendingUp, Shield, Building2, Users, ArrowRight } from "lucide-react";

export default function SignupPage() {
  return (
    <div className="min-h-screen w-full bg-[#2D4266] relative overflow-hidden font-inter">
      {/* Background Image - Wave Pattern */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/assets/images/Landingscreen.svg" 
          alt="" 
          className="w-full h-full object-cover opacity-30" 
        />
      </div>

      {/* Decorative Gradient Overlays */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#1a2846] rounded-full blur-3xl opacity-50 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#1a2846] rounded-full blur-3xl opacity-50 translate-x-1/2 translate-y-1/2"></div>

      <div className="relative z-10 min-h-screen flex max-w-[1920px] mx-auto">
        {/* LEFT SIDE - Content */}
        <div className="w-[55%] flex flex-col px-24 py-16">
          {/* Logo */}
          <div className="mb-24">
            <img 
              src="/assets/images/dashboardLogo.svg" 
              alt="OfferTub" 
              className="h-24 w-auto" 
            />
          </div>

          {/* Main Content */}
          <div className="max-w-[700px] flex-1 flex flex-col justify-center">
            {/* Heading with Blue Border */}
            <div className="border-l-[4px] border-[#5A9FD4] pl-8 mb-12">
              <h1 className="text-white text-[3.5rem] font-bold mb-6 leading-[1.15]">
                Invest in Premium Real Estate with{" "}
                <span className="text-[#D4AF37]">Confidence</span>
              </h1>

              <p className="text-[#B8C5D8] text-[1.15rem] leading-[1.7]">
                Join India's most trusted real estate investment platform.<br />
                Access exclusive property deals, guaranteed returns, and<br />
                partnership opportunities with leading developers.
              </p>
            </div>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-2 gap-5 mb-12">
              {/* High Returns */}
              <div className="bg-[#37445D]/50 backdrop-blur-md border border-[#4A5A73] rounded-2xl p-6 hover:bg-[#37445D]/70 transition-all duration-300">
                <div className="mb-5">
                  <TrendingUp className="w-10 h-10 text-[#D4AF37]" strokeWidth={2.5} />
                </div>
                <h3 className="text-white font-semibold text-[1.15rem] mb-2">
                  High Returns
                </h3>
                <p className="text-[#B8C5D8] text-[0.95rem]">Average ROI of 25%+</p>
              </div>

              {/* Secure Platform */}
              <div className="bg-[#37445D]/50 backdrop-blur-md border border-[#4A5A73] rounded-2xl p-6 hover:bg-[#37445D]/70 transition-all duration-300">
                <div className="mb-5">
                  <Shield className="w-10 h-10 text-[#D4AF37]" strokeWidth={2.5} />
                </div>
                <h3 className="text-white font-semibold text-[1.15rem] mb-2">
                  Secure Platform
                </h3>
                <p className="text-[#B8C5D8] text-[0.95rem]">RERA certified projects</p>
              </div>

              {/* Premium Projects */}
              <div className="bg-[#37445D]/50 backdrop-blur-md border border-[#4A5A73] rounded-2xl p-6 hover:bg-[#37445D]/70 transition-all duration-300">
                <div className="mb-5">
                  <Building2 className="w-10 h-10 text-[#D4AF37]" strokeWidth={2.5} />
                </div>
                <h3 className="text-white font-semibold text-[1.15rem] mb-2">
                  Premium Projects
                </h3>
                <p className="text-[#B8C5D8] text-[0.95rem]">Top tier developers</p>
              </div>

              {/* 5000+ Investors */}
              <div className="bg-[#37445D]/50 backdrop-blur-md border border-[#4A5A73] rounded-2xl p-6 hover:bg-[#37445D]/70 transition-all duration-300">
                <div className="mb-5">
                  <Users className="w-10 h-10 text-[#D4AF37]" strokeWidth={2.5} />
                </div>
                <h3 className="text-white font-semibold text-[1.15rem] mb-2">
                  5,000+ Investors
                </h3>
                <p className="text-[#B8C5D8] text-[0.95rem]">Join our community</p>
              </div>
            </div>

            {/* Stats Section */}
            <div className="flex items-start gap-20 mb-10">
              <div>
                <div className="text-[#D4AF37] text-[2.75rem] font-bold mb-2 leading-none">
                  ₹4,200Cr+
                </div>
                <div className="text-[#B8C5D8] text-[0.9rem]">Projects Value</div>
              </div>
              <div>
                <div className="text-[#D4AF37] text-[2.75rem] font-bold mb-2 leading-none">
                  150+
                </div>
                <div className="text-[#B8C5D8] text-[0.9rem]">Active Projects</div>
              </div>
              <div>
                <div className="text-[#D4AF37] text-[2.75rem] font-bold mb-2 leading-none">
                  98%
                </div>
                <div className="text-[#B8C5D8] text-[0.9rem]">Success Rate</div>
              </div>
            </div>

            {/* Resolution Badge */}
            <div className="inline-block">
              <div className="bg-[#5A9FD4] text-white px-5 py-2 rounded text-[0.9rem] font-medium">
                719 × 662
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - Registration Form */}
        <div className="w-[45%] flex items-center justify-center px-12 py-16">
          <div className="bg-white rounded-[2rem] shadow-2xl p-10 w-full max-w-[520px]">
            {/* Form Header */}
            <div className="text-center mb-8">
              <h2 className="text-[#0F1629] text-[2.2rem] font-bold mb-2">
                Start Your Journey
              </h2>
              <p className="text-gray-500 text-[0.95rem]">
                Create your investor account to access exclusive opportunities
              </p>
            </div>

            {/* Benefits List */}
            <div className="space-y-4 mb-8">
              {/* Access Early Bird Offers */}
              <div className="bg-[#FFF9E6] border border-[#F5E6C8] rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-[#D4AF37] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <TrendingUp className="w-4 h-4 text-white" strokeWidth={3} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#0F1629] text-[0.95rem] mb-1">
                      Access Early Bird Offers
                    </h3>
                    <p className="text-[0.85rem] text-gray-600 leading-relaxed">
                      Get exclusive discounts up to 20% on pre-launch properties
                    </p>
                  </div>
                </div>
              </div>

              {/* Guaranteed Returns */}
              <div className="bg-[#E8F5E9] border border-[#C8E6C9] rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-[#4CAF50] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Shield className="w-4 h-4 text-white" strokeWidth={3} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#0F1629] text-[0.95rem] mb-1">
                      Guaranteed Returns
                    </h3>
                    <p className="text-[0.85rem] text-gray-600 leading-relaxed">
                      Investment plans with assured returns of 15-30%
                    </p>
                  </div>
                </div>
              </div>

              {/* Partnership Opportunities */}
              <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-[#2196F3] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Building2 className="w-4 h-4 text-white" strokeWidth={3} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#0F1629] text-[0.95rem] mb-1">
                      Partnership Opportunities
                    </h3>
                    <p className="text-[0.85rem] text-gray-600 leading-relaxed">
                      Co-invest with leading developers on premium projects
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 mb-6">
              <button className="w-full bg-[#D4AF37] hover:bg-[#C5A028] text-white py-4 rounded-xl font-semibold text-base transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg">
                Register as Investor
                <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
              </button>

              <button className="w-full bg-[#0F1629] hover:bg-[#1A2338] text-white py-4 rounded-xl font-semibold text-base transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg">
                Register as Builder
                <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
              </button>
            </div>

            {/* Footer */}
            <div className="text-center space-y-3">
              <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                <span>Secure registration process • KYC verified platform</span>
              </div>

              <p className="text-sm text-gray-600">
                Need help?{" "}
                <a
                  href="#"
                  className="text-[#D4AF37] font-medium hover:underline"
                >
                  Contact our team
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Registration Card */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl p-6 pb-8 z-50">
        <h2 className="text-[#0F1629] text-2xl font-bold mb-4 text-center">
          Start Your Journey
        </h2>
        
        <div className="space-y-3 mb-4">
          <button className="w-full bg-[#D4AF37] hover:bg-[#C5A028] text-white py-4 rounded-xl font-semibold text-base transition-all flex items-center justify-center gap-2">
            Register as Investor
            <ArrowRight className="w-5 h-5" />
          </button>

          <button className="w-full bg-[#0F1629] hover:bg-[#1A2338] text-white py-4 rounded-xl font-semibold text-base transition-all flex items-center justify-center gap-2">
            Register as Builder
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-center text-gray-500">
          Secure registration • KYC verified platform
        </p>
      </div>
    </div>
  );
}