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
    createFarmlandPropertyWithFiles,
    type FarmlandPropertyFormData,
    type FarmlandsPropertyType
} from '../services/farmlandsPropertyApi.service';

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
    returnStructure: 'monthly' | 'quarterly' | 'annual' | 'lump_sum_at_end';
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
        currentCrop:'',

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
        returnStructure: 'lump_sum_at_end',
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
        const isFarmlands =
            formData.propertyCategory === 'plot/farmlands' ||
            formData.propertyCategory === 'Plot/Farmlands' ||  // ✅ Add capital P
            propertyCategory === 'plot/farmlands' ||
            propertyCategory.includes('farmland') ||
            propertyCategory.includes('plot') ||
            propertyType === 'residential_plot' ||              // ✅ Add all plot types
            propertyType === 'commercial_plot' ||
            propertyType === 'industrial_plot' ||
            propertyType === 'agricultural_plot' ||
            propertyType === 'agricultural land' ||              // ✅ Add with space
            propertyType.includes('plot') ||                     // ✅ Add catch-all
            propertyType.includes('farmland');

        // ===================================
        // FARMLANDS-SPECIFIC VALIDATIONS
        // ===================================
        if (isFarmlands) {
            // Total land area is required for farmlands
            const totalLandArea = formData.specifications?.totalLandArea || formData.totalLandArea;
            if (!totalLandArea || parseFloat(totalLandArea) <= 0) {
                setError('Total land area is required for farmlands properties');
                return false;
            }

            // Construction details required if construction was done
            if (formData.specifications?.anyConstructionDone === 'yes') {
                const constructionDetails = formData.constructionStatus || formData.specifications?.constructionDetails;
                if (!constructionDetails?.trim()) {
                    setError('Construction details are required when construction is done');
                    return false;
                }
            }

            // Agricultural plot specific validations
            if (formData.propertyType === 'agricultural_plot') {
                if (formData.specifications?.irrigationFacility === 'yes' || formData.irrigationSetup === 'yes') {
                    const irrigationType = formData.specifications?.irrigationType;
                    if (!irrigationType?.trim()) {
                        setError('Irrigation type is required when irrigation facility is available');
                        return false;
                    }
                }
            }

            // Early bird offer validation for farmlands
            if (formData.earlyBirdEnabled) {
                if (!formData.earlyBirdPrice || !formData.postEarlyBirdPrice) {
                    setError('Both early bird and post early bird prices are required');
                    return false;
                }
                const earlyPrice = parseFloat(formData.earlyBirdPrice);
                const postPrice = parseFloat(formData.postEarlyBirdPrice);
                if (earlyPrice >= postPrice) {
                    setError('Early bird price must be less than post early bird price');
                    return false;
                }
            }

            // Guaranteed return validation for farmlands
            if (formData.guaranteedReturnEnabled) {
                if (!formData.lockInPeriod || parseInt(formData.lockInPeriod) <= 0) {
                    setError('Lock-in period is required for guaranteed returns');
                    return false;
                }
                if (!formData.guaranteedReturnPercent || parseFloat(formData.guaranteedReturnPercent) <= 0) {
                    setError('Guaranteed return percentage is required and must be greater than 0');
                    return false;
                }
                if (!formData.returnStructure) {
                    setError('Return structure is required for guaranteed returns');
                    return false;
                }
                if (!formData.guaranteeProvider?.trim()) {
                    setError('Guarantee provider is required for guaranteed returns');
                    return false;
                }
            }

            return true; // All farmlands validations passed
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
                'shop', 'showroom', 'warehouse',
                'industrial shed', 'industrial_shed',
                'coworking', 'coworking space', 'coworking_space', 'co-working'
            ];

            const farmlandTypes = [
                'plot/farmlands', 'plot', 'farmlands', 'farmland',
                'residential plot', 'commercial plot', 'industrial plot',
                'agricultural land', 'agricultural plot'
            ];

            // Determine the actual category
            const isFarmlands =
                normalizedCategory?.includes('plot') ||
                normalizedCategory?.includes('farmland') ||
                farmlandTypes.some(t => normalizedCategory?.includes(t) || normalizedType?.includes(t));

            const isResidential =
                normalizedCategory === 'residential' ||
                residentialTypes.some(t => normalizedCategory?.includes(t) || normalizedType?.includes(t));

            const isCommercial =
                normalizedCategory === 'commercial' ||
                commercialTypes.some(t => normalizedCategory?.includes(t) || normalizedType?.includes(t));

            console.log('📊 Category Detection:', {
                isFarmlands,
                isResidential,
                isCommercial
            });

            // Check which API to call based on category
            if (isFarmlands) {
                console.log('🌾 Calling Farmlands Property API...');
                console.log('📋 Form Data Category:', formData.propertyCategory);
                console.log('📋 Form Data Type:', formData.propertyType);
                console.log('📋 Specifications Property Type:', formData.specifications?.propertyType);

                // ================================================================
                // CRITICAL FIX: Proper property type determination
                // ================================================================
                let actualPropertyType = formData.propertyType;

                console.log('🔍 Step 1 - Initial propertyType:', actualPropertyType);

                // Check if propertyType is the category name instead of actual type
                // Check if propertyType is the category name instead of actual type
                if (!actualPropertyType ||
                    actualPropertyType === 'Plot/Farmlands' ||
                    actualPropertyType === 'plot/farmlands' ||
                    actualPropertyType.toLowerCase().includes('farmland')) {

                    console.log('⚠️ PropertyType is category name, checking specifications...');

                    // Try to get from specifications first
                    actualPropertyType = formData.specifications?.propertyType;

                    console.log('🔍 Step 2 - PropertyType from specifications:', actualPropertyType);

                    // 🔥 NEW FIX: If still not found, check propertyCategory
                    if (!actualPropertyType ||
                        actualPropertyType === 'Plot/Farmlands' ||
                        actualPropertyType === 'plot/farmlands') {

                        console.log('⚠️ Not in specifications, checking propertyCategory...');

                        // Check if propertyCategory has the actual type
                        if (formData.propertyCategory &&
                            formData.propertyCategory !== 'plot/farmlands' &&
                            formData.propertyCategory !== 'Plot/Farmlands') {

                            actualPropertyType = formData.propertyCategory;
                            console.log('🔍 Step 3 - PropertyType from propertyCategory:', actualPropertyType);
                        }
                    }

                    // If STILL not found, throw error
                    if (!actualPropertyType ||
                        actualPropertyType === 'Plot/Farmlands' ||
                        actualPropertyType === 'plot/farmlands') {

                        console.error('❌ CRITICAL ERROR: Property type not found!');
                        console.error('Available data:', {
                            formDataPropertyType: formData.propertyType,
                            formDataPropertyCategory: formData.propertyCategory,
                            specificationsPropertyType: formData.specifications?.propertyType,
                            allSpecifications: formData.specifications
                        });

                        setError('Property type is required. Please select a specific type (Residential Plot, Commercial Plot, Industrial Plot, or Agricultural Land).');
                        setIsLoading(false);
                        return;
                    }
                }

                console.log('🔍 Step 4 - Actual property type before mapping:', actualPropertyType);

                // ================================================================
                // ENHANCED PROPERTY TYPE MAPPING - Fixed for Agricultural Land
                // ================================================================
                const propertyTypeMapping: { [key: string]: FarmlandsPropertyType } = {
                    // Residential Plot variations
                    'Residential Plot': 'residential_plot',
                    'residential plot': 'residential_plot',
                    'Residential_Plot': 'residential_plot',
                    'residential_plot': 'residential_plot',

                    // Commercial Plot variations
                    'Commercial Plot': 'commercial_plot',
                    'commercial plot': 'commercial_plot',
                    'Commercial_Plot': 'commercial_plot',
                    'commercial_plot': 'commercial_plot',

                    // Industrial Plot variations
                    'Industrial Plot': 'industrial_plot',
                    'industrial plot': 'industrial_plot',
                    'Industrial_Plot': 'industrial_plot',
                    'industrial_plot': 'industrial_plot',

                    // Agricultural Land variations - CRITICAL FIX
                    'Agricultural Land': 'agricultural_plot',  // ← PRIMARY - your dropdown value
                    'agricultural land': 'agricultural_plot',
                    'Agricultural_Land': 'agricultural_plot',
                    'agricultural_land': 'agricultural_plot',
                    'AGRICULTURAL LAND': 'agricultural_plot',

                    // Also handle "Plot" variations for compatibility
                    'Agricultural Plot': 'agricultural_plot',
                    'agricultural plot': 'agricultural_plot',
                    'agricultural_plot': 'agricultural_plot',
                };

                // Try exact match first
                let mappedType = propertyTypeMapping[actualPropertyType];

                // If no exact match, try case-insensitive
                if (!mappedType) {
                    const lowerCaseKey = actualPropertyType.toLowerCase();
                    mappedType = propertyTypeMapping[lowerCaseKey];
                }

                // If still no match, try partial match
                if (!mappedType) {
                    console.warn('⚠️ No exact match found, trying partial match...');

                    const lowerType = actualPropertyType.toLowerCase();

                    if (lowerType.includes('agricultural') || lowerType.includes('agriculture')) {
                        mappedType = 'agricultural_plot';
                        console.log('✅ Detected agricultural from partial match');
                    } else if (lowerType.includes('residential')) {
                        mappedType = 'residential_plot';
                        console.log('✅ Detected residential from partial match');
                    } else if (lowerType.includes('commercial')) {
                        mappedType = 'commercial_plot';
                        console.log('✅ Detected commercial from partial match');
                    } else if (lowerType.includes('industrial')) {
                        mappedType = 'industrial_plot';
                        console.log('✅ Detected industrial from partial match');
                    }
                }

                
                if (!mappedType) {
                    console.error('❌ Could not map property type:', actualPropertyType);
                    console.error('Available mappings:', Object.keys(propertyTypeMapping));

                    setError(`Unable to determine property type from: "${actualPropertyType}". Please select a valid type.`);
                    setIsLoading(false);
                    return;
                }

                console.log('🔄 Final Mapped Property Type:', mappedType);
                console.log('✅ Property type mapping successful:', {
                    original: actualPropertyType,
                    mapped: mappedType
                });
                console.log('🌾 AGRICULTURAL FIELD DEBUG - Before creating farmlandData:', {
                    mappedType,
                    isAgricultural: mappedType === 'agricultural_plot',
                    topLevel: {
                        soilType: formData.soilType,
                        waterSource: formData.waterSource,
                        irrigationSetup: formData.irrigationSetup,
                        zoningType: formData.zoningType
                    },
                    specifications: {
                        soilType: formData.specifications?.soilType,
                        waterSource: formData.specifications?.waterSource,
                        currentCrop: formData.specifications?.currentCrop,
                        irrigationFacility: formData.specifications?.irrigationFacility,
                        irrigationType: formData.specifications?.irrigationType,
                        zoningApprovedFor: formData.specifications?.zoningApprovedFor
                    }
                });

                // Map PropertyFormData to FarmlandPropertyFormData
                const farmlandData: FarmlandPropertyFormData = {
                    // Basic Information
                    propertyName: formData.propertyName,
                    propertyType: mappedType, // ← Use the properly mapped type!
                    propertyCategory: "plot/farmlands",
                    developerName: formData.developerName,
                    reraNumber: formData.reraNumber,
                    legalStatus: formData.legalStatus,

                    // Location
                    city: formData.city,
                    state: formData.state,
                    pincode: formData.pincode,
                    addressLine1: formData.addressLine1,
                    addressLine2: formData.addressLine2,
                    landmark: formData.landmark,
                    latitude: formData.latitude,
                    longitude: formData.longitude,
                    googleMapsLink: formData.googleMapsLink,

                    // Plot Specifications
                    totalLandArea: formData.specifications?.totalLandArea || formData.totalLandArea,
                    lengthOfPlot: formData.specifications?.lengthOfPlot,
                    breadthOfPlot: formData.specifications?.breadthOfPlot,
                    widthOfFacingRoad: formData.specifications?.widthOfFacingRoad,
                    plotSizeRange: formData.specifications?.plotSizeRange || formData.plotSizeRange || '1000-2000 sq ft',
                    numberOfOpenSides: formData.specifications?.numberOfOpenSides,
                    boundaryWall: formData.specifications?.boundaryWall,
                    anyConstructionDone: formData.specifications?.anyConstructionDone || 'no',

                    // Pricing
                    totalPrice: formData.specifications?.totalPrice || formData.totalPrice || '',
                    sqftCalcType: formData.sqftCalcType || 'total_land_area',

                    // Conditional - Construction
                    constructionDetails: formData.constructionStatus || formData.specifications?.constructionDetails,
                    propertyFacing: formData.specifications?.propertyFacing,

                    // Conditional - Agricultural (ONLY for agricultural_plot) - CHECK BOTH LOCATIONS
                    soilType: mappedType === 'agricultural_plot'
                        ? (formData.soilType || formData.specifications?.soilType)
                        : undefined,
                    waterSource: mappedType === 'agricultural_plot'
                        ? (formData.waterSource || formData.specifications?.waterSource)
                        : undefined,
                    currentCrop: mappedType === 'agricultural_plot'
                        ? (formData.specifications?.currentCrop || formData.currentCrop)
                        : undefined,
                    irrigationFacility: mappedType === 'agricultural_plot'
                        ? (formData.irrigationSetup || formData.specifications?.irrigationFacility)
                        : undefined,
                    irrigationType: mappedType === 'agricultural_plot'
                        ? (formData.specifications?.irrigationType || formData.irrigationType)
                        : undefined,

                    // Zoning - Check both locations
                    // Zoning - Check both locations, add default for agricultural plots
                    zoningApprovedFor: mappedType === 'agricultural_plot'
                        ? (formData.specifications?.zoningApprovedFor || formData.zoningType || 'agriculture')
                        : (formData.specifications?.zoningApprovedFor || formData.zoningType),

                    // Placement Options
                    generalSearch: formData.generalSearch,
                    otExclusive: formData.otExclusive,
                    preLaunch: formData.preLaunch,

                    // Syndicate Co-Invest
                    totalInvestmentAmount: formData.specifications?.totalInvestmentAmount,
                    minInvestmentPerInvestor: formData.specifications?.minInvestmentPerInvestor,
                    maxNoOfInvestors: formData.specifications?.maxNoOfInvestors,
                    lockInPeriod: formData.specifications?.lockInPeriod,

                    // Early Bird Offer
                    earlyBirdEnabled: formData.earlyBirdEnabled,
                    offerStartDate: formData.offerStartDate,
                    offerEndDate: formData.offerEndDate,
                    earlyBirdDescription: formData.earlyBirdDescription,
                    earlyBirdPrice: formData.earlyBirdPrice,
                    postEarlyBirdPrice: formData.postEarlyBirdPrice,

                    // Guaranteed Return
                    guaranteedReturnEnabled: formData.guaranteedReturnEnabled,
                    lockInPeriodYears: formData.lockInPeriod,
                    guaranteedReturnPercent: formData.guaranteedReturnPercent,
                    returnStructure: formData.returnStructure,
                    termsConditions: formData.termsConditions,
                    guaranteeProvider: formData.guaranteeProvider,

                    // Media Files
                    images: formData.images,
                    videos: formData.videos,
                    floorPlans: formData.floorPlans,
                    legalDocuments: formData.legalDocuments,
                    udsDocuments: formData.udsDocuments,
                    guaranteeCertificate: formData.guaranteeCertificate
                };

                console.log('📦 Final farmland data - CHECK AGRICULTURAL FIELDS:', {
                    propertyType: farmlandData.propertyType,
                    propertyCategory: farmlandData.propertyCategory,
                    isAgricultural: mappedType === 'agricultural_plot',
                    agriculturalFields: {
                        soilType: farmlandData.soilType,
                        waterSource: farmlandData.waterSource,
                        currentCrop: farmlandData.currentCrop,
                        irrigationFacility: farmlandData.irrigationFacility,
                        irrigationType: farmlandData.irrigationType,
                        zoningApprovedFor: farmlandData.zoningApprovedFor
                    },
                    MISSING: {
                        soilType: !farmlandData.soilType ? '❌' : '✅',
                        waterSource: !farmlandData.waterSource ? '❌' : '✅',
                        irrigationFacility: !farmlandData.irrigationFacility ? '❌' : '✅',
                        zoningApprovedFor: !farmlandData.zoningApprovedFor ? '❌' : '✅'
                    }
                });

                // result = await createFarmlandPropertyWithFiles(farmlandData, (current, total, fileName) => {
                result = await createFarmlandPropertyWithFiles(farmlandData, (current, total, fileName) => {
                    console.log(`⬆️ Uploading: ${fileName} (${current}/${total})`);
                });

                // Handle farmlands response structure
                if (result && !result.uploadSuccess && result.uploadErrors) {
                    console.warn('⚠️ Some files failed to upload:', result.uploadErrors);
                }

            } else if (isResidential) {

                console.log('🏠 Calling Residential Property API...');
                console.log('📤 Sending data:', {
                    propertyName: formData.propertyName,
                    propertyType: formData.propertyType,
                    propertyCategory: formData.propertyCategory,
                    isDraft
                });

                result = await createPropertyWithFiles({
                    ...formData,
                    is_draft: isDraft,
                });

            } else if (isCommercial) {

                console.log('🏢 Calling Commercial Property API...');
                console.log('📤 Sending data:', {
                    propertyName: formData.propertyName,
                    propertyType: formData.propertyType,
                    propertyCategory: formData.propertyCategory,
                    isDraft
                });

                result = await createCommercialPropertyWithFiles({
                    ...formData,
                    is_draft: isDraft,
                });

            } else {
                console.error('❌ Unknown category:', {
                    propertyCategory: formData.propertyCategory,
                    propertyType: formData.propertyType,
                    normalizedCategory,
                    normalizedType,
                    detectionResults: { isFarmlands, isResidential, isCommercial }
                });
                setError(`Unable to determine property category. Please ensure you've selected a valid property type. Current: ${formData.propertyCategory || formData.propertyType}`);
                setIsLoading(false);
                return;
            }

            // 3️⃣ SUCCESS HANDLING - Handle different response structures
            console.log('✅ Property created:', result);

            // Check if it's farmlands response (has uploadSuccess) or residential/commercial response
            if (result.uploadSuccess !== undefined) {
                // Farmlands API response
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
                // Residential/Commercial API response
                const propertyId = result.propertyData?.property_id || result.property_id;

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

            // Navigate after short delay to show success message
            setTimeout(() => {
                navigate('/properties');
            }, 2000);

        } catch (err: any) {
            console.error('❌ Error saving property:', err);

            // Format error message nicely
            let errorMessage = err.message || 'Failed to save property. Please try again.';

            // Clean up error message if too long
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