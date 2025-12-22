import React, { useState } from 'react';
import { User, Phone, Mail, Lock } from 'lucide-react';

const BuilderRegistrationPage: React.FC = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        contact: '',
        email: '',
        password: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Builder Registration Data:', formData);
        // Add your registration logic here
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
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all"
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
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all"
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
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all"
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
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all"
                                />
                            </div>

                            {/* Submit Button */}
                            <div className="pt-4">
                                <button
                                    type="submit"
                                    className="w-full bg-[#C69A31] text-white font-medium py-3 px-6 rounded-xl transition-colors duration-200"
                                >
                                    Register
                                </button>
                                <p className="text-center text-xs text-gray-400 mt-4">
                                    By registering, you agree to our Terms of Service and Privacy Policy.
                                </p>
                            </div>
                        </form>
                    </div>

                </div>
            </div>
        </div >
    );
};

export default BuilderRegistrationPage;