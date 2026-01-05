import React, { useState, useEffect } from "react";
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

interface UploadedDoc {
  file: File;
  uploaded: boolean;
  s3Key?: string;
}

// interface PresignedUrlResponse {
//   success: boolean;
//   documents_uploaded_count: number;
//   status: string;
//   updated_at: string;
//   presigned_put_urls: {
//     [key: string]: {
//       url: string;
//       key: string;
//       expires_at: string;
//     };
//   };
//   s3_keys_saved: {
//     [key: string]: string;
//   };
//   warning?: string;
// }

interface ValidationFormProps {
  registrationToken?: string;
}

export default function ValidationForm({ registrationToken }: ValidationFormProps) {
  const [uploadedDocs, setUploadedDocs] = useState({
    taxReturns: null as UploadedDoc | null,
    netWorth: null as UploadedDoc | null,
    bankStatement: null as UploadedDoc | null,
    clubMembership: null as UploadedDoc | null,
    referralLetter: null as UploadedDoc | null,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  // Get token on component mount - either from props or localStorage
  useEffect(() => {
    if (registrationToken) {
      console.log("Using token from registration:", registrationToken.substring(0, 20) + "...");
      setAccessToken(registrationToken);
      localStorage.setItem('access_token', registrationToken);
    } else {
      const storedToken = localStorage.getItem('access_token');
      if (storedToken) {
        console.log("Using stored token from localStorage");
        setAccessToken(storedToken);
      } else {
        console.warn("No token found in props or localStorage");
      }
    }
  }, [registrationToken]);

  // Map frontend doc IDs to backend field names
  const docFieldMapping: { [key: string]: string } = {
    taxReturns: "income_tax_returns",
    netWorth: "ca_certified_net_worth",
    bankStatement: "bank_balance_statement",
    clubMembership: "prestigious_club_membership",
    referralLetter: "referral_letter",
  };

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    docType: keyof typeof uploadedDocs
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        alert("File size must be less than 5MB");
        return;
      }

      // Validate file type
      const allowedTypes = ["application/pdf", "image/jpeg", "image/jpg", "image/png"];
      if (!allowedTypes.includes(file.type)) {
        alert("Only PDF, JPG, and PNG files are allowed");
        return;
      }

      setUploadedDocs((prev) => ({
        ...prev,
        [docType]: { file, uploaded: false },
      }));
      setError(null);
    }
  };

  const uploadedCount = Object.values(uploadedDocs).filter(
    (doc) => doc !== null
  ).length;

  const handleSubmit = async () => {
    if (uploadedCount < 3) {
      alert("Please upload at least 3 documents");
      return;
    }

    if (!accessToken) {
      const errorMsg = "Authentication token not found. Please complete registration first.";
      setError(errorMsg);
      alert(errorMsg);
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      // Step 1: Prepare files metadata for presigned URL request
      const filesData: { [key: string]: any } = {};

      Object.entries(uploadedDocs).forEach(([key, doc]) => {
        if (!doc) return;
        const backendField = docFieldMapping[key];
        filesData[backendField] = {
          filename: doc.file.name,
          content_type: doc.file.type,
          size: doc.file.size,
        };
      });

      console.log("Step 1: Requesting presigned URLs with metadata...");
      console.log("Files metadata:", JSON.stringify({ files: filesData }, null, 2));
      console.log("Using access token:", accessToken.substring(0, 20) + "...");

      // Step 2: Get presigned URLs from backend using the registration token
      const presignedResponse = await fetch(
        "http://offertub-backend.caterhealth.in/api/investor/financial-validation/upload/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${accessToken}`,
          },
          body: JSON.stringify({ files: filesData }),
        }
      );

      if (!presignedResponse.ok) {
        const errorData = await presignedResponse.json();
        console.error("Presign error response:", errorData);

        // Handle authentication errors specifically
        if (presignedResponse.status === 401) {
          const authError = "Authentication failed. Please complete registration again.";
          setError(authError);
          throw new Error(authError);
        }

        if (errorData.errors) {
          const errorMessages = Object.entries(errorData.errors)
            .map(([field, errors]: [string, any]) => `${field}: ${errors.join(", ")}`)
            .join("\n");
          throw new Error(errorMessages);
        }

        throw new Error(errorData.detail || "Failed to get presigned URLs");
      }

      const presignedData: PresignedUrlResponse = await presignedResponse.json();
      console.log("Step 2: Full response from backend:", JSON.stringify(presignedData, null, 2));

      // Check if presigned_put_urls exists
      if (!presignedData.presigned_put_urls) {
        console.error("Response structure:", presignedData);
        throw new Error("Backend did not return presigned_put_urls. Check console for details.");
      }

      console.log("Step 2: ✓ Presigned URLs received");

      // Step 3: Upload files to S3 using presigned URLs
      console.log("Step 3: Uploading files to S3...");

      const uploadPromises = Object.entries(uploadedDocs).map(async ([key, doc]) => {
        if (!doc) return;

        const backendField = docFieldMapping[key];
        const presigned = presignedData.presigned_put_urls[backendField];

        if (!presigned) {
          console.error(`Missing presigned data for ${backendField}`);
          console.error("Available fields:", Object.keys(presignedData.presigned_put_urls));
          throw new Error(`Missing presigned URL for ${backendField}`);
        }

        if (!presigned.url || !presigned.key) {
          console.error(`Invalid presigned data for ${backendField}:`, presigned);
          throw new Error(`Invalid presigned URL data for ${backendField}`);
        }

        console.log(`  Uploading ${doc.file.name} to ${presigned.key}...`);

        // Upload to S3 with presigned URL
        const s3Response = await fetch(presigned.url, {
          method: "PUT",
          headers: {
            "Content-Type": doc.file.type,
          },
          body: doc.file,
        });

        if (!s3Response.ok) {
          console.error(`S3 upload failed for ${doc.file.name}:`, {
            status: s3Response.status,
            statusText: s3Response.statusText,
            url: presigned.url
          });
          throw new Error(`Failed to upload ${doc.file.name} to S3 (Status: ${s3Response.status})`);
        }

        // Update local state to show upload success
        setUploadedDocs((prev) => ({
          ...prev,
          [key]: { ...doc, uploaded: true, s3Key: presigned.key },
        }));

        console.log(`  ✓ ${doc.file.name} uploaded successfully`);
      });

      // Wait for all uploads to complete in parallel
      await Promise.all(uploadPromises);

      console.log("Step 3: ✓ All files uploaded to S3 successfully");

      // Show success or warning message
      if (presignedData.warning) {
        alert(`⚠️ ${presignedData.warning}`);
      } else {
        alert(
          `✅ Documents submitted successfully!\n` +
          `Verification takes 3-5 working days. You will be notified via email once approved.`
        );
      }

      // Clear form on success
      setUploadedDocs({
        taxReturns: null,
        netWorth: null,
        bankStatement: null,
        clubMembership: null,
        referralLetter: null,
      });

    } catch (error: any) {
      console.error("Upload failed:", error);
      console.error("Error stack:", error.stack);
      const errorMessage = error.message || "Failed to upload documents. Please try again.";
      setError(errorMessage);
      alert(`❌ Upload Failed:\n\n${errorMessage}`);
    } finally {
      setIsSubmitting(false);
    }
  };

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

      {/* Error Banner */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 md:p-5 mb-8">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-semibold text-lg mb-1 text-red-800">
                Upload Error
              </p>
              <p className="text-sm text-red-600 whitespace-pre-line">{error}</p>
            </div>
          </div>
        </div>
      )}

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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 mb-8">
        {documents.map((doc) => {
          const Icon = doc.icon;
          const docData = uploadedDocs[doc.id as keyof typeof uploadedDocs];
          const isUploaded = docData !== null;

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
                      <button className="text-[#4C4C4C] bg-[#E4E4E4] text-xs font-medium border border-[0.p6px] border-[#00000033] rounded-md px-3 py-1 mt-2">
                        Download Template
                        <Download className="w-4 h-4 inline-block ml-1" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <label
                htmlFor={`upload-${doc.id}`}
                className="border border-gray-300 rounded-lg p-6 md:p-8 bg-gray-50 flex flex-col items-center text-center hover:border-[#B8922E] transition-colors cursor-pointer"
              >
                <input
                  id={`upload-${doc.id}`}
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) =>
                    handleFileUpload(e, doc.id as keyof typeof uploadedDocs)
                  }
                  className="hidden"
                  disabled={isSubmitting}
                />

                <Upload
                  width={32}
                  height={32}
                  color="#B8922E"
                  className="mb-2"
                />

                {isUploaded && docData ? (
                  <div className="text-center">
                    <p className="text-sm font-semibold text-[#B8922E] break-all">
                      ✓ {docData.file.name}
                    </p>
                    {docData.uploaded && (
                      <p className="text-xs text-green-600 mt-1">
                        Uploaded Successfully
                      </p>
                    )}
                  </div>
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
        <button
          className="px-8 py-3 bg-white border border-gray-300 text-[#000A35] rounded-xl text-md font-semibold hover:bg-gray-50 transition-colors flex items-center gap-2"
          disabled={isSubmitting}
        >
          <ChevronLeft className="w-5 h-5" />
          Back
        </button>

        <button
          onClick={handleSubmit}
          disabled={uploadedCount < 3 || isSubmitting || !accessToken}
          className={`
            flex-1 py-3 rounded-xl text-md font-medium transition-colors 
            ${uploadedCount >= 3 && !isSubmitting && accessToken
              ? "bg-[#C8A042] hover:bg-[#B8922E] text-white"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }
          `}
        >
          {isSubmitting ? "Uploading..." : "Submit for Review"}
        </button>
      </div>
    </div>
  );
}