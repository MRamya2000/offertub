import React, { useState } from 'react';
import { Upload, Eye, Save, Building2 } from 'lucide-react';
import BasicPropertyInformation from '../components/Uploadnewpropertytabs/Basicpropertyinformation';
import PropertySpecifications from '../components/Uploadnewpropertytabs/propertyspecifications';
import PropertyPlacementOptions from '../components/Uploadnewpropertytabs/propertyplacementoptions';
import EarlyBirdOffer from '../components/Uploadnewpropertytabs/Earlybirdofferstab';
import GuaranteedReturnPlan from '../components/Uploadnewpropertytabs/Guaranteedreturnplan';

interface Configuration {
    id: string;
    // Common fields
    name: string;
    priceFrom: number;
    priceTo: number;
    availableUnits: number;
    pricePerUnit: number;
    
    // Residential specific
    bedrooms?: number;
    bathrooms?: number;
    superBuiltUpArea?: number;
    builtUpArea?: number;
    carpetArea?: number;
    
    // Commercial specific
    totalArea?: number;
    frontage?: number;
    
    // Farmlands specific
    plotSizeAcres?: number;
    soilType?: string;
    waterAvailability?: string;
    pricePerAcre?: number;
    
    // Industrial specific
    plotSizeSqft?: number;
    powerLoadKW?: number;
    permittedUses?: string;
    pricePerSqft?: number;
}

interface PropertyFormData {
    // Basic Property Information - Common fields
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
    googleMapsLink: string;

    // Basic Property Information - New common fields
    landOwnershipType: string;
    totalLandArea: string;
    projectStage: string;
    approvalsStatus: string;

    // Residential specific - Basic Info
    utilitiesElectricity: boolean;
    utilitiesWater: boolean;
    utilitiesDrainage: boolean;
    utilitiesRoadAccess: boolean;

    // Commercial specific - Basic Info
    zoningType: string;
    permittedUses: string[];
    fsifarAllowed: string;

    // Farmlands specific - Basic Info
    soilType: string;
    waterSource: string;
    currentUsage: string;

    // Industrial specific - Basic Info
    industrialLandType: string;
    permittedIndustrialUses: string;

    // Property Specifications - Residential (existing)
    totalTowers: string;
    totalFloors: string;
    totalUnits: string;
    possessionDate: string;
    constructionStatus: string;
    launchDate: string;
    amenities: string[];
    parkingRatio: string;
    constructionMaterial: string;

    // Property Specifications - Commercial
    totalPlotCount: string;
    plotSizeRange: string;
    roadWidth: string;
    expectedRentalYield: string;
    cornerSignalProximity: string;

    // Property Specifications - Farmlands
    boreDepthYield: string;
    irrigationSetup: string;
    fencingStatus: string;
    cropSuitability: string;
    agriApprovalsStatus: string;

    // Property Specifications - Industrial
    powerLoadAvailability: string;
    waterSupplyProvision: string;
    fireNocStatus: string;
    pollutionControlStage: string;
    internalRoadWidth: string;

    // ============================================
    // NEW: Dynamic Specifications Storage
    // ============================================
    specifications: {
        [key: string]: any;
    };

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

const UploadNewProperty: React.FC = () => {
    const [formData, setFormData] = useState<PropertyFormData>({
        // Basic Property Information - Common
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
        googleMapsLink: '',

        // Basic Property Information - New common fields
        landOwnershipType: '',
        totalLandArea: '',
        projectStage: '',
        approvalsStatus: '',

        // Residential specific - Basic Info
        utilitiesElectricity: false,
        utilitiesWater: false,
        utilitiesDrainage: false,
        utilitiesRoadAccess: false,

        // Commercial specific - Basic Info
        zoningType: '',
        permittedUses: [],
        fsifarAllowed: '',

        // Farmlands specific - Basic Info
        soilType: '',
        waterSource: '',
        currentUsage: '',

        // Industrial specific - Basic Info
        industrialLandType: '',
        permittedIndustrialUses: '',

        // Property Specifications - Residential
        totalTowers: '',
        totalFloors: '',
        totalUnits: '',
        possessionDate: '',
        constructionStatus: '',
        launchDate: '',
        amenities: [],
        parkingRatio: '',
        constructionMaterial: '',

        // Property Specifications - Commercial
        totalPlotCount: '',
        plotSizeRange: '',
        roadWidth: '',
        expectedRentalYield: '',
        cornerSignalProximity: '',

        // Property Specifications - Farmlands
        boreDepthYield: '',
        irrigationSetup: '',
        fencingStatus: '',
        cropSuitability: '',
        agriApprovalsStatus: '',

        // Property Specifications - Industrial
        powerLoadAvailability: '',
        waterSupplyProvision: '',
        fireNocStatus: '',
        pollutionControlStage: '',
        internalRoadWidth: '',

        // NEW: Dynamic specifications storage
        specifications: {},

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
        placement: true
    });

    const STYLES = {
        button: {
            primary: "flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-[#C69A31] rounded-lg shadow-sm",
            secondary: "flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#C69A31] border border-[#C69A31] rounded-lg hover:bg-yellow-100 transition-colors",
            outline: "flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#000A35] bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        }
    };

    const toggleSection = (section: keyof typeof expandedSections) => {
        setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
    };

    // UPDATED: Now accepts string field names for flexibility
    const handleInputChange = (field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const addConfiguration = () => {
        const newConfig: Configuration = {
            id: Date.now().toString(),
            name: '',
            priceFrom: 0,
            priceTo: 0,
            availableUnits: 0,
            pricePerUnit: 0
        };
        setFormData(prev => ({ ...prev, configurations: [...prev.configurations, newConfig] }));
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFormData(prev => ({ ...prev, guaranteeCertificate: e.target.files![0] }));
        }
    };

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
                        <BasicPropertyInformation
                            formData={formData}
                            isExpanded={expandedSections.basicInfo}
                            onToggle={() => toggleSection('basicInfo')}
                            onInputChange={handleInputChange}
                        />

                        {/* Property Specifications - UPDATED PROPS */}
                        <PropertySpecifications
                            formData={{
                                propertyType: formData.propertyType,
                                propertyCategory: formData.propertyCategory,
                                specifications: formData.specifications,
                                configurations: formData.configurations
                            }}
                            isExpanded={expandedSections.specifications}
                            onToggle={() => toggleSection('specifications')}
                            onInputChange={handleInputChange}
                            onAddConfiguration={addConfiguration}
                        />

                        {/* Property Placement Options */}
                        <PropertyPlacementOptions
                            formData={formData}
                            isExpanded={expandedSections.placement}
                            onToggle={() => toggleSection('placement')}
                            onInputChange={handleInputChange}
                        />

                        {/* Early Bird Offer */}
                        <EarlyBirdOffer
                            formData={formData}
                            onInputChange={handleInputChange}
                        />

                        {/* Guaranteed Return Plan */}
                        <GuaranteedReturnPlan
                            formData={formData}
                            onInputChange={handleInputChange}
                            onFileUpload={handleFileUpload}
                        />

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