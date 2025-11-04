import React from 'react';

export default function OfferTubLanding() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image Container */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: 'url("/assets/images/Landingscreen.svg")',
          backgroundRepeat: 'no-repeat',
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col px-8">
        {/* Logo */}
        <div className="mb-[81px] mt-[87.81px] flex justify-center">
          <img
            src="/assets/images/dashboardLogo.svg"
            alt="Offertub Logo"
            className="w-[235px] h-[172.2px] object-contain"
          />
        </div>

        {/* Main Heading */}
        <div className="gap-[0px] leading-none">
          <h2 className="text-[#F3DB9D] ml-[220.3px] mt-[0px] mb-[0px]" style={{ fontSize: '111.86px', fontWeight: 400,marginBottom: '-35px' }}>
            An Exclusive Club of
          </h2><br></br>
          <h2 className="text-[#d5d0d0] ml-[280.1px] leading-tight mt-[0px] mb-[0px]" style={{ fontSize: '111.86px', fontWeight: 700, marginBottom: '-25px', }}>
            Bespoke<br></br>
          </h2>
          <h2 className="text-[#d5d0d0] ml-[220.3px] leading-tight mt-[0px] mb-[0px]" style={{ fontSize: '118.86px', fontWeight: 700, marginBottom: '-23px' }}>
            Real Estate Excellence<br></br>
          </h2>
          <h2 className="text-[#F3DB9D] ml-[446px] leading-tight mt-[0px] mb-[0px]" style={{ fontSize: '118.86px', fontWeight: 400, marginBottom: '-20px' }}>
            Designed for<br></br>
          </h2>
          <h2 className="text-[#d5d0d0] ml-[163px] leading-tight mt-[0px] mb-[0px]" style={{ fontSize: '145.86px', fontWeight: 400 }}>
            The Distinguished Few
          </h2>
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-[56px] mt-[118px] mb-[114px]">
          <button className="w-[252px] h-[84.45px] px-12 py-4 text-[26.85px] border-[3.36px] border-[#E0C480] text-[#E0C480] rounded-[11.19px] cursor-pointer font-medium">
            Login
          </button>
          <button className="w-[252px] h-[84.45px] text-[26.85px] bg-[#F3DB9D] border-[#E0C480] border-[3.36px] text-[#0B0B0B] rounded-[11.19px] cursor-pointer font-medium">
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}