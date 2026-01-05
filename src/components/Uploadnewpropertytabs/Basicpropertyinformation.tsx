import React from 'react';
import { Building2, MapPin, CircleAlert, ChevronDown } from 'lucide-react';
import { FIELD_OPTIONS } from '../../types/property-types-config';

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
    googleMapsLink: string;
    latitude: string;
    longitude: string;

    // New common fields
    landOwnershipType: string;
    totalLandArea: string;
    projectStage: string;
    approvalsStatus: string;

    // Commercial specific
    zoningType: string;
    permittedUses: string[];
    fsifarAllowed: string;

    // Farmlands specific
    soilType: string;
    waterSource: string;
    currentUsage: string;

    // Industrial specific
    industrialLandType: string;
    permittedIndustrialUses: string;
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
        iconContainer: "w-11 h-11 flex items-center justify-center bg-[#FFF9E6] rounded-xl text-2xl text-[#C69A3A]",
        checkbox: "w-4 h-4 text-yellow-600 border-gray-300 rounded focus:ring-yellow-500"
    };

    const handleMultiSelectChange = (field: keyof PropertyFormData, value: string) => {
        const currentValues = formData[field] as string[];
        const newValues = currentValues.includes(value)
            ? currentValues.filter(v => v !== value)
            : [...currentValues, value];
        onInputChange(field, newValues);
    };

    // Check if RERA is mandatory for current property type
    const isReraMandatory = formData.propertyType === 'Residential' || formData.propertyType === 'Commercial';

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
                                    Property Category
                                    <span className="text-red-500 ml-1">*</span>
                                </label>
                                <select
                                    className={`${STYLES.input} appearance-none bg-white cursor-pointer text-gray-400`}
                                    value={formData.propertyType}
                                    onChange={(e) => onInputChange('propertyType', e.target.value)}
                                >
                                    <option value="">Select property category</option>
                                    {FIELD_OPTIONS.propertyType.map((opt) => (
                                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-5 mb-5">
                            <div className="flex flex-col">
                                <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                    Property Type
                                    <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    className={STYLES.input}
                                    placeholder="Select property type"
                                    value={formData.developerName}
                                    onChange={(e) => onInputChange('developerName', e.target.value)}
                                />
                            </div>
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

                        </div>

                        {/* Common fields for all property types */}
                        <div className="grid grid-cols-2 gap-5 mb-5">
                            <div className="flex flex-col">
                                <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                    RERA Registration Number
                                    {isReraMandatory && <span className="text-red-500">*</span>}
                                </label>
                                <input
                                    type="text"
                                    className={STYLES.input}
                                    placeholder="e.g., PRM/KA/RERA/1251/446/PR/171120/002345"
                                    value={formData.reraNumber}
                                    onChange={(e) => onInputChange('reraNumber', e.target.value)}
                                />
                            </div>

                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Legal Status
                                    <span className="text-red-500 ml-1">*</span>
                                </label>
                                <select
                                    className={`${STYLES.input} appearance-none bg-white cursor-pointer text-gray-400`}
                                    value={formData.landOwnershipType}
                                    onChange={(e) => onInputChange('landOwnershipType', e.target.value)}
                                >
                                    <option value="">Select status</option>
                                    {FIELD_OPTIONS.landOwnershipType.map((opt) => (
                                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Residential specific fields */}
                        {/* {formData.propertyType === 'Residential' && (
                            <>
                                <div className="grid grid-cols-2 gap-5 mb-5">
                                    <div className="flex flex-col">
                                        <label className={STYLES.label}>
                                            Project Stage
                                            <span className="text-red-500 ml-1">*</span>
                                        </label>
                                        <select
                                            className={`${STYLES.input} appearance-none bg-white cursor-pointer text-gray-400`}
                                            value={formData.projectStage}
                                            onChange={(e) => onInputChange('projectStage', e.target.value)}
                                        >
                                            <option value="">Select stage</option>
                                            {FIELD_OPTIONS.projectStage.map((opt) => (
                                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="flex flex-col">
                                        <label className={STYLES.label}>
                                            Approvals Status
                                            <span className="text-red-500 ml-1">*</span>
                                        </label>
                                        <select
                                            className={`${STYLES.input} appearance-none bg-white cursor-pointer text-gray-400`}
                                            value={formData.approvalsStatus}
                                            onChange={(e) => onInputChange('approvalsStatus', e.target.value)}
                                        >
                                            <option value="">Select status</option>
                                            {FIELD_OPTIONS.approvalsStatus.map((opt) => (
                                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </>
                        )} */}

                        {/* Commercial specific fields */}
                        {/* {formData.propertyType === 'Commercial' && (
                            <>
                                <div className="grid grid-cols-2 gap-5 mb-5">
                                    <div className="flex flex-col">
                                        <label className={STYLES.label}>
                                            Zoning Type
                                            <span className="text-red-500 ml-1">*</span>
                                        </label>
                                        <select
                                            className={`${STYLES.input} appearance-none bg-white cursor-pointer text-gray-400`}
                                            value={formData.zoningType}
                                            onChange={(e) => onInputChange('zoningType', e.target.value)}
                                        >
                                            <option value="">Select zoning type</option>
                                            {FIELD_OPTIONS.zoningType.map((opt) => (
                                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="flex flex-col">
                                        <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                            FSI/FAR Allowed
                                            <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            className={STYLES.input}
                                            placeholder="e.g., 2.5"
                                            value={formData.fsifarAllowed}
                                            onChange={(e) => onInputChange('fsifarAllowed', e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col mb-5">
                                    <label className={STYLES.label}>
                                        Permitted Uses
                                        <span className="text-red-500 ml-1">*</span>
                                    </label>
                                    <div className="grid grid-cols-2 gap-4 mt-2">
                                        {FIELD_OPTIONS.permittedCommercialUses.map((option) => (
                                            <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    className={STYLES.checkbox}
                                                    checked={formData.permittedUses.includes(option.value)}
                                                    onChange={() => handleMultiSelectChange('permittedUses', option.value)}
                                                />
                                                <span className="text-sm text-gray-700">{option.label}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </>
                        )} */}

                        {/* Farmlands specific fields */}
                        {/* {formData.propertyType === 'Farmlands' && (
                            <>
                                <div className="grid grid-cols-2 gap-5 mb-5">
                                    <div className="flex flex-col">
                                        <label className={STYLES.label}>
                                            Soil Type
                                            <span className="text-red-500 ml-1">*</span>
                                        </label>
                                        <select
                                            className={`${STYLES.input} appearance-none bg-white cursor-pointer text-gray-400`}
                                            value={formData.soilType}
                                            onChange={(e) => onInputChange('soilType', e.target.value)}
                                        >
                                            <option value="">Select soil type</option>
                                            {FIELD_OPTIONS.soilType.map((opt) => (
                                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="flex flex-col">
                                        <label className={STYLES.label}>
                                            Water Source
                                            <span className="text-red-500 ml-1">*</span>
                                        </label>
                                        <select
                                            className={`${STYLES.input} appearance-none bg-white cursor-pointer text-gray-400`}
                                            value={formData.waterSource}
                                            onChange={(e) => onInputChange('waterSource', e.target.value)}
                                        >
                                            <option value="">Select water source</option>
                                            {FIELD_OPTIONS.waterSource.map((opt) => (
                                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="flex flex-col mb-5">
                                    <label className={STYLES.label}>
                                        Current Usage
                                        <span className="text-red-500 ml-1">*</span>
                                    </label>
                                    <select
                                        className={`${STYLES.input} appearance-none bg-white cursor-pointer text-gray-400`}
                                        value={formData.currentUsage}
                                        onChange={(e) => onInputChange('currentUsage', e.target.value)}
                                    >
                                        <option value="">Select current usage</option>
                                        {FIELD_OPTIONS.currentUsage.map((opt) => (
                                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                                        ))}
                                    </select>
                                </div>
                            </>
                        )} */}

                        {/* Industrial specific fields */}
                        {/* {formData.propertyType === 'Industrial' && (
                            <>
                                <div className="grid grid-cols-2 gap-5 mb-5">
                                    <div className="flex flex-col">
                                        <label className={STYLES.label}>
                                            Industrial Land Type
                                            <span className="text-red-500 ml-1">*</span>
                                        </label>
                                        <select
                                            className={`${STYLES.input} appearance-none bg-white cursor-pointer text-gray-400`}
                                            value={formData.industrialLandType}
                                            onChange={(e) => onInputChange('industrialLandType', e.target.value)}
                                        >
                                            <option value="">Select industrial type</option>
                                            {FIELD_OPTIONS.industrialLandType.map((opt) => (
                                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="flex flex-col">
                                        <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                            Permitted Uses
                                            <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            className={STYLES.input}
                                            placeholder="e.g., Manufacturing, Processing"
                                            value={formData.permittedIndustrialUses}
                                            onChange={(e) => onInputChange('permittedIndustrialUses', e.target.value)}
                                        />
                                    </div>
                                </div>
                            </>
                        )} */}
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
                                        {FIELD_OPTIONS.city.map((opt) => (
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
                                        {FIELD_OPTIONS.state.map((opt) => (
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

                            {/* Google Maps Pin Location, Latitude, Longitude, and Map Row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {/* Left Side - Google Maps Link and Coordinates */}
                                <div className="space-y-5">
                                    {/* Google Maps Pin Location */}
                                    <div className="flex flex-col">
                                        <label className="text-sm font-medium text-[#374151] mb-2 flex items-center gap-1.5">
                                            Google Maps Pin Location
                                            <svg className="w-4 h-4 text-[#9CA3AF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </label>
                                        <input
                                            type="text"
                                            className="w-full px-4 py-2.5 border border-gray-300 bg-[#F5F5F5] rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none text-sm"
                                            placeholder="Paste your google map link"
                                            value={formData.googleMapsLink}
                                            onChange={(e) => onInputChange('googleMapsLink', e.target.value)}
                                        />
                                    </div>

                                    {/* Latitude */}
                                    <div className="flex flex-col">
                                        <label className="text-sm font-medium text-[#374151] mb-2">
                                            Latitude
                                        </label>
                                        <input
                                            type="text"
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg outline-none text-sm text-[#9CA3AF] bg-[#F9FAFB] cursor-not-allowed"
                                            placeholder="Auto-filled"
                                            value={formData.latitude}
                                            readOnly
                                        />
                                    </div>

                                    {/* Longitude */}
                                    <div className="flex flex-col">
                                        <label className="text-sm font-medium text-[#374151] mb-2">
                                            Longitude
                                        </label>
                                        <input
                                            type="text"
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg outline-none text-sm text-[#9CA3AF] bg-[#F9FAFB] cursor-not-allowed"
                                            placeholder="Auto-filled"
                                            value={formData.longitude}
                                            readOnly
                                        />
                                    </div>
                                </div>

                                {/* Right Side - Map Preview (Full Height) */}
                                <div className="flex flex-col">
                                    <div className="h-full min-h-[260px] bg-[#F9FAFB] rounded-lg border border-gray-300 overflow-hidden">
                                        {formData.googleMapsLink ? (
                                            <iframe
                                                src={formData.googleMapsLink}
                                                className="w-full h-full"
                                                style={{ border: 0 }}
                                                allowFullScreen
                                                loading="lazy"
                                                referrerPolicy="no-referrer-when-downgrade"
                                            ></iframe>
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <img 
                                                    src="/assets/images/Map.svg" 
                                                    alt="Map Preview" 
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        )}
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