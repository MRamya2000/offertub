// API Type Definitions

// ============================================
// Common Types
// ============================================

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface ApiError {
  error: string;
  message?: string;
  details?: any;
}

export interface PaginationParams {
  page?: number;
  page_size?: number;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

// ============================================
// Authentication Types
// ============================================

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id: number;
    email: string;
    name: string;
  };
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  phone?: string;
}

// ============================================
// Property Types - Based on Postman Collection
// ============================================

export interface ResidentialPropertyRequest {
  // Basic Information
  builder_company: string;
  building_name: string;
  property_type: 'residential';
  location: string;
  project_status: string;
  launch_date: string;
  rera_registration: string;

  // Property Details
  bedrooms: number;
  baths: number;
  sq_feet: number;
  price_per_sqft: number;
  quoted_price: number;

  // Project Details
  total_land_area: string;
  towers: number;
  total_units: number;
  total_floors: string;
  open_space_percent: string;
  parking_spaces: number;

  // Images
  main_image_filename?: string;
  main_image_content_type?: string;

  // Additional fields from your dynamic form
  specifications?: {
    [key: string]: any;
  };
}

export interface CommercialPropertyRequest {
  builder_company: string;
  building_name: string;
  property_type: 'commercial';
  location: string;
  project_status: string;
  launch_date: string;
  rera_registration: string;

  // Commercial specific
  sq_feet: number;
  price_per_sqft: number;
  quoted_price: number;
  total_land_area: string;
  total_units: number;
  total_floors: string;
  parking_spaces: number;

  // Images
  main_image_filename?: string;
  main_image_content_type?: string;

  // Additional fields
  specifications?: {
    [key: string]: any;
  };
}

export interface FarmlandPropertyRequest {
  builder_company: string;
  building_name: string;
  property_type: 'farmland';
  location: string;
  project_status: string;
  launch_date: string;

  // Farmland specific
  total_land_area: string;
  quoted_price: number;

  // Images
  main_image_filename?: string;
  main_image_content_type?: string;

  // Additional fields
  specifications?: {
    [key: string]: any;
  };
}

export interface PropertyResponse {
  id: number;
  builder_company: string;
  building_name: string;
  property_type: string;
  location: string;
  project_status: string;
  launch_date: string;
  rera_registration: string;
  quoted_price: number;
  created_at: string;
  updated_at: string;
  main_image_url?: string;
  [key: string]: any;
}

// ============================================
// Image Upload Types
// ============================================

export interface ImageUploadResponse {
  url: string;
  filename: string;
  content_type: string;
}

// ============================================
// Form Data Mapping
// ============================================

// This maps your frontend form data to backend API format
export interface PropertyFormData {
  // Basic Info
  propertyName: string;
  propertyType: string;
  propertyCategory: string;
  developerName: string;
  reraNumber: string;
  addressLine1: string;
  city: string;
  state: string;
  
  // Dynamic specifications
  specifications: {
    [key: string]: any;
  };

  // Other fields...
  [key: string]: any;
}

// Helper type to convert form data to API request
export type PropertyApiRequest = 
  | ResidentialPropertyRequest 
  | CommercialPropertyRequest 
  | FarmlandPropertyRequest;