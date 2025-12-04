import React from "react";
import { TrendingUp, Shield, Building2, Users, ArrowRight } from "lucide-react";

// Reusable Feature Card Component
interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <div className="bg-[#FFFFFF26] border border-[#4A5A73] rounded-2xl p-6 ">
    <div className="mb-5">{icon}</div>
    <h3 className="text-white font-semibold text-[1.15rem] mb-2">{title}</h3>
    <p className="text-[#FFFFFF99] text-[0.95rem]">{description}</p>
  </div>
);

// Reusable Stat Item Component
interface StatItemProps {
  value: string;
  label: string;
}

const StatItem: React.FC<StatItemProps> = ({ value, label }) => (
  <div>
    <div className="text-[#C69A31] text-[38.4px] font-bold mb-2 leading-none">
      {value}
    </div>
    <div className="text-[#FFFFFF99] text-[14.4px]">{label}</div>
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
  <div className={`${bgColor} border ${borderColor} rounded-xl p-4`}>
    <div className="flex items-start gap-3">
      <div
        className={`w-7 h-7 rounded-full ${iconBgColor} flex items-center justify-center flex-shrink-0 mt-0.5`}
      >
        <ArrowRight className="w-4 h-4 text-white" strokeWidth={2} />
      </div>
      <div className="flex-1">
        <h3 className="font-semibold text-[#000A35] text-[0.85rem] mb-1">
          {title}
        </h3>
        <p className="text-[0.75rem] text-[#656565] leading-relaxed">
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
      className={`w-full ${styles[variant]} text-white py-4 rounded-xl font-semibold text-base transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg`}
    >
      {children}
      <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
    </button>
  );
};

export default function SignupPage() {
  // Feature cards data
  const features = [
    {
      icon: <TrendingUp className="w-10 h-10 text-[#D4AF37]" strokeWidth={2} />,
      title: "High Returns",
      description: "Average ROI of 25%+",
    },
    {
      icon: <Shield className="w-10 h-10 text-[#D4AF37]" strokeWidth={2} />,
      title: "Secure Platform",
      description: "RERA certified projects",
    },
    {
      icon: <Building2 className="w-10 h-10 text-[#D4AF37]" strokeWidth={2} />,
      title: "Premium Projects",
      description: "Top tier developers",
    },
    {
      icon: <Users className="w-10 h-10 text-[#D4AF37]" strokeWidth={2} />,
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
    <div className="min-h-screen w-full bg-[#000A35] relative overflow-hidden font-inter">
      {/* Background Image - Wave Pattern */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/images/Landingscreen.svg"
          alt=""
          className="w-full h-full object-cover opacity-30 "
        />
      </div>

     
      <div className="relative z-10 min-h-screen flex max-w-[1920px] mx-auto">
        {/* LEFT SIDE - Content */}
        <div className="w-[55%] flex flex-col px-40 py-16">
         <div className="mb-24">
            <img
              src="/assets/images/dashboardLogo.svg"
              alt="OfferTub"
              className="h-24 w-auto"
            />
          </div>

          {/* Main Content */}
          <div className="max-w-[811px] flex-1 flex flex-col justify-center">
           <div className="mb-12">
              <h1 className="text-white text-[32px] font-bold mb-6 leading-[1.15]">
                Invest in Premium Real Estate with{" "}
                <span className="text-[#C69A31]">Confidence</span>
              </h1>

              <p className="text-[#FFFFFFB2] text-[21.6px] leading-[1.7]">
                Join India's most trusted real estate investment platform.<br />
                Access exclusive property deals, guaranteed returns, and<br />
                partnership opportunities with leading developers.
              </p>
            </div>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-2 gap-5 mb-12">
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
            <div className="flex items-start gap-20 mb-10 px-8">
              {stats.map((stat, index) => (
                <StatItem key={index} value={stat.value} label={stat.label} />
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - Registration Form */}
        <div className="w-[45%] flex items-center flex-col justify-center px-12 pt-20">
          <div className="bg-white rounded-[2rem] shadow-2xl p-8 w-full max-w-[600px]">
            <div className="text-center mb-8">
              <h2 className="text-[#000A35] text-[2.2rem] font-bold mb-2">
                Start Your Journey
              </h2>
              <p className="text-[#656565] text-[0.95rem]">
                Create your investor account to access exclusive opportunities
              </p>
            </div>

            {/* Benefits List */}
            <div className="space-y-4 mb-8">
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
            <div className="space-y-3 mb-6">
              <ActionButton variant="investor">
                Register as Investor
              </ActionButton>
              <ActionButton variant="builder">
                Register as Builder
              </ActionButton>
            </div>

            {/* Footer */}
            <div className="text-center space-y-3">
              <div className="flex items-center justify-center border-t gap-1 text-xs text-[#656565] pt-5">
                <Shield className="w-3 h-3" />
                <span>Secure registration process • KYC verified platform</span>
              </div>
            </div>
          </div>

          <p className="text-sm text-white mt-4 font-onset">
            Need help?{" "}
            <a
              href="#"
              className="text-[#C69A31] font-medium hover:underline"
            >
              Contact our team
            </a>
          </p>
        </div>
      </div>
</div>
  );
}