import React, { useState } from "react";
import {
  User,
  FileText,
  Mail,
  Phone,
  MapPin,
  Globe,
  CreditCard,
  Camera,
  Upload,
} from "lucide-react";

export default function RegistrationForm() {
  const [photoId, setPhotoId] = useState<File | null>(null);
  const [passportPhoto, setPassportPhoto] = useState<File | null>(null);

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    setFile: React.Dispatch<React.SetStateAction<File | null>>
  ) => {
    const file = e.target.files?.[0];
    if (file) setFile(file);
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl mt-8 p-6 md:p-10 w-full   xl:max-w-full mx-auto">
      {/* Heading */}
      <h2 className="text-[#000A35] text-2xl md:text-3xl lg-xl:text-2xl font-semibold mb-2">
        Investor Registration
      </h2>
      <p className="text-gray-500 text-sm md:text-md mb-8">
        Please provide accurate information as per your official documents
      </p>

      {/* CORPORATE TOGGLE */}
      <div className="bg-[#FFF9E8] border border-[#F7E7C1] rounded-xl p-4 md:p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-8">
        <div>
          <p className="font-medium text-lg text-[#000A35] lg-xl:text-md">Corporate/Institutional Investor</p>
          <p className="text-md lg-xl:text-sm text-gray-500">
            Toggle if you're registering on behalf of a company
          </p>
        </div>

        <label className="relative inline-flex cursor-pointer items-center">
          <input type="checkbox" className="sr-only peer" />
          <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:bg-[#5B67CA] after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
        </label>
      </div>

      {/* INPUT FIELDS */}
      <div className="grid grid-cols-1 gap-6 md:gap-8">
        {/* Full Name */}
        <div>
          <label className="text-lg lg-xl:text-md text-[#000A35] font-semibold mb-2 block flex items-center gap-2">
            <User width={20} height={20} color="#B8922E" />
            Full Name (As per PAN) *
          </label>
          <input
            type="text"
            placeholder="Enter your full name"
            className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4 text-md focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]"
          />
        </div>

        {/* DOB */}
        <div>
          <label className="text-lg lg-xl:text-md text-[#000A35] font-semibold mb-2 block flex items-center gap-2">
            <FileText width={20} height={20} color="#B8922E" />
            Date of Birth *
          </label>
          <input
            type="text"
            placeholder="mm/dd/yyyy"
            className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
          />
        </div>

        {/* Email */}
        <div>
          <label className="text-lg lg-xl:text-md text-[#000A35] font-semibold mb-2 block flex items-center gap-2">
            <Mail width={20} height={20} color="#B8922E" />
            Email ID *
          </label>
          <input
            type="email"
            placeholder="your.email@example.com"
            className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
          />
        </div>

        {/* Mobile + OTP */}
        <div>
          <label className="lg-xl:text-md xl:text-lg text-[#000A35] font-semibold mb-2 block flex items-center gap-2">
            <Phone width={20} height={20} color="#B8922E" />
            Mobile Number *
          </label>
          <div className="flex flex-col md:flex-row gap-3">
            <input
              type="tel"
              placeholder="10-digit mobile number"
              className="flex-1 border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
            />
            <button className="px-6 py-3 md:py-4 bg-gray-200 text-gray-600 rounded-lg text-md font-medium hover:bg-gray-300 transition-colors">
              Send OTP
            </button>
          </div>
        </div>

        {/* Address */}
        <div>
          <label className="text-lg font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
            <MapPin width={20} height={20} color="#B8922E" />
            Residential/Office Address *
          </label>
          <textarea
            placeholder="Enter complete address with pincode"
            rows={3}
            className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4 resize-none"
          />
        </div>

        {/* Two Column Section - Responsive */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Preferred Contact */}
          <div>
            <label className="text-lg font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
              <Phone width={20} height={20} color="#B8922E" />
              Preferred Contact *
            </label>
            <select className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4 text-gray-500">
              <option>Email</option>
              <option>Phone</option>
              <option>Both</option>
            </select>
          </div>

          {/* Nationality */}
          <div>
            <label className="text-lg font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
              <Globe width={20} height={20} color="#B8922E" />
              Nationality *
            </label>
            <select className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4 text-gray-500">
              <option>India</option>
              <option>USA</option>
              <option>UK</option>
              <option>Other</option>
            </select>
          </div>
        </div>

        {/* PAN + Aadhar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-lg font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
              <CreditCard width={20} height={20} color="#B8922E" />
              PAN Number *
            </label>
            <input
              type="text"
              placeholder="ABCDE1234F"
              className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
            />
          </div>

          <div>
            <label className="text-lg font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
              <FileText width={20} height={20} color="#B8922E" />
              Aadhar Number *
            </label>
            <input
              type="text"
              placeholder="1234 5678 9012"
              className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
            />
          </div>
        </div>
      </div>

      {/* Document Upload Section */}
      <h3 className="font-semibold text-lg text-[#000A35] mt-12 mb-6">Document Upload</h3>

      <div className="flex flex-col gap-6">
        {/* Photo ID */}
        <div>
          <label className="text-md font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
            <FileText width={20} height={20} color="#B8922E" />
            Photo ID (Aadhar/Passport/Driver's License) *
          </label>

          <label
            htmlFor="photoIdUpload"
            className="border-2 border-gray-300 rounded-xl p-10 md:p-12 bg-white flex flex-col items-center text-center hover:border-[#B8922E] transition cursor-pointer"
          >
            <input
              id="photoIdUpload"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => handleFileUpload(e, setPhotoId)}
              className="hidden"
            />
            <Upload width={48} height={48} color="#B8922E" className="mb-4" />

            {photoId ? (
              <p className="text-md font-semibold text-[#B8922E] mb-1">
                ✓ {photoId.name}
              </p>
            ) : (
              <>
                <p className="text-md font-semibold text-[#000A35] mb-1">
                  Click to upload or drag and drop
                </p>
                <p className="text-xs text-gray-400">PDF, JPG, PNG (Max 5MB)</p>
              </>
            )}
          </label>
        </div>

        {/* Passport Photo */}
        <div>
          <label className="text-lg font-semibold text-[#000A35] mb-2 block flex items-center gap-2">
            <Camera width={20} height={20} color="#B8922E" />
            Recent Passport Photo *
          </label>

          <label
            htmlFor="passportPhotoUpload"
            className="border-2 border-gray-300 rounded-xl p-10 md:p-12 bg-white flex flex-col items-center text-center hover:border-[#B8922E] transition cursor-pointer"
          >
            <input
              id="passportPhotoUpload"
              type="file"
              accept=".jpg,.jpeg,.png"
              onChange={(e) => handleFileUpload(e, setPassportPhoto)}
              className="hidden"
            />
            <Upload width={48} height={48} color="#B8922E" className="mb-4" />

            {passportPhoto ? (
              <p className="text-md font-semibold text-[#B8922E] mb-1">
                ✓ {passportPhoto.name}
              </p>
            ) : (
              <>
                <p className="text-md font-semibold text-[#000A35] mb-1">
                  Click to upload or drag and drop
                </p>
                <p className="text-xs text-gray-400">JPG, PNG (Max 2MB)</p>
              </>
            )}
          </label>
        </div>
      </div>

      {/* Submit */}
      <button className="mt-10 w-full bg-[#C8A042] hover:bg-[#B8922E] text-white py-3 md:py-4 rounded-xl text-md font-medium transition">
        Verify & Continue
      </button>

      <p className="text-center text-xs text-gray-400 mt-4">
        By continuing, you agree to our Terms & Conditions and Privacy Policy
      </p>
    </div>
  );
}
