import React, { useState } from 'react';
import { User, Phone, Mail, Lock, Loader2 } from 'lucide-react';
import axios from 'axios';

interface FormData {
    fullName: string;
    contact: string;
    email: string;
    password: string;
}

interface ApiResponse {
    message: string;
    user_id: number;
    role: string;
    is_verified: boolean;
}

const BuilderRegistrationPage: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        fullName: '',
        contact: '',
        email: '',
        password: '',
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
        // Clear error when user starts typing
        if (error) setError(null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const response = await axios.post<ApiResponse>(
                'http://offertub-backend.caterhealth.in/api/project-owner/register/',
                // 'http://127.0.0.1:8000/api/project-owner/register/',
                {
                    full_name: formData.fullName,
                    email: formData.email,
                    password: formData.password,
                    contact: formData.contact,
                }
            );

            console.log('Registration successful:', response.data);
            setSuccess(true);

            // Optional: Reset form
            setFormData({
                fullName: '',
                contact: '',
                email: '',
                password: '',
            });

            // Optional: Redirect or show success message
            // You can redirect to login or verification page after a delay
            setTimeout(() => {
                // window.location.href = '/login';
                // or use React Router: navigate('/login');
            }, 2000);

        } catch (err: any) {
            console.error('Registration error:', err);
            
            // Handle different error scenarios
            if (err.response) {
                // Server responded with error
                setError(
                    err.response.data?.message || 
                    err.response.data?.error || 
                    'Registration failed. Please try again.'
                );
            } else if (err.request) {
                // Request made but no response
                setError('Network error. Please check your connection.');
            } else {
                // Something else happened
                setError('An unexpected error occurred.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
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
            <div className="flex-1 flex items-start justify-center pt-12 px-4">
                <div className="w-full max-w-2xl">
                    {/* Success Message */}
                    {success && (
                        <div className="mb-6 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
                            <p className="font-medium">Registration Successful!</p>
                            <p className="text-sm mt-1">
                                A verification email has been sent to your email address. 
                                Please check your inbox to verify your account.
                            </p>
                        </div>
                    )}

                    {/* Error Message */}
                    {error && (
                        <div className="mb-6 bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
                            <p className="font-medium">Registration Failed</p>
                            <p className="text-sm mt-1">{error}</p>
                        </div>
                    )}

                    {/* Registration Form Card */}
                    <div className="bg-white rounded-3xl shadow-sm p-8">
                        {/* Header */}
                        <div className="mb-8">
                            <h1 className="text-3xl font-semibold text-[#000A35] mb-2">
                                Builder Registration
                            </h1>
                            <p className="text-gray-600">
                                Please provide accurate information as per your official documents
                            </p>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Full Name */}
                            <div>
                                <label
                                    htmlFor="fullName"
                                    className="flex items-center gap-2 text-sm font-medium text-[#000A35] mb-2"
                                >
                                    <User className="w-4 h-4 text-[#C69A31]" />
                                    Full Name (As per PAN) *
                                </label>
                                <input
                                    type="text"
                                    id="fullName"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    required
                                    disabled={loading}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                                />
                            </div>

                            {/* Contact Number */}
                            <div>
                                <label
                                    htmlFor="contact"
                                    className="flex items-center gap-2 text-sm font-medium text-[#000A35] mb-2"
                                >
                                    <Phone className="w-4 h-4 text-[#C69A31]" />
                                    Contact Number *
                                </label>
                                <input
                                    type="tel"
                                    id="contact"
                                    name="contact"
                                    value={formData.contact}
                                    onChange={handleChange}
                                    placeholder="Enter your contact number"
                                    required
                                    disabled={loading}
                                    pattern="[0-9]{10}"
                                    title="Please enter a valid 10-digit phone number"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label
                                    htmlFor="email"
                                    className="flex items-center gap-2 text-sm font-medium text-[#000A35] mb-2"
                                >
                                    <Mail className="w-4 h-4 text-[#C69A31]" />
                                    Email Address *
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email address"
                                    required
                                    disabled={loading}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                                />
                            </div>

                            {/* Password */}
                            <div>
                                <label
                                    htmlFor="password"
                                    className="flex items-center gap-2 text-sm font-medium text-[#000A35] mb-2"
                                >
                                    <Lock className="w-4 h-4 text-[#C69A31]" />
                                    Password *
                                </label>
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Enter your password"
                                    required
                                    disabled={loading}
                                    minLength={8}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                                />
                                <p className="text-xs text-gray-500 mt-1">
                                    Password must be at least 8 characters long
                                </p>
                            </div>

                            {/* Submit Button */}
                            <div className="pt-4">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-[#C69A31] text-white font-medium py-3 px-6 rounded-xl transition-colors duration-200 hover:bg-[#B38928] disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            Registering...
                                        </>
                                    ) : (
                                        'Register'
                                    )}
                                </button>
                                <p className="text-center text-xs text-gray-400 mt-4">
                                    By registering, you agree to our Terms of Service and Privacy Policy.
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BuilderRegistrationPage;