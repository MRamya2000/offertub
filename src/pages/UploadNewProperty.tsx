import React, { useState } from 'react';
import { Upload, Eye, Save, Building2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BasicPropertyInformation from '../components/Uploadnewpropertytabs/Basicpropertyinformation';
import PropertySpecifications from '../components/Uploadnewpropertytabs/propertyspecifications';
import PropertyPlacementOptions from '../components/Uploadnewpropertytabs/propertyplacementoptions';
import EarlyBirdOffer from '../components/Uploadnewpropertytabs/Earlybirdofferstab';
import GuaranteedReturnPlan from '../components/Uploadnewpropertytabs/Guaranteedreturnplan';

// API Services
import { 
    createResidentialProperty, 
    createCommercialProperty,
    createFarmlandProperty,
    mapFormDataToApiRequest
} from '../services/propertyApi.service';

interface Configuration {
    id: string;
    name: string;
    priceFrom: number;
    priceTo: number;
    availableUnits: number;
    pricePerUnit: number;
    bedrooms?: number;
    bathrooms?: number;
    superBuiltUpArea?: number;
    builtUpArea?: number;
    carpetArea?: number;
    totalArea?: number;
    frontage?: number;
    plotSizeAcres?: number;
    soilType?: string;
    waterAvailability?: string;
    pricePerAcre?: number;
    plotSizeSqft?: number;
    powerLoadKW?: number;
    permittedUses?: string;
    pricePerSqft?: number;
}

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
    googleMapsLink: string;
    landOwnershipType: string;
    totalLandArea: string;
    projectStage: string;
    approvalsStatus: string;
    utilitiesElectricity: boolean;
    utilitiesWater: boolean;
    utilitiesDrainage: boolean;
    utilitiesRoadAccess: boolean;
    zoningType: string;
    permittedUses: string[];
    fsifarAllowed: string;
    soilType: string;
    waterSource: string;
    currentUsage: string;
    industrialLandType: string;
    permittedIndustrialUses: string;
    totalTowers: string;
    totalFloors: string;
    totalUnits: string;
    possessionDate: string;
    constructionStatus: string;
    launchDate: string;
    amenities: string[];
    parkingRatio: string;
    constructionMaterial: string;
    totalPlotCount: string;
    plotSizeRange: string;
    roadWidth: string;
    expectedRentalYield: string;
    cornerSignalProximity: string;
    boreDepthYield: string;
    irrigationSetup: string;
    fencingStatus: string;
    cropSuitability: string;
    agriApprovalsStatus: string;
    powerLoadAvailability: string;
    waterSupplyProvision: string;
    fireNocStatus: string;
    pollutionControlStage: string;
    internalRoadWidth: string;
    specifications: {
        [key: string]: any;
    };
    generalSearch: boolean;
    preLaunch: boolean;
    otExclusive: boolean;
    udsShare: boolean;
    grSchemes: boolean;
    syndicateCoInvest: boolean;
    timeBoundOffers: boolean;
    earlyBirdEnabled: boolean;
    offerStartDate: string;
    offerEndDate: string;
    earlyBirdDescription: string;
    earlyBirdPrice: string;
    postEarlyBirdPrice: string;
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
    const navigate = useNavigate();
    
    // Loading and Error States
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    const [formData, setFormData] = useState<PropertyFormData>({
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
        landOwnershipType: '',
        totalLandArea: '',
        projectStage: '',
        approvalsStatus: '',
        utilitiesElectricity: false,
        utilitiesWater: false,
        utilitiesDrainage: false,
        utilitiesRoadAccess: false,
        zoningType: '',
        permittedUses: [],
        fsifarAllowed: '',
        soilType: '',
        waterSource: '',
        currentUsage: '',
        industrialLandType: '',
        permittedIndustrialUses: '',
        totalTowers: '',
        totalFloors: '',
        totalUnits: '',
        possessionDate: '',
        constructionStatus: '',
        launchDate: '',
        amenities: [],
        parkingRatio: '',
        constructionMaterial: '',
        totalPlotCount: '',
        plotSizeRange: '',
        roadWidth: '',
        expectedRentalYield: '',
        cornerSignalProximity: '',
        boreDepthYield: '',
        irrigationSetup: '',
        fencingStatus: '',
        cropSuitability: '',
        agriApprovalsStatus: '',
        powerLoadAvailability: '',
        waterSupplyProvision: '',
        fireNocStatus: '',
        pollutionControlStage: '',
        internalRoadWidth: '',
        specifications: {},
        generalSearch: true,
        preLaunch: false,
        otExclusive: false,
        udsShare: false,
        grSchemes: false,
        syndicateCoInvest: false,
        timeBoundOffers: false,
        earlyBirdEnabled: false,
        offerStartDate: '',
        offerEndDate: '',
        earlyBirdDescription: '',
        earlyBirdPrice: '',
        postEarlyBirdPrice: '',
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
            primary: "flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-[#C69A31] rounded-lg shadow-sm hover:bg-yellow-600 disabled:opacity-50 disabled:cursor-not-allowed",
            secondary: "flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#C69A31] border border-[#C69A31] rounded-lg hover:bg-yellow-100 transition-colors disabled:opacity-50",
            outline: "flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#000A35] bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
        }
    };

    const toggleSection = (section: keyof typeof expandedSections) => {
        setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
    };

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

    // ============================================
    // API INTEGRATION - Save/Publish Property
    // ============================================

    const validateForm = (): boolean => {
        // Basic validation
        if (!formData.propertyName) {
            setError('Property name is required');
            return false;
        }
        if (!formData.propertyType) {
            setError('Property type is required');
            return false;
        }
        if (!formData.developerName) {
            setError('Developer name is required');
            return false;
        }
        return true;
    };

    const handleSaveProperty = async (isDraft: boolean = false) => {
        try {
            setIsLoading(true);
            setError(null);
            setSuccessMessage(null);

            // Validate form
            if (!validateForm()) {
                setIsLoading(false);
                return;
            }

            // Determine property type
            const propertyType = formData.propertyType.toLowerCase() as 'residential' | 'commercial' | 'farmland';

            // Map form data to API format
            const apiData = mapFormDataToApiRequest(formData, propertyType);

            // Call appropriate API based on property type
            let response;
            if (propertyType === 'residential') {
                response = await createResidentialProperty(apiData as any);
            } else if (propertyType === 'commercial') {
                response = await createCommercialProperty(apiData as any);
            } else if (propertyType === 'farmland') {
                response = await createFarmlandProperty(apiData as any);
            }

            // Success
            setSuccessMessage(isDraft ? 'Property saved as draft!' : 'Property published successfully!');
            
            // Show success message for 2 seconds then redirect
            setTimeout(() => {
                navigate('/properties'); // Adjust route as needed
            }, 2000);

        } catch (err: any) {
            console.error('Error saving property:', err);
            setError(err.message || 'Failed to save property. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSaveAsDraft = () => {
        handleSaveProperty(true);
    };

    const handlePublish = () => {
        handleSaveProperty(false);
    };

    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* Loading Overlay */}
            {isLoading && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-8 flex flex-col items-center gap-4">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C69A31]"></div>
                        <p className="text-gray-700 font-medium">Saving property...</p>
                    </div>
                </div>
            )}

            {/* Success Message */}
            {successMessage && (
                <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg z-50 flex items-center gap-3">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {successMessage}
                </div>
            )}

            {/* Error Message */}
            {error && (
                <div className="fixed top-4 right-4 bg-red-500 text-white px-6 py-4 rounded-lg shadow-lg z-50 flex items-center gap-3">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <div>
                        <p className="font-semibold">Error</p>
                        <p className="text-sm">{error}</p>
                    </div>
                    <button onClick={() => setError(null)} className="ml-4">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            )}

            {/* Main Content Area */}
            <div className="flex-1 ml-60">
                {/* Header */}
                <header className="bg-white border-b border-gray-200 sticky top-0 z-40 py-4">
                    <div className="px-8 py-6">
                        <div className="flex items-center justify-between">
                            <div className="flex gap-1">
                                <button 
                                    className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                                    onClick={() => navigate('/dashboard')}
                                >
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
                                <button 
                                    className={STYLES.button.outline}
                                    onClick={handleSaveAsDraft}
                                    disabled={isLoading}
                                >
                                    <Save className="w-4 h-4" color="#000A35" />
                                    <span>Save as Draft</span>
                                </button>

                                <button className={STYLES.button.secondary} disabled={isLoading}>
                                    <Eye className="w-4 h-4" color='#C69A31' />
                                    <span>Preview</span>
                                </button>

                                <button 
                                    className={STYLES.button.primary}
                                    onClick={handlePublish}
                                    disabled={isLoading}
                                >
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

                        <BasicPropertyInformation
                            formData={formData}
                            isExpanded={expandedSections.basicInfo}
                            onToggle={() => toggleSection('basicInfo')}
                            onInputChange={handleInputChange}
                        />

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

                        <PropertyPlacementOptions
                            formData={formData}
                            isExpanded={expandedSections.placement}
                            onToggle={() => toggleSection('placement')}
                            onInputChange={handleInputChange}
                        />

                        <EarlyBirdOffer
                            formData={formData}
                            onInputChange={handleInputChange}
                        />

                        <GuaranteedReturnPlan
                            formData={formData}
                            onInputChange={handleInputChange}
                            onFileUpload={handleFileUpload}
                        />

                        <div className="text-right text-xs text-gray-400 mt-6 mb-8">
                            Last saved: 2 minutes ago
                        </div>
                    </div>
                </main>

                {/* Bottom Actions Bar */}
                <div className="fixed bottom-0 right-0 left-64 bg-white border-t border-gray-200 shadow-lg z-30">
                    <div className="flex items-center justify-between px-8 py-4">
                        <button 
                            className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
                            onClick={handleSaveAsDraft}
                            disabled={isLoading}
                        >
                            <Building2 className="w-4 h-4" />
                            <span>Save as Draft</span>
                        </button>

                        <div className="flex items-center gap-3">
                            <button 
                                className="px-6 py-2.5 text-sm font-semibold text-[#C69A31] border border-[#C69A31] rounded-lg hover:bg-yellow-100 transition-colors disabled:opacity-50"
                                disabled={isLoading}
                            >
                                Submit for Review
                            </button>

                            <button 
                                className="flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#C69A31] rounded-lg hover:bg-yellow-700 shadow-sm transition-all disabled:opacity-50"
                                onClick={handlePublish}
                                disabled={isLoading}
                            >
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