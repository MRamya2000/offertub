// import React from 'react';

export default function LandingPage() {
  return (
    <div 
      className="relative min-h-screen w-full overflow-auto bg-black"
     
    >
      {/* Background Image Container */}
      <div
        className="fixed inset-0 w-full h-full  "
        style={{
          backgroundImage: 'url("/assets/images/Landingscreen.svg")',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          zIndex: 0,
          
         
        }}
      />

      {/* Content Container - Centered and responsive */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen w-full mb-[80px]">
        
        {/* Logo */}
        <div className=" flex justify-center">
          <img
            src="/assets/images/OfferTub-Logo.svg"
            alt="Offertub Logo"
            className="w-[230px] h-[172.2px] object-contain  mt-[90px] " 
          />
        </div>

        {/* Main Heading - Your exact styling with responsive scaling */}
        <div className="gap-[0px] leading-none mt-4 w-full max-w-[1920px] px-4 box-border mt-10">
          <h2 
            className="text-[#F3DB9D] ml-0 xl:ml-[230.3px] mt-5 text-center xl:text-left" 
            style={{ 
              fontSize: 'clamp(40px, 6vw, 111.86px)', 
              fontWeight: 400, 
              transform: 'scale(1)',
              marginBottom: '-30px'
            }}
          >
            An Exclusive Club of
          </h2>
          <br />
          <h2 
            className="text-[#FFFFFF]  ml-0 xl:ml-[265px] leading-[100%] bg-[url('/assets/images/bespoke_bg.svg')] bg-clip-text text-transparent text-center xl:text-left" 
            style={{ 
              fontSize: 'clamp(40px, 6vw, 111.86px)', 
              fontWeight: 600, 
              fontFamily: 'Lexend',
              transform: 'scale(1)',
            

            }}
          >
            Bespoke
            <br />
          </h2>
          <h2 
            className="text-[#FFFFFF] ml-0  xl:ml-[224.3px] leading-[100%] bg-[url('/assets/images/realestate_bg.svg')] bg-clip-text text-transparent text-center xl:text-left" 
            style={{ 
              fontSize: 'clamp(40px, 6vw, 111.86px)', 
              fontWeight: 600, 
              
              fontFamily: 'Lexend',
              transform: 'scale(1)'
            }}
          >
            Real Estate Excellence
            <br />
          </h2>
          <h2 
            className="text-[#F3DB9D] ml-0 xl:ml-[390px] leading-[100%] text-center xl:text-left" 
            style={{ 
              fontSize: 'clamp(40px, 6vw, 111.86px)', 
              transform: 'scale(1)',
              marginBottom: '-30px'
            }}
          >
            Designed for
            <br />
          </h2>
          <h2 
            className="text-[#FFFFFF]  ml-0 xl:ml-[138.75px] mt-4 leading-[109%] bg-[url('/assets/images/distinguished_bg.svg')] bg-cover bg-clip-text text-transparent h-[200px] text-center xl:text-left" 
            style={{ 
              fontSize: 'clamp(50px, 8vw, 155px)', 
              fontFamily: 'Agatho', 
              fontWeight: 600, 
              WebkitBackgroundClip: 'text', 
              WebkitTextFillColor: 'transparent', 
              letterSpacing: '0%', 
              WebkitFontSmoothing: 'antialiased',
              transform: 'scale(1)',
              height: 'clamp(120px, 15vw, 200px)',
              
            }}
          >
            The Distinguished Few
          </h2>
        </div>

        {/* Buttons with responsive scaling */}
        <div className="flex flex-col sm:flex-row justify-center gap-[56px] mt-[102px] mb-[114px] w-full max-w-[1920px] px-4 box-border">
          <a href="/signin">
            <button 
              className="w-[252px] h-[84.45px] px-12 py-4 border-[3.36px] border-[#E0C480] text-[#E0C480] rounded-[11.19px] cursor-pointer font-medium transition-all hover:bg-[#E0C480] hover:text-[#0B0B0B]"
              style={{ 
                fontStyle: 'italic',
                fontSize: 'clamp(18px, 1.5vw, 26.85px)',
                width: 'clamp(200px, 15vw, 252px)',
                height: 'clamp(60px, 5vw, 84.45px)'
              }}
            >
              Login
            </button>
          </a>
          <a href="/signup">
            <button 
              className="w-[252px] h-[84.45px] bg-[#E0C480] border-[3.36px] border-[#E0C480] text-[#0B0B0B] rounded-[11.19px] cursor-pointer font-medium transition-all hover:bg-transparent hover:text-[#E0C480]"
              style={{ 
                fontStyle: 'italic',
                fontSize: 'clamp(18px, 1.5vw, 26.85px)',
                width: 'clamp(200px, 15vw, 252px)',
                height: 'clamp(60px, 5vw, 84.45px)'
              }}
            >
              Sign Up
            </button>
          </a>
        </div>
      </div>
    </div>
  )
}