import React, { useState } from 'react';
import { Upload, Eye, Save, Building2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BasicPropertyInformation from '../components/Uploadnewpropertytabs/Basicpropertyinformation';
import PropertySpecifications from '../components/Uploadnewpropertytabs/propertyspecifications';
import MediaUploads from '../components/Uploadnewpropertytabs/Mediaupload';
import UDS from '../components/Uploadnewpropertytabs/UDSSection';
import SyndicateCoInvest from '../components/Uploadnewpropertytabs/syndicatecoinvestsection';
import EarlyBirdOffer from '../components/Uploadnewpropertytabs/Earlybirdofferstab';
import GuaranteedReturnPlan from '../components/Uploadnewpropertytabs/Guaranteedreturnplan';
import PropertyPlacementOptions from '../components/Uploadnewpropertytabs/propertyplacementoptions';

// API Services
import { 
    createPropertyWithFiles,
    
} from '../services/propertyApi.service';
import { 
    createCommercialPropertyWithFiles,
} from '../services/commercialPropertyApi.service';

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
    legalStatus: string;
    surveyNumber: string;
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
    totalTowers: string;
    totalFloors: string;
    totalUnits: string;
    totalPrice?: string;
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
    sqftCalcType: string;
    udsYoyPercentage: string;
    udsPercentage: string;
    specifications: {
        [key: string]: any;
        apartmentType?: string;
        bedrooms?: string;
        bathrooms?: string;
        balconies?: string;
        superBuiltUpArea?: string;
        builtUpArea?: string;
        carpetArea?: string;
        totalPrice?: string;
        constructionStatus?: string;
        furnishingStatus?: string;
        leaseDuration?: string;
        operatorName?: string;
        totalUnitsInProject?: string;
        terraceArea?: string;
        duplexTriplex?: string;
        // Commercial specific
        typeOfOffice?: string;
        totalFloors?: string;
        floorPlateSize?: string;
        ceilingHeight?: string;
        totalWorkstations?: string;
        cabinRooms?: string;
        meetingRooms?: string;
        conferenceRooms?: string;
        washrooms?: string;
        pantryType?: string;
        serverRoomAvailable?: string;
        receptionArea?: string;
        acType?: string;
        powerBackup?: string;
        waterSupply?: string;
        fireSafetyCompliance?: string;
        liftCount?: string;
        parkingAvailable?: string;
        parkingRatio?: string;
        flooringType?: string;
        wallConstructionStatus?: string;
        itInfrastructure?: string;
        securitySystems?: string;
        shopLocatedInside?: string;
        visibilityType?: string;
        shopFloorNumber?: string;
        frontageWidth?: string;
        entranceType?: string;
        displayWindow?: string;
        suitableForBusiness?: string[];
        footTraffic?: string;
        anchorTenant?: string;
        loadingUnloadingFacility?: string;
        storageSpace?: string;
        washroomAvailability?: string;
        located?: string;
        cornerProperty?: boolean;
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
    mainImageFile: File | null;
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
        propertyCategory: 'residential',
        legalStatus: '',
        surveyNumber: '',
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
        totalTowers: '',
        totalFloors: '',
        totalUnits: '',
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
        sqftCalcType: 'total_super_built_up_area',
        udsYoyPercentage: '',
        udsPercentage: '',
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
        mainImageFile: null,
        configurations: []
    });

    const [expandedSections, setExpandedSections] = useState({
        basicInfo: true,
        specifications: true,
        media: true,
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

    const validateForm = (): boolean => {
        console.log('🔍 Validating form...', formData);
        
        if (!formData.propertyName) {
            setError('Property name is required');
            return false;
        }
        if (!formData.propertyType && !formData.propertyCategory) {
            setError('Property type is required');
            return false;
        }
        if (!formData.developerName) {
            setError('Developer name is required');
            return false;
        }
        if (!formData.city) {
            setError('City is required');
            return false;
        }
        if (!formData.state) {
            setError('State is required');
            return false;
        }
        if (!formData.pincode) {
            setError('Pincode is required');
            return false;
        }
        
        const constructionStatus = formData.constructionStatus || formData.specifications?.constructionStatus;
        if (!constructionStatus) {
            setError('Construction status is required');
            console.log('❌ Construction status missing');
            return false;
        }
        
        const totalPrice = formData.specifications?.totalPrice || formData.totalPrice;
        if (!totalPrice) {
            setError('Total price is required in specifications');
            console.log('❌ Total price missing');
            return false;
        }
        
        console.log('✅ Validation passed');
        return true;
    };

    const handleSaveProperty = async (isDraft: boolean = false) => {
    console.log('🚀 ==== PUBLISH BUTTON CLICKED ====');
    console.log('isDraft:', isDraft);
    console.log('Current formData:', {
        propertyCategory: formData.propertyCategory,
        propertyType: formData.propertyType,
        typeOfOffice: formData.specifications?.typeOfOffice
    });
    
    try {
        setIsLoading(true);
        setError(null);
        setSuccessMessage(null);

        console.log('1️⃣ Starting validation...');
        if (!validateForm()) {
            console.log('❌ Validation failed');
            setIsLoading(false);
            return;
        }
        console.log('✅ Validation passed');

        // Determine property category
        const category = formData.propertyCategory?.toLowerCase()?.trim() || '';
        const type = formData.propertyType?.toLowerCase()?.trim() || '';
        
        const residentialTypes = [
            'apartment/flat',
            'apartment',
            'flat',
            'villa', 
            'studio apartment',
            'studio',
            'serviced apartment', 
            'penthouse', 
            'row house/town house',
            'row house',
            'townhouse'
        ];
        
        const commercialTypes = [
            'office space',
            'office_space',
            'office',
            'retail space',
            'retail_space',
            'retail',
            'shop', 
            'showroom', 
            'warehouse', 
            'industrial shed',
            'industrial_shed',
            'coworking',
            'coworking space',
            'coworking_space',
            'co-working'
        ];
        
        const isResidential = category === 'residential' || 
                             residentialTypes.some(t => category.includes(t) || type.includes(t));
        
        const isCommercial = category === 'commercial' || 
                            commercialTypes.some(t => category.includes(t) || type.includes(t));
        
        console.log('2️⃣ Determining property type...');
        console.log('  category:', category);
        console.log('  type:', type);
        console.log('  isResidential:', isResidential);
        console.log('  isCommercial:', isCommercial);
        
        if (!isResidential && !isCommercial) {
            setError('Property must be either Residential or Commercial. Please check property type selection.');
            console.log('❌ Invalid property category');
            setIsLoading(false);
            return;
        }

        console.log('3️⃣ Calling API...');
        let result;
        
        if (isResidential) {
            console.log('📍 Creating RESIDENTIAL property...');
            result = await createPropertyWithFiles(formData);
        } else {
            console.log('📍 Creating COMMERCIAL property...');
            result = await createCommercialPropertyWithFiles(formData);
        }
        
        console.log('✅ API Success:', result);

        if (!result.uploadSuccess) {
            setSuccessMessage(
                `Property created successfully (ID: ${result.propertyData.property_id}), but some files failed to upload.`
            );
        } else {
            setSuccessMessage(
                isDraft 
                    ? `Property saved as draft! (ID: ${result.propertyData.property_id})` 
                    : `Property published successfully! (ID: ${result.propertyData.property_id})`
            );
        }

        setTimeout(() => {
            navigate('/properties');
        }, 3000);

    } catch (err: any) {
        console.error('❌ Error:', err);
        setError(err.message || 'Failed to save property. Please try again.');
    } finally {
        setIsLoading(false);
        console.log('==== PROCESS COMPLETE ====');
    }
};

    // CRITICAL: These must be arrow functions to prevent default behavior
    const handleSaveAsDraft = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        e.stopPropagation();
        console.log('💾 Save Draft clicked');
        handleSaveProperty(true);
    };

    const handlePublish = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        e.stopPropagation();
        console.log('📢 Publish clicked');
        handleSaveProperty(false);
    };

    return (
        <div className="flex min-h-screen bg-gray-100">
            {isLoading && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-8 flex flex-col items-center gap-4">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C69A31]"></div>
                        <p className="text-gray-700 font-medium">Saving property...</p>
                    </div>
                </div>
            )}

            {successMessage && (
                <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg z-50 flex items-center gap-3">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {successMessage}
                </div>
            )}

            {error && (
                <div className="fixed top-4 right-4 bg-red-500 text-white px-6 py-4 rounded-lg shadow-lg z-50 flex items-center gap-3">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <div>
                        <p className="font-semibold">Error</p>
                        <p className="text-sm">{error}</p>
                    </div>
                    <button 
                        type="button"
                        onClick={(e) => {
                            e.preventDefault();
                            setError(null);
                        }} 
                        className="ml-4"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            )}

            <div className="flex-1 ml-60">
                <header className="bg-white border-b border-gray-200 sticky top-0 z-40 py-4">
                    <div className="px-8 py-6">
                        <div className="flex items-center justify-between">
                            <div className="flex gap-1">
                                <button 
                                    type="button"
                                    className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        navigate('/dashboard');
                                    }}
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
                                    type="button"
                                    className={STYLES.button.outline}
                                    onClick={handleSaveAsDraft}
                                    disabled={isLoading}
                                >
                                    <Save className="w-4 h-4" color="#000A35" />
                                    <span>Save as Draft</span>
                                </button>

                                <button 
                                    type="button"
                                    className={STYLES.button.secondary} 
                                    disabled={isLoading}
                                    onClick={(e) => e.preventDefault()}
                                >
                                    <Eye className="w-4 h-4" color='#C69A31' />
                                    <span>Preview</span>
                                </button>

                                <button 
                                    type="button"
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

                    <div className="px-8 pb-2">
                        <div className="relative h-2 w-[95%] bg-gray-200 border rounded-full">
                            <div className="absolute h-full bg-yellow-500 rounded-full transition-all duration-300" style={{ width: '15%' }}></div>
                        </div>
                        <div className="absolute right-8 -mt-3 text-xs font-semibold text-yellow-600">15%</div>
                    </div>
                </header>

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

                        <MediaUploads
                            formData={formData}
                            isExpanded={expandedSections.media}
                            onToggle={() => toggleSection('media')}
                            onInputChange={handleInputChange}
                        />

                        <UDS
                            formData={formData}
                            onInputChange={handleInputChange}
                        />

                        <SyndicateCoInvest
                            formData={formData}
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

                        <PropertyPlacementOptions
                            formData={formData}
                            isExpanded={expandedSections.placement}
                            onToggle={() => toggleSection('placement')}
                            onInputChange={handleInputChange}
                        />

                        <div className="text-right text-xs text-gray-400 mt-6 mb-8">
                            Last saved: 2 minutes ago
                        </div>
                    </div>
                </main>

                <div className="fixed bottom-0 right-0 left-64 bg-white border-t border-gray-200 shadow-lg z-30">
                    <div className="flex items-center justify-between px-8 py-4">
                        <button 
                            type="button"
                            className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
                            onClick={handleSaveAsDraft}
                            disabled={isLoading}
                        >
                            <Building2 className="w-4 h-4" />
                            <span>Save as Draft</span>
                        </button>

                        <div className="flex items-center gap-3">
                            <button 
                                type="button"
                                className="px-6 py-2.5 text-sm font-semibold text-[#C69A31] border border-[#C69A31] rounded-lg hover:bg-yellow-100 transition-colors disabled:opacity-50"
                                onClick={handlePublish}
                                disabled={isLoading}
                            >
                                Submit for Review
                            </button>

                            <button 
                                type="button"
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