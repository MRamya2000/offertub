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
      <div className="relative z-10 flex flex-col">
        {/* Logo */}
        <div className="mb-[81px] mt-[87.81px] flex justify-center">
          <img
            src="/assets/images/dashboardLogo.svg"
            alt="Offertub Logo"
            className="w-[235px] h-[172.2px] object-contain"
          />
        </div>

        {/* Main Heading */}
        <div className="gap-[0px] leading-none mt-4">
          <h2 className="text-[#F3DB9D] ml-[220.3px]" style={{ fontSize: '111.86px', fontWeight: 400,marginBottom: '-42px' }}>
            An Exclusive Club of
          </h2><br></br>
          <h2 className="text-[#FFFFFF] ml-[270.1px] leading-[100%] bg-[url('/assets/images/bespoke_bg.svg')] bg-clip-text text-transparent " style={{ fontSize: '111.86px', fontWeight: 600, marginBottom: '-20px', fontFamily: 'Lexend' }}>
            Bespoke<br></br>
          </h2>
          <h2 className="text-[#FFFFFF] ml-[220.3px] leading-[100%] bg-[url('/assets/images/realestate_bg.svg')]  bg-clip-text text-transparent" style={{ fontSize: '111.86px', fontWeight: 600, marginBottom: '-15px', fontFamily: 'Lexend' }}>
            Real Estate Excellence<br></br>
          </h2>
          <h2 className="text-[#F3DB9D] ml-[419px] leading-[100%] " style={{ fontSize: '111.86px', fontWeight: 400, marginBottom: '-42px', }}>
            Designed for<br></br>
          </h2>
          <h2 className="text-[#FFFFFF] ml-[152.75px] leading-[109%] bg-[url('/assets/images/distinguished_bg.svg')] bg-cover bg-clip-text text-transparent" style={{ fontSize: '165px', fontFamily: 'Agatho', fontWeight: 600, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '0%', WebkitFontSmoothing: 'antialiased' }}>
            The Distinguished Few
          </h2>
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-[56px] mt-[102px] mb-[114px]">
          <button className="w-[252px] h-[84.45px] px-12 py-4 text-[26.85px] border-[3.36px] border-[#E0C480] text-[#E0C480] rounded-[11.19px] cursor-pointer font-medium" style={{fontStyle: 'italic'}}>
            Login
          </button>
          <button className="w-[252px] h-[84.45px] text-[26.85px] bg-[#E0C480] border-[#E0C480] border-[3.36px] text-[#0B0B0B] rounded-[11.19px] cursor-pointer font-medium" style={{fontStyle: 'italic'}}>
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}