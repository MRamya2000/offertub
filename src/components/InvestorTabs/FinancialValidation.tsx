import React, { useState } from "react";
import {
  TrendingUp,
  DollarSign,
  FileText,
  Award,
  Upload,
  AlertCircle,
  ChevronLeft,
  Info,
  Download
} from "lucide-react";

export default function ValidationForm() {
  const [uploadedDocs, setUploadedDocs] = useState({
    taxReturns: null as File | null,
    netWorth: null as File | null,
    bankStatement: null as File | null,
    clubMembership: null as File | null,
    referralLetter: null as File | null,
  });

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    docType: keyof typeof uploadedDocs
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedDocs((prev) => ({ ...prev, [docType]: file }));
    }
  };

  const uploadedCount = Object.values(uploadedDocs).filter(Boolean).length;

  const documents = [
    {
      id: "taxReturns",
      icon: TrendingUp,
      title: "Income Tax Returns",
      subtitle: "Last 3 Years",
      required: true,
    },
    {
      id: "netWorth",
      icon: DollarSign,
      title: "CA-Certified Net Worth Certificate",
      subtitle: "Valid for current financial year",
      required: true,
    },
    {
      id: "bankStatement",
      icon: FileText,
      title: "Bank Balance Statement/FD Certificate",
      subtitle: "Last 6 months or FD proof",
      required: true,
    },
    {
      id: "clubMembership",
      icon: Award,
      title: "Prestigious Club Membership Proof",
      subtitle: "Active membership certificate",
      required: true,
    },
    {
      id: "referralLetter",
      icon: FileText,
      title: "Referral Letter",
      subtitle: "Optional for HNIs",
      required: false,
    },
  ];

  return (
    <div className="bg-white border border-gray-300 shadow-lg rounded-2xl mt-8 p-6 md:p-10">

      {/* Heading */}
      <h2 className="text-2xl md:text-3xl lg-xl:text-2xl text-[#000A35] font-semibold mb-2">
        Financial Validation
      </h2>

      <p className="text-gray-500 text-sm md:text-md mb-8 w-full md:w-4/5">
        Verify your eligibility as a High Net-worth Individual (HNI) or Ultra High Net-worth Individual (UHNI)
      </p>

      {/* Info Banner */}
      <div className="bg-[#FFF9E8] border border-[#F7E7C1] rounded-xl p-4 md:p-5 mb-8">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-[#B8922E] flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-semibold text-lg mb-1 text-[#000A35]">
              Please upload any 3 of the following documents
            </p>
            <p className="text-sm md:text-md text-gray-600 mb-3">
              These documents help us verify your financial standing and ensure compliance with investment regulations.
            </p>

            <div className="inline-block bg-[#C8A042] text-white px-4 py-1.5 rounded-full text-sm font-medium">
              {uploadedCount}/3 Uploaded
            </div>
          </div>
        </div>
      </div>

      {/* Document Upload Grid */}
      <div
        className="
          grid 
          grid-cols-1 
          sm:grid-cols-2 
          lg:grid-cols-2
          gap-6 
          mb-8
        "
      >
        {documents.map((doc) => {
          const Icon = doc.icon;
          const isUploaded =
            uploadedDocs[doc.id as keyof typeof uploadedDocs];

          return (
            <div
              key={doc.id}
              className="border border-gray-300 rounded-xl p-5 md:p-6 hover:border-gray-300 transition-colors"
            >
              <div className="flex items-start gap-3 mb-4">
                <Icon className="w-5 h-5 text-[#B8922E] flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h3 className="font-semibold text-[#000A35] text-lg mb-1">{doc.title}</h3>
                  <p className="text-sm md:text-md text-gray-500">{doc.subtitle}</p>
                  {!doc.required && (
                    <div className="mt-2 flex justify-between items-center gap-4">
                    <span className="inline-block mt-2 bg-[#2196F233] text-blue-700 px-3 py-1 rounded text-xs font-medium">
                      OPTIONAL
                    </span>
                    <button className="text-[#4C4C4C] bg-[#E4E4E4] text-xs font-medium border border-[0.p6px] border-[#00000033] rounded-md px-3 py-1  mt-2">
                      Download Template
                      <Download className="w-4 h-4 inline-block ml-1" />
                    </button>
                    </div>
                  )}
                </div>
              </div>

              <label
                htmlFor={`upload-${doc.id}`}
                className="
                  border border-gray-300 
                  rounded-lg 
                  p-6 md:p-8 
                  bg-gray-50 
                  flex flex-col items-center text-center 
                  hover:border-[#B8922E] 
                  transition-colors 
                  cursor-pointer
                "
              >
                <input
                  id={`upload-${doc.id}`}
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) =>
                    handleFileUpload(e, doc.id as keyof typeof uploadedDocs)
                  }
                  className="hidden"
                />

                <Upload
                  width={32}
                  height={32}
                  color="#B8922E"
                  className="mb-2"
                />

                {isUploaded ? (
                  <p className="text-sm font-semibold text-[#B8922E] break-all">
                    ✓ {isUploaded.name}
                  </p>
                ) : (
                  <>
                    <p className="text-sm md:text-md font-semibold text-[#000A35] mb-1">
                      Upload Document
                    </p>
                    <p className="text-xs text-gray-400">PDF, JPG, PNG (Max 5MB)</p>
                  </>
                )}
              </label>
            </div>
          );
        })}
      </div>

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 md:p-5 flex items-start gap-3 mb-8">
        <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-md text-[#000A35] mb-1">
            Verification takes 3–5 working days
          </p>
          <p className="text-sm text-[#656565]">
            Our team will review your documents and notify you via email once approved
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button className="px-8 py-3 bg-white border border-gray-300 text-[#000A35] rounded-xl text-md font-semibold hover:bg-gray-50 transition-colors flex items-center gap-2">
          <ChevronLeft className="w-5 h-5" />
          Back
        </button>

        <button
          disabled={uploadedCount < 3}
          className={`
            flex-1 py-3 rounded-xl text-md font-medium transition-colors 
            ${
              uploadedCount >= 3
                ? "bg-[#C8A042] hover:bg-[#B8922E] text-white"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }
          `}
        >
          Submit for Review
        </button>
      </div>
    </div>
  );
}
