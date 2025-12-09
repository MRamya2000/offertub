import React, { useState } from 'react';
import { Upload, Eye, Save, Building2, House, TrendingUp, MapPin, Sparkles, Shell, CircleAlert, ChevronDown, Calendar, DollarSign, Clock, File, Percent, Shield } from 'lucide-react';

// ====================== SHARED STYLES ======================
const STYLES = {
    input: "w-full px-4 py-2.5 text-sm border border-gray-300 bg-[#F5F5F5] rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all",
    label: "text-sm font-semibold text-[#000A35] mb-2.5",
    section: " mb-5 overflow-hidden ",
    sectionHeader: "bg-white flex items-center justify-between text-[#000A35] px-7 py-5 bg-gray-50 cursor-pointer  rounded-xl shadow-sm border border-gray-200 transition-colors",
    iconContainer: "w-11 h-11 flex items-center justify-center bg-[#FFF9E6] rounded-xl text-2xl text-[#C69A3A]",
    toggle: "w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-yellow-400 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-yellow-600",
    button: {
        primary: "flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-[#C69A31] rounded-lg shadow-sm",
        secondary: "flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#C69A31] border border-[#C69A31] rounded-lg hover:bg-yellow-100 transition-colors",
        outline: "flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#000A35] bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
    }
};

// ====================== REUSABLE COMPONENTS ======================

// Input Field Component
interface InputFieldProps {
    label: string;
    required?: boolean;
    placeholder: string;
    value: string;
    onChange: (value: string) => void;
    type?: string;
    icon?: React.ReactNode;
    helper?: string;
    maxLength?: number;
    className?: string;
}

const InputField: React.FC<InputFieldProps> = ({
    label,
    required,
    placeholder,
    value,
    onChange,
    type = "text",
    icon,
    helper,
    maxLength,
    className = ""
}) => (
    <div className={`flex flex-col ${className}`}>
        <label className={`${STYLES.label} flex items-center gap-1.5`}>
            {icon && <span className="text-base">{icon}</span>}
            {label}
            {required && <span className="text-red-500">*</span>}
            {maxLength && (
                <span className="text-xs text-gray-400 font-normal">
                    ({maxLength} character limit)
                </span>
            )}
        </label>

        <input
            type={type}
            className={STYLES.input}
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            maxLength={maxLength}
        />
        {helper && <p className="text-xs text-gray-500 mt-1.5">{helper}</p>}
    </div>
);

// Select Field Component
interface SelectFieldProps {
    label: string;
    required?: boolean;
    value: string;
    onChange: (value: string) => void;
    options: { value: string; label: string }[];
    placeholder?: string;
    icon?: string;
    className?: string;
}

const SelectField: React.FC<SelectFieldProps> = ({
    label,
    required,
    value,
    onChange,
    options,
    placeholder = "Select",
    icon,
    className = ""
}) => (
    <div className={`flex flex-col ${className}`}>
        <label className={STYLES.label}>
            {icon && <span className="text-base mr-1.5">{icon}</span>}
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
        </label>
        <select
            className={`${STYLES.input} appearance-none bg-white cursor-pointer text-gray-400`}
            value={value}
            onChange={(e) => onChange(e.target.value)}
        >
            <option value="">{placeholder}</option>
            {options.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
        </select>
    </div>
);

// Textarea Field Component
interface TextAreaFieldProps {
    label: string;
    required?: boolean;
    placeholder: string;
    value: string;
    onChange: (value: string) => void;
    icon?: React.ReactNode;
    maxLength?: number;
    rows?: number;
    className?: string;
}

const TextAreaField: React.FC<TextAreaFieldProps> = ({
    label,
    required,
    placeholder,
    value,
    onChange,
    icon,
    maxLength,
    rows = 3,
    className = ""
}) => (
    <div className={`flex flex-col ${className}`}>
        <label className={`${STYLES.label} flex items-center gap-1.5`}>
            {icon && <span className="text-base">{icon}</span>}

            <span>{label}</span>

            {required && <span className="text-red-500">*</span>}

            {maxLength && (
                <span className="text-xs text-gray-400 font-normal">
                    (Max {maxLength} characters)
                </span>
            )}
        </label>

        <textarea
            className={`${STYLES.input} resize-none text-gray-400`}
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            maxLength={maxLength}
            rows={rows}
        />
    </div>
);


// Toggle Switch Component
interface ToggleSwitchProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ checked, onChange }) => (
    <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
        <input
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            className="sr-only peer"
        />
        <div className={STYLES.toggle}></div>
    </label>
);

// Section Header Component
interface SectionHeaderProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    isExpanded?: boolean;
    onToggle?: () => void;
    rightContent?: React.ReactNode;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
    icon,
    title,
    description,
    isExpanded,
    onToggle,
    rightContent
}) => (
    <div className={STYLES.sectionHeader} onClick={onToggle}>
        <div className="flex items-center gap-4 ">
            <div className={STYLES.iconContainer}>
                {icon}
            </div>
            <div>
                <h3 className="text-base font-bold text-[#000A35]">{title}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{description}</p>
            </div>
        </div>
        {rightContent || (
            onToggle && (
                <span className={`text-gray-400 text-sm transition-transform ${isExpanded ? ' rotate-180' : ''}`}>
                    <ChevronDown className={`${isExpanded ? 'text-[#C69A31]' : 'text-gray-400'}`} />
                </span>
            )
        )}
    </div>
);

// Placement Option Component
interface PlacementOptionProps {
    title: string;
    description: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    badge?: { text: string; color: 'blue' | 'yellow' };
}

const PlacementOption: React.FC<PlacementOptionProps> = ({
    title,
    description,
    checked,
    onChange,
    badge
}) => {
    const badgeColors = {
        blue: 'text-blue-800 bg-blue-100',
        yellow: 'text-yellow-900 bg-yellow-100'
    };

    return (
        <div className="flex items-center justify-between p-5 bg-[#F5F5F5] rounded-xl border border-gray-200">
            <div className="flex-1">
                <h4 className="text-sm font-semibold text-gray-900 mb-1 flex items-center gap-2">
                    {title}
                    {badge && (
                        <span className={`px-2 py-0.5 text-[10px] font-bold ${badgeColors[badge.color]} rounded uppercase tracking-wide`}>
                            {badge.text}
                        </span>
                    )}
                </h4>
                <p className="text-xs text-gray-500">{description}</p>
            </div>
            <ToggleSwitch checked={checked} onChange={onChange} />
        </div>
    );
};

// Badge Preview Component
interface BadgePreviewProps {
    text: React.ReactNode;
    bgColor: string;
}

const BadgePreview: React.FC<BadgePreviewProps> = ({ text, bgColor }) => (
    <div className="flex flex-col  items-start gap-3 px-5 py-4 bg-[#FFF9E6] rounded-lg">
        <span className="text-xs font-semibold text-[#000A35] flex items-center gap-1.5">
            <Eye color="#C69A31" /> Badge Preview
        </span>
        <div className={`px-3 py-1.5 ${bgColor} text-white text-xs font-bold rounded-md`}>
            {text}
        </div>
    </div>
);

// ====================== INTERFACES ======================

interface Configuration {
    id: string;
    name: string;
    bedrooms: number;
    bathrooms: number;
    area: number;
    price: number;
}

interface PropertyFormData {
    // Basic Property Information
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

    // Property Specifications
    totalTowers: string;
    totalFloors: string;
    totalUnits: string;
    possessionDate: string;
    constructionStatus: string;
    launchDate: string;

    // Placement Options
    generalSearch: boolean;
    preLaunch: boolean;
    otExclusive: boolean;
    udsShare: boolean;
    grSchemes: boolean;
    syndicateCoInvest: boolean;
    timeBoundOffers: boolean;

    // Early Bird Offer
    earlyBirdEnabled: boolean;
    offerStartDate: string;
    offerEndDate: string;
    earlyBirdDescription: string;
    earlyBirdPrice: string;
    postEarlyBirdPrice: string;

    // Guaranteed Return
    guaranteedReturnEnabled: boolean;
    lockInPeriod: string;
    lockInPeriodUnit: string;
    guaranteedReturnPercent: string;
    returnStructure: 'monthly' | 'quarterly' | 'annual' | 'lumpsum';
    termsConditions: string;
    guaranteeProvider: string;
    guaranteeCertificate: File | null;

    configurations: Configuration[];
}

// ====================== MAIN COMPONENT ======================

const UploadNewProperty: React.FC = () => {
    const [formData, setFormData] = useState<PropertyFormData>({
        // Basic Property Information
        propertyName: '',
        propertyType: '',
        developerName: '',
        reraNumber: '',
        propertyCategory: '',
        addressLine1: '',
        addressLine2: '',
        city: '',
        state: '',
        pincode: '',
        landmark: '',
        latitude: '',
        longitude: '',

        // Property Specifications
        totalTowers: '',
        totalFloors: '',
        totalUnits: '',
        possessionDate: '',
        constructionStatus: '',
        launchDate: '',

        // Placement Options
        generalSearch: true,
        preLaunch: false,
        otExclusive: false,
        udsShare: false,
        grSchemes: false,
        syndicateCoInvest: false,
        timeBoundOffers: false,

        // Early Bird Offer
        earlyBirdEnabled: false,
        offerStartDate: '',
        offerEndDate: '',
        earlyBirdDescription: '',
        earlyBirdPrice: '',
        postEarlyBirdPrice: '',

        // Guaranteed Return
        guaranteedReturnEnabled: false,
        lockInPeriod: '',
        lockInPeriodUnit: 'Years',
        guaranteedReturnPercent: '',
        returnStructure: 'annual',
        termsConditions: '',
        guaranteeProvider: '',
        guaranteeCertificate: null,

        configurations: []
    });

    const [expandedSections, setExpandedSections] = useState({
        basicInfo: true,
        specifications: true,
        placement: true,
        earlyBird: true,
        guaranteedReturn: true
    });

    const toggleSection = (section: keyof typeof expandedSections) => {
        setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
    };

    const handleInputChange = (field: keyof PropertyFormData, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const addConfiguration = () => {
        const newConfig: Configuration = {
            id: Date.now().toString(),
            name: '',
            bedrooms: 0,
            bathrooms: 0,
            area: 0,
            price: 0
        };
        setFormData(prev => ({ ...prev, configurations: [...prev.configurations, newConfig] }));
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFormData(prev => ({ ...prev, guaranteeCertificate: e.target.files![0] }));
        }
    };

    // Options Data
    const propertyTypeOptions = [
        { value: 'apartment', label: 'Apartment' },
        { value: 'villa', label: 'Villa' },
        { value: 'plot', label: 'Plot' },
        { value: 'commercial', label: 'Commercial' }
    ];

    const constructionStatusOptions = [
        { value: 'planning', label: 'Planning' },
        { value: 'under-construction', label: 'Under Construction' },
        { value: 'ready-to-move', label: 'Ready to Move' },
        { value: 'completed', label: 'Completed' }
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

    const placementOptions = [
        {
            key: 'generalSearch',
            title: 'General Search',
            description: 'Visible in main property search',
            badge: { text: 'DEFAULT', color: 'blue' as const }
        },
        {
            key: 'preLaunch',
            title: 'Pre-launch',
            description: 'Mark as pre-launch property'
        },
        {
            key: 'otExclusive',
            title: 'OT Exclusive',
            description: 'Only accessible to registered investors',
            badge: { text: 'BACKEND', color: 'yellow' as const }
        },
        {
            key: 'udsShare',
            title: 'UDS (Undivided Share)',
            description: 'Include UDS share percentage'
        },
        {
            key: 'grSchemes',
            title: 'GR Schemes (Guaranteed Return)',
            description: 'Enable guaranteed return configuration'
        },
        {
            key: 'syndicateCoInvest',
            title: 'Syndicate Co-Invest',
            description: 'Enable syndicate investment',
            badge: { text: 'EXCLUSIVE', color: 'yellow' as const }
        },
        {
            key: 'timeBoundOffers',
            title: 'Time-bound Offers',
            description: 'Set offer period with auto-expiry'
        }
    ];

    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* Main Content Area */}
            <div className="flex-1 ml-60">
                {/* Header */}
                <header className="bg-white border-b border-gray-200 sticky top-0 z-40 py-4">
                    <div className="px-8 py-6">
                        <div className="flex items-center justify-between">
                            <div className="flex gap-1">
                                <button className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                                    <span className="text-base">←</span>
                                    <span className="border-r border-gray-400 pr-4">Back to Dashboard</span>
                                </button>
                                <div className="flex items-center gap-2 text-xs text-gray-400 ml-2">
                                    <span>Dashboard</span>
                                    <span>›</span>
                                    <span>Properties</span>
                                    <span>›</span>
                                    <span className="text-[#000A35] font-medium">Upload New</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <button className={STYLES.button.outline}>
                                    <Save className="w-4 h-4" color="#000A35" />
                                    <span>Save as Draft</span>
                                </button>

                                <button className={STYLES.button.secondary}>
                                    <Eye className="w-4 h-4" color='#C69A31' />
                                    <span>Preview</span>
                                </button>

                                <button className={STYLES.button.primary}>
                                    <Upload className="w-4 h-4" />
                                    <span>Publish</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="px-8 pb-2">
                        <div className="relative h-2 w-[95%] bg-gray-200 border rounded-full">
                            <div className="absolute h-full bg-yellow-500 rounded-full transition-all duration-300" style={{ width: '15%' }}></div>
                        </div>
                        <div className="absolute right-8 -mt-3 text-xs font-semibold text-yellow-600">15%</div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="py-8 px-24 pb-32">
                    <div className="max-w-8xl">
                        <h1 className="text-3xl font-bold text-[#000A35] mb-2">Upload New Property</h1>
                        <p className="text-sm text-gray-500 mb-8">Fill in the comprehensive details to create a property listing</p>

                        {/* Basic Property Information */}
                        <div className={STYLES.section}>
                            <SectionHeader
                                icon={<Building2 color="#C69A3A" />}
                                title="Basic Property Information"
                                description="Property identification and location details"
                                isExpanded={expandedSections.basicInfo}
                                onToggle={() => toggleSection('basicInfo')}
                            />

                            {expandedSections.basicInfo && (
                                <div className="px-7 py-7 bg-white rounded-xl shadow-sm border border-gray-200 mt-5 ">
                                    {/* Property Identification */}
                                    <div className="mb-8">
                                        <div className="flex items-center gap-3 mb-5">
                                            <Building2 className="w-6 h-6" color="#C69A3A" />
                                            <h4 className="text-sm font-semibold text-[#000A35]">Property Identification</h4>
                                        </div>

                                        <div className="grid grid-cols-2 gap-5 mb-5">
                                            <InputField
                                                label="Property Name/Project Name"
                                                required
                                                placeholder="e.g., Riverside Luxury Villas"
                                                value={formData.propertyName}
                                                onChange={(value) => handleInputChange('propertyName', value)}
                                            />
                                            <SelectField
                                                label="Property Type"
                                                required
                                                value={formData.propertyType}
                                                onChange={(value) => handleInputChange('propertyType', value)}
                                                options={propertyTypeOptions}
                                                placeholder="Select Property Type"
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-5 mb-5">
                                            <InputField
                                                label="Developer/Builder Name"
                                                required
                                                placeholder="Search or add new developer"
                                                value={formData.developerName}
                                                onChange={(value) => handleInputChange('developerName', value)}
                                            />
                                            <InputField
                                                label="RERA Registration Number"
                                                required
                                                placeholder="e.g., PRM/KA/RERA/1251/446/PR/171120/002345"
                                                value={formData.reraNumber}
                                                onChange={(value) => handleInputChange('reraNumber', value)}
                                            />
                                        </div>

                                        <SelectField
                                            label="Property Category"
                                            required
                                            value={formData.propertyCategory}
                                            onChange={(value) => handleInputChange('propertyCategory', value)}
                                            options={propertyTypeOptions}
                                            placeholder="Select Property Type"
                                        />
                                    </div>

                                    {/* Location Details */}
                                    <div>
                                        <div className="flex items-center gap-3 mb-5">
                                            <MapPin className="w-6 h-6" color="#C69A3A" />
                                            <h4 className="text-sm font-semibold text-gray-900">Location Details</h4>
                                        </div>

                                        <div className="space-y-5">
                                            <InputField
                                                label="Address Line 1"
                                                required
                                                placeholder="Street address, building number"
                                                value={formData.addressLine1}
                                                onChange={(value) => handleInputChange('addressLine1', value)}
                                            />

                                            <InputField
                                                label="Address Line 2"
                                                placeholder="Area, locality"
                                                value={formData.addressLine2}
                                                onChange={(value) => handleInputChange('addressLine2', value)}
                                            />

                                            <div className="grid grid-cols-2 gap-5">
                                                <SelectField
                                                    label="City"
                                                    required
                                                    value={formData.city}
                                                    onChange={(value) => handleInputChange('city', value)}
                                                    options={cityOptions}
                                                    placeholder="Select City"
                                                />
                                                <SelectField
                                                    label="State"
                                                    required
                                                    value={formData.state}
                                                    onChange={(value) => handleInputChange('state', value)}
                                                    options={stateOptions}
                                                    placeholder="Select State"
                                                />
                                            </div>

                                            <div className="grid grid-cols-2 gap-5">
                                                <InputField
                                                    label="Pincode"
                                                    required
                                                    placeholder="6-digit pincode"
                                                    value={formData.pincode}
                                                    onChange={(value) => handleInputChange('pincode', value)}
                                                />
                                                <InputField
                                                    label="Landmark"
                                                    placeholder="Nearby landmark"
                                                    value={formData.landmark}
                                                    onChange={(value) => handleInputChange('landmark', value)}
                                                />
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
                                                    <InputField
                                                        label="Latitude"
                                                        placeholder="Auto-filled"
                                                        value={formData.latitude}
                                                        onChange={(value) => handleInputChange('latitude', value)}
                                                    />
                                                    <InputField
                                                        label="Longitude"
                                                        placeholder="Auto-filled"
                                                        value={formData.longitude}
                                                        onChange={(value) => handleInputChange('longitude', value)}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Property Specifications */}
                        <div className={STYLES.section}>
                            <SectionHeader
                                icon={<House />}
                                title="Property Specifications"
                                description="Configurations, dimensions, and project details"
                                isExpanded={expandedSections.specifications}
                                onToggle={() => toggleSection('specifications')}
                            />

                            {expandedSections.specifications && (
                                <div className="px-7 py-7 bg-white rounded-xl shadow-sm border border-gray-200 mt-5">
                                    {/* Configurations Available */}
                                    <div className="mb-8">
                                        <div className="flex items-center justify-between mb-5">
                                            <div className="flex items-center gap-3">
                                                <House className="w-6 h-6" color="#C69A3A" />
                                                <h4 className="text-sm font-semibold text-gray-900">Configurations Available</h4>
                                            </div>
                                            <button
                                                onClick={addConfiguration}
                                                className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-yellow-600 rounded-lg hover:bg-yellow-700 shadow-sm transition-all"
                                            >
                                                <span className="text-base font-bold">+</span>
                                                <span>Add Configuration</span>
                                            </button>
                                        </div>

                                        {formData.configurations.length === 0 ? (
                                            <div className="text-center py-14 bg-[#F5F5F5] rounded-xl border-2  border-gray-200">
                                                <House className="w-10 h-10 mx-auto mb-4" color="#C69A3A" />
                                                <p className="text-sm font-semibold text-gray-900 mb-1">No configurations added yet</p>
                                                <p className="text-xs text-gray-500">Click "Add Configuration" to add property configurations</p>
                                            </div>
                                        ) : (
                                            <div className="space-y-4">
                                                {formData.configurations.map((config) => (
                                                    <div key={config.id} className="p-5 bg-gray-50 rounded-lg border border-gray-200">
                                                        Configuration item
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    {/* Project Details */}
                                    <div>
                                        <div className="flex items-center gap-3 mb-5">
                                            <Building2 className="w-6 h-6" color="#C69A3A" />
                                            <h4 className="text-sm font-semibold text-gray-900">Project Details</h4>
                                        </div>

                                        <div className="grid grid-cols-3 gap-5 mb-6">
                                            <InputField
                                                label="Total Towers/Blocks"
                                                required
                                                placeholder="e.g., 5"
                                                value={formData.totalTowers}
                                                onChange={(value) => handleInputChange('totalTowers', value)}
                                            />
                                            <InputField
                                                label="Total Floors per Tower"
                                                required
                                                placeholder="e.g., 20"
                                                value={formData.totalFloors}
                                                onChange={(value) => handleInputChange('totalFloors', value)}
                                            />
                                            <InputField
                                                label="Total Units in Project"
                                                required
                                                placeholder="e.g., 500"
                                                value={formData.totalUnits}
                                                onChange={(value) => handleInputChange('totalUnits', value)}
                                            />
                                        </div>

                                        <div className="grid grid-cols-3 gap-5">
                                            <InputField
                                                label="Possession Date"
                                                required
                                                placeholder="mm/dd/yyyy"
                                                value={formData.possessionDate}
                                                onChange={(value) => handleInputChange('possessionDate', value)}
                                            />
                                            <SelectField
                                                label="Construction Status"
                                                required
                                                value={formData.constructionStatus}
                                                onChange={(value) => handleInputChange('constructionStatus', value)}
                                                options={constructionStatusOptions}
                                                placeholder="Select Status"
                                            />
                                            <InputField
                                                label="Launch Date"
                                                required
                                                placeholder="mm/dd/yyyy"
                                                value={formData.launchDate}
                                                onChange={(value) => handleInputChange('launchDate', value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Property Placement Options */}
                        <div className={STYLES.section}>
                            <SectionHeader
                                icon={<Shell />}
                                title="Property Placement Options"
                                description="Where should this property appear?"
                                isExpanded={expandedSections.placement}
                                onToggle={() => toggleSection('placement')}
                            />

                            {expandedSections.placement && (
                                <div className="px-7 py-7 bg-white rounded-xl shadow-sm border border-gray-200 mt-5">
                                    <div className="grid grid-cols-2 gap-4">
                                        {placementOptions.map((option) => (
                                            <PlacementOption
                                                key={option.key}
                                                title={option.title}
                                                description={option.description}
                                                checked={formData[option.key as keyof PropertyFormData] as boolean}
                                                onChange={(checked) => handleInputChange(option.key as keyof PropertyFormData, checked)}
                                                badge={option.badge}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Early Bird Offer */}
                        <div className={STYLES.section}>
                            <div className="flex items-center justify-between px-7 py-5 bg-white rounded-xl shadow-sm border border-gray-200">
                                <div className="flex items-center gap-4">
                                    <div className={STYLES.iconContainer}>
                                        <Sparkles />
                                    </div>
                                    <div>
                                        <h3 className="text-base font-bold text-gray-900">Early Bird Offer</h3>
                                        <p className="text-xs text-gray-500 mt-0.5">Enable special pricing for early bookings</p>
                                    </div>
                                </div>
                                <ToggleSwitch
                                    checked={formData.earlyBirdEnabled}
                                    onChange={(checked) => handleInputChange('earlyBirdEnabled', checked)}
                                />
                            </div>

                            {formData.earlyBirdEnabled && (
                                <div className="px-7 py-7 bg-white rounded-xl shadow-sm border border-gray-200 mt-5">
                                    <div className="grid grid-cols-2 gap-6 mb-6">
                                        <InputField
                                            label="Offer Start Date"
                                            required
                                            icon={<Calendar className='w-4 h-4' color="#C69A31" />}
                                            placeholder="mm/dd/yyyy"
                                            value={formData.offerStartDate}
                                            onChange={(value) => handleInputChange('offerStartDate', value)}
                                        />
                                        <InputField
                                            label="Offer End Date"
                                            required
                                            icon={<Calendar className='w-4 h-4' color="#C69A31" />}
                                            placeholder="mm/dd/yyyy"
                                            value={formData.offerEndDate}
                                            onChange={(value) => handleInputChange('offerEndDate', value)}
                                        />
                                    </div>

                                    <TextAreaField
                                        label="Early Bird Description"
                                        required
                                        icon=""
                                        placeholder="e.g., Book before March 31st and get 10% off + free modular kitchen"
                                        value={formData.earlyBirdDescription}
                                        onChange={(value) => handleInputChange('earlyBirdDescription', value)}
                                        maxLength={200}
                                        rows={3}
                                        className="mb-6"
                                    />

                                    <div className="grid grid-cols-2 gap-6 mb-6">
                                        <InputField
                                            label="Early Bird Price (₹)"
                                            required
                                            icon={<DollarSign className='w-4 h-4' color="#C69A31" />}
                                            placeholder="e.g., 1.98 Cr"
                                            value={formData.earlyBirdPrice}
                                            onChange={(value) => handleInputChange('earlyBirdPrice', value)}
                                            helper="Special price during early bird period"

                                        />
                                        <InputField
                                            label="Post Early Bird Price (₹)"
                                            required
                                            icon={<DollarSign className='w-4 h-4' color="#C69A31" />}
                                            placeholder="e.g., 2.2 Cr"
                                            value={formData.postEarlyBirdPrice}
                                            onChange={(value) => handleInputChange('postEarlyBirdPrice', value)}
                                            helper="Price after early bird period expires"
                                        />
                                    </div>

                                    <BadgePreview text={
                                        <span className="flex items-center gap-1">
                                            <Sparkles className="w-4 h-4" />
                                            Early Bird Offer
                                        </span>
                                    } bgColor="bg-yellow-600" />
                                </div>
                            )}
                        </div>

                        {/* Guaranteed Return Plan */}
                        <div className={STYLES.section}>
                            <div className="flex items-center justify-between px-7 py-5 bg-white rounded-xl shadow-sm border border-gray-200">
                                <div className="flex items-center gap-4">
                                    <div className={STYLES.iconContainer}>
                                        <TrendingUp />
                                    </div>
                                    <div>
                                        <h3 className="text-base font-bold text-gray-900">Guaranteed Return Plan</h3>
                                        <p className="text-xs text-gray-500 mt-0.5">Configure guaranteed investment returns</p>
                                    </div>
                                </div>
                                <ToggleSwitch
                                    checked={formData.guaranteedReturnEnabled}
                                    onChange={(checked) => handleInputChange('guaranteedReturnEnabled', checked)}
                                />
                            </div>

                            {formData.guaranteedReturnEnabled && (
                                <div className="px-7 py-7 bg-white rounded-xl shadow-sm border border-gray-200 mt-5">
                                    <div className="grid grid-cols-2 gap-6 mb-6">
                                        <div className="flex flex-col">
                                            <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                                <Clock className="w-4 h-4 text-[#C69A31]" />
                                                <span>Investment Lock-in Period</span>
                                                <span className="text-red-500">*</span>
                                            </label>

                                            <div className="flex gap-3">
                                                <input
                                                    type="text"
                                                    className={`${STYLES.input} flex-1`}
                                                    placeholder="e.g., 5"
                                                    value={formData.lockInPeriod}
                                                    onChange={(e) => handleInputChange("lockInPeriod", e.target.value)}
                                                />

                                                <select
                                                    className={`${STYLES.input} w-28`}
                                                    value={formData.lockInPeriodUnit}
                                                    onChange={(e) => handleInputChange("lockInPeriodUnit", e.target.value)}
                                                >
                                                    <option value="Years">Years</option>
                                                    <option value="Months">Months</option>
                                                </select>
                                            </div>

                                            <p className="text-xs text-gray-500 mt-1.5">
                                                Minimum investment period for guaranteed returns
                                            </p>
                                        </div>


                                        <InputField
                                            label="Guaranteed Return % (Per Annum)"
                                            required
                                            icon={<Percent className='w-4 h-4' color="#C69A31" />}
                                            placeholder="e.g., 8"
                                            value={formData.guaranteedReturnPercent}
                                            onChange={(value) => handleInputChange('guaranteedReturnPercent', value)}
                                            helper="Annual return percentage guaranteed to investor"
                                        />
                                    </div>

                                    <div className="flex flex-col mb-6">
                                        <label className={STYLES.label}>
                                            Return Structure <span className="text-red-500 ml-1">*</span>
                                        </label>
                                        <div className="grid grid-cols-4 gap-3 mt-2">
                                            {(['monthly', 'quarterly', 'annual', 'lumpsum'] as const).map((structure) => {
                                                const labels = {
                                                    monthly: 'Monthly Returns',
                                                    quarterly: 'Quarterly Returns',
                                                    annual: 'Annual Returns',
                                                    lumpsum: 'Lump Sum at End'
                                                };
                                                return (
                                                    <button
                                                        key={structure}
                                                        className={`px-4 py-3 text-sm font-semibold rounded-lg border transition-all ${formData.returnStructure === structure
                                                            ? 'bg-yellow-600 text-white border-yellow-600'
                                                            : 'bg-gray-50 text-gray-600 border-gray-300 hover:bg-gray-100'
                                                            }`}
                                                        onClick={() => handleInputChange('returnStructure', structure)}
                                                    >
                                                        {labels[structure]}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <TextAreaField
                                        label="Terms & Conditions"
                                        required
                                        icon={<File className='w-4 h-4' color="#C69A31" />}
                                        placeholder="Enter detailed terms and conditions for the guaranteed return plan..."
                                        value={formData.termsConditions}
                                        onChange={(value) => handleInputChange('termsConditions', value)}
                                        maxLength={1000}
                                        rows={5}
                                        className="mb-6"
                                    />

                                    <div className="grid grid-cols-2 gap-6 mb-6">
                                        <InputField
                                            label="Guarantee Provider"
                                            required
                                            icon={<Shield className='w-4 h-4' color="#C69A31" />}
                                            placeholder="e.g., Builder / Bank Guarantee"
                                            value={formData.guaranteeProvider}
                                            onChange={(value) => handleInputChange('guaranteeProvider', value)}
                                        />

                                        <div className="flex flex-col">
                                            <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                                <Upload className="w-4 h-4 text-[#C69A31]" />
                                                <span>Guarantee Certificate</span>
                                            </label>

                                            <div className="relative">
                                                <input
                                                    type="file"
                                                    id="certificate-upload"
                                                    className="hidden"
                                                    onChange={handleFileUpload}
                                                    accept=".pdf,.jpg,.jpeg,.png"
                                                />

                                                <label
                                                    htmlFor="certificate-upload"
                                                    className="flex flex-col items-center justify-center px-5 py-7 border-2  border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors"
                                                >
                                                    <Upload className="w-6 h-6 text-[#C69A31]" />
                                                    <span className="text-sm font-semibold text-gray-600">Upload certificate</span>
                                                </label>

                                                {formData.guaranteeCertificate && (
                                                    <p className="text-xs text-gray-700 mt-2 text-center truncate">
                                                        {formData.guaranteeCertificate.name}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                    </div>

                                    <BadgePreview text={
                                        <span className="flex items-center gap-1">
                                            <TrendingUp className="w-4 h-4" color="White" />
                                            <Percent className="w-4 h-4" color="White" />
                                            Guaranteed Return Plan
                                        </span>} bgColor="bg-green-600" />
                                </div>
                            )}
                        </div>

                        {/* Last saved */}
                        <div className="text-right text-xs text-gray-400 mt-6 mb-8">
                            Last saved: 2 minutes ago
                        </div>
                    </div>
                </main>

                {/* Bottom Actions Bar */}
                <div className="fixed bottom-0 right-0 left-64 bg-white border-t border-gray-200 shadow-lg z-30">
                    <div className="flex items-center justify-between px-8 py-4">
                        <button className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                            <Building2 className="w-4 h-4" />
                            <span>Save as Draft</span>
                        </button>

                        <div className="flex items-center gap-3">
                            <button className="px-6 py-2.5 text-sm font-semibold text-[#C69A31]  border border-[#C69A31] rounded-lg hover:bg-yellow-100 transition-colors">
                                Submit for Review
                            </button>

                            <button className="flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#C69A31] rounded-lg hover:bg-yellow-700 shadow-sm transition-all">
                                <Upload className="w-4 h-4" />
                                <span>Publish Immediately</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UploadNewProperty;