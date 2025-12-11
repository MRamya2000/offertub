import React from 'react';
import { CheckCircle } from 'lucide-react';

interface Step9Props {
    formData: any;
    onInputChange: (field: any, value: any) => void;
    onPrevious: () => void;
}

const Step9_ReviewSubmitApplication: React.FC<Step9Props> = ({ formData, onPrevious }) => {
    const handleSubmit = () => {
        // Handle final submission
        console.log('Submitting application...', formData);
        alert('Application submitted successfully!');
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className="bg-white rounded-lg p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Review & Submit Application</h2>
                <p className="text-sm text-gray-500 mb-8">Please verify all information before submission</p>

                {/* Entity Information */}
                <div className="mb-6 p-6 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-base font-semibold text-gray-900">Entity Information</h3>
                        <button className="text-sm font-medium text-[#D4A953] hover:text-[#C69A31]">Edit</button>
                    </div>
                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Entity Type</span>
                            <span className="text-sm font-medium text-gray-900">
                                {formData.entityType === 'individual' ? 'Individual' : 'Company'}
                            </span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Full Name</span>
                            <span className="text-sm font-medium text-gray-900">
                                {formData.fullName || 'Not provided'}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Partnership Preferences */}
                <div className="mb-6 p-6 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-base font-semibold text-gray-900">Partnership Preferences</h3>
                        <button className="text-sm font-medium text-[#D4A953] hover:text-[#C69A31]">Edit</button>
                    </div>
                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Partnership Role</span>
                            <span className="text-sm font-medium text-gray-900">
                                {formData.partnershipRole === 'silent' ? 'Silent Partner' : 
                                 formData.partnershipRole === 'active' ? 'Active Partner' : 'Not selected'}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Financial Profile */}
                <div className="mb-6 p-6 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-base font-semibold text-gray-900">Financial Profile</h3>
                        <button className="text-sm font-medium text-[#D4A953] hover:text-[#C69A31]">Edit</button>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <span className="text-sm text-gray-600 block mb-1">Total Capacity</span>
                            <span className="text-sm font-medium text-gray-900">₹0</span>
                        </div>
                        <div>
                            <span className="text-sm text-gray-600 block mb-1">Per Project Limit</span>
                            <span className="text-sm font-medium text-gray-900">₹0</span>
                        </div>
                    </div>
                </div>

                {/* Document Verification Status */}
                <div className="mb-6 p-6 border border-gray-200 rounded-lg">
                    <h3 className="text-base font-semibold text-gray-900 mb-4">Document Verification Status</h3>
                    
                    <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                            <div className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                                <span className="text-sm font-medium text-gray-900">Identity Verification</span>
                            </div>
                            <span className="text-xs font-medium text-green-700 bg-green-100 px-3 py-1 rounded-full">
                                Complete
                            </span>
                        </div>

                        <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                            <div className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                                <span className="text-sm font-medium text-gray-900">Financial Verification</span>
                            </div>
                            <span className="text-xs font-medium text-green-700 bg-green-100 px-3 py-1 rounded-full">
                                Complete
                            </span>
                        </div>
                    </div>
                </div>

                {/* Final Declarations */}
                <div className="mb-6 p-6 border border-gray-200 rounded-lg">
                    <h3 className="text-base font-semibold text-gray-900 mb-4">Final Declarations</h3>
                    
                    <div className="space-y-3 mb-4">
                        <p className="text-sm text-gray-700">
                            I confirm that all information provided is accurate and complete to the best of my knowledge
                        </p>
                        <p className="text-sm text-gray-700">
                            I agree to the Terms & Conditions and Privacy Policy governing project partnerships
                        </p>
                    </div>

                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-[#D4A953] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-white text-sm font-bold">!</span>
                            </div>
                            <div>
                                <h4 className="text-sm font-semibold text-gray-900 mb-1">What happens next?</h4>
                                <p className="text-xs text-gray-700 mb-2">
                                    Our team will review your application within 3-5 business days
                                </p>
                                <p className="text-xs text-gray-700">
                                    Upon approval, you will get access to the exclusive Project Partnerships Dashboard
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t">
                    <button
                        onClick={onPrevious}
                        className="px-6 py-2.5 text-sm font-medium text-gray-700 hover:text-gray-900"
                    >
                        ← Previous
                    </button>
                    <span className="text-sm text-gray-400">Last saved: Just now</span>
                    <button
                        onClick={handleSubmit}
                        className="px-8 py-2.5 text-sm font-semibold text-white bg-[#D4A953] rounded-lg hover:bg-[#C69A31]"
                    >
                        Submit Application
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Step9_ReviewSubmitApplication;