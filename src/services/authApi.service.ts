// Authentication API Service

import { API_BASE_URL, API_ENDPOINTS, getHeaders, setAuthToken, removeAuthToken } from '../config/api.config';

/**
 * Login user
 */
export async function login(credentials: any): Promise<any> {
  try {
    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.AUTH.LOGIN}`, {
      method: 'POST',
      headers: getHeaders(false),
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Login failed');
    }

    const data = await response.json();
    
    if (data.token) {
      setAuthToken(data.token);
    }

    return data;
  } catch (error: any) {
    console.error('Login error:', error);
    throw error;
  }
}

/**
 * Register new user
 */
export async function register(userData: any): Promise<any> {
  try {
    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.AUTH.REGISTER}`, {
      method: 'POST',
      headers: getHeaders(false),
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Registration failed');
    }

    return await response.json();
  } catch (error: any) {
    console.error('Registration error:', error);
    throw error;
  }
}

/**
 * Logout user
 */
export async function logout(): Promise<void> {
  try {
    await fetch(`${API_BASE_URL}${API_ENDPOINTS.AUTH.LOGOUT}`, {
      method: 'POST',
      headers: getHeaders(),
    });
  } catch (error) {
    console.error('Logout error:', error);
  } finally {
    removeAuthToken();
  }
}

/**
 * Verify email
 */
export async function verifyEmail(token: string): Promise<any> {
  try {
    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.AUTH.VERIFY_EMAIL}`, {
      method: 'POST',
      headers: getHeaders(false),
      body: JSON.stringify({ token }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Email verification failed');
    }

    return await response.json();
  } catch (error: any) {
    console.error('Email verification error:', error);
    throw error;
  }
}

/**
 * Request password reset
 */
export async function requestPasswordReset(email: string): Promise<any> {
  try {
    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.AUTH.PASSWORD_RESET}`, {
      method: 'POST',
      headers: getHeaders(false),
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Password reset request failed');
    }

    return await response.json();
  } catch (error: any) {
    console.error('Password reset request error:', error);
    throw error;
  }
}

/**
 * Reset password with token
 */
export async function resetPassword(token: string, newPassword: string): Promise<any> {
  try {
    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.AUTH.RESET_PASSWORD}`, {
      method: 'POST',
      headers: getHeaders(false),
      body: JSON.stringify({ token, password: newPassword }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Password reset failed');
    }

    return await response.json();
  } catch (error: any) {
    console.error('Password reset error:', error);
    throw error;
  }
}

/**
 * Get user profile
 */
export async function getProfile(): Promise<any> {
  try {
    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.AUTH.PROFILE_GET}`, {
      method: 'GET',
      headers: getHeaders(),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to get profile');
    }

    return await response.json();
  } catch (error: any) {
    console.error('Get profile error:', error);
    throw error;
  }
}

/**
 * Update user profile
 */
export async function updateProfile(profileData: any): Promise<any> {
  try {
    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.AUTH.PROFILE_UPDATE}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(profileData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to update profile');
    }

    return await response.json();
  } catch (error: any) {
    console.error('Update profile error:', error);
    throw error;
  }
}