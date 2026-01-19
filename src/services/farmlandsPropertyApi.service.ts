import axios from "axios";

const API_BASE_URL = 'http://offertub-backend.caterhealth.in/api/project-owner';

// ========================================
// FARMLANDS PROPERTY INTERFACE
// ========================================

export interface FarmlandsPropertyResponse {
  message: string;
  property_id: number;
  price_per_sqft: number;
  early_bird_offer_percentage: number | null;
  gr_price_per_year: number | null;
  gr_profit_amount: number | null;
  uploads: {
    main_image_upload: {
      url: string;
      key: string;
      expires_in: number;
    } | null;
    guarantee_certificate_upload: {
      url: string;
      key: string;
      expires_in: number;
    } | null;
  };
}

export interface FarmlandProperty {
  property_id: number;
  builder_company: string;
  land_name: string;
  property_type: string; // "farmlands"
  location: string;
  project_status: string;
  launch_date: string;
  rera_registration: string;
  
  // Land Details
  acreage: string; // Total land in acres
  price_per_acre: string;
  quoted_price: string; // Total price
  
  // Farmland Specific
  soil_type: string;
  water_availability: string;
  
  // Images
  main_image_filename: string | null;
  main_image_content_type: string | null;
  
  // Timestamps
  created_at?: string;
  updated_at?: string;
  
  // Additional fields
  survey_number?: string;
  address_line_1?: string;
  address_line_2?: string | null;
  city?: string;
  state?: string;
  pincode?: string;
  landmark?: string | null;
  google_maps_pin?: string;
  latitude?: number;
  longitude?: number;
  
  // Investment related
  general_search?: boolean;
  ot_exclusive?: boolean;
  pre_launch?: boolean;
  syndicate_open_for_investment?: number;
  
  // Additional farmland fields
  property_facing?: string;
  number_of_open_sides?: number;
  width_of_facing_road?: number;
  length_of_plot?: number;
  breadth_of_plot?: number;
  any_construction_done?: boolean;
  possession_date?: string;
}

export interface FarmlandsApiResponse {
  results: FarmlandProperty[];
  count?: number;
  next?: string | null;
  previous?: string | null;
}

// ========================================
// API FUNCTIONS
// ========================================

/**
 * Get all farmlands properties for the authenticated user
 */
export const getFarmlandsProperties = async (): Promise<FarmlandsApiResponse> => {
  try {
    // Get token from localStorage or sessionStorage
    const accessToken = 
      localStorage.getItem('access_token') || 
      sessionStorage.getItem('access_token');
    
    const tokenType = 
      localStorage.getItem('token_type') || 
      sessionStorage.getItem('token_type') || 
      'Bearer';

    if (!accessToken) {
      throw new Error('No authentication token found');
    }

    const response = await axios.get<FarmlandsApiResponse>(
      `${API_BASE_URL}/farmlands/upload-property/`,
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `${tokenType} ${accessToken}`
        }
      }
    );

    return response.data;
  } catch (error: any) {
    if (error.response?.status === 401) {
      // Clear tokens on authentication failure
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      sessionStorage.removeItem('access_token');
      sessionStorage.removeItem('refresh_token');
      throw new Error('Session expired. Please login again.');
    }
    
    throw new Error(
      error.response?.data?.message || 
      error.message || 
      'Failed to fetch farmlands properties'
    );
  }
};

/**
 * Get a single farmland property by ID
 */
export const getFarmlandPropertyById = async (propertyId: number): Promise<FarmlandProperty> => {
  try {
    const accessToken = 
      localStorage.getItem('access_token') || 
      sessionStorage.getItem('access_token');
    
    const tokenType = 
      localStorage.getItem('token_type') || 
      sessionStorage.getItem('token_type') || 
      'Bearer';

    if (!accessToken) {
      throw new Error('No authentication token found');
    }

    const response = await axios.get<FarmlandProperty>(
      `${API_BASE_URL}/farmlands/upload-property/${propertyId}/`,
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `${tokenType} ${accessToken}`
        }
      }
    );

    return response.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || 
      error.message || 
      'Failed to fetch farmland property'
    );
  }
};

/**
 * Create/Upload a new farmland property
 */
export const uploadFarmlandProperty = async (propertyData: any): Promise<FarmlandsPropertyResponse> => {
  try {
    const accessToken = 
      localStorage.getItem('access_token') || 
      sessionStorage.getItem('access_token');
    
    const tokenType = 
      localStorage.getItem('token_type') || 
      sessionStorage.getItem('token_type') || 
      'Bearer';

    if (!accessToken) {
      throw new Error('No authentication token found');
    }

    const response = await axios.post<FarmlandsPropertyResponse>(
      `${API_BASE_URL}/farmlands/upload-property/`,
      propertyData,
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `${tokenType} ${accessToken}`
        }
      }
    );

    return response.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || 
      error.message || 
      'Failed to upload farmland property'
    );
  }
};

/**
 * Update an existing farmland property
 */
export const updateFarmlandProperty = async (
  propertyId: number, 
  propertyData: any
): Promise<FarmlandsPropertyResponse> => {
  try {
    const accessToken = 
      localStorage.getItem('access_token') || 
      sessionStorage.getItem('access_token');
    
    const tokenType = 
      localStorage.getItem('token_type') || 
      sessionStorage.getItem('token_type') || 
      'Bearer';

    if (!accessToken) {
      throw new Error('No authentication token found');
    }

    const response = await axios.put<FarmlandsPropertyResponse>(
      `${API_BASE_URL}/farmlands/upload-property/${propertyId}/`,
      propertyData,
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `${tokenType} ${accessToken}`
        }
      }
    );

    return response.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || 
      error.message || 
      'Failed to update farmland property'
    );
  }
};

/**
 * Delete a farmland property
 */
export const deleteFarmlandProperty = async (propertyId: number): Promise<void> => {
  try {
    const accessToken = 
      localStorage.getItem('access_token') || 
      sessionStorage.getItem('access_token');
    
    const tokenType = 
      localStorage.getItem('token_type') || 
      sessionStorage.getItem('token_type') || 
      'Bearer';

    if (!accessToken) {
      throw new Error('No authentication token found');
    }

    await axios.delete(
      `${API_BASE_URL}/farmlands/upload-property/${propertyId}/`,
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `${tokenType} ${accessToken}`
        }
      }
    );
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || 
      error.message || 
      'Failed to delete farmland property'
    );
  }
};