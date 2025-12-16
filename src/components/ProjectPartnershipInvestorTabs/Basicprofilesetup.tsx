import React from 'react';
import { User, Building2 ,MapPin } from 'lucide-react';

interface Step1Data {
    entityType: 'individual' | 'company' | '';
    fullName: string;
    mobileNumber: string;
    emailId: string;
    alternateContact: string;
    residentialAddress: string;
    city: string;
    state: string;
    pincode: string;
    companyName: string;
    entityTypeCompany: string;
    panNumber: string;
    cinNumber: string;
    contactPersonName: string;
    designation: string;
}

interface Step1Props {
    formData: Step1Data;
    onInputChange: (field: keyof Step1Data, value: any) => void;
    onNext: () => void;
}

const Step1_BasicProfileSetup: React.FC<Step1Props> = ({ formData, onInputChange, onNext }) => {
    return (
        <div className="max-w-5xl mx-auto">
            <div className="">
                <h2 className="text-3xl font-bold text-[#000A35] mb-2">Basic Profile Setup</h2>
                <p className="text-sm text-[#656565] mb-8">Let's start with your basic information</p>
                <div className="bg-white  rounded-[16px] border border-[#E5E5E5] p-8 mb-8">
                    <div className="mb-8  ">
                        <label className="block text-sm font-medium text-[#000A35] mb-4">
                            Entity Type <span className="text-[#000A35]">*</span>
                        </label>
                        <div className="grid grid-cols-2 gap-4">
                            <div
                                onClick={() => onInputChange('entityType', 'individual')}
                                className={`p-6 rounded-lg border-2 cursor-pointer transition-all ${formData.entityType === 'individual'
                                        ? 'bg-[#FFF9E6] border-[#D4A953]'
                                        : 'bg-[#F5F5F5] border-gray-200'
                                    }`}
                            >
                                <div className="flex items-start gap-4">
                                    <User className="w-6 h-6 text-[#D4A953]" />
                                    <div>
                                        <h3 className="text-base font-semibold text-[#000A35]">Individual Investor</h3>
                                        <p className="text-sm text-gray-500 mt-1">Personal investment capacity</p>
                                    </div>
                                </div>
                            </div>

                            <div
                                onClick={() => onInputChange('entityType', 'company')}
                                className={`p-6 rounded-lg border-2 cursor-pointer transition-all ${formData.entityType === 'company'
                                        ? 'bg-[#FFF9E6] border-[#D4A953]'
                                        : 'bg-[#F5F5F5] border-gray-200'
                                    }`}
                            >
                                <div className="flex items-start gap-4">
                                    <Building2 className="w-6 h-6 text-[#D4A953]" />
                                    <div>
                                        <h3 className="text-base font-semibold text-[#000A35]">Company/Corporate Entity</h3>
                                        <p className="text-sm text-gray-500 mt-1">Corporate investment</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {formData.entityType === 'individual' && (
                        <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        Full Name (as per PAN) <span className="text-[#000A35]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Enter full name"
                                        value={formData.fullName}
                                        onChange={(e) => onInputChange('fullName', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        Mobile Number <span className="text-[#000A35]">*</span>
                                    </label>
                                    <input
                                        type="tel"
                                        placeholder="10-digit mobile number"
                                        value={formData.mobileNumber}
                                        onChange={(e) => onInputChange('mobileNumber', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        Email ID <span className="text-[#000A35]">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="Enter email address"
                                        value={formData.emailId}
                                        onChange={(e) => onInputChange('emailId', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        Alternate Contact Number
                                    </label>
                                    <input
                                        type="tel"
                                        placeholder="Optional"
                                        value={formData.alternateContact}
                                        onChange={(e) => onInputChange('alternateContact', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg"
                                    />
                                </div>
                            </div>

                            <div className="mb-4">
                                <div className="flex items-center gap-2 mb-4">
                                    <MapPin className='w-4 h-4' color='#C69A31' /> 
                                    <h3 className="text-sm font-semibold text-[#000A35]">Location Information</h3>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">
                                    Residential Address <span className="text-[#000A35]">*</span>
                                </label>
                                <textarea
                                    placeholder="Enter complete address"
                                    value={formData.residentialAddress}
                                    onChange={(e) => onInputChange('residentialAddress', e.target.value)}
                                    rows={3}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg resize-none"
                                />
                            </div>

                            <div className="grid grid-cols-3 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        City <span className="text-[#000A35]">*</span>
                                    </label>
                                    <select
                                        value={formData.city}
                                        onChange={(e) => onInputChange('city', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg"
                                    >
                                        <option value="">Select city</option>
                                        <option value="mumbai">Mumbai</option>
                                        <option value="delhi">Delhi</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        State <span className="text-[#000A35]">*</span>
                                    </label>
                                    <select
                                        value={formData.state}
                                        onChange={(e) => onInputChange('state', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg"
                                    >
                                        <option value="">Select state</option>
                                        <option value="maharashtra">Maharashtra</option>
                                        <option value="delhi">Delhi</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        PIN Code <span className="text-[#000A35]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="6-digit PIN"
                                        value={formData.pincode}
                                        onChange={(e) => onInputChange('pincode', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {formData.entityType === 'company' && (
                        <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        Company Name <span className="text-[#000A35]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Enter company name"
                                        value={formData.companyName}
                                        onChange={(e) => onInputChange('companyName', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        Entity Type <span className="text-[#000A35]">*</span>
                                    </label>
                                    <select
                                        value={formData.entityTypeCompany}
                                        onChange={(e) => onInputChange('entityTypeCompany', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg text-[#656565]"
                                    >
                                        <option value="">Select type</option>
                                        <option value="pvt">Private Limited</option>
                                        <option value="public">Public Limited</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        PAN Number <span className="text-[#000A35]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="E.g., ABCDE1234F"
                                        value={formData.panNumber}
                                        onChange={(e) => onInputChange('panNumber', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        CIN Number
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Corporate Identification Number"
                                        value={formData.cinNumber}
                                        onChange={(e) => onInputChange('cinNumber', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        Contact Person Name <span className="text-[#000A35]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Enter contact person name"
                                        value={formData.contactPersonName}
                                        onChange={(e) => onInputChange('contactPersonName', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        Designation <span className="text-[#000A35]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="e.g., Director, Partner"
                                        value={formData.designation}
                                        onChange={(e) => onInputChange('designation', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg"
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex items-center justify-between mt-8 pt-6 border-t">
                    <button className="px-6 py-2.5 text-sm font-medium text-gray-400 cursor-not-allowed bg-white rounded-lg">
                        ← Previous
                    </button>
                    <span className="text-sm text-gray-400">Last saved: Just now</span>
                    <button
                        onClick={onNext}
                        className="px-8 py-2.5 text-sm font-semibold text-white bg-[#D4A953] rounded-lg hover:bg-[#C69A31]"
                    >
                        Save & Continue
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Step1_BasicProfileSetup;