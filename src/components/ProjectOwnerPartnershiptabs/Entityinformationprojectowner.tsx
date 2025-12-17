import React from 'react';

interface Step1Props {
    formData: {
        entityType: string;
        fullLegalName: string;
        tradeName: string;
        panNumber: string;
        addressLine1: string;
        city: string;
        pinCode: string;
        contactPersonName: string;
        designation: string;
        mobileNumber: string;
        email: string;
    };
    onInputChange: (field: string, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const STEP1_EntityInformation: React.FC<Step1Props> = ({
    formData,
    onInputChange,
    // onNext,
    // onPrevious,
}) => {
    const entityTypes = [
        { value: 'individual', icon: '👤', label: 'Individual Developer', sublabel: 'Sole proprietor' },
        { value: 'partnership', icon: '🤝', label: 'Partnership Firm', sublabel: 'Registered partnership' },
        { value: 'llp', icon: '🏢', label: 'LLP', sublabel: 'Limited Liability Partnership' },
        { value: 'private', icon: '🏛️', label: 'Private Limited', sublabel: 'Pvt Ltd Company' },
        { value: 'spv', icon: '📄', label: 'SPV', sublabel: 'Special Purpose Vehicle' },
    ];

    return (
        <div className="space-y-8">
            {/* Select Entity Type */}
            <div className='bg-white border border-[#E5E5E5] p-8 rounded-lg'>
                <label className="block text-sm font-semibold text-[#000A35] mb-4">
                    Select Entity Type
                </label>
                <div className="grid grid-cols-5 gap-4">
                    {entityTypes.map((option) => (
                        <div
                            key={option.value}
                            onClick={() => onInputChange('entityType', option.value)}
                            className={`p-4 border-2 rounded-lg cursor-pointer text-center transition ${
                                formData.entityType === option.value
                                    ? 'border-[#C69A31] bg-[#FFF9E6]'
                                    : 'border-gray-200 hover:border-gray-300'
                            }`}
                        >
                            <div className="text-3xl mb-2">{option.icon}</div>
                            <div className="text-sm font-semibold text-[#000A35]">{option.label}</div>
                            <div className="text-xs text-gray-500 mt-1">{option.sublabel}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Entity Details */}
            <div className="bg-white border border-[#E5E5E5] p-8 rounded-lg">
                <h3 className="text-base font-semibold text-[#000A35] mb-4">Entity Details</h3>

                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Full Legal Name *
                        </label>
                        <input
                            type="text"
                            placeholder="As per registration documents"
                            value={formData.fullLegalName}
                            onChange={(e) => onInputChange('fullLegalName', e.target.value)}
                            className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Trade Name/Brand Name
                        </label>
                        <input
                            type="text"
                            placeholder="If different from legal name"
                            value={formData.tradeName}
                            onChange={(e) => onInputChange('tradeName', e.target.value)}
                            className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        />
                    </div>
                </div>

                <div className="mt-6">
                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                        PAN Number *
                    </label>
                    <input
                        type="text"
                        placeholder="AAAAA9999A"
                        maxLength={10}
                        value={formData.panNumber}
                        onChange={(e) => onInputChange('panNumber', e.target.value.toUpperCase())}
                        className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                    />
                </div>
            </div>

            {/* Registered Address */}
            <div className="bg-white border border-[#E5E5E5] p-8 rounded-lg">
                <h3 className="text-base font-semibold text-[#000A35] mb-4">Registered Address</h3>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Address Line 1 *
                        </label>
                        <input
                            type="text"
                            placeholder="Building/Flat No., Street Name"
                            value={formData.addressLine1}
                            onChange={(e) => onInputChange('addressLine1', e.target.value)}
                            className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-[#000A35] mb-2">
                                City *
                            </label>
                            <input
                                type="text"
                                placeholder="Select city"
                                value={formData.city}
                                onChange={(e) => onInputChange('city', e.target.value)}
                                className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#000A35] mb-2">
                                PIN Code *
                            </label>
                            <input
                                type="text"
                                placeholder="6 digits"
                                maxLength={6}
                                value={formData.pinCode}
                                onChange={(e) => onInputChange('pinCode', e.target.value)}
                                className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Primary Contact Person */}
            <div className="bg-white border border-[#E5E5E5] p-8 rounded-lg">
                <h3 className="text-base font-semibold text-[#000A35] mb-4">Primary Contact Person</h3>

                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Contact Person Name *
                        </label>
                        <input
                            type="text"
                            placeholder="Full name"
                            value={formData.contactPersonName}
                            onChange={(e) => onInputChange('contactPersonName', e.target.value)}
                            className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Designation/Role *
                        </label>
                        <input
                            type="text"
                            placeholder="e.g., Director, CEO, Project Head"
                            value={formData.designation}
                            onChange={(e) => onInputChange('designation', e.target.value)}
                            className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Mobile Number *
                        </label>
                        <input
                            type="tel"
                            placeholder="+91 XXXXX-XXXXX"
                            maxLength={10}
                            value={formData.mobileNumber}
                            onChange={(e) => onInputChange('mobileNumber', e.target.value)}
                            className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Email ID *
                        </label>
                        <input
                            type="email"
                            placeholder="name@company.com"
                            value={formData.email}
                            onChange={(e) => onInputChange('email', e.target.value)}
                            className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default STEP1_EntityInformation;