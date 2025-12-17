import React, { useState } from "react";
import { Briefcase, DollarSign, TrendingUp, Target, Landmark, UserPlus, ChevronDown, ChevronUp, PenTool, Save, ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ProfileFormData {
  professional_background: string;
  annual_income_range: string;
  primary_source_of_wealth: string;
  investment_experience_years: number;
  investment_experience_asset_classes: string;
  preferred_investment_types: string[];
  geographic_investment_interest: string;
  investment_horizon: string;
  risk_appetite: string;
  bank_name: string;
  account_number: string;
  ifsc_code: string;
  account_type: string;
  contact_name: string;
  relationship: string;
  contact_number: string;
  digital_signature: string;
  declaration_consent: boolean;
}

export default function ProfileForm() {
  const navigate = useNavigate();

  const [expandedSections, setExpandedSections] = useState({
    professional: true,
    investment: false,
    banking: false,
    alternate: false,
  });

  const [formData, setFormData] = useState<ProfileFormData>({
    professional_background: "",
    annual_income_range: "",
    primary_source_of_wealth: "",
    investment_experience_years: 0,
    investment_experience_asset_classes: "",
    preferred_investment_types: [],
    geographic_investment_interest: "",
    investment_horizon: "",
    risk_appetite: "",
    bank_name: "",
    account_number: "",
    ifsc_code: "",
    account_type: "",
    contact_name: "",
    relationship: "",
    contact_number: "",
    digital_signature: "",
    declaration_consent: false,
  });

  const [signature, setSignature] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;

    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({
        ...prev,
        [name]: checked,
      }));
    } else if (name === "investment_experience_years") {
      setFormData((prev) => ({
        ...prev,
        [name]: parseInt(value) || 0,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleCheckboxChange = (type: string) => {
    setFormData((prev) => {
      const currentTypes = prev.preferred_investment_types;
      const updatedTypes = currentTypes.includes(type)
        ? currentTypes.filter((t) => t !== type)
        : [...currentTypes, type];
      return {
        ...prev,
        preferred_investment_types: updatedTypes,
      };
    });
  };

  const handleSignatureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        alert("Please upload a valid image file");
        return;
      }

      // Validate file size (max 1MB)
      if (file.size > 1 * 1024 * 1024) {
        alert("File size must be less than 1MB");
        return;
      }

      setSignature(file);

      // Convert to base64
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setFormData((prev) => ({
          ...prev,
          digital_signature: base64String,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    // Professional Details
    if (!formData.professional_background.trim()) {
      return "Professional background is required";
    }
    if (!formData.annual_income_range) {
      return "Annual income range is required";
    }
    if (!formData.primary_source_of_wealth) {
      return "Primary source of wealth is required";
    }

    // Investment Preferences
    if (!formData.investment_horizon) {
      return "Investment horizon is required";
    }
    if (!formData.risk_appetite) {
      return "Risk appetite is required";
    }
    if (formData.preferred_investment_types.length === 0) {
      return "Please select at least one preferred investment type";
    }

    // Banking Details
    if (!formData.bank_name.trim()) {
      return "Bank name is required";
    }
    if (!formData.account_number.trim()) {
      return "Account number is required";
    }
    if (!formData.ifsc_code.trim()) {
      return "IFSC code is required";
    }
    if (!formData.account_type) {
      return "Account type is required";
    }

    // Digital Signature
    if (!formData.digital_signature) {
      return "Digital signature is required";
    }

    // Declaration
    if (!formData.declaration_consent) {
      return "You must agree to the terms and conditions";
    }

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      alert(validationError);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Get access token from localStorage
      const accessToken = localStorage.getItem("access_token");
      if (!accessToken) {
        throw new Error("No authentication token found. Please login again.");
      }

      // Prepare request body - convert array to comma-separated string
      const requestBody = {
        ...formData,
        preferred_investment_types: formData.preferred_investment_types.join(", "),
      };

      console.log("Submitting profile data:", requestBody);

      // First, try to check if profile exists
      let profileExists = false;
      try {
        const checkResponse = await fetch("http://127.0.0.1:8000/api/investor/profile/get/", {
          method: "GET",
          headers: {
            "Authorization": `Bearer ${accessToken}`,
          },
        });
        
        if (checkResponse.ok) {
          profileExists = true;
          console.log("Existing profile found, will update");
        }
      } catch (err) {
        // Profile doesn't exist, we'll create it
        console.log("No existing profile found, will create new");
      }

      // Use PUT if profile exists, POST if it doesn't
      const method = profileExists ? "PUT" : "POST";
      const endpoint = profileExists 
        ? "http://127.0.0.1:8000/api/investor/profile/update/" 
        : "http://127.0.0.1:8000/api/investor/profile/create/";

      console.log(`Using ${method} method on ${endpoint}`);

      const response = await fetch(endpoint, {
        method: method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(requestBody),
      });

      const data = await response.json();

      if (!response.ok) {
        console.error("Profile submission error:", data);

        if (data.errors) {
          const errorMessages = Object.entries(data.errors)
            .map(([field, errors]: [string, any]) => {
              if (Array.isArray(errors)) {
                return `${field}: ${errors.join(", ")}`;
              }
              return `${field}: ${errors}`;
            })
            .join("\n");
          throw new Error(errorMessages);
        }

        if (data.detail) {
          throw new Error(data.detail);
        }

        throw new Error(`Profile ${profileExists ? 'update' : 'creation'} failed`);
      }

      console.log(`Profile ${profileExists ? 'updated' : 'created'} successfully:`, data);
      setSuccess(true);
      alert(`Profile ${profileExists ? 'updated' : 'created'} successfully!`);

      // Clear draft after successful submission
      localStorage.removeItem("investor_profile_draft");

      // Redirect to circle allocation or dashboard after brief delay
      setTimeout(() => {
        navigate("/investor-registration?tab=circle");
      }, 1500);

    } catch (err: any) {
      console.error("Profile submission error:", err);
      const errorMessage = err.message || "An error occurred while saving profile";
      setError(errorMessage);
      alert(`Profile Save Failed:\n\n${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveDraft = () => {
    localStorage.setItem("investor_profile_draft", JSON.stringify(formData));
    alert("Draft saved successfully!");
  };

  const handleBack = () => {
    navigate("/investor-registration?tab=validation");
  };

  // Load draft on component mount
  React.useEffect(() => {
    const draft = localStorage.getItem("investor_profile_draft");
    if (draft) {
      try {
        const parsedDraft = JSON.parse(draft);
        setFormData(parsedDraft);
      } catch (e) {
        console.error("Failed to load draft:", e);
      }
    }
  }, []);

  return (
    <div className="bg-white shadow-lg rounded-2xl mt-8 p-10">
      {/* Heading */}
      <h2 className="text-3xl lg-xl:text-2xl text-[#000A35] font-semibold mb-2">Complete Investment Profile</h2>
      <p className="text-gray-500 text-md mb-8">
        Help us understand your investment goals and preferences
      </p>

      {/* Success Message */}
      {success && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
          <p className="text-green-800 font-medium">✓ Profile saved successfully! Redirecting...</p>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
          <p className="text-red-800 font-medium">✗ {error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Professional Details Section */}
        <div className="mb-6">
          <button
            type="button"
            onClick={() => toggleSection("professional")}
            className="w-full bg-[#FFF9E8] border border-[#F7E7C1] rounded-xl p-5 flex items-center justify-between hover:bg-[#FFF5D6] transition-colors"
          >
            <div className="flex items-center gap-3">
              <Briefcase className="w-5 h-5 text-[#B8922E]" />
              <span className="font-semibold text-xl text-[#000A35]">Professional Details</span>
            </div>
            {expandedSections.professional ? (
              <ChevronUp className="w-5 h-5 text-[#B8922E]" />
            ) : (
              <ChevronDown className="w-5 h-5 text-[#B8922E]" />
            )}
          </button>

          {expandedSections.professional && (
            <div className="border border-gray-200 rounded-xl p-6 mt-2">
              <div className="space-y-6">
                {/* Professional Background */}
                <div>
                  <label className="text-lg font-semibold mb-2 block flex items-center gap-2 text-[#000A35]">
                    <Briefcase width={20} height={20} color="#B8922E" />
                    Professional Background/Business Occupation *
                  </label>
                  <select
                    name="professional_background"
                    value={formData.professional_background}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-4 text-md text-gray-700 focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]"
                    required
                  >
                    <option value="">Select Profession</option>
                    <option value="Entrepreneur">Entrepreneur</option>
                    <option value="Software Engineer">Software Engineer</option>
                    <option value="Lawyer">Lawyer</option>
                    <option value="Consultant">Consultant</option>
                    <option value="Engineer">Engineer</option>
                    <option value="Doctor">Doctor</option>
                    <option value="Businessman">Businessman</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Annual Income Range */}
                <div>
                  <label className="text-lg font-semibold mb-2 block flex items-center gap-2 text-[#000A35]">
                    <DollarSign width={20} height={20} color="#B8922E" />
                    Annual Income Range *
                  </label>
                  <select
                    name="annual_income_range"
                    value={formData.annual_income_range}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-4 text-md text-gray-700 focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]"
                    required
                  >
                    <option value="">Select income range</option>
                    <option value="Below 5 LPA">Below ₹5 Lakhs</option>
                    <option value="5-10 LPA">₹5-10 Lakhs</option>
                    <option value="10-15 LPA">₹10-15 Lakhs</option>
                    <option value="15-25 LPA">₹15-25 Lakhs</option>
                    <option value="25-50 LPA">₹25-50 Lakhs</option>
                    <option value="50 Lakhs - 1 Crore">₹50 Lakhs - ₹1 Crore</option>
                    <option value="1 Crore - 5 Crores">₹1 Crore - ₹5 Crores</option>
                    <option value="5 Crores - 10 Crores">₹5 Crores - ₹10 Crores</option>
                    <option value="10 Crores+">₹10 Crores+</option>
                  </select>
                </div>

                {/* Primary Source of Wealth */}
                <div>
                  <label className="text-lg font-semibold mb-2 block flex items-center gap-2 text-[#000A35]">
                    <TrendingUp width={20} height={20} color="#B8922E" />
                    Primary Source of Wealth *
                  </label>
                  <select
                    name="primary_source_of_wealth"
                    value={formData.primary_source_of_wealth}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-4 text-md text-gray-700 focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]"
                    required
                  >
                    <option value="">Select source of wealth</option>
                    <option value="Job">Job/Salary</option>
                    <option value="Business Income">Business Income</option>
                    <option value="Investment Returns">Investment Returns</option>
                    <option value="Inheritance">Inheritance</option>
                    <option value="Real Estate">Real Estate</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Investment Experience Years */}
                <div>
                  <label className="text-lg font-semibold mb-2 block flex items-center gap-2 text-[#000A35]">
                    <TrendingUp width={20} height={20} color="#B8922E" />
                    Investment Experience (Years)
                  </label>
                  <input
                    type="number"
                    name="investment_experience_years"
                    value={formData.investment_experience_years}
                    onChange={handleInputChange}
                    min="0"
                    placeholder="Enter years of experience"
                    className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-4 text-md focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]"
                  />
                </div>

                {/* Investment Experience Asset Classes */}
                <div>
                  <label className="text-lg font-semibold mb-2 block flex items-center gap-2 text-[#000A35]">
                    <TrendingUp width={20} height={20} color="#B8922E" />
                    Investment Experience Asset Classes
                  </label>
                  <input
                    type="text"
                    name="investment_experience_asset_classes"
                    value={formData.investment_experience_asset_classes}
                    onChange={handleInputChange}
                    placeholder="e.g., Equity, Mutual Funds, Real Estate"
                    className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-4 text-md focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Investment Preferences Section */}
        <div className="mb-6">
          <button
            type="button"
            onClick={() => toggleSection("investment")}
            className="w-full bg-[#FFF9E8] border border-[#F7E7C1] rounded-xl p-5 flex items-center justify-between hover:bg-[#FFF5D6] transition-colors"
          >
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-[#B8922E]" />
              <span className="font-semibold text-xl text-[#000A35]">Investment Preferences</span>
            </div>
            {expandedSections.investment ? (
              <ChevronUp className="w-5 h-5 text-[#B8922E]" />
            ) : (
              <ChevronDown className="w-5 h-5 text-[#B8922E]" />
            )}
          </button>

          {expandedSections.investment && (
            <div className="border border-gray-200 rounded-xl p-6 mt-2">
              <div className="space-y-6">
                {/* Investment Horizon */}
                <div>
                  <label className="text-md font-semibold mb-2 block flex items-center gap-2 text-[#000A35]">
                    <Target width={20} height={20} color="#B8922E" />
                    Investment Horizon *
                  </label>
                  <select
                    name="investment_horizon"
                    value={formData.investment_horizon}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-4 text-md text-gray-700 focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]"
                    required
                  >
                    <option value="">Select investment horizon</option>
                    <option value="short_term">Short-term (1-3 years)</option>
                    <option value="medium_term">Medium-term (3-5 years)</option>
                    <option value="long_term">Long-term (5+ years)</option>
                  </select>
                </div>

                {/* Risk Appetite */}
                <div>
                  <label className="text-md font-semibold mb-2 block flex items-center gap-2 text-[#000A35]">
                    <TrendingUp width={20} height={20} color="#B8922E" />
                    Risk Appetite *
                  </label>
                  <select
                    name="risk_appetite"
                    value={formData.risk_appetite}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-4 text-md text-gray-700 focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]"
                    required
                  >
                    <option value="">Select risk appetite</option>
                    <option value="low">Conservative</option>
                    <option value="moderate">Moderate</option>
                    <option value="aggressive">Aggressive</option>
                  </select>
                </div>

                {/* Preferred Investment Types */}
                <div>
                  <label className="text-md font-semibold mb-2 block flex items-center gap-2 text-[#000A35]">
                    <Target width={20} height={20} color="#B8922E" />
                    Preferred Investment Types *
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { value: "private equity", label: "Private Equity" },
                      { value: "startups", label: "Startups" },
                      { value: "real_estate", label: "Real Estate" },
                      { value: "bonds", label: "Bonds" },
                      { value: "mutual_funds", label: "Mutual Funds" },
                      { value: "alternative assets", label: "Alternative Assets" },
                    ].map((type) => (
                      <label key={type.value} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.preferred_investment_types.includes(type.value)}
                          onChange={() => handleCheckboxChange(type.value)}
                          className="w-4 h-4 text-[#5B67CA] border-gray-300 rounded focus:ring-[#5B67CA]"
                        />
                        <span className="text-sm text-gray-700">{type.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Geographic Investment Interest */}
                <div>
                  <label className="text-md font-semibold mb-2 block flex items-center gap-2 text-[#000A35]">
                    <Target width={20} height={20} color="#B8922E" />
                    Geographic Investment Interest
                  </label>
                  <select
                    name="geographic_investment_interest"
                    value={formData.geographic_investment_interest}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-4 text-md text-gray-700 focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]"
                  >
                    <option value="">Select geographic interest</option>
                    <option value="pan_india">Pan India</option>
                    <option value="hyderabad">Hyderabad</option>
                    <option value="bangalore">Bangalore</option>
                    <option value="mumbai">Mumbai</option>
                    <option value="delhi_ncr">Delhi NCR</option>
                    <option value="chennai">Chennai</option>
                    <option value="pune">Pune</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Banking Details Section */}
        <div className="mb-6">
          <button
            type="button"
            onClick={() => toggleSection("banking")}
            className="w-full bg-[#FFF9E8] border border-[#F7E7C1] rounded-xl p-5 flex items-center justify-between hover:bg-[#FFF5D6] transition-colors"
          >
            <div className="flex items-center gap-3">
              <Landmark className="w-5 h-5 text-[#B8922E]" />
              <span className="font-semibold text-xl text-[#000A35]">Banking Details</span>
            </div>
            {expandedSections.banking ? (
              <ChevronUp className="w-5 h-5 text-[#B8922E]" />
            ) : (
              <ChevronDown className="w-5 h-5 text-[#B8922E]" />
            )}
          </button>

          {expandedSections.banking && (
            <div className="border border-gray-200 rounded-xl p-6 mt-2">
              <div className="space-y-6">
                {/* Bank Name */}
                <div>
                  <label className="text-md font-semibold mb-2 block flex items-center gap-2 text-[#000A35]">
                    <Landmark width={20} height={20} color="#B8922E" />
                    Bank Name *
                  </label>
                  <input
                    type="text"
                    name="bank_name"
                    value={formData.bank_name}
                    onChange={handleInputChange}
                    placeholder="Enter bank name"
                    className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-4 text-md focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]"
                    required
                  />
                </div>

                {/* Account Number */}
                <div>
                  <label className="text-md font-semibold mb-2 block flex items-center gap-2 text-[#000A35]">
                    <Landmark width={20} height={20} color="#B8922E" />
                    Account Number *
                  </label>
                  <input
                    type="text"
                    name="account_number"
                    value={formData.account_number}
                    onChange={handleInputChange}
                    placeholder="Enter account number"
                    className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-4 text-md focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]"
                    required
                  />
                </div>

                {/* IFSC Code */}
                <div>
                  <label className="text-md font-semibold mb-2 block flex items-center gap-2 text-[#000A35]">
                    <Landmark width={20} height={20} color="#B8922E" />
                    IFSC Code *
                  </label>
                  <input
                    type="text"
                    name="ifsc_code"
                    value={formData.ifsc_code}
                    onChange={handleInputChange}
                    placeholder="Enter IFSC code"
                    maxLength={11}
                    className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-4 text-md focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]"
                    required
                  />
                </div>

                {/* Account Type */}
                <div>
                  <label className="text-md font-semibold mb-2 block flex items-center gap-2 text-[#000A35]">
                    <Landmark width={20} height={20} color="#B8922E" />
                    Account Type *
                  </label>
                  <select
                    name="account_type"
                    value={formData.account_type}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-4 text-md text-gray-700 focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]"
                    required
                  >
                    <option value="">Select account type</option>
                    <option value="Savings">Savings</option>
                    <option value="Current">Current</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Alternate Contact Section */}
        <div className="mb-6">
          <button
            type="button"
            onClick={() => toggleSection("alternate")}
            className="w-full bg-[#FFF9E8] border border-[#F7E7C1] rounded-xl p-5 flex items-center justify-between hover:bg-[#FFF5D6] transition-colors"
          >
            <div className="flex items-center gap-3 text-[#000A35]">
              <UserPlus className="w-5 h-5 text-[#B8922E]" />
              <span className="font-semibold text-xl">Alternate Contact (Optional)</span>
            </div>
            {expandedSections.alternate ? (
              <ChevronUp className="w-5 h-5 text-[#B8922E]" />
            ) : (
              <ChevronDown className="w-5 h-5 text-[#B8922E]" />
            )}
          </button>

          {expandedSections.alternate && (
            <div className="border border-gray-200 rounded-xl p-6 mt-2">
              <div className="space-y-6">
                {/* Alternate Contact Name */}
                <div>
                  <label className="text-md font-semibold mb-2 block flex items-center gap-2 text-[#000A35]">
                    <UserPlus width={20} height={20} color="#B8922E" />
                    Contact Name
                  </label>
                  <input
                    type="text"
                    name="contact_name"
                    value={formData.contact_name}
                    onChange={handleInputChange}
                    placeholder="Enter contact name"
                    className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-4 text-md focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]"
                  />
                </div>

                {/* Relationship */}
                <div>
                  <label className="text-md font-semibold mb-2 block flex items-center gap-2 text-[#000A35]">
                    <UserPlus width={20} height={20} color="#B8922E" />
                    Relationship
                  </label>
                  <input
                    type="text"
                    name="relationship"
                    value={formData.relationship}
                    onChange={handleInputChange}
                    placeholder="e.g., Spouse, Business Partner"
                    className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-4 text-md focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]"
                  />
                </div>

                {/* Contact Number */}
                <div>
                  <label className="text-md font-semibold mb-2 block flex items-center gap-2 text-[#000A35]">
                    <UserPlus width={20} height={20} color="#B8922E" />
                    Contact Number
                  </label>
                  <input
                    type="tel"
                    name="contact_number"
                    value={formData.contact_number}
                    onChange={handleInputChange}
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-4 text-md focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Digital Signature */}
        <div className="border border-gray-200 rounded-xl p-6 mb-8">
          <label className="text-lg font-semibold mb-4 block flex items-center gap-2 text-[#000A35]">
            <PenTool width={20} height={20} color="#B8922E" />
            Digital Signature *
          </label>
          <label
            htmlFor="signatureUpload"
            className="border-2 border-dashed border-gray-300 rounded-xl p-12 bg-white flex flex-col items-center text-center hover:border-[#B8922E] transition-colors cursor-pointer"
          >
            <input
              id="signatureUpload"
              type="file"
              accept="image/*"
              onChange={handleSignatureUpload}
              className="hidden"
              disabled={isLoading}
            />
            <PenTool width={48} height={48} color="#B8922E" className="mb-4" />
            {signature ? (
              <p className="text-md font-semibold text-[#B8922E] mb-1">
                ✓ {signature.name}
              </p>
            ) : (
              <>
                <p className="text-md font-semibold text-gray-700 mb-1 text-[#000A35]">
                  Upload Signature Image
                </p>
                <p className="text-xs text-gray-400">
                  PNG/JPG with transparent background (Max 1MB)
                </p>
              </>
            )}
          </label>
        </div>

        {/* Terms & Conditions */}
        <div className="bg-[#FFF9E8] border border-[#F7E7C1] rounded-xl p-5 mb-8">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="declaration_consent"
              checked={formData.declaration_consent}
              onChange={handleInputChange}
              className="w-5 h-5 text-[#5B67CA] border-gray-300 rounded focus:ring-[#5B67CA] mt-0.5 flex-shrink-0"
              disabled={isLoading}
            />
            <span className="text-md text-[#000A35]">
              I confirm that all information provided is accurate and complete. I agree to the{" "}
              <a href="#" className="text-[#B8922E] underline font-medium">
                Terms & Conditions
              </a>
              ,{" "}
              <a href="#" className="text-[#B8922E] underline font-medium">
                Privacy Policy
              </a>
              , and understand the{" "}
              <a href="#" className="text-[#B8922E] underline font-medium">
                Investment Risks
              </a>
              .
            </span>
          </label>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            type="button"
            onClick={handleBack}
            disabled={isLoading}
            className="px-8 py-3 bg-white border border-gray-300 text-[#000A35] rounded-xl text-md font-medium hover:bg-gray-50 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5" />
            Back
          </button>
          <button
            type="button"
            onClick={handleSaveDraft}
            disabled={isLoading}
            className="px-8 py-3 bg-white border border-[#C8A042] text-[#C8A042] rounded-xl text-md font-medium hover:bg-[#FFF9E8] transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-5 h-5" />
            Save Draft
          </button>
          <button
            type="submit"
            disabled={!formData.declaration_consent || isLoading}
            className={`flex-1 py-3 rounded-xl text-md font-medium transition-colors ${
              formData.declaration_consent && !isLoading
                ? "bg-[#C8A042] hover:bg-[#B8922E] text-white"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            {isLoading ? "Saving..." : "Save Profile"}
          </button>
        </div>
      </form>
    </div>
  );
}