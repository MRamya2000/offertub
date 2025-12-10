import React from 'react';
import { Building2, MapPin, CircleAlert, ChevronDown } from 'lucide-react';

interface PropertyFormData {
    propertyName: string;
    propertyType: string;
    developerName: string;
    reraNumber: string;
    propertyCategory: string;
    addressLine1: string;
    addressLine2: string;
    city: string;
    state: string;
    pincode: string;
    landmark: string;
    latitude: string;
    longitude: string;
}

interface BasicPropertyInformationProps {
    formData: PropertyFormData;
    isExpanded: boolean;
    onToggle: () => void;
    onInputChange: (field: keyof PropertyFormData, value: any) => void;
}

const BasicPropertyInformation: React.FC<BasicPropertyInformationProps> = ({
    formData,
    isExpanded,
    onToggle,
    onInputChange
}) => {
    const STYLES = {
        input: "w-full px-4 py-2.5 text-sm border border-gray-300 bg-[#F5F5F5] rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all",
        label: "text-sm font-semibold text-[#000A35] mb-2.5",
        section: " mb-5 overflow-hidden ",
        sectionHeader: "bg-white flex items-center justify-between text-[#000A35] px-7 py-5 bg-gray-50 cursor-pointer  rounded-xl shadow-sm border border-gray-200 transition-colors",
        iconContainer: "w-11 h-11 flex items-center justify-center bg-[#FFF9E6] rounded-xl text-2xl text-[#C69A3A]"
    };

    const propertyTypeOptions = [
        { value: 'apartment', label: 'Apartment' },
        { value: 'villa', label: 'Villa' },
        { value: 'plot', label: 'Plot' },
        { value: 'commercial', label: 'Commercial' }
    ];

    const cityOptions = [
        { value: 'bangalore', label: 'Bangalore' },
        { value: 'mumbai', label: 'Mumbai' },
        { value: 'delhi', label: 'Delhi' },
        { value: 'hyderabad', label: 'Hyderabad' }
    ];

    const stateOptions = [
        { value: 'karnataka', label: 'Karnataka' },
        { value: 'maharashtra', label: 'Maharashtra' },
        { value: 'delhi', label: 'Delhi' },
        { value: 'telangana', label: 'Telangana' }
    ];

    return (
        <div className={STYLES.section}>
            <div className={STYLES.sectionHeader} onClick={onToggle}>
                <div className="flex items-center gap-4 ">
                    <div className={STYLES.iconContainer}>
                        <Building2 color="#C69A3A" />
                    </div>
                    <div>
                        <h3 className="text-base font-bold text-[#000A35]">Basic Property Information</h3>
                        <p className="text-xs text-gray-500 mt-0.5">Property identification and location details</p>
                    </div>
                </div>
                <span className={`text-gray-400 text-sm transition-transform ${isExpanded ? ' rotate-180' : ''}`}>
                    <ChevronDown className={`${isExpanded ? 'text-[#C69A31]' : 'text-gray-400'}`} />
                </span>
            </div>

            {isExpanded && (
                <div className="px-7 py-7 bg-white rounded-xl shadow-sm border border-gray-200 mt-5 ">
                    {/* Property Identification */}
                    <div className="mb-8">
                        <div className="flex items-center gap-3 mb-5">
                            <Building2 className="w-6 h-6" color="#C69A3A" />
                            <h4 className="text-sm font-semibold text-[#000A35]">Property Identification</h4>
                        </div>

                        <div className="grid grid-cols-2 gap-5 mb-5">
                            <div className="flex flex-col">
                                <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                    Property Name/Project Name
                                    <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    className={STYLES.input}
                                    placeholder="e.g., Riverside Luxury Villas"
                                    value={formData.propertyName}
                                    onChange={(e) => onInputChange('propertyName', e.target.value)}
                                />
                            </div>

                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Property Type
                                    <span className="text-red-500 ml-1">*</span>
                                </label>
                                <select
                                    className={`${STYLES.input} appearance-none bg-white cursor-pointer text-gray-400`}
                                    value={formData.propertyType}
                                    onChange={(e) => onInputChange('propertyType', e.target.value)}
                                >
                                    <option value="">Select Property Type</option>
                                    {propertyTypeOptions.map((opt) => (
                                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-5 mb-5">
                            <div className="flex flex-col">
                                <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                    Developer/Builder Name
                                    <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    className={STYLES.input}
                                    placeholder="Search or add new developer"
                                    value={formData.developerName}
                                    onChange={(e) => onInputChange('developerName', e.target.value)}
                                />
                            </div>

                            <div className="flex flex-col">
                                <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                    RERA Registration Number
                                    <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    className={STYLES.input}
                                    placeholder="e.g., PRM/KA/RERA/1251/446/PR/171120/002345"
                                    value={formData.reraNumber}
                                    onChange={(e) => onInputChange('reraNumber', e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="flex flex-col">
                            <label className={STYLES.label}>
                                Property Category
                                <span className="text-red-500 ml-1">*</span>
                            </label>
                            <select
                                className={`${STYLES.input} appearance-none bg-white cursor-pointer text-gray-400`}
                                value={formData.propertyCategory}
                                onChange={(e) => onInputChange('propertyCategory', e.target.value)}
                            >
                                <option value="">Select Property Type</option>
                                {propertyTypeOptions.map((opt) => (
                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Location Details */}
                    <div>
                        <div className="flex items-center gap-3 mb-5">
                            <MapPin className="w-6 h-6" color="#C69A3A" />
                            <h4 className="text-sm font-semibold text-gray-900">Location Details</h4>
                        </div>

                        <div className="space-y-5">
                            <div className="flex flex-col">
                                <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                    Address Line 1
                                    <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    className={STYLES.input}
                                    placeholder="Street address, building number"
                                    value={formData.addressLine1}
                                    onChange={(e) => onInputChange('addressLine1', e.target.value)}
                                />
                            </div>

                            <div className="flex flex-col">
                                <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                    Address Line 2
                                </label>
                                <input
                                    type="text"
                                    className={STYLES.input}
                                    placeholder="Area, locality"
                                    value={formData.addressLine2}
                                    onChange={(e) => onInputChange('addressLine2', e.target.value)}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-5">
                                <div className="flex flex-col">
                                    <label className={STYLES.label}>
                                        City
                                        <span className="text-red-500 ml-1">*</span>
                                    </label>
                                    <select
                                        className={`${STYLES.input} appearance-none bg-white cursor-pointer text-gray-400`}
                                        value={formData.city}
                                        onChange={(e) => onInputChange('city', e.target.value)}
                                    >
                                        <option value="">Select City</option>
                                        {cityOptions.map((opt) => (
                                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="flex flex-col">
                                    <label className={STYLES.label}>
                                        State
                                        <span className="text-red-500 ml-1">*</span>
                                    </label>
                                    <select
                                        className={`${STYLES.input} appearance-none bg-white cursor-pointer text-gray-400`}
                                        value={formData.state}
                                        onChange={(e) => onInputChange('state', e.target.value)}
                                    >
                                        <option value="">Select State</option>
                                        {stateOptions.map((opt) => (
                                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-5">
                                <div className="flex flex-col">
                                    <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                        Pincode
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className={STYLES.input}
                                        placeholder="6-digit pincode"
                                        value={formData.pincode}
                                        onChange={(e) => onInputChange('pincode', e.target.value)}
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                        Landmark
                                    </label>
                                    <input
                                        type="text"
                                        className={STYLES.input}
                                        placeholder="Nearby landmark"
                                        value={formData.landmark}
                                        onChange={(e) => onInputChange('landmark', e.target.value)}
                                    />
                                </div>
                            </div>

                            {/* Google Maps Pin Location */}
                            <div>
                                <label className="text-sm font-semibold text-gray-700 mb-2.5 flex items-center gap-1.5">
                                    Google Maps Pin Location
                                    <CircleAlert className="w-4 h-4 text-gray-400 scale-y-[-1]" />
                                </label>

                                <div className="flex items-center justify-center px-5 py-20 bg-gray-50 rounded-lg border-2  border-gray-300 mb-4">
                                    <div className="text-center">
                                        <MapPin className="w-10 h-10  mx-auto mb-2" color="#C69A3A" />
                                        <p className="text-sm text-gray-500 font-medium mb-1">Map integration placeholder</p>
                                        <p className="text-xs text-gray-400">Click to set location pin</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-5">
                                    <div className="flex flex-col">
                                        <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                            Latitude
                                        </label>
                                        <input
                                            type="text"
                                            className={STYLES.input}
                                            placeholder="Auto-filled"
                                            value={formData.latitude}
                                            onChange={(e) => onInputChange('latitude', e.target.value)}
                                        />
                                    </div>

                                    <div className="flex flex-col">
                                        <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                            Longitude
                                        </label>
                                        <input
                                            type="text"
                                            className={STYLES.input}
                                            placeholder="Auto-filled"
                                            value={formData.longitude}
                                            onChange={(e) => onInputChange('longitude', e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BasicPropertyInformation;