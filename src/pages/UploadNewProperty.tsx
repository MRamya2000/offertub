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

import {
    createPropertyWithFiles,
} from '../services/propertyApi.service';
import {
    createCommercialPropertyWithFiles,
} from '../services/commercialPropertyApi.service';
import {
    createFarmlandsPropertyWithFiles,
} from '../services/farmlandsPropertyApi.service';

import {
    createIndustrialPropertyWithFiles,
} from '../services/industrialPropertyApi.service';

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
    ownershipType: string;
    landOwnershipType: string;
    currentCrop: string;

    images?: File[];
    videos?: File[];
    floorPlans?: File[];
    legalDocuments?: File[];
    udsDocuments?: File[];
    guaranteeCertificate: File | null;
    mainImageFile: File | null;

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
    irrigationType: string;
    fencingStatus: string;
    cropSuitability: string;
    agriApprovalsStatus: string;
    powerLoadAvailability: string;
    waterSupplyProvision: string;
    fireNocStatus: string;
    pollutionControlStage: string;
    internalRoadWidth: string;
    sqftCalcType: string;

    udsShare: boolean;
    udsArea: string;
    udsAreaUnit: string;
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
        furnishingStatus: string;
        exclusiveAmenities: string;
        leaseDuration?: string;
        operatorName?: string;
        totalUnitsInProject?: string;
        totalUnitsInTownRowHouse?: number;
        terraceArea?: string;
        duplexTriplex?: string;
    };

    generalSearch: boolean;
    preLaunch: boolean;
    otExclusive: boolean;
    grSchemes: boolean;
    syndicateCoInvest: boolean;
    timeBoundOffers: boolean;
    earlyBirdEnabled: boolean;
    offerStartDate: string;
    offerEndDate: string;
    earlyBirdDescription: string;
    TermsandConditions: string;
    earlyBirdPrice: string;
    postEarlyBirdPrice: string;
    guaranteedReturnEnabled: boolean;
    lockInPeriod: string;
    lockInPeriodUnit: string;
    guaranteedReturnPercent: string;
    returnStructure: 'monthly' | 'quarterly' | 'annual' | 'lumpsum';
    termsConditions: string;
    guaranteeProvider: string;
    configurations: Configuration[];
}

const UploadNewProperty: React.FC = () => {
    const navigate = useNavigate();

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
        ownershipType: 'freehold',
        landOwnershipType: 'freehold',
        currentCrop: '',

        images: [],
        videos: [],
        floorPlans: [],
        legalDocuments: [],
        udsDocuments: [],
        guaranteeCertificate: null,
        mainImageFile: null,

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
        irrigationType: '',
        fencingStatus: '',
        cropSuitability: '',
        agriApprovalsStatus: '',
        powerLoadAvailability: '',
        waterSupplyProvision: '',
        fireNocStatus: '',
        pollutionControlStage: '',
        internalRoadWidth: '',
        sqftCalcType: 'total_super_built_up_area',

        udsShare: false,
        udsArea: '',
        udsAreaUnit: 'Sq Ft',
        udsPercentage: '',

        specifications: {
            furnishingStatus: 'unfurnished',
            exclusiveAmenities: 'None',
        },
        generalSearch: true,
        preLaunch: false,
        otExclusive: false,
        grSchemes: false,
        syndicateCoInvest: false,
        timeBoundOffers: false,
        earlyBirdEnabled: false,
        offerStartDate: '',
        offerEndDate: '',
        earlyBirdDescription: '',
        TermsandConditions: '',
        earlyBirdPrice: '',
        postEarlyBirdPrice: '',
        guaranteedReturnEnabled: false,
        lockInPeriod: '',
        lockInPeriodUnit: 'Years',
        guaranteedReturnPercent: '',
        returnStructure: 'lumpsum',
        termsConditions: '',
        guaranteeProvider: '',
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
        // Basic required fields
        if (!formData.propertyName?.trim()) {
            setError('Property name is required');
            return false;
        }
        if (!formData.propertyType?.trim() && !formData.propertyCategory?.trim()) {
            setError('Property type is required');
            return false;
        }
        if (!formData.developerName?.trim()) {
            setError('Developer name is required');
            return false;
        }
        if (!formData.city?.trim()) {
            setError('City is required');
            return false;
        }
        if (!formData.state?.trim()) {
            setError('State is required');
            return false;
        }
        if (!formData.pincode?.trim()) {
            setError('Pincode is required');
            return false;
        }

        // Total price validation
        const totalPrice = formData.specifications?.totalPrice || formData.totalPrice;
        if (!totalPrice || parseFloat(totalPrice) <= 0) {
            setError('Total price is required and must be greater than 0');
            return false;
        }

        const propertyCategory = (formData.propertyCategory?.toLowerCase() || '').trim();
        const propertyType = (formData.propertyType?.toLowerCase() || '').trim();

        // Check if it's a farmlands/plot property
        const isFarmlandsProperty =
            propertyCategory === 'plot/farmlands' ||
            propertyCategory?.includes('farmland') ||
            propertyCategory?.includes('plot') ||
            propertyType === 'residential_plot' ||
            propertyType === 'commercial_plot' ||
            propertyType === 'industrial_plot' ||
            propertyType === 'agricultural_plot' ||
            propertyType?.includes('plot') ||
            propertyType?.includes('farmland');

        // Skip residential/commercial validations for farmlands
        if (isFarmlandsProperty) {
            console.log('🌾 Farmlands property detected - skipping residential/commercial validations');
            return true;
        }

        // ===================================
        // RESIDENTIAL/COMMERCIAL VALIDATIONS
        // ===================================

        // Furnishing status - ONLY for residential/commercial
        if (!formData.specifications?.furnishingStatus?.trim()) {
            setError('Furnishing status is required. Please select a furnishing option.');
            return false;
        }

        // Construction status - ONLY for residential/commercial
        const constructionStatus = formData.constructionStatus || formData.specifications?.constructionStatus;
        if (!constructionStatus?.trim()) {
            setError('Construction status is required in specifications');
            return false;
        }

        // Villa-specific validation
        if (propertyCategory === 'villa' || propertyType === 'villa') {
            const totalUnits = formData.specifications?.totalUnitsInProject;
            if (!totalUnits || parseInt(totalUnits) <= 0) {
                setError('Total Units in Project is required for villas');
                return false;
            }

            const floorsInUnit = formData.specifications?.totalFloorsInUnit;
            if (!floorsInUnit || parseInt(floorsInUnit) <= 0) {
                setError('Total Floors in Unit is required for villas');
                return false;
            }
        }

        // Apartment/Flat-specific validation
        if (propertyCategory === 'apartment/flat' || propertyCategory === 'apartment' ||
            propertyType === 'apartment/flat' || propertyType === 'apartment') {
            const totalFloorsInBuilding = formData.specifications?.totalFloorsPerTower;
            if (!totalFloorsInBuilding || parseInt(totalFloorsInBuilding) <= 0) {
                setError('Total Floors in Building is required for apartments');
                return false;
            }

            const totalUnits = formData.specifications?.totalUnitsInProject;
            if (!totalUnits || parseInt(totalUnits) <= 0) {
                setError('Total Units in Project is required for apartments');
                return false;
            }
        }

        // Row House / Town House validation
        if (propertyType === 'row house/town house' && !formData.specifications?.totalUnitsInTownRowHouse) {
            setError('Total Units in Town/Row House is required');
            return false;
        }

        // Independent House validation
        if (propertyCategory === 'independent house' || propertyType === 'independent house') {
            const totalUnits = formData.specifications?.totalUnitsInProject;
            if (!totalUnits || parseInt(totalUnits) <= 0) {
                setError('Total Units in Project is required for independent houses');
                return false;
            }
        }

        // Serviced Apartment validation
        if (propertyCategory === 'serviced apartment' || propertyType === 'serviced apartment') {
            const unitOnFloor = formData.specifications?.unitOnFloor;
            if (!unitOnFloor || parseInt(unitOnFloor) <= 0) {
                setError('Units on Floor is required for serviced apartments');
                return false;
            }
        }

        return true;
    };

    const handleSaveProperty = async (isDraft: boolean = false) => {
        try {
            setIsLoading(true);
            setError(null);
            setSuccessMessage(null);

            // 1️⃣ Validation
            if (!validateForm()) {
                setIsLoading(false);
                return;
            }

            // 2️⃣ API ROUTING — SINGLE SOURCE OF TRUTH
            let result;

            // Normalize category and type for comparison
            const normalizedCategory = formData.propertyCategory?.toLowerCase().trim();
            const normalizedType = formData.propertyType?.toLowerCase().trim();

            console.log('🔍 Property Detection:', {
                originalCategory: formData.propertyCategory,
                originalType: formData.propertyType,
                normalizedCategory,
                normalizedType
            });

            // Define property type lists for better categorization
            const residentialTypes = [
                'apartment/flat', 'apartment', 'flat',
                'villa', 'studio apartment', 'studio',
                'serviced apartment', 'penthouse',
                'row house/town house', 'row house', 'townhouse',
                'independent house', 'independent_house'
            ];

            const commercialTypes = [
                'office space', 'office_space', 'office',
                'retail space', 'retail_space', 'retail',
                'shop', 'showroom',
                'coworking', 'coworking space', 'coworking_space', 'co-working'
            ];

            // ✅ Industrial types - checked BEFORE farmlands (more specific)
            const industrialTypes = [
                'warehouse', 'warehouses',
                'factory/manufacturing unit', 'factory', 'manufacturing unit', 'factory_manufacturing_unit',
                'industrial shed', 'industrial_shed', 'shed',
                'logistics park', 'logistics_park', 'logistics',
                'cold storage', 'cold_storage', 'coldstorage'
            ];

            // ✅ Farmlands types - checked LAST (most generic)
            const farmlandsTypes = [
                'residential_plot', 'residential plot',
                'commercial_plot', 'commercial plot',
                'industrial_plot', 'industrial plot',
                'agricultural_plot', 'agricultural plot', 'agricultural land',
                'farmland', 'farmlands', 'plot'
            ];

            // Check property types in order (most specific first)
            const isResidential = normalizedCategory === 'residential' ||
                residentialTypes.some(t => normalizedCategory.includes(t) || normalizedType.includes(t));

            const isCommercial = normalizedCategory === 'commercial' ||
                commercialTypes.some(t => normalizedCategory.includes(t) || normalizedType.includes(t));

            // ✅ Check Industrial BEFORE Farmlands (important!)
            const isIndustrial = normalizedCategory === 'industrial' ||
                industrialTypes.some(t => normalizedCategory.includes(t) || normalizedType.includes(t));

            // ✅ Check Farmlands LAST (and NOT if already matched as Industrial)
            const isFarmlands = !isIndustrial && (
                normalizedCategory === 'plot/farmlands' ||
                normalizedCategory?.includes('farmland') ||
                (normalizedCategory?.includes('plot') && !normalizedCategory.includes('industrial')) ||
                farmlandsTypes.some(t => normalizedType?.includes(t))
            );

            // ✅ Updated validation to include farmlands
            if (!isResidential && !isCommercial && !isIndustrial && !isFarmlands) {
                setError('Property must be Residential, Commercial, Industrial, or Farmlands. Please check property type selection.');
                setIsLoading(false);
                return;
            }

            console.log('🏠 Property Category Detection:', {
                normalizedCategory,
                normalizedType,
                isResidential,
                isCommercial,
                isIndustrial,
                isFarmlands,
                selectedApi: isResidential ? 'Residential API' :
                    isCommercial ? 'Commercial API' :
                        isIndustrial ? 'Industrial API' :
                            isFarmlands ? 'Farmlands API' : 'Unknown'
            });


            if (isResidential) {
                console.log('🏠 Calling Residential Property API...');
                result = await createPropertyWithFiles({
                    ...formData,
                    is_draft: isDraft,
                });

            } else if (isCommercial) {
                console.log('🏢 Calling Commercial Property API...');
                result = await createCommercialPropertyWithFiles({
                    ...formData,
                    is_draft: isDraft,
                });

            } else if (isFarmlands) {
                console.log('🌾 Calling Farmlands Property API...');
                result = await createFarmlandsPropertyWithFiles({
                    ...formData,
                    is_draft: isDraft,
                });

            } else if (isIndustrial) {
                console.log('🏭 Calling Industrial Property API...');
                result = await createIndustrialPropertyWithFiles({
                    ...formData,
                    is_draft: isDraft,
                });

            } else {
                console.error('❌ Unknown category:', {
                    propertyCategory: formData.propertyCategory,
                    propertyType: formData.propertyType
                });
                setError(`Unable to determine property category. Please ensure you've selected a valid property type.`);
                setIsLoading(false);
                return;
            }

            // 3️⃣ SUCCESS HANDLING
            console.log('✅ Property created:', result);

            if (result.uploadSuccess !== undefined) {
                if (!result.uploadSuccess && result.uploadErrors && result.uploadErrors.length > 0) {
                    setSuccessMessage(
                        `Property created successfully, but some files failed to upload:\n${result.uploadErrors.join('\n')}`
                    );
                } else {
                    setSuccessMessage(
                        isDraft ? 'Property saved as draft' : 'Property published successfully'
                    );
                }
            } else {
                const propertyId = result.propertyData?.property_id;

                if (result.uploadErrors && result.uploadErrors.length > 0) {
                    setSuccessMessage(
                        `Property created successfully${propertyId ? ` (ID: ${propertyId})` : ''}, but some files failed to upload:\n${result.uploadErrors.join('\n')}`
                    );
                } else {
                    setSuccessMessage(
                        isDraft
                            ? `Property saved as draft!${propertyId ? ` (ID: ${propertyId})` : ''}`
                            : `Property published successfully!${propertyId ? ` (ID: ${propertyId})` : ''}`
                    );
                }
            }

            setTimeout(() => {
                navigate('/property-search');
            }, 2000);

        } catch (err: any) {
            console.error('❌ Error saving property:', err);
            let errorMessage = err.message || 'Failed to save property. Please try again.';
            if (errorMessage.length > 500) {
                errorMessage = errorMessage.substring(0, 500) + '...';
            }
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSaveAsDraft = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        e.stopPropagation();
        handleSaveProperty(true);
    };

    const handlePublish = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        e.stopPropagation();
        handleSaveProperty(false);
    };

    // 🔥 FIX: Determine if current property is farmlands for conditional UDS rendering
    const normalizedCategory = formData.propertyCategory?.toLowerCase().trim();
    const normalizedType = formData.propertyType?.toLowerCase().trim();
    const isFarmlandsProperty =
        formData.propertyCategory === 'plot/farmlands' ||
        formData.propertyCategory === 'Plot/Farmlands' ||
        normalizedCategory === 'plot/farmlands' ||
        normalizedCategory?.includes('farmland') ||
        normalizedCategory?.includes('plot') ||
        normalizedType === 'residential_plot' ||
        normalizedType === 'commercial_plot' ||
        normalizedType === 'industrial_plot' ||
        normalizedType === 'agricultural_plot' ||
        normalizedType === 'agricultural land' ||
        normalizedType?.includes('plot') ||
        normalizedType?.includes('farmland');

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
                <div className="fixed top-4 right-4 bg-red-500 text-white px-6 py-4 rounded-lg shadow-lg z-50 flex items-center gap-3 max-w-md">
                    <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <div className="flex-1">
                        <p className="font-semibold">Error</p>
                        <p className="text-sm whitespace-pre-line">{error}</p>
                    </div>
                    <button
                        type="button"
                        onClick={(e) => {
                            e.preventDefault();
                            setError(null);
                        }}
                        className="ml-4 flex-shrink-0"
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
                                        navigate('/property-search');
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

                        {/* 🔥 FIX: Only show UDS section for residential, commercial, and industrial properties */}
                        {!isFarmlandsProperty && (
                            <UDS
                                formData={formData}
                                onInputChange={handleInputChange}
                            />
                        )}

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