import SyndicateResidential from "../components/SyndicateResidential";

const SyndicateCoinvestDashboard = () => {
  return (
    <div className="flex flex-col bg-white ml-[250px] max-[1440px]:ml-[250px] max-[1280px]:ml-[200px] max-[1024px]:ml-[0px]">
      {/* ---------- UPPER SECTION WITH TEXT OVERLAY ---------- */}
      <div className="relative">
        {/* Background Image */}
        <div className="flex items-center justify-center">
          <img
            src="/assets/images/syndicatemainbg.svg"
            alt="Dashboard Banner"
            className="object-cover h-full w-full"
          />
        </div>

        {/* Text Overlay */}
        <div className="absolute top-0 left-0 w-full h-full flex items-start justify-start pt-14 md:pt-16 lg:pt-20 pl-6 md:pl-8 lg:pl-10 bg-black bg-opacity-40">
          <div className="">
            <h1 className="text-white text-[28px] md:text-[30px] lg:text-[30px] font-bold mb-3">
              Syndicate Co-Invest
            </h1>
            <p className="text-white text-[10px] md:text-[12px] lg:text-[12px] leading-relaxed">
              This section allows multiple investors to pool their resources and invest together in a single opportunity. This collaborative approach not only spreads the risk but also enables investors to leverage <br/> each other's expertise and insights. By joining a syndicate, you can access larger deals that might be out of reach individually, while benefiting from shared knowledge and networking opportunities.
            </p>
          </div>
        </div>
      </div>

      <SyndicateResidential />
    </div>
  );
};

export default SyndicateCoinvestDashboard;
