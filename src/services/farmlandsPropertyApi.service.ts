import axios from "axios";

// ============================
// API BASE URL
// ============================
const API_BASE_URL = 'http://offertub-backend.caterhealth.in/api/project-owner';

// ============================
// FARMLANDS PROPERTY TYPES
// ============================
export type FarmlandsPropertyType = 
  | "residential_plot"
  | "commercial_plot"
  | "industrial_plot"
  | "agricultural_plot";

// ============================
// FORM DATA INTERFACE (Frontend)
// ============================
export interface FarmlandPropertyFormData {
  // Basic Information
  propertyName: string;
  propertyType: FarmlandsPropertyType;
  propertyCategory: "plot/farmlands";
  developerName: string;
  reraNumber?: string;
  legalStatus?: string;

  // Location
  city: string;
  state: string;
  pincode: string;
  addressLine1?: string;
  addressLine2?: string;
  landmark?: string;
  latitude?: string;
  longitude?: string;
  googleMapsLink?: string;

  // Plot Specifications
  totalLandArea?: string;
  lengthOfPlot?: string;
  breadthOfPlot?: string;
  widthOfFacingRoad?: string;
  plotSizeRange?: string;
  numberOfOpenSides?: string;
  boundaryWall?: string;
  anyConstructionDone?: string;
  
  // Pricing
  totalPrice: string;
  sqftCalcType?: string;

  // Conditional Fields - Construction
  constructionDetails?: string;
  propertyFacing?: string;

  // Conditional Fields - Agricultural
  soilType?: string;
  waterSource?: string;
  currentCrop?: string;
  irrigationFacility?: string;
  irrigationType?: string;

  // Type-specific Zoning
  zoningApprovedFor?: string; // Will map to specific field based on type

  // Placement Options
  generalSearch?: boolean;
  otExclusive?: boolean;
  preLaunch?: boolean;

  // Syndicate Co-Invest
  totalInvestmentAmount?: string;
  minInvestmentPerInvestor?: string;
  maxNoOfInvestors?: string;
  lockInPeriod?: string;

  // Early Bird Offer
  earlyBirdEnabled?: boolean;
  offerStartDate?: string;
  offerEndDate?: string;
  earlyBirdDescription?: string;
  earlyBirdPrice?: string;
  postEarlyBirdPrice?: string;

  // Guaranteed Return
  guaranteedReturnEnabled?: boolean;
  lockInPeriodYears?: string;
  guaranteedReturnPercent?: string;
  returnStructure?: "monthly" | "quarterly" | "annual" | "lump_sum_at_end";
  termsConditions?: string;
  guaranteeProvider?: string;

  // Media Files
  images?: File[];
  videos?: File[];
  floorPlans?: File[];
  legalDocuments?: File[];
  udsDocuments?: File[];
  guaranteeCertificate?: File | null;
}

// ============================
// API PAYLOAD INTERFACE (Backend)
// ============================
interface FarmlandApiPayload {
  property_name: string;
  property_category: "plot/farmlands";
  property_type: FarmlandsPropertyType;
  developer_name: string;
  rera_registration_number?: string;
  legal_status?: string;
  sqft_calc_type?: string;

  // Location
  address_line_1?: string;
  address_line_2?: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  google_maps_pin?: string;
  latitude?: number;
  longitude?: number;

  // Plot Specs
  total_land_area?: number;
  length_of_plot?: number;
  breadth_of_plot?: number;
  width_of_facing_road?: number;
  plot_size_range?: string;  // CharField with choices - send as string
  no_of_open_sides?: number;
  boundary_wall?: boolean;
  any_construction_done?: string; // "yes" or "no"

  // Pricing
  total_price: number;

  // Conditional - Construction (only when any_construction_done = "yes")
  construction_details?: string;
  property_facing?: string;

  // Conditional - Agricultural
  soil_type?: string;
  water_source?: string;
  current_crop?: string;
  irrigation_facility?: string; // "yes" or "no"
  irrigation_type?: string; // Only when irrigation_facility = "yes"

  // Type-specific Zoning Fields
  zoning_approved_for_res?: string;
  zoning_approved_for_comm?: string;
  zoning_approved_for_ind?: string;
  zoning_approved_for_plots?: string;

  // Placement
  general_search?: boolean;
  ot_exclusive?: boolean;
  pre_launch?: boolean;

  // Syndicate Co-Invest
  total_investment_amount?: number;
  min_investement_per_investor?: number;
  max_no_of_investors?: number;
  lock_in_period?: number;

  // Early Bird
  early_bird_offer_start_date?: string;
  early_bird_offer_end_date?: string;
  early_bird_description?: string;
  early_bird_price?: number;
  post_early_bird_price?: number;

  // Guaranteed Return
  investment_lock_in_period_years?: number;
  guaranteed_return_percentage_per_annum?: number;
  return_structure?: string;
  terms_and_conditions?: string;
  guarantee_provider?: string;

  // Media filenames
  image_filenames?: string[];
  video_filenames?: string[];
  floor_plan_filenames?: string[];
  legal_document_filenames?: string[];
  uds_document_filenames?: string[];
  guarantee_certificate_key?: string;
}

// ============================
// API RESPONSE TYPE
// ============================
export interface FarmlandsPropertyResponse {
  message: string;
  property_id: number;
  price_per_sqft: number | null;
  sqft_calc_type: string | null;
  gr_price_per_year: number | null;
  gr_profit_amount: number | null;
  uploads: {
    images: Array<{ key: string; upload_url: string }>;
    videos: Array<{ key: string; upload_url: string }>;
    floor_plans: Array<{ key: string; upload_url: string }>;
    legal_documents: Array<{ key: string; upload_url: string }>;
    uds_documents: Array<{ key: string; upload_url: string }>;
    guarantee_certificate_upload?: { url: string; key: string; expires_in: number } | null;
  };
}

// ============================
// HELPER FUNCTIONS
// ============================
const MAX_PRICE = 999999999999.99; // Database limit: precision 10, scale 2

const parseNumber = (value: string | number | undefined): number | undefined => {
  if (value === undefined || value === null || value === '') return undefined;
  const num = typeof value === 'string' ? parseFloat(value) : value;
  return isNaN(num) ? undefined : num;
};

const validatePrice = (price: number | undefined, fieldName: string): void => {
  if (price && price > MAX_PRICE) {
    throw new Error(
      `${fieldName} exceeds maximum allowed value of ₹${MAX_PRICE.toLocaleString('en-IN')}. ` +
      `Please enter a value less than ₹10 Crore.`
    );
  }
};

const parseBoolean = (value: string | boolean | undefined): boolean | undefined => {
  if (value === undefined || value === null || value === '') return undefined;
  if (typeof value === 'boolean') return value;
  return value.toLowerCase() === 'yes' || value === 'true';
};

const getAuthHeaders = () => {
  const accessToken = localStorage.getItem("access_token") || sessionStorage.getItem("access_token");
  const tokenType = localStorage.getItem("token_type") || sessionStorage.getItem("token_type") || "Bearer";

  if (!accessToken) {
    throw new Error("No authentication token found. Please log in again.");
  }

  return {
    "Content-Type": "application/json",
    Authorization: `${tokenType} ${accessToken}`
  };
};

// Token refresh helper
const refreshAuthToken = async () => {
  const refreshToken = localStorage.getItem("refresh_token") || sessionStorage.getItem("refresh_token");
  
  if (!refreshToken) {
    throw new Error("No refresh token available. Please log in again.");
  }

  try {
    const response = await axios.post(`${API_BASE_URL}/refresh-token/`, {
      refresh: refreshToken
    });

    const { access } = response.data;
    
    // Update storage
    if (localStorage.getItem("access_token")) {
      localStorage.setItem("access_token", access);
    } else {
      sessionStorage.setItem("access_token", access);
    }

    return access;
  } catch (error) {
    console.error("Failed to refresh token:", error);
    throw new Error("Session expired. Please log in again.");
  }
};

// ============================
// MAP FORM DATA TO API PAYLOAD
// ============================
export const mapFormDataToFarmlandApiRequest = (
  formData: FarmlandPropertyFormData
): FarmlandApiPayload => {
  console.log('🔍 MAPPING START - Input formData:', JSON.stringify(formData, null, 2));
  
  // Validate prices early
  const totalPrice = parseNumber(formData.totalPrice);
  validatePrice(totalPrice, 'Total Price');
  
  const earlyBirdPrice = parseNumber(formData.earlyBirdPrice);
  validatePrice(earlyBirdPrice, 'Early Bird Price');
  
  const postEarlyBirdPrice = parseNumber(formData.postEarlyBirdPrice);
  validatePrice(postEarlyBirdPrice, 'Post Early Bird Price');
  
  const totalInvestmentAmount = parseNumber(formData.totalInvestmentAmount);
  validatePrice(totalInvestmentAmount, 'Total Investment Amount');
  
  const minInvestmentPerInvestor = parseNumber(formData.minInvestmentPerInvestor);
  validatePrice(minInvestmentPerInvestor, 'Minimum Investment Per Investor');
  
  const payload: FarmlandApiPayload = {
    // Basic Information
    property_name: formData.propertyName,
    property_category: "plot/farmlands",
    property_type: formData.propertyType,
    developer_name: formData.developerName,
    rera_registration_number: formData.reraNumber || undefined,
    legal_status: formData.legalStatus || undefined,
    sqft_calc_type: "total_land_area", // Farmlands always use land area

    // Location
    address_line_1: formData.addressLine1 || undefined,
    address_line_2: formData.addressLine2 || undefined,
    city: formData.city,
    state: formData.state,
    pincode: formData.pincode,
    landmark: formData.landmark || undefined,
    google_maps_pin: formData.googleMapsLink ? formData.googleMapsLink.substring(0, 200) : undefined,
    latitude: parseNumber(formData.latitude),
    longitude: parseNumber(formData.longitude),

    // Plot Specifications
    total_land_area: parseNumber(formData.totalLandArea),
    length_of_plot: parseNumber(formData.lengthOfPlot),
    breadth_of_plot: parseNumber(formData.breadthOfPlot),
    width_of_facing_road: parseNumber(formData.widthOfFacingRoad),
    
    no_of_open_sides: parseNumber(formData.numberOfOpenSides),
    boundary_wall: parseBoolean(formData.boundaryWall),
    
    // CRITICAL FIX: Always include any_construction_done with proper value
    // Default to "no" if not provided or if it's agricultural plot
    any_construction_done: (() => {
      const val = formData.anyConstructionDone?.toLowerCase();
      if (val === 'yes' || val === 'true') return 'yes';
      if (val === 'no' || val === 'false') return 'no';
      // Default to "no" instead of undefined
      return 'no';
    })(),

    // Pricing
    total_price: totalPrice || 0,

    // Placement Options
    general_search: formData.generalSearch ?? true,
    ot_exclusive: formData.otExclusive ?? false,
    pre_launch: formData.preLaunch ?? false,

    // Media filenames
    image_filenames: formData.images?.map(f => f.name) || [],
    video_filenames: formData.videos?.map(f => f.name) || [],
    floor_plan_filenames: formData.floorPlans?.map(f => f.name) || [],
    legal_document_filenames: formData.legalDocuments?.map(f => f.name) || [],
    uds_document_filenames: formData.udsDocuments?.map(f => f.name) || [],
    guarantee_certificate_key: formData.guaranteeCertificate?.name,
    
    // Plot size range - Send as string (backend is CharField with choices)
    plot_size_range: formData.plotSizeRange || undefined
  };

  // ============================
  // CONDITIONAL - CONSTRUCTION
  // ============================
  const constructionValue = formData.anyConstructionDone?.toLowerCase();
  const hasConstruction = constructionValue === 'yes' || constructionValue === 'true';
  
  console.log('🏗️ Construction check:', { 
    anyConstructionDone: formData.anyConstructionDone, 
    constructionValue,
    hasConstruction,
    constructionDetails: formData.constructionDetails,
    propertyFacing: formData.propertyFacing
  });

  if (hasConstruction) {
    // Only include these fields when construction is done AND they have values
    if (formData.constructionDetails) {
      payload.construction_details = formData.constructionDetails;
    }
    if (formData.propertyFacing) {
      payload.property_facing = formData.propertyFacing;
    }
    console.log('✅ Added construction fields to payload', {
      hasConstructionDetails: !!payload.construction_details,
      hasPropertyFacing: !!payload.property_facing
    });
  }

  // ============================
  // CONDITIONAL - AGRICULTURAL
  // ============================
  // ============================
// CONDITIONAL - AGRICULTURAL
// ============================
if (formData.propertyType === "agricultural_plot") {
    console.log('🌾 Agricultural plot detected - Adding agricultural fields');
    
    // 🔥 ADD THIS DEBUG LOGGING FIRST
    console.log('🔍 DEBUG - Input FormData Agricultural Fields:', {
        soilType: formData.soilType,
        waterSource: formData.waterSource,
        currentCrop: formData.currentCrop,
        irrigationFacility: formData.irrigationFacility,
        irrigationType: formData.irrigationType,
        zoningApprovedFor: formData.zoningApprovedFor,
        // Check if they're undefined or actually have values
        hasValues: {
            soilType: !!formData.soilType,
            waterSource: !!formData.waterSource,
            currentCrop: !!formData.currentCrop,
            irrigationFacility: !!formData.irrigationFacility,
            zoningApprovedFor: !!formData.zoningApprovedFor
        }
    });
    
    payload.soil_type = formData.soilType || undefined;
    payload.water_source = formData.waterSource || undefined;
    payload.current_crop = formData.currentCrop || undefined;
    payload.irrigation_facility = (() => {
      const val = formData.irrigationFacility?.toLowerCase();
      if (val === 'yes' || val === 'true') return 'yes';
      if (val === 'no' || val === 'false') return 'no';
      return undefined;
    })();
    
    const irrigationValue = formData.irrigationFacility?.toLowerCase();
    const hasIrrigation = irrigationValue === 'yes' || irrigationValue === 'true';
    
    console.log('💧 Irrigation check:', {
      irrigationFacility: formData.irrigationFacility,
      irrigationValue,
      hasIrrigation,
      irrigationType: formData.irrigationType
    });
    
    if (hasIrrigation && formData.irrigationType) {
      payload.irrigation_type = formData.irrigationType;
      console.log('✅ Added irrigation type to payload:', payload.irrigation_type);
    }
    
    // 🔥 ADD THIS LOGGING AT THE END OF AGRICULTURAL SECTION
    console.log('✅ Agricultural fields FINAL CHECK:', {
      payload_soil_type: payload.soil_type,
      payload_water_source: payload.water_source,
      payload_current_crop: payload.current_crop,
      payload_irrigation_facility: payload.irrigation_facility,
      payload_irrigation_type: payload.irrigation_type,
      // Show which are undefined
      missingInPayload: {
        soil_type: !payload.soil_type,
        water_source: !payload.water_source,
        irrigation_facility: !payload.irrigation_facility
      }
    });
}

  // ============================
  // TYPE-SPECIFIC ZONING - CRITICAL FIX FOR AGRICULTURAL PLOT
  // ============================
  console.log('🏗️ Zoning mapping check:', {
    propertyType: formData.propertyType,
    zoningApprovedFor: formData.zoningApprovedFor,
    hasZoning: !!formData.zoningApprovedFor
  });
  
  if (formData.zoningApprovedFor) {
    // CRITICAL: Check the exact property type to map to correct zoning field
    const propertyType = formData.propertyType; // Use exact value, don't normalize
    
    console.log('🏗️ Mapping zoning for property type:', propertyType);
    
    // Map to the correct backend field based on property type
    if (propertyType === "residential_plot") {
      payload.zoning_approved_for_res = formData.zoningApprovedFor;
      console.log('✅ Mapped to zoning_approved_for_res:', payload.zoning_approved_for_res);
    } else if (propertyType === "commercial_plot") {
      payload.zoning_approved_for_comm = formData.zoningApprovedFor;
      console.log('✅ Mapped to zoning_approved_for_comm:', payload.zoning_approved_for_comm);
    } else if (propertyType === "industrial_plot") {
      payload.zoning_approved_for_ind = formData.zoningApprovedFor;
      console.log('✅ Mapped to zoning_approved_for_ind:', payload.zoning_approved_for_ind);
    } else if (propertyType === "agricultural_plot") {
      // CRITICAL FIX: Agricultural plots use zoning_approved_for_plots
      payload.zoning_approved_for_plots = formData.zoningApprovedFor;
      console.log('✅ Mapped to zoning_approved_for_plots (AGRICULTURAL):', payload.zoning_approved_for_plots);
    } else {
      console.warn('⚠️ Unknown property type for zoning:', propertyType);
      console.warn('⚠️ Zoning value that could not be mapped:', formData.zoningApprovedFor);
    }
  } else {
    console.log('ℹ️ No zoning value provided, skipping zoning fields');
  }

  // ============================
  // SYNDICATE CO-INVEST
  // ============================
  if (formData.totalInvestmentAmount) {
    payload.total_investment_amount = totalInvestmentAmount;
    payload.min_investement_per_investor = minInvestmentPerInvestor;
    payload.max_no_of_investors = parseNumber(formData.maxNoOfInvestors);
    payload.lock_in_period = parseNumber(formData.lockInPeriod);
  }

  // ============================
  // EARLY BIRD OFFER
  // ============================
  if (formData.earlyBirdEnabled && formData.earlyBirdPrice && formData.postEarlyBirdPrice) {
    payload.early_bird_offer_start_date = formData.offerStartDate || undefined;
    payload.early_bird_offer_end_date = formData.offerEndDate || undefined;
    payload.early_bird_description = formData.earlyBirdDescription || undefined;
    payload.early_bird_price = earlyBirdPrice;
    payload.post_early_bird_price = postEarlyBirdPrice;
  }

  // ============================
  // GUARANTEED RETURN
  // ============================
  if (formData.guaranteedReturnEnabled) {
    payload.investment_lock_in_period_years = parseNumber(formData.lockInPeriodYears);
    payload.guaranteed_return_percentage_per_annum = parseNumber(formData.guaranteedReturnPercent);
    payload.return_structure = formData.returnStructure || undefined;
    payload.terms_and_conditions = formData.termsConditions || undefined;
    payload.guarantee_provider = formData.guaranteeProvider || undefined;
  }

  // Filter out undefined values to keep payload clean
  // BUT keep any_construction_done even if it's "no"
  Object.keys(payload).forEach(key => {
    const value = payload[key as keyof FarmlandApiPayload];
    if (value === undefined && key !== 'any_construction_done') {
      delete payload[key as keyof FarmlandApiPayload];
    }
  });

  console.log('✅ MAPPING COMPLETE - Final payload:', JSON.stringify(payload, null, 2));
  return payload;
};

// ============================
// CREATE FARMLAND PROPERTY
// ============================
const createFarmlandProperty = async (payload: FarmlandApiPayload): Promise<FarmlandsPropertyResponse> => {
  try {
    console.log('📤 Sending farmland property payload:', JSON.stringify(payload, null, 2));
    
    const response = await axios.post(
      `${API_BASE_URL}/farmland/upload-property/`,
      payload,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (error: any) {
    // If token expired, try to refresh and retry once
    if (error.response?.status === 401 || error.response?.data?.code === "token_not_valid") {
      console.log("🔄 Token expired, attempting refresh...");
      try {
        await refreshAuthToken();
        console.log("✅ Token refreshed, retrying request...");
        
        // Retry the request with new token
        const retryResponse = await axios.post(
          `${API_BASE_URL}/farmland/upload-property/`,
          payload,
          { headers: getAuthHeaders() }
        );
        return retryResponse.data;
      } catch (refreshError: any) {
        console.error("❌ Token refresh failed:", refreshError);
        throw new Error("Your session has expired. Please log in again.");
      }
    }
    
    // Enhanced error parsing
    const errorData = error.response?.data;
    let errorMessage = "Failed to create farmland property";
    
    console.error("❌ Full Error Response:", {
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: errorData,
      headers: error.response?.headers
    });
    
    if (errorData) {
      if (typeof errorData === 'object') {
        // Check for various error formats
        if (errorData.error) {
          errorMessage = errorData.error;
          if (errorData.fields) {
            errorMessage += `\n\nIssue with fields: ${errorData.fields.join(', ')}`;
          }
          if (errorData.missing_fields) {
            errorMessage += `\n\nMissing required fields: ${errorData.missing_fields.join(', ')}`;
          }
        } else if (errorData.detail) {
          errorMessage = errorData.detail;
        } else if (errorData.message) {
          errorMessage = errorData.message;
        } else {
          // Try to extract field-level errors
          const fieldErrors: string[] = [];
          Object.entries(errorData).forEach(([field, errors]) => {
            if (Array.isArray(errors)) {
              fieldErrors.push(`${field}: ${errors.join(', ')}`);
            } else if (typeof errors === 'string') {
              fieldErrors.push(`${field}: ${errors}`);
            }
          });
          
          if (fieldErrors.length > 0) {
            errorMessage = `Validation errors:\n${fieldErrors.join('\n')}`;
          } else {
            errorMessage = JSON.stringify(errorData, null, 2);
          }
        }
      } else if (typeof errorData === 'string') {
        if (errorData.includes('ValidationError')) {
          // Extract validation error from HTML response
          const match = errorData.match(/<pre class="exception_value">(.*?)<\/pre>/);
          if (match) {
            errorMessage = match[1].replace(/&#x27;/g, "'").replace(/&quot;/g, '"');
          } else {
            errorMessage = errorData;
          }
        } else {
          errorMessage = errorData;
        }
      }
    }
    
    console.error("❌ Farmland Property Creation Error:", errorMessage);
    throw new Error(errorMessage);
  }
};

// ============================
// UPLOAD FILE TO S3
// ============================
const uploadFileToS3 = async (presignedUrl: string, file: File): Promise<void> => {
  try {
    await axios.put(presignedUrl, file, {
      headers: { "Content-Type": file.type }
    });
  } catch (error: any) {
    console.error(`❌ S3 Upload Error for ${file.name}:`, error.message);
    throw new Error(`Failed to upload ${file.name}`);
  }
};

// ============================
// MAIN UPLOAD FUNCTION
// ============================
export const createFarmlandPropertyWithFiles = async (
  formData: FarmlandPropertyFormData,
  onProgress?: (current: number, total: number, fileName: string) => void
): Promise<{
  propertyData: FarmlandsPropertyResponse;
  uploadSuccess: boolean;
  uploadErrors: string[];
}> => {
  console.log("📤 Starting Farmland Property Upload...");
  console.log("📋 Form Data:", formData);

  // Step 1: Map form data to API payload
  const apiPayload = mapFormDataToFarmlandApiRequest(formData);
  console.log("📦 API Payload:", apiPayload);

  // Step 2: Create property and get presigned URLs
  const propertyResponse = await createFarmlandProperty(apiPayload);
  console.log("✅ Property Created:", propertyResponse);

  const uploadErrors: string[] = [];
  let uploadSuccess = true;

  // Step 3: Calculate total files for progress tracking
  const filesToUpload = [
    ...(formData.images || []),
    ...(formData.videos || []),
    ...(formData.floorPlans || []),
    ...(formData.legalDocuments || []),
    ...(formData.udsDocuments || []),
    ...(formData.guaranteeCertificate ? [formData.guaranteeCertificate] : [])
  ];

  let uploadedFiles = 0;
  const totalFiles = filesToUpload.length;

  console.log(`📊 Total files to upload: ${totalFiles}`);

  // Step 4: Upload files using presigned URLs
  const uploadGroups = [
    { files: formData.images, urls: propertyResponse.uploads.images, type: "images" },
    { files: formData.videos, urls: propertyResponse.uploads.videos, type: "videos" },
    { files: formData.floorPlans, urls: propertyResponse.uploads.floor_plans, type: "floor plans" },
    { files: formData.legalDocuments, urls: propertyResponse.uploads.legal_documents, type: "legal documents" },
    { files: formData.udsDocuments, urls: propertyResponse.uploads.uds_documents, type: "UDS documents" }
  ];

  for (const group of uploadGroups) {
    if (!group.files || group.files.length === 0) continue;
    if (!group.urls || group.urls.length === 0) {
      console.warn(`⚠️ No presigned URLs for ${group.type}`);
      continue;
    }

    for (let i = 0; i < Math.min(group.files.length, group.urls.length); i++) {
      try {
        uploadedFiles++;
        console.log(`⬆️ Uploading ${group.type} [${uploadedFiles}/${totalFiles}]: ${group.files[i].name}`);
        
        if (onProgress) {
          onProgress(uploadedFiles, totalFiles, group.files[i].name);
        }

        await uploadFileToS3(group.urls[i].upload_url, group.files[i]);
        console.log(`✅ Uploaded: ${group.files[i].name}`);
      } catch (err: any) {
        const errorMsg = `Failed to upload ${group.type}: ${group.files[i].name}`;
        console.error(`❌ ${errorMsg}`, err);
        uploadErrors.push(errorMsg);
        uploadSuccess = false;
      }
    }
  }

  // Step 5: Upload guarantee certificate separately (if exists)
  if (formData.guaranteeCertificate && propertyResponse.uploads.guarantee_certificate_upload) {
    try {
      uploadedFiles++;
      console.log(`⬆️ Uploading guarantee certificate [${uploadedFiles}/${totalFiles}]`);
      
      if (onProgress) {
        onProgress(uploadedFiles, totalFiles, formData.guaranteeCertificate.name);
      }

      await uploadFileToS3(
        propertyResponse.uploads.guarantee_certificate_upload.url,
        formData.guaranteeCertificate
      );
      console.log(`✅ Uploaded guarantee certificate`);
    } catch (err: any) {
      const errorMsg = "Failed to upload guarantee certificate";
      console.error(`❌ ${errorMsg}`, err);
      uploadErrors.push(errorMsg);
      uploadSuccess = false;
    }
  }

  console.log("🎉 Upload process completed");
  console.log(`✅ Success: ${uploadSuccess}`);
  console.log(`📊 Errors: ${uploadErrors.length}`);

  return {
    propertyData: propertyResponse,
    uploadSuccess,
    uploadErrors
  };
};

// ============================
// EXPORT CONVENIENCE FUNCTION
// ============================
export const uploadFarmlandProperty = createFarmlandPropertyWithFiles;

// Also export the mapping function for use in the upload component
export const mapFormToFarmlandPayload = mapFormDataToFarmlandApiRequest;

// ============================
// VALIDATION HELPER
// ============================
export const validateFarmlandProperty = (formData: FarmlandPropertyFormData): string[] => {
  const errors: string[] = [];

  // Basic Required Fields
  if (!formData.propertyName?.trim()) errors.push("Property name is required");
  if (!formData.propertyType) errors.push("Property type is required");
  if (!formData.developerName?.trim()) errors.push("Developer name is required");
  if (!formData.city?.trim()) errors.push("City is required");
  if (!formData.state?.trim()) errors.push("State is required");
  if (!formData.pincode?.trim()) errors.push("Pincode is required");
  
  const totalPrice = parseFloat(formData.totalPrice);
  if (!formData.totalPrice || totalPrice <= 0) {
    errors.push("Total price is required and must be greater than 0");
  } else if (totalPrice > MAX_PRICE) {
    errors.push(`Total price cannot exceed ₹${MAX_PRICE.toLocaleString('en-IN')} (₹10 Crore)`);
  }

  // Conditional Validation - Construction
  const constructionValue = formData.anyConstructionDone?.toLowerCase();
  if (constructionValue === 'yes' || constructionValue === 'true') {
    if (!formData.constructionDetails?.trim()) {
      errors.push("Construction details are required when construction is done");
    }
    if (!formData.propertyFacing?.trim()) {
      errors.push("Property facing is required when construction is done");
    }
  }

  // Conditional Validation - Agricultural
  if (formData.propertyType === "agricultural_plot") {
    const irrigationValue = formData.irrigationFacility?.toLowerCase();
    if (irrigationValue === 'yes' || irrigationValue === 'true') {
      if (!formData.irrigationType?.trim()) {
        errors.push("Irrigation type is required when irrigation facility is available");
      }
    }
  }

  // Early Bird Validation
  if (formData.earlyBirdEnabled) {
    if (!formData.earlyBirdPrice || !formData.postEarlyBirdPrice) {
      errors.push("Both early bird and post early bird prices are required");
    } else {
      const earlyPrice = parseFloat(formData.earlyBirdPrice);
      const postPrice = parseFloat(formData.postEarlyBirdPrice);
      
      if (earlyPrice > MAX_PRICE) {
        errors.push(`Early bird price cannot exceed ₹${MAX_PRICE.toLocaleString('en-IN')} (₹10 Crore)`);
      }
      if (postPrice > MAX_PRICE) {
        errors.push(`Post early bird price cannot exceed ₹${MAX_PRICE.toLocaleString('en-IN')} (₹10 Crore)`);
      }
      if (earlyPrice >= postPrice) {
        errors.push("Early bird price must be less than post early bird price");
      }
    }
  }

  // Syndicate Investment Validation
  if (formData.totalInvestmentAmount) {
    const investmentAmount = parseFloat(formData.totalInvestmentAmount);
    if (investmentAmount > MAX_PRICE) {
      errors.push(`Total investment amount cannot exceed ₹${MAX_PRICE.toLocaleString('en-IN')} (₹10 Crore)`);
    }
  }
  
  if (formData.minInvestmentPerInvestor) {
    const minInvestment = parseFloat(formData.minInvestmentPerInvestor);
    if (minInvestment > MAX_PRICE) {
      errors.push(`Minimum investment per investor cannot exceed ₹${MAX_PRICE.toLocaleString('en-IN')} (₹10 Crore)`);
    }
  }

  // Guaranteed Return Validation
  if (formData.guaranteedReturnEnabled) {
    if (!formData.lockInPeriodYears) errors.push("Lock-in period is required for guaranteed returns");
    if (!formData.guaranteedReturnPercent) errors.push("Guaranteed return percentage is required");
    if (!formData.returnStructure) errors.push("Return structure is required");
    if (!formData.guaranteeProvider?.trim()) errors.push("Guarantee provider is required");
  }

  return errors;
};