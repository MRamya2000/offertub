import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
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
  Building2,
} from "lucide-react";

interface RegistrationFormProps {
  onRegistrationSuccess?: () => void;
}

export default function RegistrationForm({ onRegistrationSuccess }: RegistrationFormProps) {
  // const navigate = useNavigate();
  
  // Form state
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    mobile_number: "",
    permanent_address: "",
    date_of_birth: "",
    preferred_contact_method: "Email",
    nationality: "Indian",
    pan_number: "",
    aadhar_number: "",
    entity_type: "individual",
    // Corporate fields
    company_name: "",
    company_entity_type: "", // Fixed field name to match API
    authorized_signatory_name: "",
    designation: "",
    company_pan: "",
    cin_llpin_number: "",
    gst_number: "",
    date_of_incorporation: "",
    authorized_signatory_aadhar: "",
    registered_office_address: "",
    correspondence_address_is_different: false, // Fixed field name to match API
    company_website: "",
    industry_business_type: "", // Fixed field name to match API
    annual_turnover_range: "",
  });

  const [photoId, setPhotoId] = useState<File | null>(null);
  const [passportPhoto, setPassportPhoto] = useState<File | null>(null);
  const [photoIdUploaded, setPhotoIdUploaded] = useState(false);
  const [passportPhotoUploaded, setPassportPhotoUploaded] = useState(false);
  // Corporate document files
  const [authSignatoryPhotoId, setAuthSignatoryPhotoId] = useState<File | null>(null);
  const [authSignatoryPhoto, setAuthSignatoryPhoto] = useState<File | null>(null);
  const [certificateOfIncorporation, setCertificateOfIncorporation] = useState<File | null>(null);
  const [moaAoa, setMoaAoa] = useState<File | null>(null);
  const [boardResolution, setBoardResolution] = useState<File | null>(null);
  const [companyPanCard, setCompanyPanCard] = useState<File | null>(null);
  const [gstCertificate, setGstCertificate] = useState<File | null>(null);

  const [isCorporate, setIsCorporate] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Handle input changes
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({
        ...prev,
        [name]: checked,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // Handle file upload with validation
  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    setFile: React.Dispatch<React.SetStateAction<File | null>>,
    fileType: 'photo_id' | 'passport_photo' = 'photo_id'
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size
      const maxSize = fileType === 'photo_id' ? 5 * 1024 * 1024 : 2 * 1024 * 1024; // 5MB for photo_id, 2MB for passport
      if (file.size > maxSize) {
        alert(`File size must be less than ${maxSize / (1024 * 1024)}MB`);
        return;
      }

      // Validate file type
      const allowedTypes = fileType === 'photo_id' 
        ? ["application/pdf", "image/jpeg", "image/jpg", "image/png"]
        : ["image/jpeg", "image/jpg", "image/png"];
      
      if (!allowedTypes.includes(file.type)) {
        const allowedExtensions = fileType === 'photo_id' ? "PDF, JPG, PNG" : "JPG, PNG";
        alert(`Only ${allowedExtensions} files are allowed`);
        return;
      }

      setFile(file);
      
      // Reset upload status when new file is selected
      if (fileType === 'photo_id') {
        setPhotoIdUploaded(false);
      } else {
        setPassportPhotoUploaded(false);
      }
      
      setError(null);
    }
  };

  // Handle corporate document upload (for PDFs and images)
  const handleCorporateFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    setFile: React.Dispatch<React.SetStateAction<File | null>>,
    maxSizeMB: number = 10,
    allowedTypes: string[] = ["application/pdf", "image/jpeg", "image/jpg", "image/png"]
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const maxSize = maxSizeMB * 1024 * 1024;
      if (file.size > maxSize) {
        alert(`File size must be less than ${maxSizeMB}MB`);
        return;
      }

      if (!allowedTypes.includes(file.type)) {
        alert(`Invalid file type. Allowed types: ${allowedTypes.join(", ")}`);
        return;
      }

      setFile(file);
      setError(null);
    }
  };

  // Handle corporate toggle
  const handleCorporateToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setIsCorporate(checked);
    setFormData((prev) => ({
      ...prev,
      entity_type: checked ? "corporate" : "individual",
    }));
  };

  // Form validation
  const validateForm = () => {
    if (isCorporate) {
      // Corporate validation
      if (!formData.company_name.trim()) return "Company name is required";
      if (!formData.company_entity_type) return "Company entity type is required";
      if (!formData.authorized_signatory_name.trim()) return "Authorized signatory name is required";
      if (!formData.designation) return "Designation is required";
      if (!formData.company_pan.trim()) return "Company PAN is required";
      if (!formData.date_of_incorporation) return "Date of incorporation is required";
      if (!formData.registered_office_address.trim()) return "Registered office address is required";
      if (!formData.email.trim()) return "Email is required";
      if (!formData.mobile_number.trim()) return "Mobile number is required";
      if (formData.mobile_number.length !== 10) return "Mobile number must be 10 digits";
      if (!formData.password.trim()) return "Password is required";
      if (!authSignatoryPhotoId) return "Authorized signatory photo ID is required";
      if (!authSignatoryPhoto) return "Authorized signatory photo is required";
      if (!certificateOfIncorporation) return "Certificate of incorporation is required";
      if (!moaAoa) return "MOA/AOA document is required";
      if (!boardResolution) return "Board resolution is required";
      if (!companyPanCard) return "Company PAN card is required";
    } else {
      // Individual validation
      if (!formData.full_name.trim()) return "Full name is required";
      if (!formData.email.trim()) return "Email is required";
      if (!formData.password.trim()) return "Password is required";
      if (!formData.mobile_number.trim()) return "Mobile number is required";
      if (formData.mobile_number.length !== 10) return "Mobile number must be 10 digits";
      if (!formData.permanent_address.trim()) return "Address is required";
      if (!formData.date_of_birth) return "Date of birth is required";
      if (!formData.pan_number.trim()) return "PAN number is required";
      if (!formData.aadhar_number.trim()) return "Aadhar number is required";
      if (formData.aadhar_number.length !== 12) return "Aadhar number must be 12 digits";
      if (!photoId) return "Photo ID is required";
      if (!passportPhoto) return "Passport photo is required";
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Step 1: Submit registration with file names to get presigned URLs
      console.log("Step 1: Submitting registration data...");

      let requestBody: any;
      let apiUrl: string;

      if (isCorporate) {
        // Corporate investor - use corporate endpoint with proper field names
        apiUrl = "http://offertub-backend.caterhealth.in/api/investor/corporate/register/";
        
        requestBody = {
          entity_type: "corporate",
          company_entity_type: formData.company_entity_type,
          company_name: formData.company_name,
          authorized_signatory_name: formData.authorized_signatory_name,
          designation: formData.designation,
          company_pan: formData.company_pan,
          cin_llpin_number: formData.cin_llpin_number || "",
          gst_number: formData.gst_number || "",
          date_of_incorporation: formData.date_of_incorporation,
          authorized_signatory_aadhar: formData.authorized_signatory_aadhar || "",
          registered_office_address: formData.registered_office_address,
          correspondence_address_is_different: formData.correspondence_address_is_different,
          company_website: formData.company_website || "",
          industry_business_type: formData.industry_business_type || "",
          annual_turnover_range: formData.annual_turnover_range || "",
          email: formData.email,
          mobile_number: formData.mobile_number,
          password: formData.password,
          // Corporate documents - use correct field names ending with _filename
          authorized_signatory_photo_id_filename: authSignatoryPhotoId?.name || "",
          authorized_signatory_photo_filename: authSignatoryPhoto?.name || "",
          certificate_of_incorporation_filename: certificateOfIncorporation?.name || "",
          moa_aoa_filename: moaAoa?.name || "",
          board_resolution_filename: boardResolution?.name || "",
          company_pan_filename: companyPanCard?.name || "",
          gst_registration_certificate_filename: gstCertificate?.name || "",
        };
      } else {
        // Individual investor - use individual endpoint
        apiUrl = "http://offertub-backend.caterhealth.in/api/investor/register/";
        
        requestBody = {
          entity_type: "individual",
          full_name: formData.full_name,
          email: formData.email,
          password: formData.password,
          mobile_number: formData.mobile_number,
          permanent_address: formData.permanent_address,
          date_of_birth: formData.date_of_birth,
          preferred_contact_method: formData.preferred_contact_method,
          nationality: formData.nationality,
          pan_number: formData.pan_number,
          aadhar_number: formData.aadhar_number,
          photo_id: photoId?.name || "",
          passport_photo: passportPhoto?.name || "",
        };
      }

      console.log("API URL:", apiUrl);
      console.log("Request body:", requestBody);

      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Registration error response:", errorData);

        // Handle different error response formats
        if (errorData.error) {
          throw new Error(errorData.error);
        }

        if (errorData.errors) {
          // Handle both string and array error formats
          const errorMessages = Object.entries(errorData.errors)
            .map(([field, errors]: [string, any]) => {
              const errorText = Array.isArray(errors) ? errors.join(", ") : errors;
              return `${field}: ${errorText}`;
            })
            .join("\n");
          throw new Error(errorMessages);
        }

        if (errorData.message) {
          throw new Error(errorData.message);
        }

        throw new Error("Registration failed");
      }

      const data = await response.json();
      console.log("Step 1 Complete: Registration successful:", data);

      // Check if presigned URLs are available
      if (!data.presigned_uploads) {
        console.warn("No presigned URLs received, registration completed without file upload");
        setSuccess(true);
        alert("Registration successful! Please check your email to verify your account.");
        return;
      }

      // Step 2: Upload files to S3 using presigned URLs
      console.log("Step 2: Uploading files to S3...");
      console.log("Presigned URLs:", data.presigned_uploads);

      const uploadPromises: Promise<void>[] = [];

      if (isCorporate) {
        // Upload corporate documents with correct field names
        if (authSignatoryPhotoId && data.presigned_uploads.authorized_signatory_photo_id) {
          const presignedInfo = data.presigned_uploads.authorized_signatory_photo_id;
          console.log(`  Uploading ${authSignatoryPhotoId.name} to S3...`);

          uploadPromises.push(
            fetch(presignedInfo.url, {
              method: "PUT",
              headers: { "Content-Type": authSignatoryPhotoId.type },
              body: authSignatoryPhotoId,
            }).then(async (s3Response) => {
              if (!s3Response.ok) {
                throw new Error(`Failed to upload ${authSignatoryPhotoId.name} to S3`);
              }
              console.log(`  ✓ ${authSignatoryPhotoId.name} uploaded successfully`);
            })
          );
        }

        if (authSignatoryPhoto && data.presigned_uploads.authorized_signatory_photo) {
          const presignedInfo = data.presigned_uploads.authorized_signatory_photo;
          console.log(`  Uploading ${authSignatoryPhoto.name} to S3...`);

          uploadPromises.push(
            fetch(presignedInfo.url, {
              method: "PUT",
              headers: { "Content-Type": authSignatoryPhoto.type },
              body: authSignatoryPhoto,
            }).then(async (s3Response) => {
              if (!s3Response.ok) {
                throw new Error(`Failed to upload ${authSignatoryPhoto.name} to S3`);
              }
              console.log(`  ✓ ${authSignatoryPhoto.name} uploaded successfully`);
            })
          );
        }

        if (certificateOfIncorporation && data.presigned_uploads.certificate_of_incorporation) {
          const presignedInfo = data.presigned_uploads.certificate_of_incorporation;
          uploadPromises.push(
            fetch(presignedInfo.url, {
              method: "PUT",
              headers: { "Content-Type": certificateOfIncorporation.type },
              body: certificateOfIncorporation,
            }).then(async (s3Response) => {
              if (!s3Response.ok) throw new Error(`Failed to upload certificate`);
              console.log(`  ✓ Certificate uploaded successfully`);
            })
          );
        }

        if (moaAoa && data.presigned_uploads.moa_aoa) {
          const presignedInfo = data.presigned_uploads.moa_aoa;
          uploadPromises.push(
            fetch(presignedInfo.url, {
              method: "PUT",
              headers: { "Content-Type": moaAoa.type },
              body: moaAoa,
            }).then(async (s3Response) => {
              if (!s3Response.ok) throw new Error(`Failed to upload MOA/AOA`);
              console.log(`  ✓ MOA/AOA uploaded successfully`);
            })
          );
        }

        if (boardResolution && data.presigned_uploads.board_resolution) {
          const presignedInfo = data.presigned_uploads.board_resolution;
          uploadPromises.push(
            fetch(presignedInfo.url, {
              method: "PUT",
              headers: { "Content-Type": boardResolution.type },
              body: boardResolution,
            }).then(async (s3Response) => {
              if (!s3Response.ok) throw new Error(`Failed to upload board resolution`);
              console.log(`  ✓ Board resolution uploaded successfully`);
            })
          );
        }

        if (companyPanCard && data.presigned_uploads.company_pan) {
          const presignedInfo = data.presigned_uploads.company_pan;
          uploadPromises.push(
            fetch(presignedInfo.url, {
              method: "PUT",
              headers: { "Content-Type": companyPanCard.type },
              body: companyPanCard,
            }).then(async (s3Response) => {
              if (!s3Response.ok) throw new Error(`Failed to upload company PAN`);
              console.log(`  ✓ Company PAN uploaded successfully`);
            })
          );
        }

        if (gstCertificate && data.presigned_uploads.gst_registration_certificate) {
          const presignedInfo = data.presigned_uploads.gst_registration_certificate;
          uploadPromises.push(
            fetch(presignedInfo.url, {
              method: "PUT",
              headers: { "Content-Type": gstCertificate.type },
              body: gstCertificate,
            }).then(async (s3Response) => {
              if (!s3Response.ok) throw new Error(`Failed to upload GST certificate`);
              console.log(`  ✓ GST certificate uploaded successfully`);
            })
          );
        }
      } else {
        // Upload individual documents
        if (photoId && data.presigned_uploads.photo_id) {
          const presignedInfo = data.presigned_uploads.photo_id;
          console.log(`  Uploading ${photoId.name} to S3...`);

          uploadPromises.push(
            fetch(presignedInfo.url, {
              method: "PUT",
              headers: { "Content-Type": photoId.type },
              body: photoId,
            }).then(async (s3Response) => {
              if (!s3Response.ok) {
                console.error(`S3 upload failed for ${photoId.name}:`, {
                  status: s3Response.status,
                  statusText: s3Response.statusText
                });
                throw new Error(`Failed to upload ${photoId.name} to S3 (Status: ${s3Response.status})`);
              }

              setPhotoIdUploaded(true);
              console.log(`  ✓ ${photoId.name} uploaded successfully to S3`);
              console.log(`  S3 Key: ${presignedInfo.key}`);
            })
          );
        }

        if (passportPhoto && data.presigned_uploads.passport_photo) {
          const presignedInfo = data.presigned_uploads.passport_photo;
          console.log(`  Uploading ${passportPhoto.name} to S3...`);

          uploadPromises.push(
            fetch(presignedInfo.url, {
              method: "PUT",
              headers: { "Content-Type": passportPhoto.type },
              body: passportPhoto,
            }).then(async (s3Response) => {
              if (!s3Response.ok) {
                console.error(`S3 upload failed for ${passportPhoto.name}:`, {
                  status: s3Response.status,
                  statusText: s3Response.statusText
                });
                throw new Error(`Failed to upload ${passportPhoto.name} to S3 (Status: ${s3Response.status})`);
              }

              setPassportPhotoUploaded(true);
              console.log(`  ✓ ${passportPhoto.name} uploaded successfully to S3`);
              console.log(`  S3 Key: ${presignedInfo.key}`);
            })
          );
        }
      }

      await Promise.all(uploadPromises);
      console.log("Step 2 Complete: All files uploaded to S3 successfully!");

      // Step 3: Show success message
      setSuccess(true);
      alert("Registration successful! Files uploaded to S3. A verification link has been sent to your email. Please check your inbox.");
      
      if (onRegistrationSuccess) {
        onRegistrationSuccess();
      }

    } catch (err: any) {
      console.error("Registration error:", err);
      const errorMessage = err.message || "An error occurred during registration";
      setError(errorMessage);
      alert(`Registration Failed:\n\n${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl mt-8 p-6 md:p-10 w-full xl:max-w-full mx-auto">
      {/* Heading */}
      <h2 className="text-[#000A35] text-2xl md:text-3xl lg-xl:text-2xl font-semibold mb-2">
        Investor Registration
      </h2>
      <p className="text-gray-500 text-sm md:text-md mb-8">
        Please provide accurate information as per your official documents
      </p>

      {/* Success Message */}
      {success && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
          <p className="text-green-800 font-medium">✓ Registration successful! Please check your email to verify your account.</p>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
          <p className="text-red-800 font-medium whitespace-pre-line">✗ {error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* CORPORATE TOGGLE */}
        <div className="bg-[#FFF9E8] border border-[#F7E7C1] rounded-xl p-4 md:p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-8">
          <div>
            <p className="font-medium text-lg text-[#000A35] lg-xl:text-md">
              Corporate/Institutional Investor
            </p>
            <p className="text-md lg-xl:text-sm text-gray-500">
              Toggle if you're registering on behalf of a company
            </p>
          </div>

          <label className="relative inline-flex cursor-pointer items-center">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={isCorporate}
              onChange={handleCorporateToggle}
            />
            <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:bg-[#5B67CA] after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
          </label>
        </div>

        {/* CONDITIONAL RENDERING: Individual or Corporate */}
        {!isCorporate ? (
          // INDIVIDUAL INVESTOR FIELDS
          <div className="grid grid-cols-1 gap-6 md:gap-8">
            {/* Full Name */}
            <div>
              <label className="text-lg lg-xl:text-md text-[#000A35] font-semibold mb-2 block flex items-center gap-2">
                <User width={20} height={20} color="#B8922E" />
                Full Name (As per PAN) *
              </label>
              <input
                type="text"
                name="full_name"
                value={formData.full_name}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4 text-md focus:outline-none focus:border-[#5B67CA] focus:ring-1 focus:ring-[#5B67CA]"
                required
              />
            </div>

            {/* DOB */}
            <div>
              <label className="text-lg lg-xl:text-md text-[#000A35] font-semibold mb-2 block flex items-center gap-2">
                <FileText width={20} height={20} color="#B8922E" />
                Date of Birth *
              </label>
              <input
                type="date"
                name="date_of_birth"
                value={formData.date_of_birth}
                onChange={handleInputChange}
                className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
                required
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
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="your.email@example.com"
                className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="text-lg lg-xl:text-md text-[#000A35] font-semibold mb-2 block flex items-center gap-2">
                <FileText width={20} height={20} color="#B8922E" />
                Password *
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter your password"
                className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
                required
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
                  name="mobile_number"
                  value={formData.mobile_number}
                  onChange={handleInputChange}
                  placeholder="10-digit mobile number"
                  maxLength={10}
                  className="flex-1 border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
                  required
                />
                <button
                  type="button"
                  className="px-6 py-3 md:py-4 bg-gray-200 text-gray-600 rounded-lg text-md font-medium hover:bg-gray-300 transition-colors"
                >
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
                name="permanent_address"
                value={formData.permanent_address}
                onChange={handleInputChange}
                placeholder="Enter complete address with pincode"
                rows={3}
                className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4 resize-none"
                required
              />
            </div>

            {/* Two Column Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Preferred Contact */}
              <div>
                <label className="text-lg font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                  <Phone width={20} height={20} color="#B8922E" />
                  Preferred Contact *
                </label>
                <select
                  name="preferred_contact_method"
                  value={formData.preferred_contact_method}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4 text-gray-700"
                  required
                >
                  <option value="Email">Email</option>
                  <option value="Phone">Phone</option>
                  <option value="Both">Both</option>
                </select>
              </div>

              {/* Nationality */}
              <div>
                <label className="text-lg font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                  <Globe width={20} height={20} color="#B8922E" />
                  Nationality *
                </label>
                <select
                  name="nationality"
                  value={formData.nationality}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4 text-gray-700"
                  required
                >
                  <option value="Indian">India</option>
                  <option value="American">USA</option>
                  <option value="British">UK</option>
                  <option value="Other">Other</option>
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
                  name="pan_number"
                  value={formData.pan_number}
                  onChange={handleInputChange}
                  placeholder="ABCDE1234F"
                  maxLength={10}
                  className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
                  required
                />
              </div>

              <div>
                <label className="text-lg font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                  <FileText width={20} height={20} color="#B8922E" />
                  Aadhar Number *
                </label>
                <input
                  type="text"
                  name="aadhar_number"
                  value={formData.aadhar_number}
                  onChange={handleInputChange}
                  placeholder="123456789012"
                  maxLength={12}
                  className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
                  required
                />
              </div>
            </div>

            {/* Document Upload Section */}
            <h3 className="font-semibold text-lg text-[#000A35] mt-8 mb-6">
              Document Upload
            </h3>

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
                  onChange={(e) => handleFileUpload(e, setPhotoId, 'photo_id')}
                  className="hidden"
                  disabled={isLoading}
                />
                <Upload width={48} height={48} color="#B8922E" className="mb-4" />
                {photoId ? (
                  <div className="text-center">
                    <p className="text-md font-semibold text-[#B8922E] mb-1 break-all">
                      ✓ {photoId.name}
                    </p>
                    {photoIdUploaded && (
                      <p className="text-xs text-green-600 mt-1">
                        Uploaded Successfully
                      </p>
                    )}
                  </div>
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
                  onChange={(e) => handleFileUpload(e, setPassportPhoto, 'passport_photo')}
                  className="hidden"
                  disabled={isLoading}
                />
                <Upload width={48} height={48} color="#B8922E" className="mb-4" />
                {passportPhoto ? (
                  <div className="text-center">
                    <p className="text-md font-semibold text-[#B8922E] mb-1 break-all">
                      ✓ {passportPhoto.name}
                    </p>
                    {passportPhotoUploaded && (
                      <p className="text-xs text-green-600 mt-1">
                        Uploaded Successfully
                      </p>
                    )}
                  </div>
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
        ) : (
          // CORPORATE INVESTOR FIELDS
          <div className="grid grid-cols-1 gap-6 md:gap-8">
            {/* Company/Entity Name */}
            <div>
              <label className="text-lg font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                <Building2 width={20} height={20} color="#B8922E" />
                Company/Entity Name *
              </label>
              <input
                type="text"
                name="company_name"
                value={formData.company_name}
                onChange={handleInputChange}
                placeholder="Enter registered company name"
                className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
                required
              />
            </div>

            {/* Company Entity Type */}
            <div>
              <label className="text-lg font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                <FileText width={20} height={20} color="#B8922E" />
                Company Entity Type *
              </label>
              <select
                name="company_entity_type"
                value={formData.company_entity_type}
                onChange={handleInputChange}
                className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
                required
              >
                <option value="">Select</option>
                <option value="Private Limited Company">Private Limited Company</option>
                <option value="Public Limited Company">Public Limited Company</option>
                <option value="LLP">LLP</option>
                <option value="Partnership">Partnership</option>
                <option value="Sole Proprietorship">Sole Proprietorship</option>
                <option value="Trust">Trust</option>
                <option value="Society">Society</option>
              </select>
            </div>

            {/* Authorized Signatory Name */}
            <div>
              <label className="text-lg font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                <User width={20} height={20} color="#B8922E" />
                Authorized Signatory Name/Contact Person Name *
              </label>
              <input
                type="text"
                name="authorized_signatory_name"
                value={formData.authorized_signatory_name}
                onChange={handleInputChange}
                placeholder="Enter name of person representing the company"
                className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
                required
              />
            </div>

            {/* Designation */}
            <div>
              <label className="text-lg font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                <FileText width={20} height={20} color="#B8922E" />
                Designation *
              </label>
              <select
                name="designation"
                value={formData.designation}
                onChange={handleInputChange}
                className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
                required
              >
                <option value="">Select</option>
                <option value="Director">Director</option>
                <option value="Managing Director">Managing Director</option>
                <option value="CEO">CEO</option>
                <option value="CFO">CFO</option>
                <option value="Partner">Partner</option>
                <option value="Proprietor">Proprietor</option>
                <option value="Authorized Signatory">Authorized Signatory</option>
              </select>
            </div>

            {/* Company PAN */}
            <div>
              <label className="text-lg font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                <CreditCard width={20} height={20} color="#B8922E" />
                Company PAN *
              </label>
              <input
                type="text"
                name="company_pan"
                value={formData.company_pan}
                onChange={handleInputChange}
                placeholder="AAAAA9999A"
                maxLength={10}
                className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
                required
              />
            </div>

            {/* CIN/LLPIN Number */}
            <div>
              <label className="text-lg font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                <FileText width={20} height={20} color="#B8922E" />
                CIN/LLPIN Number
              </label>
              <input
                type="text"
                name="cin_llpin_number"
                value={formData.cin_llpin_number}
                onChange={handleInputChange}
                placeholder="Enter CIN/LLPIN Number"
                className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
              />
            </div>

            {/* GST Number */}
            <div>
              <label className="text-lg font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                <FileText width={20} height={20} color="#B8922E" />
                GST Number
              </label>
              <input
                type="text"
                name="gst_number"
                value={formData.gst_number}
                onChange={handleInputChange}
                placeholder="XXXXXXXXXXXXX"
                className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
              />
            </div>

            {/* Date of Incorporation */}
            <div>
              <label className="text-lg font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                <FileText width={20} height={20} color="#B8922E" />
                Date of Incorporation *
              </label>
              <input
                type="date"
                name="date_of_incorporation"
                value={formData.date_of_incorporation}
                onChange={handleInputChange}
                className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
                required
              />
            </div>

            {/* Authorized Signatory Aadhar */}
            <div>
              <label className="text-lg font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                <FileText width={20} height={20} color="#B8922E" />
                Authorized Signatory Aadhar
              </label>
              <input
                type="text"
                name="authorized_signatory_aadhar"
                value={formData.authorized_signatory_aadhar}
                onChange={handleInputChange}
                placeholder="Aadhar of the person signing on behalf of company/entity"
                maxLength={12}
                className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
              />
            </div>

            {/* Registered Office Address */}
            <div>
              <label className="text-lg font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                <MapPin width={20} height={20} color="#B8922E" />
                Registered Office Address *
              </label>
              <textarea
                name="registered_office_address"
                value={formData.registered_office_address}
                onChange={handleInputChange}
                placeholder="Enter registered office address as per incorporation"
                rows={3}
                className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4 resize-none"
                required
              />
            </div>

            {/* Correspondence Address Checkbox */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                name="correspondence_address_is_different"
                checked={formData.correspondence_address_is_different}
                onChange={handleInputChange}
                className="w-4 h-4 text-[#5B67CA] border-gray-300 rounded focus:ring-[#5B67CA]"
              />
              <label className="text-sm text-gray-700">
                Correspondence address is different
              </label>
            </div>

            {/* Email */}
            <div>
              <label className="text-lg font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                <Mail width={20} height={20} color="#B8922E" />
                Email ID *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="corporate@company.com"
                className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
                required
              />
            </div>

            {/* Mobile Number */}
            <div>
              <label className="text-lg font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                <Phone width={20} height={20} color="#B8922E" />
                Mobile Number *
              </label>
              <input
                type="tel"
                name="mobile_number"
                value={formData.mobile_number}
                onChange={handleInputChange}
                placeholder="10-digit mobile number"
                maxLength={10}
                className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="text-lg font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                <FileText width={20} height={20} color="#B8922E" />
                Password *
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter password"
                className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
                required
              />
            </div>

            {/* Company Website */}
            <div>
              <label className="text-lg font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                <Globe width={20} height={20} color="#B8922E" />
                Company Website
              </label>
              <input
                type="url"
                name="company_website"
                value={formData.company_website}
                onChange={handleInputChange}
                placeholder="https://www.company.com"
                className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
              />
            </div>

            {/* Industry/Business Type */}
            <div>
              <label className="text-lg font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                <FileText width={20} height={20} color="#B8922E" />
                Industry/Business Type
              </label>
              <select
                name="industry_business_type"
                value={formData.industry_business_type}
                onChange={handleInputChange}
                className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
              >
                <option value="">Select</option>
                <option value="Real Estate">Real Estate</option>
                <option value="Technology / SaaS">Technology / SaaS</option>
                <option value="Manufacturing">Manufacturing</option>
                <option value="Finance">Finance</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Retail">Retail</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Annual Turnover Range */}
            <div>
              <label className="text-lg font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                <FileText width={20} height={20} color="#B8922E" />
                Annual Turnover Range
              </label>
              <select
                name="annual_turnover_range"
                value={formData.annual_turnover_range}
                onChange={handleInputChange}
                className="w-full border border-gray-300 bg-[#F9FAFB] rounded-lg px-4 py-3 md:py-4"
              >
                <option value="">Select</option>
                <option value="below_1_cr">Below ₹1 Crore</option>
                <option value="1-5_cr">₹1-5 Crores</option>
                <option value="5-10_cr">₹5-10 Crores</option>
                <option value="10-25_cr">₹10-25 Crores</option>
                <option value="25-50_cr">₹25-50 Crores</option>
                <option value="50-100_cr">₹50-100 Crores</option>
                <option value="above_100_cr">Above ₹100 Crores</option>
              </select>
            </div>

            {/* Document Upload Section for Corporate */}
            <h3 className="font-semibold text-lg text-[#000A35] mt-8 mb-6">
              Document Upload
            </h3>

            {/* Authorized Signatory Photo ID */}
            <div>
              <label className="text-md font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                <FileText width={20} height={20} color="#B8922E" />
                Authorized Signatory Photo ID *
              </label>
              <label
                htmlFor="authSignatoryPhotoIdUpload"
                className="border-2 border-gray-300 rounded-xl p-10 md:p-12 bg-white flex flex-col items-center text-center hover:border-[#B8922E] transition cursor-pointer"
              >
                <input
                  id="authSignatoryPhotoIdUpload"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => handleCorporateFileUpload(e, setAuthSignatoryPhotoId, 5)}
                  className="hidden"
                />
                <Upload width={48} height={48} color="#B8922E" className="mb-4" />
                {authSignatoryPhotoId ? (
                  <p className="text-md font-semibold text-[#B8922E] mb-1">
                    ✓ {authSignatoryPhotoId.name}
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

            {/* Authorized Signatory Photo */}
            <div>
              <label className="text-md font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                <Camera width={20} height={20} color="#B8922E" />
                Authorized Signatory Photo *
              </label>
              <label
                htmlFor="authSignatoryPhotoUpload"
                className="border-2 border-gray-300 rounded-xl p-10 md:p-12 bg-white flex flex-col items-center text-center hover:border-[#B8922E] transition cursor-pointer"
              >
                <input
                  id="authSignatoryPhotoUpload"
                  type="file"
                  accept=".jpg,.jpeg,.png"
                  onChange={(e) => handleCorporateFileUpload(e, setAuthSignatoryPhoto, 2, ["image/jpeg", "image/jpg", "image/png"])}
                  className="hidden"
                />
                <Upload width={48} height={48} color="#B8922E" className="mb-4" />
                {authSignatoryPhoto ? (
                  <p className="text-md font-semibold text-[#B8922E] mb-1">
                    ✓ {authSignatoryPhoto.name}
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

            {/* Certificate of Incorporation */}
            <div>
              <label className="text-md font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                <FileText width={20} height={20} color="#B8922E" />
                Certificate of Incorporation *
              </label>
              <label
                htmlFor="certificateOfIncorporationUpload"
                className="border-2 border-gray-300 rounded-xl p-10 md:p-12 bg-white flex flex-col items-center text-center hover:border-[#B8922E] transition cursor-pointer"
              >
                <input
                  id="certificateOfIncorporationUpload"
                  type="file"
                  accept=".pdf"
                  onChange={(e) => handleCorporateFileUpload(e, setCertificateOfIncorporation, 10, ["application/pdf"])}
                  className="hidden"
                />
                <Upload width={48} height={48} color="#B8922E" className="mb-4" />
                {certificateOfIncorporation ? (
                  <p className="text-md font-semibold text-[#B8922E] mb-1">
                    ✓ {certificateOfIncorporation.name}
                  </p>
                ) : (
                  <>
                    <p className="text-md font-semibold text-[#000A35] mb-1">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-gray-400">PDF (Max 10MB)</p>
                  </>
                )}
              </label>
            </div>

            {/* MOA/AOA or Partnership Deed */}
            <div>
              <label className="text-md font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                <FileText width={20} height={20} color="#B8922E" />
                MOA/AOA or Partnership Deed *
              </label>
              <label
                htmlFor="moaAoaUpload"
                className="border-2 border-gray-300 rounded-xl p-10 md:p-12 bg-white flex flex-col items-center text-center hover:border-[#B8922E] transition cursor-pointer"
              >
                <input
                  id="moaAoaUpload"
                  type="file"
                  accept=".pdf"
                  onChange={(e) => handleCorporateFileUpload(e, setMoaAoa, 10, ["application/pdf"])}
                  className="hidden"
                />
                <Upload width={48} height={48} color="#B8922E" className="mb-4" />
                {moaAoa ? (
                  <p className="text-md font-semibold text-[#B8922E] mb-1">
                    ✓ {moaAoa.name}
                  </p>
                ) : (
                  <>
                    <p className="text-md font-semibold text-[#000A35] mb-1">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-gray-400">PDF (Max 10MB)</p>
                  </>
                )}
              </label>
            </div>

            {/* Board Resolution for Investment */}
            <div>
              <label className="text-md font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                <FileText width={20} height={20} color="#B8922E" />
                Board Resolution for Investment *
              </label>
              <label
                htmlFor="boardResolutionUpload"
                className="border-2 border-gray-300 rounded-xl p-10 md:p-12 bg-white flex flex-col items-center text-center hover:border-[#B8922E] transition cursor-pointer"
              >
                <input
                  id="boardResolutionUpload"
                  type="file"
                  accept=".pdf"
                  onChange={(e) => handleCorporateFileUpload(e, setBoardResolution, 10, ["application/pdf"])}
                  className="hidden"
                />
                <Upload width={48} height={48} color="#B8922E" className="mb-4" />
                {boardResolution ? (
                  <p className="text-md font-semibold text-[#B8922E] mb-1">
                    ✓ {boardResolution.name}
                  </p>
                ) : (
                  <>
                    <p className="text-md font-semibold text-[#000A35] mb-1">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-gray-400">PDF (Max 10MB)</p>
                  </>
                )}
              </label>
            </div>

            {/* Company PAN Card */}
            <div>
              <label className="text-md font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                <CreditCard width={20} height={20} color="#B8922E" />
                Company PAN Card *
              </label>
              <label
                htmlFor="companyPanCardUpload"
                className="border-2 border-gray-300 rounded-xl p-10 md:p-12 bg-white flex flex-col items-center text-center hover:border-[#B8922E] transition cursor-pointer"
              >
                <input
                  id="companyPanCardUpload"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => handleCorporateFileUpload(e, setCompanyPanCard, 5)}
                  className="hidden"
                />
                <Upload width={48} height={48} color="#B8922E" className="mb-4" />
                {companyPanCard ? (
                  <p className="text-md font-semibold text-[#B8922E] mb-1">
                    ✓ {companyPanCard.name}
                  </p>
                ) : (
                  <>
                    <p className="text-md font-semibold text-[#000A35] mb-1">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-gray-400">PDF, JPG (Max 5MB)</p>
                  </>
                )}
              </label>
            </div>

            {/* GST Registration Certificate */}
            <div>
              <label className="text-md font-semibold mb-2 block text-[#000A35] flex items-center gap-2">
                <FileText width={20} height={20} color="#B8922E" />
                GST Registration Certificate
              </label>
              <label
                htmlFor="gstCertificateUpload"
                className="border-2 border-gray-300 rounded-xl p-10 md:p-12 bg-white flex flex-col items-center text-center hover:border-[#B8922E] transition cursor-pointer"
              >
                <input
                  id="gstCertificateUpload"
                  type="file"
                  accept=".pdf"
                  onChange={(e) => handleCorporateFileUpload(e, setGstCertificate, 10, ["application/pdf"])}
                  className="hidden"
                />
                <Upload width={48} height={48} color="#B8922E" className="mb-4" />
                {gstCertificate ? (
                  <p className="text-md font-semibold text-[#B8922E] mb-1">
                    ✓ {gstCertificate.name}
                  </p>
                ) : (
                  <>
                    <p className="text-md font-semibold text-[#000A35] mb-1">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-gray-400">PDF (Max 10MB)</p>
                  </>
                )}
              </label>
            </div>
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="mt-10 w-full bg-[#C8A042] hover:bg-[#B8922E] text-white py-3 md:py-4 rounded-xl text-md font-medium transition disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isLoading ? "Processing..." : "Verify & Continue"}
        </button>

        <p className="text-center text-xs text-gray-400 mt-4">
          By continuing, {isCorporate ? "the authorized signatory agrees to our Terms & Conditions and Privacy Policy on behalf of the company/entity" : "you agree to our Terms & Conditions and Privacy Policy"}
        </p>
      </form>
    </div>
  );
}