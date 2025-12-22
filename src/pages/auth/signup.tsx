import React, { useState } from "react";
import { TrendingUp, Shield, Building2, Users, ArrowRight } from "lucide-react";
import ContactForm from "../ContactForm";

// Reusable Feature Card Component
interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <div className="bg-[#FFFFFF26] border border-[#4A5A73] rounded-2xl p-4 lg-xl:px-3 lg-xl:py-3 xl:p-6">
    <div className="mb-3 lg-xl:mb-2 xl:mb-5">{icon}</div>
    <h3 className="text-white font-semibold text-base xl:text-[1.15rem] lg-xl:text-[0.95rem] mb-2">{title}</h3>
    <p className="text-[#FFFFFF99] text-sm xl:text-[0.95rem] lg-xl:text-[0.75rem]">{description}</p>
  </div>
);

// Reusable Stat Item Component
interface StatItemProps {
  value: string;
  label: string;
}

const StatItem: React.FC<StatItemProps> = ({ value, label }) => (
  <div>
    <div className="text-[#C69A31] text-2xl lg:text-3xl lg-xl:text-[28.4px] lg-xl:mb-0 xl:text-[38.4px] font-bold mb-2 leading-none">
      {value}
    </div>
    <div className="text-[#FFFFFF99] text-xs lg:text-sm lg-xl:text-[11.4px] xl:text-[14.4px]">{label}</div>
  </div>
);

// Reusable Benefit Card Component
interface BenefitCardProps {
  bgColor: string;
  borderColor: string;
  iconBgColor: string;
  title: string;
  description: string;
}

const BenefitCard: React.FC<BenefitCardProps> = ({
  bgColor,
  borderColor,
  iconBgColor,
  title,
  description,
}) => (
  <div className={`${bgColor} border ${borderColor} rounded-xl p-3 lg-xl:p-3 xl:p-4`}>
    <div className="flex items-start gap-2 xl:gap-3">
      <div
        className={`w-6 h-6 xl:w-7 xl:h-7 lg-xl:w-5 lg-xl:h-5 rounded-full ${iconBgColor} flex items-center justify-center flex-shrink-0 mt-0.5`}
      >
        <ArrowRight className="w-3.5 h-3.5 lg-xl:w-3 h-3 xl:w-4 xl:h-4  text-white" strokeWidth={2} />
      </div>
      <div className="flex-1">
        <h3 className="font-semibold text-[#000A35] text-[0.8rem] lg-xl:text-[0.75rem] xl:text-[0.85rem] mb-1">
          {title}
        </h3>
        <p className="text-[0.7rem] lg-xl:text-[0.65rem] xl:text-[0.75rem] text-[#656565]  leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  </div>
);

// Reusable Button Component
interface ActionButtonProps {
  variant: "investor" | "builder";
  children: React.ReactNode;
  onClick?: () => void;
}

const ActionButton: React.FC<ActionButtonProps> = ({ variant, children, onClick }) => {
  const styles = {
    investor: "bg-[#C69A31] hover:bg-[#C5A028]",
    builder: "bg-[#000A35] hover:bg-[#1A2338]",
  };

  return (
    <button
      onClick={onClick}
      className={`w-full ${styles[variant]} text-white py-3 xl:py-4  lg-xl:py-3 rounded-xl font-semibold text-sm xl:text-base lg-xl:text-sm transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg`}
    >
      {children}
      <ArrowRight className="w-4 h-4 xl:w-5 xl:h-5 lg-xl:w-4 lg-xl:h-4" strokeWidth={2.5} />
    </button>
  );
};

export default function SignupPage() {
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);
  // Feature cards data
  const features = [
    {
      icon: <TrendingUp className="w-8 h-8 xl:w-10 xl:h-10 lg-xl:w-7 lg-xl:h-7 text-[#D4AF37]" strokeWidth={2} />,
      title: "High Returns",
      description: "Average ROI of 25%+",
    },
    {
      icon: <Shield className="w-8 h-8 xl:w-10 xl:h-10 lg-xl:w-7 lg-xl:h-7 text-[#D4AF37] " strokeWidth={2} />,
      title: "Secure Platform",
      description: "RERA certified projects",
    },
    {
      icon: <Building2 className="w-8 h-8 xl:w-10 xl:h-10 lg-xl:w-7 lg-xl:h-7 text-[#D4AF37]" strokeWidth={2} />,
      title: "Premium Projects",
      description: "Top tier developers",
    },
    {
      icon: <Users className="w-8 h-8 xl:w-10 xl:h-10 lg-xl:w-7 lg-xl:h-7 text-[#D4AF37]" strokeWidth={2} />,
      title: "5,000+ Investors",
      description: "Join our community",
    },
  ];

  // Stats data
  const stats = [
    { value: "₹4,200Cr+", label: "Projects Value" },
    { value: "150+", label: "Active Projects" },
    { value: "98%", label: "Success Rate" },
  ];

  // Benefits data
  const benefits = [
    {
      bgColor: "bg-[#FFF9E6]",
      borderColor: "border-[#F5E6C8]",
      iconBgColor: "bg-[#C69A31]",
      title: "Access Early Bird Offers",
      description: "Get exclusive discounts up to 20% on pre-launch properties",
    },
    {
      bgColor: "bg-[#E8F5E9]",
      borderColor: "border-[#C8E6C9]",
      iconBgColor: "bg-[#2E7D32]",
      title: "Guaranteed Returns",
      description: "Investment plans with assured returns of 15-30%",
    },
    {
      bgColor: "bg-[#E3F2FD]",
      borderColor: "border-[#BBDEFB]",
      iconBgColor: "bg-[#1976D2]",
      title: "Partnership Opportunities",
      description: "Co-invest with leading developers on premium projects",
    },
  ];

  return (
    <div className="min-h-screen w-full bg-[#15225B] relative overflow-hidden font-inter">
      {/* Background Image - Wave Pattern */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/images/Landingscreen.svg"
          alt=""
          className="w-full h-full object-cover opacity-30"
        />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col lg:flex-row max-w-[1920px] mx-auto">
        {/* LEFT SIDE - Content */}
        <div className="w-full lg:w-[55%] flex flex-col px-6 md:px-12 lg:px-16 lg-xl:px-24 xl:px-32 2xl:px-40 py-8 md:py-12 lg:py-16">
          <div className="mb-12 md:mb-16 lg:mb-20 xl:mb-24">
            <img
              src="/assets/images/dashboardLogo.svg"
              alt="OfferTub"
              className="h-16 md:h-20 lg:h-20 xl:h-24 w-auto"
            />
          </div>

          {/* Main Content */}
          <div className="max-w-full lg:max-w-[811px] lg-xl:max-w-[550px]  flex flex-col justify-center">
            <div className="mb-8 lg:mb-10 lg-xl:mb-7 xl:mb-12 lg-xl:mt-12">
              <h1 className="text-white text-2xl md:text-3xl lg-xl:text-[24px] xl:text-[32px] font-bold mb-4 lg:mb-6 lg-xl:mb-3 leading-[1.15]">
                Invest in Premium Real Estate with{" "}
                <span className="text-[#C69A31]">Confidence</span>
              </h1>

              <p className="text-[#FFFFFFB2] text-base md:text-lg lg-xl:text-[18px] xl:text-[21.6px] leading-[1.7]">
                Join India's most trusted real estate investment platform.
                <br className="hidden md:block" />
                Access exclusive property deals, guaranteed returns, and
                <br className="hidden md:block" />
                partnership opportunities with leading developers.
              </p>
            </div>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-2 gap-3 md:gap-4 xl:gap-5 mb-8 lg:mb-10 xl:mb-12">
              {features.map((feature, index) => (
                <FeatureCard
                  key={index}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              ))}
            </div>

            {/* Stats Section */}
            <div className="flex items-start gap-8 md:gap-12 lg:gap-16 lg-xl:gap-28 xl:gap-24 mb-8 lg:mb-10 px-2 md:px-4 lg-xl:px-2 lg:px-6 xl:px-8">
              {stats.map((stat, index) => (
                <StatItem key={index} value={stat.value} label={stat.label} />
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - Registration Form */}
        <div className="w-full lg:w-[45%] flex items-center flex-col justify-center px-6 md:px-8 lg:px-10 xl:px-12 py-8 lg:pt-20">
          <div className="bg-white rounded-2xl lg:rounded-[2rem] shadow-2xl p-6 md:p-7 xl:p-8 w-full max-w-[600px] lg-xl:max-w-[500px]">
            <div className="text-center mb-6 xl:mb-8 lg-xl:mb-6">
              <h2 className="text-[#000A35] text-2xl md:text-3xl lg:text-[2rem] lg-xl:text-[1.8rem] xl:text-[2.2rem] font-bold mb-2">
                Start Your Journey
              </h2>
              <p className="text-[#656565] text-sm md:text-base lg:text-[0.95rem] lg-xl:text-[0.8rem] ">
                Create your investor account to access exclusive opportunities
              </p>
            </div>

            {/* Benefits List */}
            <div className="space-y-3 lg-xl:space-y-2 xl:space-y-4 mb-6 xl:mb-8 lg-xl:mb-6">
              {benefits.map((benefit, index) => (
                <BenefitCard
                  key={index}
                  bgColor={benefit.bgColor}
                  borderColor={benefit.borderColor}
                  iconBgColor={benefit.iconBgColor}
                  title={benefit.title}
                  description={benefit.description}
                />
              ))}
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 xl:space-y-3 mb-5 xl:mb-6">
              <div>
              <a href="/investor-registration">
                <ActionButton variant="investor">
                  Register as Investor
                </ActionButton>
              </a>
              </div>
              <div>
              <a href="/builder-registration">
              <ActionButton variant="builder">
                Register as Builder
              </ActionButton>
              </a>
              </div>
            </div>

            {/* Footer */}
            <div className="text-center space-y-3">
              <div className="flex items-center justify-center border-t gap-1 text-[0.7rem] xl:text-xs text-[#656565] pt-4 xl:pt-5">
                <Shield className="w-3 h-3" />
                <span>Secure registration process • KYC verified platform</span>
              </div>
            </div>
          </div>

          <p className="text-xs md:text-sm text-white mt-3 xl:mt-4 font-onset">
            Need help?{" "}
            <button onClick={() => setIsContactFormOpen(true)}>
               <a
              href="#"
              className="text-[#C69A31] font-medium hover:underline"
            >
              Contact our team
            </a>
            </button>
          </p>
        </div>
      </div>
      <ContactForm
        isOpen={isContactFormOpen}
        onClose={() => setIsContactFormOpen(false)}
      />
    </div>
  );
}