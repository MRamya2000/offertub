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
        select: "w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg !outline-none focus:!outline-none focus:!ring-0 focus:!border-gray-300 focus:!shadow-none transition-all appearance-none bg-white cursor-pointer",
        label: "text-sm font-semibold text-[#000A35] mb-2.5",
        section: " mb-5 overflow-hidden ",
        sectionHeader: "bg-white flex items-center justify-between text-[#000A35] px-7 py-5 bg-gray-50 cursor-pointer  rounded-xl shadow-sm border border-gray-200 transition-colors",
        iconContainer: "w-11 h-11 flex items-center justify-center bg-[#FFF9E6] rounded-xl text-2xl text-[#C69A3A]",
        checkbox: "w-4 h-4 text-yellow-600 border-gray-300 rounded focus:ring-yellow-500"
    };

    // Function to extract coordinates from Google Maps URL
    const extractCoordinatesFromUrl = (url: string) => {
        try {
            // Pattern 1: https://www.google.com/maps?q=latitude,longitude
            const qPattern = /[?&]q=(-?\d+\.?\d*),(-?\d+\.?\d*)/;
            const qMatch = url.match(qPattern);
            if (qMatch) {
                return {
                    latitude: qMatch[1],
                    longitude: qMatch[2]
                };
            }

            // Pattern 2: https://www.google.com/maps/@latitude,longitude,zoom
            const atPattern = /@(-?\d+\.?\d*),(-?\d+\.?\d*),/;
            const atMatch = url.match(atPattern);
            if (atMatch) {
                return {
                    latitude: atMatch[1],
                    longitude: atMatch[2]
                };
            }

            // Pattern 3: https://maps.google.com/?ll=latitude,longitude
            const llPattern = /[?&]ll=(-?\d+\.?\d*),(-?\d+\.?\d*)/;
            const llMatch = url.match(llPattern);
            if (llMatch) {
                return {
                    latitude: llMatch[1],
                    longitude: llMatch[2]
                };
            }

            // Pattern 4: Place URLs with coordinates in the path
            const placePattern = /place\/[^/]+\/@(-?\d+\.?\d*),(-?\d+\.?\d*)/;
            const placeMatch = url.match(placePattern);
            if (placeMatch) {
                return {
                    latitude: placeMatch[1],
                    longitude: placeMatch[2]
                };
            }

            // Pattern 5: Short URLs - need to be expanded first
            // For now, we'll return null and handle in the component
            if (url.includes('maps.app.goo.gl') || url.includes('goo.gl')) {
                console.log('Short URL detected. Coordinates cannot be extracted directly.');
                return null;
            }

            return null;
        } catch (error) {
            console.error('Error extracting coordinates:', error);
            return null;
        }
    };

    // Function to convert coordinates to embeddable Google Maps URL
    const getEmbedUrl = (url: string) => {
        try {
            const coords = extractCoordinatesFromUrl(url);
            
            if (coords && coords.latitude && coords.longitude) {
                // Use the Google Maps Embed API format that works without API key for basic display
                // This creates a proper embed URL
                return `https://maps.google.com/maps?q=${coords.latitude},${coords.longitude}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
            }

            // If we can't extract coordinates, show a message
            return '';
        } catch (error) {
            console.error('Error creating embed URL:', error);
            return '';
        }
    };

    // Handle Google Maps link change
    const handleGoogleMapsLinkChange = (url: string) => {
        onInputChange('googleMapsLink', url);

        if (url) {
            const coords = extractCoordinatesFromUrl(url);
            if (coords) {
                onInputChange('latitude', coords.latitude);
                onInputChange('longitude', coords.longitude);
            } else {
                // Clear coordinates if URL is invalid
                onInputChange('latitude', '');
                onInputChange('longitude', '');
            }
        } else {
            // Clear coordinates if URL is empty
            onInputChange('latitude', '');
            onInputChange('longitude', '');
        }
    };

    // Conditional Property Type options based on Property Category
    const getPropertyTypeOptions = () => {
        const categoryLower = formData.propertyType.toLowerCase();
        
        switch (categoryLower) {
            case 'residential':
                return [
                    { value: 'Apartment/Flat', label: 'Apartment/Flat' },
                    { value: 'Villa', label: 'Villa' },
                    { value: 'Independent House', label: 'Independent House' },
                    { value: 'Row House/Town House', label: 'Row House/Town House' },
                    { value: 'Studio Apartment', label: 'Studio Apartment' },
                    { value: 'Penthouse', label: 'Penthouse' },
                    { value: 'Serviced Apartment', label: 'Serviced Apartment' }
                ];
            case 'commercial':
                return [
                    { value: 'Office Space', label: 'Office Space' },
                    { value: 'Retail Shop', label: 'Retail Shop' },
                    { value: 'Showroom', label: 'Showroom' },
                    { value: 'Mall Retail Unit', label: 'Mall Retail Unit' },
                    { value: 'Co-working Space', label: 'Co-working Space' },
                    { value: 'Business Center', label: 'Business Center' }
                ];
            case 'industrial':
                return [
                    { value: 'Warehouse', label: 'Warehouse' },
                    { value: 'Factory/Manufacturing Unit', label: 'Factory/Manufacturing Unit' },
                    { value: 'Industrial Shed', label: 'Industrial Shed' },
                    { value: 'Logistics Park', label: 'Logistics Park' },
                    { value: 'Cold Storage', label: 'Cold Storage' },
                    { value: 'Data Center', label: 'Data Center' }
                ];
            case 'plot/farmlands':
                return [
                    { value: 'Residential Plot', label: 'Residential Plot' },
                    { value: 'Commercial Plot', label: 'Commercial Plot' },
                    { value: 'Agricultural Land', label: 'Agricultural Land' },
                    { value: 'Industrial Plot', label: 'Industrial Plot' }
                ];
            default:
                return [];
        }
    };

    const propertyTypeOptions = getPropertyTypeOptions();

    const handleMultiSelectChange = (field: keyof PropertyFormData, value: string) => {
        const currentValues = formData[field] as string[];
        const newValues = currentValues.includes(value)
            ? currentValues.filter(v => v !== value)
            : [...currentValues, value];
        onInputChange(field, newValues);
    };

    // Check if RERA is mandatory for current property type
    const isReraMandatory = formData.propertyType === 'Residential' || formData.propertyType === 'Commercial';

    // Handle Property Category change - reset Property Type when category changes
    const handlePropertyCategoryChange = (value: string) => {
        onInputChange('propertyType', value);
        // Reset propertyCategory when the category changes
        onInputChange('propertyCategory', '');
    };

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
                                    className={`${STYLES.select} ${formData.propertyType ? 'text-gray-900' : 'text-gray-400'}`}
                                    style={{ 
                                        boxShadow: 'none',
                                        outline: 'none'
                                    }}
                                    value={formData.propertyType}
                                    onChange={(e) => {
                                        handlePropertyCategoryChange(e.target.value);
                                        setTimeout(() => e.target.blur(), 0);
                                    }}
                                    onFocus={(e) => {
                                        e.target.style.outline = 'none';
                                        e.target.style.boxShadow = 'none';
                                    }}
                                >
                                    <option value="">Select Property Category</option>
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
                                <select
                                    className={`${STYLES.select} ${formData.propertyCategory ? 'text-gray-900' : 'text-gray-400'} ${!formData.propertyType ? 'cursor-not-allowed opacity-60' : ''}`}
                                    style={{ 
                                        boxShadow: 'none',
                                        outline: 'none'
                                    }}
                                    value={formData.propertyCategory}
                                    onChange={(e) => {
                                        onInputChange('propertyCategory', e.target.value);
                                        setTimeout(() => e.target.blur(), 0);
                                    }}
                                    onFocus={(e) => {
                                        e.target.style.outline = 'none';
                                        e.target.style.boxShadow = 'none';
                                    }}
                                    disabled={!formData.propertyType}
                                >
                                    <option value="">
                                        {formData.propertyType 
                                            ? 'Select Property Type' 
                                            : 'Select category first'}
                                    </option>
                                    {propertyTypeOptions.map((opt) => (
                                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                                    ))}
                                </select>
                            </div>
                            
                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Legal Status
                                    <span className="text-red-500 ml-1">*</span>
                                </label>
                                <select
                                    className={`${STYLES.select} ${formData.landOwnershipType ? 'text-gray-900' : 'text-gray-400'}`}
                                    style={{ 
                                        boxShadow: 'none',
                                        outline: 'none'
                                    }}
                                    value={formData.landOwnershipType}
                                    onChange={(e) => {
                                        onInputChange('landOwnershipType', e.target.value);
                                        setTimeout(() => e.target.blur(), 0);
                                    }}
                                    onFocus={(e) => {
                                        e.target.style.outline = 'none';
                                        e.target.style.boxShadow = 'none';
                                    }}
                                >
                                    <option value="">Select</option>
                                    <option value="Legally Clear">Legally Clear</option>
                                    <option value="Pending Approval">Pending Approval</option>
                                    <option value="Approved">Approved</option>
                                    <option value="Under Litigation">Under Litigation</option>
                                    <option value="RERA Approved">RERA Approved</option>
                                    <option value="Under Litigation">Under Litigation</option>
                                    <option value="Freehold">Freehold</option>
                                    <option value="Leasehold">Leasehold</option>
                                </select>
                            </div>
                        </div>

                        {/* RERA Registration Number and Developer Name */}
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
                                        className={`${STYLES.select} ${formData.city ? 'text-gray-900' : 'text-gray-400'}`}
                                        style={{ 
                                            boxShadow: 'none',
                                            outline: 'none'
                                        }}
                                        value={formData.city}
                                        onChange={(e) => {
                                            onInputChange('city', e.target.value);
                                            setTimeout(() => e.target.blur(), 0);
                                        }}
                                        onFocus={(e) => {
                                            e.target.style.outline = 'none';
                                            e.target.style.boxShadow = 'none';
                                        }}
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
                                        className={`${STYLES.select} ${formData.state ? 'text-gray-900' : 'text-gray-400'}`}
                                        style={{ 
                                            boxShadow: 'none',
                                            outline: 'none'
                                        }}
                                        value={formData.state}
                                        onChange={(e) => {
                                            onInputChange('state', e.target.value);
                                            setTimeout(() => e.target.blur(), 0);
                                        }}
                                        onFocus={(e) => {
                                            e.target.style.outline = 'none';
                                            e.target.style.boxShadow = 'none';
                                        }}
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
                                            placeholder="Paste full Google Maps URL (not short links)"
                                            value={formData.googleMapsLink}
                                            onChange={(e) => handleGoogleMapsLinkChange(e.target.value)}
                                        />
                                        <p className="text-xs text-gray-500 mt-1">
                                            Tip: Open the location in Google Maps, then copy the full URL from the address bar
                                        </p>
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
                                        {formData.googleMapsLink && getEmbedUrl(formData.googleMapsLink) ? (
                                            <iframe
                                                src={getEmbedUrl(formData.googleMapsLink)}
                                                className="w-full h-full"
                                                style={{ border: 0 }}
                                                allowFullScreen
                                                loading="lazy"
                                                referrerPolicy="no-referrer-when-downgrade"
                                                title="Google Maps Location"
                                            ></iframe>
                                        ) : formData.googleMapsLink && !getEmbedUrl(formData.googleMapsLink) ? (
                                            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
                                                <svg className="w-12 h-12 text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                                </svg>
                                                <p className="text-sm text-gray-600 mb-2">Cannot preview this map</p>
                                                <p className="text-xs text-gray-500">The URL format is not supported or coordinates cannot be extracted.</p>
                                            </div>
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