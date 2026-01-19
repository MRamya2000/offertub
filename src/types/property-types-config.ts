// Field configurations for each property type

export interface Configuration {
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

export interface PropertyFormData {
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

    // Basic Property Information - New common fields
    landOwnershipType: string; // Freehold/Leasehold/Joint
    totalLandArea: string; // in acres
    projectStage: string; // Land Acquired, Approvals Pending, etc.
    approvalsStatus: string; // None, Applied, Approved, Partial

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
    soilType: string; // Red/Black/Clay/Loamy
    waterSource: string; // Bore/Canal/River
    currentUsage: string; // Dry/Wet/Plantation/Fallow

    // Industrial specific - Basic Info
    industrialLandType: string; // I1/I2/I3
    permittedIndustrialUses: string; // Manufacturing/Processing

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
    irrigationSetup: string; // Drip/Sprinkler/None
    fencingStatus: string; // Yes/No
    cropSuitability: string;
    agriApprovalsStatus: string;

    // Property Specifications - Industrial
    powerLoadAvailability: string; // kW/MW
    waterSupplyProvision: string;
    fireNocStatus: string; // Yes/No/Applied
    pollutionControlStage: string;
    internalRoadWidth: string;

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

     // NEW Commercial Specific Fields
    shopLocatedInside?: string;
    ceilingHeight?: string;
    propertyOnFloor?: string;
    entranceWidth?: string;
    suitableForBusinessTypes?: string;
    
    // Office Space ONLY
    fitoutStatus?: string;
    
    // Showroom specific
    frontageWidth?: string;
    streetVisibility?: string;
    loadingDock?: string;
    displayWindowAvailable?: string;
    
    // Office Space - Bare Shell
    wallsConstructed?: string;
    doorsInstalled?: string;
    
    // Office Space - CoWorking
    coWorkingOperatorName?: string;
    membershipPlansAvailable?: string;
    
    // Office Space - Fully Fitted
    minimumSeats?: string;
    maximumSeats?: string;
    numberOfCabins?: string;
    numberOfMeetingRooms?: string;
    numberOfConferenceRooms?: string;
    receptionArea?: string;
    
    // Common Office fields
    typeOfFlooring?: string;
    upsAvailable?: string;
    numberOfLifts?: string;
    operationalStartDate?: string;
    exclusiveAmenities?: string;
    
    // Common commercial fields
    centralAirConditioning?: string;
    powerLoad?: string;
    fireSafetySystem?: string;
    securitySystem?: string;
    parkingSpaces?: string;
    totalFloorsInBuilding?: string;
    unitOnFloor?: string;
    commercialSubType?: string;
}

// Property Type specific field groups
export const PROPERTY_TYPE_FIELDS = {
    RESIDENTIAL: {
        basicInfo: [
            'landOwnershipType',
            'totalLandArea',
            'projectStage',
            'approvalsStatus',
            'utilitiesElectricity',
            'utilitiesWater',
            'utilitiesDrainage',
            'utilitiesRoadAccess'
        ],
        specifications: [
            'totalTowers',
            'totalFloors',
            'totalUnits',
            'possessionDate',
            'constructionStatus',
            'launchDate',
            'amenities',
            'parkingRatio',
            'constructionMaterial'
        ],
        configurationFields: [
            'name', // Type: 1BHK/2BHK/3BHK
            'superBuiltUpArea',
            'builtUpArea',
            'carpetArea',
            'priceFrom',
            'priceTo',
            'availableUnits',
            'pricePerUnit'
        ]
    },
    COMMERCIAL: {
        basicInfo: [
            'landOwnershipType',
            'totalLandArea',
            'zoningType',
            'permittedUses',
            'fsifarAllowed'
        ],
        specifications: [
            'totalPlotCount',
            'plotSizeRange',
            'roadWidth',
            'fsifarAllowed',
            'expectedRentalYield',
            'cornerSignalProximity'
        ],
        configurationFields: [
            'name', // Type: Office/Retail/Warehouse
            'totalArea',
            'frontage',
            'priceFrom',
            'priceTo',
            'availableUnits',
            'pricePerSqft'
        ]
    },
    FARMLANDS: {
        basicInfo: [
            'landOwnershipType',
            'totalLandArea',
            'soilType',
            'waterSource',
            'currentUsage'
        ],
        specifications: [
            'boreDepthYield',
            'irrigationSetup',
            'fencingStatus',
            'cropSuitability',
            'agriApprovalsStatus'
        ],
        configurationFields: [
            'plotSizeAcres',
            'soilType',
            'waterAvailability',
            'priceFrom',
            'priceTo',
            'availableUnits',
            'pricePerAcre'
        ]
    },
    INDUSTRIAL: {
        basicInfo: [
            'industrialLandType',
            'landOwnershipType',
            'totalLandArea',
            'permittedIndustrialUses'
        ],
        specifications: [
            'totalPlotCount',
            'powerLoadAvailability',
            'waterSupplyProvision',
            'fireNocStatus',
            'pollutionControlStage',
            'internalRoadWidth'
        ],
        configurationFields: [
            'plotSizeSqft',
            'powerLoadKW',
            'permittedUses',
            'priceFrom',
            'priceTo',
            'availableUnits',
            'pricePerSqft'
        ]
    }
};

// Dropdown options for various fields
export const FIELD_OPTIONS = {
    propertyType: [
        { value: 'Residential', label: 'Residential' },
        { value: 'Commercial', label: 'Commercial' },
        { value: 'Plot/Farmlands', label: 'Plot/Farmlands' },
        { value: 'Industrial', label: 'Industrial' }
    ],
    propertyCategory: [
        { value: 'luxury', label: 'Luxury' },
        { value: 'mid-range', label: 'Mid-range' },
        { value: 'investment-grade', label: 'Investment-grade' },
        { value: 'distress-sale', label: 'Distress Sale' }
    ],
    city: [
        { value: 'bangalore', label: 'Bangalore' },
        { value: 'mumbai', label: 'Mumbai' },
        { value: 'delhi', label: 'Delhi' },
        { value: 'hyderabad', label: 'Hyderabad' }
    ],
    state: [
        { value: 'karnataka', label: 'Karnataka' },
        { value: 'maharashtra', label: 'Maharashtra' },
        { value: 'delhi', label: 'Delhi' },
        { value: 'telangana', label: 'Telangana' }
    ],
    landOwnershipType: [
        { value: 'freehold', label: 'Freehold' },
        { value: 'leasehold', label: 'Leasehold' },
        { value: 'joint', label: 'Joint Ownership' }
    ],
    projectStage: [
        { value: 'land-acquired', label: 'Land Acquired' },
        { value: 'approvals-pending', label: 'Approvals Pending' },
        { value: 'approvals-obtained', label: 'Approvals Obtained' },
        { value: 'pre-launch', label: 'Pre-Launch' },
        { value: 'launch', label: 'Launch' },
        { value: 'execution', label: 'Execution' },
        { value: 'near-completion', label: 'Near Completion' }
    ],
    approvalsStatus: [
        { value: 'none', label: 'None' },
        { value: 'applied', label: 'Applied' },
        { value: 'approved', label: 'Approved' },
        { value: 'partial', label: 'Partial' }
    ],
    zoningType: [
        { value: 'commercial', label: 'Commercial' },
        { value: 'mixed-commercial', label: 'Mixed Commercial' }
    ],
    soilType: [
        { value: 'red', label: 'Red Soil' },
        { value: 'black', label: 'Black Soil' },
        { value: 'clay', label: 'Clay' },
        { value: 'loamy', label: 'Loamy' }
    ],
    waterSource: [
        { value: 'bore', label: 'Borewell' },
        { value: 'canal', label: 'Canal' },
        { value: 'river', label: 'River' },
        { value: 'municipal', label: 'Municipal Supply' }
    ],
    currentUsage: [
        { value: 'dry', label: 'Dry Land' },
        { value: 'wet', label: 'Wet Land' },
        { value: 'plantation', label: 'Plantation' },
        { value: 'fallow', label: 'Fallow' }
    ],
    industrialLandType: [
        { value: 'i1', label: 'I1 - Light Industrial' },
        { value: 'i2', label: 'I2 - Medium Industrial' },
        { value: 'i3', label: 'I3 - Heavy Industrial' }
    ],
    irrigationSetup: [
        { value: 'drip', label: 'Drip Irrigation' },
        { value: 'sprinkler', label: 'Sprinkler' },
        { value: 'none', label: 'None' }
    ],
    fencingStatus: [
        { value: 'yes', label: 'Yes' },
        { value: 'no', label: 'No' },
        { value: 'partial', label: 'Partial' }
    ],
    fireNocStatus: [
        { value: 'yes', label: 'Yes - Approved' },
        { value: 'no', label: 'Not Applied' },
        { value: 'applied', label: 'Applied - Pending' }
    ],
    amenities: [
        { value: 'swimming-pool', label: 'Swimming Pool' },
        { value: 'clubhouse', label: 'Clubhouse' },
        { value: 'gym', label: 'Gymnasium' },
        { value: 'kids-play-area', label: 'Kids Play Area' },
        { value: 'sports-facilities', label: 'Sports Facilities' },
        { value: 'landscaped-gardens', label: 'Landscaped Gardens' },
        { value: 'security', label: '24/7 Security' },
        { value: 'power-backup', label: 'Power Backup' },
        { value: 'lift', label: 'Lift/Elevator' }
    ],
    permittedCommercialUses: [
        { value: 'retail', label: 'Retail' },
        { value: 'office', label: 'Office Space' },
        { value: 'warehouse', label: 'Warehouse' },
        { value: 'showroom', label: 'Showroom' }
    ],
    roadWidth: [
        { value: '30', label: '30 feet' },
        { value: '40', label: '40 feet' },
        { value: '60', label: '60 feet' },
        { value: '80', label: '80 feet' }
    ],
    constructionStatus: [
        { value: 'under-construction', label: 'Under Construction' },
        { value: 'ready-to-move', label: 'Ready to Move' },
        { value: 'pre-launch', label: 'Pre-launch' }
    ]
};