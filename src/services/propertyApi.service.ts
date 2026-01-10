// Property API Service

import { API_BASE_URL, API_ENDPOINTS, getHeaders, getMultipartHeaders } from '../config/api.config';

async function apiCall<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
    const contentType = response.headers.get('content-type');
    const isJson = contentType?.includes('application/json');

    if (!response.ok) {
      if (isJson) {
        const errorData = await response.json();
        throw new Error(errorData.message || errorData.error || 'API request failed');
      } else {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
    }

    return isJson ? await response.json() : ({} as T);
  } catch (error: any) {
    console.error('API Error:', error);
    throw error;
  }
}

// RESIDENTIAL PROPERTY APIs
export async function createResidentialProperty(data: any): Promise<any> {
  return apiCall<any>(API_ENDPOINTS.RESIDENTIAL.CREATE, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(data),
  });
}

export async function getResidentialProperties(params?: any): Promise<any> {
  const queryParams = new URLSearchParams();
  if (params?.page) queryParams.append('page', params.page.toString());
  if (params?.page_size) queryParams.append('page_size', params.page_size.toString());
  if (params?.property_type) queryParams.append('property_type', params.property_type);

  const endpoint = `${API_ENDPOINTS.RESIDENTIAL.LIST}?${queryParams.toString()}`;
  return apiCall<any>(endpoint, { method: 'GET', headers: getHeaders() });
}

export async function getResidentialPropertyById(id: number): Promise<any> {
  return apiCall<any>(`${API_ENDPOINTS.RESIDENTIAL.LIST}${id}/`, {
    method: 'GET',
    headers: getHeaders(),
  });
}

export async function updateResidentialProperty(id: number, data: any): Promise<any> {
  return apiCall<any>(API_ENDPOINTS.RESIDENTIAL.UPDATE(id), {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(data),
  });
}

export async function deleteResidentialProperty(id: number): Promise<void> {
  return apiCall<void>(API_ENDPOINTS.RESIDENTIAL.DELETE(id), {
    method: 'DELETE',
    headers: getHeaders(),
  });
}

// COMMERCIAL PROPERTY APIs
export async function createCommercialProperty(data: any): Promise<any> {
  return apiCall<any>(API_ENDPOINTS.COMMERCIAL.CREATE, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(data),
  });
}

export async function getCommercialProperties(params?: any): Promise<any> {
  const queryParams = new URLSearchParams();
  if (params?.page) queryParams.append('page', params.page.toString());
  if (params?.page_size) queryParams.append('page_size', params.page_size.toString());

  const endpoint = `${API_ENDPOINTS.COMMERCIAL.LIST}?${queryParams.toString()}`;
  return apiCall<any>(endpoint, { method: 'GET', headers: getHeaders() });
}

export async function updateCommercialProperty(id: number, data: any): Promise<any> {
  return apiCall<any>(API_ENDPOINTS.COMMERCIAL.UPDATE(id), {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(data),
  });
}

export async function deleteCommercialProperty(id: number): Promise<void> {
  return apiCall<void>(API_ENDPOINTS.COMMERCIAL.DELETE(id), {
    method: 'DELETE',
    headers: getHeaders(),
  });
}

// FARMLAND PROPERTY APIs
export async function createFarmlandProperty(data: any): Promise<any> {
  return apiCall<any>(API_ENDPOINTS.FARMLAND.CREATE, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(data),
  });
}

export async function getFarmlandProperties(params?: any): Promise<any> {
  const queryParams = new URLSearchParams();
  if (params?.page) queryParams.append('page', params.page.toString());
  if (params?.page_size) queryParams.append('page_size', params.page_size.toString());

  const endpoint = `${API_ENDPOINTS.FARMLAND.LIST}?${queryParams.toString()}`;
  return apiCall<any>(endpoint, { method: 'GET', headers: getHeaders() });
}

export async function updateFarmlandProperty(id: number, data: any): Promise<any> {
  return apiCall<any>(API_ENDPOINTS.FARMLAND.UPDATE(id), {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(data),
  });
}

export async function deleteFarmlandProperty(id: number): Promise<void> {
  return apiCall<void>(API_ENDPOINTS.FARMLAND.DELETE(id), {
    method: 'DELETE',
    headers: getHeaders(),
  });
}

// IMAGE UPLOAD
export async function uploadPropertyImage(file: File, propertyType: string): Promise<any> {
  const formData = new FormData();
  formData.append('image', file);
  formData.append('property_type', propertyType);

  const endpoint = `/api/${propertyType}-project-image-upload/`;
  return apiCall<any>(endpoint, {
    method: 'POST',
    headers: getMultipartHeaders(),
    body: formData,
  });
}

export async function uploadPropertyImages(files: File[], propertyType: string): Promise<any[]> {
  const uploadPromises = files.map(file => uploadPropertyImage(file, propertyType));
  return Promise.all(uploadPromises);
}

// MAP FORM DATA TO API FORMAT
export function mapFormDataToApiRequest(formData: any, propertyType: string): any {
  const baseData = {
    builder_company: formData.developerName || '',
    building_name: formData.propertyName || '',
    property_type: propertyType,
    location: `${formData.addressLine1}, ${formData.city}, ${formData.state}`,
    project_status: formData.specifications?.constructionStatus || formData.constructionStatus || '',
    launch_date: formData.specifications?.launchDate || formData.launchDate || '',
    rera_registration: formData.reraNumber || '',
  };

  if (propertyType === 'residential') {
    return {
      ...baseData,
      property_type: 'residential',
      bedrooms: parseInt(formData.specifications?.numberOfBedrooms || '0'),
      baths: parseInt(formData.specifications?.numberOfBathrooms || '0'),
      sq_feet: parseFloat(formData.specifications?.totalCarpetArea || '0'),
      price_per_sqft: parseFloat(formData.specifications?.pricePerSqFt || '0'),
      quoted_price: parseFloat(formData.specifications?.totalPrice || '0'),
      total_land_area: formData.specifications?.totalLandArea || '',
      towers: parseInt(formData.specifications?.totalTowersBlocks || '1'),
      total_units: parseInt(formData.specifications?.totalUnitsInProject || '0'),
      total_floors: formData.specifications?.totalFloorsPerTower || '',
      open_space_percent: '35%',
      parking_spaces: 10,
      specifications: formData.specifications,
    };
  }

  if (propertyType === 'commercial') {
    return {
      ...baseData,
      property_type: 'commercial',
      sq_feet: parseFloat(formData.specifications?.totalCarpetArea || '0'),
      price_per_sqft: parseFloat(formData.specifications?.pricePerSqFt || '0'),
      quoted_price: parseFloat(formData.specifications?.totalPrice || '0'),
      total_land_area: formData.specifications?.totalLandArea || '',
      total_units: parseInt(formData.specifications?.totalOfficeUnits || '0'),
      total_floors: formData.specifications?.totalFloors || '',
      parking_spaces: 10,
      specifications: formData.specifications,
    };
  }

  return {
    ...baseData,
    property_type: 'farmland',
    total_land_area: formData.specifications?.totalLandArea || '',
    quoted_price: parseFloat(formData.specifications?.totalPrice || '0'),
    specifications: formData.specifications,
  };
}