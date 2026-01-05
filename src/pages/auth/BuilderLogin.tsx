import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import ContactForm from '../ContactForm';
import ForgotPassword from "./ForgotPassword";

interface LoginResponse {
  message: string;
  role: string;
  access_token: string;
  refresh_token: string;
  token_type: string;
}

const BuilderLogin: React.FC = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    // Clear error when user starts typing
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await axios.post<LoginResponse>(
        'http://offertub-backend.caterhealth.in/api/project-owner/login/',
        {
          email: formData.email,
          password: formData.password,
        }
      );

      console.log('Login successful:', response.data);

      // Store tokens in localStorage or sessionStorage based on "Remember Me"
      const storage = formData.rememberMe ? localStorage : sessionStorage;
      
      storage.setItem('access_token', response.data.access_token);
      storage.setItem('refresh_token', response.data.refresh_token);
      storage.setItem('token_type', response.data.token_type);
      storage.setItem('user_role', response.data.role);
      storage.setItem('user_email', formData.email);

      // Optional: Set axios default authorization header
      axios.defaults.headers.common['Authorization'] = 
        `${response.data.token_type} ${response.data.access_token}`;

      // Redirect to builder dashboard or appropriate page
      navigate('/builder-dashboard'); 
      
    } catch (err: any) {
      console.error('Login error:', err);
      
      if (err.response) {
        // Server responded with error
        if (err.response.status === 401) {
          setError('Invalid email or password. Please try again.');
        } else if (err.response.status === 403) {
          setError('Account not verified. Please check your email.');
        } else {
          setError(
            err.response.data?.message || 
            err.response.data?.error || 
            'Login failed. Please try again.'
          );
        }
      } else if (err.request) {
        // Request made but no response
        setError('Network error. Please check your connection.');
      } else {
        
        setError('An unexpected error occurred.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAccount = () => {
    navigate('/builder-registration');
  };

  const [isContactFormOpen, setIsContactFormOpen] = useState(false);
   const [isForgotOpen, setIsForgotOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Logo Section */}
      <div className="md:w-[220px] lg:w-[240px] xl:w-[260px] w-full 
                      flex justify-center md:items-start items-center 
                      pt-6 md:pt-10">
        <a href="/property-search">
          <img
            src="/assets/images/OfferTub-Logo.svg"
            alt="Logo"
            className="h-16 sm:h-20 md:h-24 mb-4 md:mb-6"
          />
        </a>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-lg">
          {/* Error Message */}
          {error && (
            <div className="mb-6 bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
              <p className="font-medium">Login Failed</p>
              <p className="text-sm mt-1">{error}</p>
            </div>
          )}

          {/* Login Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
            {/* Header */}
            <div className="mb-8 text-center">
              <h1 className="text-2xl md:text-3xl font-bold text-[#000A35] mb-2">
                Sign In As Builder
              </h1>
              <p className="text-sm text-gray-600">
                Enter your credentials to access your account
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Address */}
              <div>
                <label
                  htmlFor="email"
                  className="flex items-center gap-2 text-sm font-semibold text-[#000A35] mb-2"
                >
                  <Mail className="w-4 h-4 text-yellow-600" />
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  required
                  disabled={loading}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all text-gray-900 placeholder:text-gray-400 disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="flex items-center gap-2 text-sm font-semibold text-[#000A35] mb-2"
                >
                  <Lock className="w-4 h-4 text-yellow-600" />
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    disabled={loading}
                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all text-gray-900 placeholder:text-gray-400 disabled:bg-gray-100 disabled:cursor-not-allowed"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={loading}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 disabled:opacity-50"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    disabled={loading}
                    className="w-4 h-4 rounded border-gray-300 text-yellow-600 focus:ring-yellow-500 disabled:opacity-50"
                  />
                  <span className="text-sm text-gray-700">Remember me</span>
                </label>
                <button
                  type="button"
                  onClick={() => setIsForgotOpen(true)}
                  className="text-sm text-[#C69A31] font-medium hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              {/* Sign In Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#C69A31] text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md flex items-center justify-center gap-2 hover:bg-[#B38928] disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Signing In...
                    </>
                  ) : (
                    <>
                      Sign In
                      <span>→</span>
                    </>
                  )}
                </button>
              </div>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">or</span>
                </div>
              </div>

              {/* Create New Account Button */}
              <div>
                <button
                  type="button"
                  onClick={handleCreateAccount}
                  disabled={loading}
                  className="w-full bg-white border-2 border-yellow-600 text-yellow-600 hover:bg-yellow-50 font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Create New Account
                  <span>→</span>
                </button>
              </div>
            </form>

            {/* Security Notice */}
            <div className="mt-8 text-center">
              <p className="text-xs text-gray-500 flex items-center justify-center gap-2">
                <Lock className="w-3 h-3" />
                Secure login • End-to-end encrypted
              </p>
            </div>
          </div>

          {/* Footer Help Text */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">
              Need help?{' '}
              <button
                onClick={() => setIsContactFormOpen(true)}
                className="text-[#C69A31] font-medium hover:underline"
              >
                Contact our team
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* Contact Form Modal */}
      {isContactFormOpen && (
        <ContactForm isOpen={isContactFormOpen} onClose={() => setIsContactFormOpen(false)} />
      )}
      <ForgotPassword
        isOpen={isForgotOpen}
        onClose={() => setIsForgotOpen(false)}
      />
    </div>
  );
};

export default BuilderLogin;