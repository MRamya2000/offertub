// API Configuration
// Update these values when you get them from backend team

// Base URL - Change this based on environment
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

// API Endpoints
export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/api/login/',
    REGISTER: '/api/investor_register/',
    LOGOUT: '/api/investor/logout/',
    VERIFY_EMAIL: '/api/verify-email/',
    PASSWORD_RESET: '/api/investor-password-reset-request/',
    RESET_PASSWORD: '/api/investor/reset-password/',
    PROFILE_GET: '/api/investor/profile-get(register)/',
    PROFILE_UPDATE: '/api/investor/profile/update/',
  },

  // Residential Properties
  RESIDENTIAL: {
    CREATE: '/api/Residential-project-create/',
    LIST: '/api/Residential-project-list/',
    UPDATE: (id: number) => `/api/Residential-project-update/${id}/`,
    DELETE: (id: number) => `/api/Residential-project-delete/${id}/`,
  },

  // Commercial Properties
  COMMERCIAL: {
    CREATE: '/api/commercial-project-create/',
    LIST: '/api/commercial-project-list/',
    UPDATE: (id: number) => `/api/commercial-project-update/${id}/`,
    DELETE: (id: number) => `/api/Commercial-project-delete/${id}/`,
  },

  // Farmland Properties
  FARMLAND: {
    CREATE: '/api/farmland-project-create/',
    LIST: '/api/farmland-project-list/',
    UPDATE: (id: number) => `/api/farmland-project-update/${id}/`,
    DELETE: (id: number) => `/api/farmland-project-delete/${id}/`,
  },
};

// Token Management
export const TOKEN_KEY = 'offertub_auth_token';

export const getAuthToken = (): string | null => {
  return localStorage.getItem(TOKEN_KEY);
};

export const setAuthToken = (token: string): void => {
  localStorage.setItem(TOKEN_KEY, token);
};

export const removeAuthToken = (): void => {
  localStorage.removeItem(TOKEN_KEY);
};

export const isAuthenticated = (): boolean => {
  return !!getAuthToken();
};

// Default Headers
export const getHeaders = (includeAuth: boolean = true): Record<string, string> => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (includeAuth) {
    const token = getAuthToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  return headers;
};

// Headers for multipart/form-data (file uploads)
export const getMultipartHeaders = (includeAuth: boolean = true): Record<string, string> => {
  const headers: Record<string, string> = {};

  if (includeAuth) {
    const token = getAuthToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  return headers;
};