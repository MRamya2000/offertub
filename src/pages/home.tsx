import  { useEffect, useState } from 'react';

export default function LandingPage() {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      const baseWidth = 1920;
      const currentWidth = window.innerWidth;
      const newScale = currentWidth / baseWidth;
      setScale(newScale);
    };

    updateScale(); 
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* Background Image Container */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: 'url("/assets/images/Landingscreen.svg")',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Content */}
      <div 
        className="relative z-10 flex flex-col origin-top-left"
        style={{
          transform: `scale(${scale})`,
          width: '1920px',
          minHeight: '100vh',
        }}
      >
        {/* Logo */}
        <div className="mb-[81px] mt-[87.81px] flex justify-center">
          <img
            src="/assets/images/OfferTub-Logo.svg"
            alt="Offertub Logo"
            className="w-[230px] h-[172.2px] object-contain"
          />
        </div>

        {/* Main Heading */}
        <div className="gap-[0px] leading-none mt-4">
          <h2 className="text-[#F3DB9D] ml-[220.3px]" style={{ fontSize: '111.86px', fontWeight: 400, marginBottom: '-42px' }}>
            An Exclusive Club of
          </h2>
          <br />
          <h2 className="text-[#FFFFFF] ml-[270.1px] leading-[100%] bg-[url('/assets/images/bespoke_bg.svg')] bg-clip-text text-transparent" style={{ fontSize: '111.86px', fontWeight: 600, marginBottom: '-20px', fontFamily: 'Lexend' }}>
            Bespoke
            <br />
          </h2>
          <h2 className="text-[#FFFFFF] ml-[220.3px] leading-[100%] bg-[url('/assets/images/realestate_bg.svg')] bg-clip-text text-transparent" style={{ fontSize: '111.86px', fontWeight: 600, marginBottom: '-15px', fontFamily: 'Lexend' }}>
            Real Estate Excellence
            <br />
          </h2>
          <h2 className="text-[#F3DB9D] ml-[419px] leading-[100%]" style={{ fontSize: '111.86px', fontWeight: 400, marginBottom: '-42px' }}>
            Designed for
            <br />
          </h2>
          <h2 className="text-[#FFFFFF] ml-[152.75px] leading-[109%] bg-[url('/assets/images/distinguished_bg.svg')] bg-cover bg-clip-text text-transparent" style={{ fontSize: '165px', fontFamily: 'Agatho', fontWeight: 600, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '0%', WebkitFontSmoothing: 'antialiased' }}>
            The Distinguished Few
          </h2>
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-[56px] mt-[102px] mb-[114px]">
          <a href="/property-search">
          <button className="w-[252px] h-[84.45px] px-12 py-4 text-[26.85px] border-[3.36px] border-[#E0C480] text-[#E0C480] rounded-[11.19px] cursor-pointer font-medium transition-all hover:bg-[#E0C480] hover:text-[#0B0B0B]" style={{ fontStyle: 'italic' }}>
            Login
          </button>
          </a>
          <a href="/signup">
          <button className="w-[252px] h-[84.45px] text-[26.85px] bg-[#E0C480] border-[#E0C480] border-[3.36px] text-[#0B0B0B] rounded-[11.19px] cursor-pointer font-medium transition-all hover:bg-transparent hover:text-[#E0C480]" style={{ fontStyle: 'italic' }}>
            Sign Up
          </button>
          </a>
        </div>
      </div>
    </div>
  );
}