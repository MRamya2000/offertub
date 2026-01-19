/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { TrendingUp, Shield, Building2, Users, ArrowRight, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ContactForm from "../ContactForm";
import ForgotPassword from "./ForgotPassword";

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

// Reusable Button Component
interface ActionButtonProps {
  variant: "primary" | "secondary";
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}

const ActionButton: React.FC<ActionButtonProps> = ({ variant, children, onClick, type = "button", disabled = false }) => {
  const styles = {
    primary: "bg-[#C69A31] hover:bg-[#C5A028]",
    secondary: "bg-white border-2 border-[#C69A31] text-[#C69A31] hover:bg-[#FFF9E6]",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`w-full ${styles[variant]} ${variant === "primary" ? "text-white" : ""} py-3 xl:py-4 lg-xl:py-3 rounded-xl font-semibold text-sm xl:text-base lg-xl:text-sm transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      {children}
      <ArrowRight className="w-4 h-4 xl:w-5 xl:h-5 lg-xl:w-4 lg-xl:h-4" strokeWidth={2.5} />
    </button>
  );
};

interface LoginResponse {
  message: string;
  access_token: string;
  refresh_token: string;
  token_type: string;
  current_state: string;
  next_state: string | null;
  is_onboarding_complete: boolean;
  navigation: {
    route: string;
    tab: string | null;
    status: string | null;
    circle: string;
  };
}

export default function LoginPage() {
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);
  const [isForgotOpen, setIsForgotOpen] = useState(false);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.email.trim()) {
      setError("Email is required");
      return;
    }
    if (!formData.password.trim()) {
      setError("Password is required");
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      console.log("Attempting login with:", { email: formData.email });

      const response = await fetch("http://offertub-backend.caterhealth.in/api/investor/login/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data: LoginResponse = await response.json();

      if (!response.ok) {
        // Handle error response
        throw new Error(data.message || "Invalid email or password");
      }

      console.log("Login successful:", data);

      // Store tokens in localStorage
      localStorage.setItem("access_token", data.access_token);
      localStorage.setItem("refresh_token", data.refresh_token);
      localStorage.setItem("token_type", data.token_type);
      
      // Store onboarding and navigation information
      localStorage.setItem("current_state", data.current_state);
      localStorage.setItem("is_onboarding_complete", String(data.is_onboarding_complete));
      localStorage.setItem("navigation", JSON.stringify(data.navigation));
      
      // If remember me is checked, store email
      if (rememberMe) {
        localStorage.setItem("remembered_email", formData.email);
      } else {
        localStorage.removeItem("remembered_email");
      }

      // Show success state
      setSuccess(true);

      // Show success alert
      alert("Login successful!");

      // Navigate based on the API response
       // Navigate based on the API response
setTimeout(() => {
  if (data.is_onboarding_complete) {
    // If onboarding is complete, go to dashboard
    navigate(data.navigation.route);
  } else {
    // If onboarding is not complete, go to investor registration with the specific tab
    const tab = data.navigation.tab || "validation";
    navigate(`/investor-registration?tab=${tab}`);
  }
}, 1000);

    } catch (err: any) {
      console.error("Login error:", err);
      const errorMessage = err.message || "Invalid email or password. Please try again.";
      setError(errorMessage);
      alert(`Login Failed:\n\n${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  // Load remembered email on component mount
  React.useEffect(() => {
    const rememberedEmail = localStorage.getItem("remembered_email");
    if (rememberedEmail) {
      setFormData((prev) => ({ ...prev, email: rememberedEmail }));
      setRememberMe(true);
    }
  }, []);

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
          <div className="max-w-full lg:max-w-[811px] lg-xl:max-w-[550px] flex flex-col justify-center">
            <div className="mb-8 lg:mb-10 lg-xl:mb-7 xl:mb-12 lg-xl:mt-12">
              <h1 className="text-white text-2xl md:text-3xl lg-xl:text-[24px] xl:text-[32px] font-bold mb-4 lg:mb-6 lg-xl:mb-3 leading-[1.15]">
                Welcome Back to{" "}
                <span className="text-[#C69A31]">OfferTub</span>
              </h1>

              <p className="text-[#FFFFFFB2] text-base md:text-lg lg-xl:text-[18px] xl:text-[21.6px] leading-[1.7]">
                Access your investment dashboard and manage your
                <br className="hidden md:block" />
                real estate portfolio. Track performance, explore new
                <br className="hidden md:block" />
                opportunities, and stay updated on your investments.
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

        {/* RIGHT SIDE - Login Form */}
        <div className="w-full lg:w-[45%] flex items-center flex-col justify-center px-6 md:px-8 lg:px-10 xl:px-12 py-8 lg:pt-20">
          <div className="bg-white rounded-2xl lg:rounded-[2rem] shadow-2xl p-6 md:p-7 xl:p-8 w-full max-w-[600px] lg-xl:max-w-[500px]">
            <div className="text-center mb-6 xl:mb-8 lg-xl:mb-6">
              <h2 className="text-[#000A35] text-2xl md:text-3xl lg:text-[2rem] lg-xl:text-[1.8rem] xl:text-[2.2rem] font-bold mb-2">
                Sign In to Continue
              </h2>
              <p className="text-[#656565] text-sm md:text-base lg:text-[0.95rem] lg-xl:text-[0.8rem]">
                Enter your credentials to access your account
              </p>
            </div>

            {/* Success Message */}
            {success && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
                <p className="text-green-800 text-sm font-medium">✓ Login successful! Redirecting...</p>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
                <p className="text-red-800 text-sm font-medium">✗ {error}</p>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5 mb-6">
              {/* Email Field */}
              <div>
                <label className="text-[#000A35] text-sm font-semibold mb-2 block flex items-center gap-2">
                  <Mail width={18} height={18} color="#C69A31" />
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your.email@example.com"
                  className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 xl:py-4 text-sm focus:outline-none focus:border-[#C69A31] focus:ring-2 focus:ring-[#C69A31]/20"
                  required
                  disabled={isLoading}
                />
              </div>

              {/* Password Field */}
              <div>
                <label className="text-[#000A35] text-sm font-semibold mb-2 block flex items-center gap-2">
                  <Lock width={18} height={18} color="#C69A31" />
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="Enter your password"
                    className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 xl:py-4 text-sm pr-12 focus:outline-none focus:border-[#C69A31] focus:ring-2 focus:ring-[#C69A31]/20"
                    required
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    disabled={isLoading}
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-[#C69A31] border-gray-300 rounded focus:ring-[#C69A31]"
                    disabled={isLoading}
                  />
                  <span className="text-sm text-[#656565]">Remember me</span>
                </label>
                <button
                  type="button"
                  onClick={() => setIsForgotOpen(true)}
                  className="text-sm text-[#C69A31] font-medium hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              {/* Submit Button */}
              <ActionButton variant="primary" type="submit" disabled={isLoading}>
                {isLoading ? "Signing In..." : "Sign In"}
              </ActionButton>
            </form>

            {/* Divider */}
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-[#656565]">or</span>
              </div>
            </div>

            {/* Sign Up Link */}
            <a href="/signup">
              <ActionButton variant="secondary">
                Create New Account
              </ActionButton>
            </a>

            {/* Footer */}
            <div className="text-center space-y-3 mt-6">
              <div className="flex items-center justify-center gap-1 text-[0.7rem] xl:text-xs text-[#656565] pt-4 xl:pt-5 border-t">
                <Shield className="w-3 h-3" />
                <span>Secure login • End-to-end encrypted</span>
              </div>
            </div>
          </div>

          <p className="text-xs md:text-sm text-white mt-3 xl:mt-4 font-onset">
            Need help?{" "}
            <button
              onClick={() => setIsContactFormOpen(true)}
              className="text-[#C69A31] font-medium hover:underline"
            >
              Contact our team
            </button>
          </p>
        </div>
      </div>
      <ContactForm
        isOpen={isContactFormOpen}
        onClose={() => setIsContactFormOpen(false)}
      />
      <ForgotPassword
        isOpen={isForgotOpen}
        onClose={() => setIsForgotOpen(false)}
      />
    </div>
  );
}