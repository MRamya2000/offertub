import React, { useState } from "react";
import { Briefcase, DollarSign, TrendingUp, Target, Landmark, UserPlus, ChevronDown, ChevronUp, PenTool, Save, ChevronLeft } from "lucide-react";

export default function ProfileForm() {
  const [expandedSections, setExpandedSections] = useState({
    professional: true,
    investment: false,
    banking: false,
    alternate: false,
  });

  const [signature, setSignature] = useState<File | null>(null);
  const [agreed, setAgreed] = useState(false);

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleSignatureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSignature(file);
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl mt-8 p-10">
      {/* Heading */}
      <h2 className="text-3xl lg-xl:text-2xl text-[#000A35] font-semibold mb-2">Complete Investment Profile</h2>
      <p className="text-gray-500 text-md mb-8">
        Help us understand your investment goals and preferences
      </p>

      {/* Professional Details Section */}
      <div className="mb-6">
        <button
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
                <select className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-4 text-md text-gray-500 focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]">
                  <option>Select Profession</option>
                  <option>Entreprenear</option>
                  <option>Lawyer</option>
                  <option>Consultant</option>
                  <option>Engineer</option>
                  </select>
              </div>

              {/* Annual Income Range */}
              <div>
                <label className="text-lg font-semibold mb-2 block flex items-center gap-2 text-[#000A35]">
                  <DollarSign width={20} height={20} color="#B8922E" />
                  Annual Income Range *
                </label>
                <select className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-4 text-md text-gray-500 focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]">
                  <option>Select income range</option>
                  <option>₹50 Lakhs - ₹1 Crore</option>
                  <option>₹1 Crore - ₹5 Crores</option>
                  <option>₹5 Crores - ₹10 Crores</option>
                  <option>₹10 Crores+</option>
                </select>
              </div>

              {/* Primary Source of Wealth */}
              <div>
                <label className="text-lg font-semibold mb-2 block flex items-center gap-2 text-[#000A35]">
                  <TrendingUp width={20} height={20} color="#B8922E" />
                  Primary Source of Wealth *
                </label>
                <select className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-4 text-md text-gray-500 focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]">
                  <option>Select source of wealth</option>
                  <option>Business Income</option>
                  <option>Salary/Professional Income</option>
                  <option>Investment Returns</option>
                  <option>Inheritance</option>
                  <option>Real Estate</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Investment Preferences Section */}
      <div className="mb-6">
        <button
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
                <select className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-4 text-md text-gray-500 focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]">
                  <option>Select investment horizon</option>
                  <option>Short-term (1-3 years)</option>
                  <option>Medium-term (3-5 years)</option>
                  <option>Long-term (5+ years)</option>
                </select>
              </div>

              {/* Risk Appetite */}
              <div>
                <label className="text-md font-semibold mb-2 block flex items-center gap-2 text-[#000A35]">
                  <TrendingUp width={20} height={20} color="#B8922E" />
                  Risk Appetite *
                </label>
                <select className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-4 text-md text-gray-500 focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]">
                  <option>Select risk appetite</option>
                  <option>Conservative</option>
                  <option>Moderate</option>
                  <option>Aggressive</option>
                </select>
              </div>

              {/* Preferred Investment Types */}
              <div>
                <label className="text-md font-semibold mb-2 block flex items-center gap-2 text-[#000A35]">
                  <Target width={20} height={20} color="#B8922E" />
                  Preferred Investment Types *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {["Private Equity", "Startups", "Real Estate", "Bonds", "Mutual Funds", "Alternative Assets"].map((type) => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-[#5B67CA] border-gray-300 rounded focus:ring-[#5B67CA]"
                      />
                      <span className="text-sm text-gray-700">{type}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Banking Details Section */}
      <div className="mb-6">
        <button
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
                  placeholder="Enter bank name"
                  className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-4 text-md focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]"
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
                  placeholder="Enter account number"
                  className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-4 text-md focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]"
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
                  placeholder="Enter IFSC code"
                  className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-4 text-md focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]"
                />
              </div>

              {/* Account Type */}
              <div>
                <label className="text-md font-semibold mb-2 block flex items-center gap-2 text-[#000A35]">
                  <Landmark width={20} height={20} color="#B8922E" />
                  Account Type *
                </label>
                <select className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-4 text-md text-gray-500 focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]">
                  <option>Select account type</option>
                  <option>Savings</option>
                  <option>Current</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Alternate Contact Section */}
      <div className="mb-6">
        <button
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
                  placeholder="10-digit mobile number"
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
            accept=".png"
            onChange={handleSignatureUpload}
            className="hidden"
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
                PNG with transparent background (Max 1MB)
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
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="w-5 h-5 text-[#5B67CA] border-gray-300 rounded focus:ring-[#5B67CA] mt-0.5 flex-shrink-0"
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
        <button className="px-8 py-3 bg-white border border-gray-300 text-[#000A35] rounded-xl text-md font-medium hover:bg-gray-50 transition-colors flex items-center gap-2">
          <ChevronLeft className="w-5 h-5" />
          Back
        </button>
        <button className="px-8 py-3 bg-white border border-[#C8A042] text-[#C8A042] rounded-xl text-md font-medium hover:bg-[#FFF9E8] transition-colors flex items-center gap-2">
          <Save className="w-5 h-5" />
          Save Draft
        </button>
        <button
          disabled={!agreed}
          className={`flex-1 py-3 rounded-xl text-md font-medium transition-colors ${
            agreed
              ? "bg-[#C8A042] hover:bg-[#B8922E] text-white"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          Submit Profile
        </button>
      </div>
    </div>
  );
}