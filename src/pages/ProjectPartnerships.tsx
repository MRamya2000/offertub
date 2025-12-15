import React from "react";
import {
  ArrowRight,
  Building2,
  PieChart ,
  Network,
  Download,
} from "lucide-react";

import ProjectPartnershipMainImage from "../assets/images/ProjectPartnershipmain-image.jpg";

const ProjectPartnerships: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      {/* Main Content */}
      <main className="ml-[250px]">
        {/* Hero Section */}
       <section
  style={{
    paddingTop: "80px",
    paddingBottom: "80px",
    opacity: 1,
  }}
  className="bg-gradient-to-r from-[#020B2D] to-[#0A1854] text-white px-8 lg:px-16 relative w-full"
>
  <div className="max-w-[1700px] mx-auto">
    <div className="max-w-7xl mx-auto">

      {/*  ONLY THIS LINE IS RESPONSIVE-FIXED */}
      <div className="grid lg:grid-cols-2 xl:gap-[220px] 2xl:gap-[260px] items-center">

        <div>
          <h1
            className="
                mb-4
                font-['Onest']
                font-semibold
                text-[48px]
                leading-[60px]
                tracking-[0px]
                w-[676px]
                h-[60px]
                opacity-100
            "
            >
            Become a Project Partner
            </h1>

          <p
            className="
                font-[Onest]
                font-normal
                text-[20px]
                leading-[32.5px]
                tracking-[0px]
                w-[676px]
                h-[32.5px]
                opacity-100
                text-gray-300
                mb-8
            "
            >
            Co-invest in vetted real estate projects with verified developers
            </p>


         <div className="flex flex-wrap w-[676px] h-[59.20000076293945px] opacity-100 gap-[16px]">
            {/*  PRIMARY BUTTON */}
            <a href="/project-partnership-investor">
            <button
                className="
                w-[216.22500610351562px]
                h-[56px]
                rounded-[12px]
                bg-[#C69A31]
                text-white
                font-semibold
                flex items-center justify-center gap-2
                hover:opacity-90
                transition
                "
            >
                Start Enrollment
                <ArrowRight size={18} />
            </button>
            </a>

                {/*  SECONDARY BUTTON */}
                <button
                    className="
                    w-[216.22500610351562px]
                    h-[56px]
                    rounded-[12px]
                    bg-[#FFFFFF1A]
                    text-white
                    font-semibold
                    flex items-center justify-center
                    border border-white/30
                    hover:bg-white/20
                    transition
                    "
                >
                    View Sample Projects
                </button>
                </div>

        </div>

        <div className="flex justify-center lg:justify-center">
          <div className="p-6 rounded-2xl shadow-2xl border-[0.6px] border-[#FFFFFF22] bg-[#FFFFFF1A">

            <img
            src={ProjectPartnershipMainImage}
            alt="City skyline"
            className="rounded-xl w-[520px] h-66 object-cover "
            />

          </div>
        </div>

      </div>
    </div>
  </div>
</section>


        {/* Why Partner Section */}
        <section className="py-16 px-8 lg:px-16 bg-[#ffffff]">
          <div className="max-w-7xl mx-auto">
            <h2
            className="
                font-[Onest]
                font-semibold
                text-[27px]
                leading-[40.5px]
                tracking-[0px]
                text-center
                mb-12
                text-[#000A35]
            "
            >
            Why Partner With Us
            </h2>

            <div className="grid md:grid-cols-3 gap-8 w-auto h-auto max-w-none max-h-none">
              <div className="bg-[#F5F5F5] p-8 rounded-xl hover:shadow-lg transition" style={{
                        border: "1.2px solid #E5E5E5",
                    }}>
                <div className="w-14 h-14 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                  <Building2 className="text-amber-600" size={28} />
                </div>
               <h3
                className="
                    font-['Onest']
                    font-[600]
                    text-[16.5px]
                    leading-[24.75px]
                    tracking-[0px]
                    text-[#000A35]
                    mb-3
                "
                >
                Direct Project Access
                </h3>

                <p className="text-gray-600 font-onest font-normal text-[11.25px] leading-[18.28px] tracking-[0px]">
                    Access pre-vetted projects seeking funding partners with full
                    transparency and due diligence support
                 </p>

              </div>
              <div className="bg-[#F5F5F5] p-8 rounded-xl hover:shadow-lg transition" style={{
                        border: "1.2px solid #E5E5E5",
                    }}>
                <div className="w-14 h-14 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                  <PieChart  className="text-amber-600" size={28} />
                </div>
                 <h3
                className="
                    font-['Onest']
                    font-[600]
                    text-[16.5px]
                    leading-[24.75px]
                    tracking-[0px]
                    text-[#000A35]
                    mb-3
                "
                >
                  Flexible Investment Structures
                </h3>
                <p className="text-gray-600 font-onest font-normal text-[11.25px] leading-[18.28px] tracking-[0px]">
                  Choose equity, debt, hybrid, or revenue-sharing models
                  tailored to your investment preferences
                </p>
              </div>
              <div className="bg-[#F5F5F5] p-8 rounded-xl hover:shadow-lg transition" style={{
                        border: "1.2px solid #E5E5E5",
                    }}>
                <div className="w-14 h-14 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                  <Network className="text-amber-600" size={28} />
                </div>
                 <h3
                className="
                    font-['Onest']
                    font-[600]
                    text-[16.5px]
                    leading-[24.75px]
                    tracking-[0px]
                    text-[#000A35]
                    mb-3
                "
                >
                  Curated Matchmaking
                </h3>
                <p className="text-gray-600 font-onest font-normal text-[11.25px] leading-[18.28px] tracking-[0px]">
                  AI-powered matching based on your preferences, capacity, and
                  investment philosophy
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Partnership Benefits & Eligibility */}
        <section className="py-16 px-8 lg:px-16 bg-[#F5F5F5]">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Benefits */}
              <div>
                <h2 className="text-3xl font-bold mb-8 text-[#000A35]">
                  Partnership Benefits
                </h2>
                <div className="space-y-4">
                  {[
                    "Higher returns than passive investments",
                    "Active or silent partnership options",
                    "Full due diligence support",
                    "Legal and financial advisory included",
                    "Diversification across projects and geographies",
                    "Dedicated relationship manager",
                    "Quarterly performance reviews",
                    "Exit strategy assistance",
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-start gap-3">
                    <div className=" flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    >
                    {/*  Background Circle */}
                    <circle cx="12" cy="12" r="12" fill="#C69A31" />

                    {/*  White Check Mark */}
                    <path
                        d="M6.5 12.5L10.2 16L17.5 8.5"
                        stroke="white"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    </svg>


                      </div>
                      <p className="text-gray-700">{benefit}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Eligibility */}
              <div className="bg-white border-2 border-amber-400 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                <div
                        style={{
                            width: "42px",
                            height: "42px",
                            opacity: 1,
                            borderRadius: "9px",
                            padding: "9px",
                            
                        }}
                        className="bg-amber-100 flex items-center justify-center"
                        >

                    <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="text-amber-600"
                    >
                        <path
                        d="M12 2L20 5V11C20 16.5 16.4 20.74 12 22C7.6 20.74 4 16.5 4 11V5L12 2Z"
                        stroke="#C69A31"
                        strokeWidth="2"
                        strokeLinejoin="round"
                        />
                    </svg>
                    </div>

                  <h3 className="text-2xl font-bold text-[#000A35]">
                    Eligibility Criteria
                  </h3>
                </div>

                <div className="space-y-6">
                  <div  style={{
                        border: "0.6px solid #E8C4684D",
                    }} 
                     className="bg-amber-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-semibold text-gray-700">
                        Circle Requirement:
                      </span>
                     <span className="bg-amber-500 text-white text-xs px-3 py-1 font-semibold rounded-[4.5px]">
                    Elite & Above
                    </span>

                    </div>
                    <p className="text-xs text-gray-600">
                      Available to Elite Circle and above investors with proven
                      investment capacity
                    </p>
                  </div>

                 <div
                    style={{
                        border: "0.6px solid #4CAF504D",
                    }}
                    className="bg-[#E8F5E9] p-4 rounded-lg"
                    >
                    <div className="flex items-center gap-2 mb-2  ">
                        <span className="text-sm font-semibold text-[#2E7D32]">
                        Minimum Investment:
                        </span>
                        <span className="text-[#2E7D32] text-lg font-bold ">
                        ₹5 Crore
                        </span>
                    </div>

                    <p className="text-xs text-[#2E7D32]">
                        Per project partnership opportunity
                    </p>
                    </div>


                  <div className="bg-[#F5F5F5] p-4 rounded-lg" style={{
                        border: "0.6px solid #E5E5E5",
                    }}>
                    <p className="text-xs text-gray-600">
                      <span className="font-semibold text-[#000A35]">Note:</span> Application
                      subject to financial verification and background checks
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-8 lg:px-16 bg-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="
            font-['Onest']
            font-semibold
            text-[27px]
            leading-[40.5px]
            tracking-[0px]
            text-center
            text-[#000A35]
            mb-4
            ">
            Ready to Start Your Partnership Journey?
            </h2>

            <p className="font-['Onest'] font-normal text-[13.5px] leading-[20.25px] tracking-[0px] text-center text-gray-600 mb-8">
            Complete the enrollment process to get matched with exclusive
            project opportunities
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a href="/project-partnership-investor">
                    <button
                    className="
                        bg-[#C69A31] text-white 
                        w-[219.06875610351562px] h-[44.25px]
                        rounded-[9px]
                        opacity-100
                        font-semibold 
                        flex items-center justify-center gap-2
                        hover:opacity-90 transition
                    "
                    >
                Start Enrollment Now
                <ArrowRight size={18} />
              </button>
              </a>
              <button
                className="
                    border-[1.2px] border-[#C69A31]
                    text-[#C69A31]
                    w-[310px]
                    h-[44.25px]
                    rounded-[9px]
                    opacity-100
                    px-8 py-4
                    font-semibold
                    flex items-center gap-2
                    hover:bg-amber-50 transition
                "
                >

                <Download size={18} />
                Download Partnership Guide
              </button>
            </div>
          </div>
        </section>

        {/* FAQ Section */}<section className="py-12 px-8 lg:px-16 bg-[#F5F5F5] mb-10 flex items-center justify-center  max-h-[80px] overflow-hidden">
            <div className="max-w-7xl mx-auto text-center">
            <button className="text-[#C69A31] font-semibold hover:text-[#C69A31] transition flex items-center gap-2 mx-auto">
              Frequently Asked Questions
              <ArrowRight size={18} />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ProjectPartnerships;
