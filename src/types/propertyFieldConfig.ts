// ========================================
// COMPLETE PROPERTY FIELDS CONFIGURATION
// ========================================
// ALL 21 property types across 4 categories
// Residential: 7 types | Commercial: 6 types | Plot/Farmlands: 4 types | Industrial: 5 types

export interface FieldConfig {
  name: string;
  label: string;
  type: 'text' | 'number' | 'select' | 'date' | 'textarea';
  placeholder?: string;
  unit?: string;
  unitOptions?: Array<{ value: string; label: string }>;
  required?: boolean;
  options?: Array<{ value: string; label: string }>;
  gridColumn?: 'full' | 'half' | 'third';
  disabled?: boolean;
  autoCalculated?: boolean;
}

export interface TypeConfig {
  fields: FieldConfig[];
}

export interface CategoryConfig {
  [typeName: string]: TypeConfig;
}

// ========================================
// COMMON FIELD DEFINITIONS (Reusable)
// ========================================

export const COMMON_FIELDS = {
  // Universal field for ALL types
  surveyNo: {
    name: 'surveyNo',
    label: 'Survey No',
    type: 'text',
    placeholder: 'e.g., 123/45',
    required: true,
    gridColumn: 'third'
  } as FieldConfig,

  // Area Fields
  totalLandArea: {
    name: 'totalLandArea',
    label: 'Total Land Area',
    type: 'number',
    placeholder: 'e.g., 20',
    required: true,
    unit: 'Sq Ft',
    unitOptions: [
      { value: 'Sq Ft', label: 'Sq Ft' },
      { value: 'Sq M', label: 'Sq M' },
      { value: 'Acres', label: 'Acres' }
    ],
    gridColumn: 'third'
  } as FieldConfig,

  totalSuperBuiltUpArea: {
    name: 'totalSuperBuiltUpArea',
    label: 'Total Super Built Up Area',
    type: 'number',
    placeholder: 'e.g., 20',
    required: true,
    unit: 'Sq Ft',
    unitOptions: [
      { value: 'Sq Ft', label: 'Sq Ft' },
      { value: 'Sq M', label: 'Sq M' }
    ],
    gridColumn: 'third'
  } as FieldConfig,

  totalBuiltUpArea: {
    name: 'totalBuiltUpArea',
    label: 'Total Built Up Area',
    type: 'number',
    placeholder: 'e.g., 20',
    required: true,
    unit: 'Sq Ft',
    unitOptions: [
      { value: 'Sq Ft', label: 'Sq Ft' },
      { value: 'Sq M', label: 'Sq M' }
    ],
    gridColumn: 'third'
  } as FieldConfig,

  totalCarpetArea: {
    name: 'totalCarpetArea',
    label: 'Total Carpet Area',
    type: 'number',
    placeholder: 'e.g., 20',
    required: true,
    unit: 'Sq Ft',
    unitOptions: [
      { value: 'Sq Ft', label: 'Sq Ft' },
      { value: 'Sq M', label: 'Sq M' }
    ],
    gridColumn: 'third'
  } as FieldConfig,

  // Price Fields
  totalPrice: {
    name: 'totalPrice',
    label: 'Total Price',
    type: 'number',
    placeholder: 'Enter',
    required: true,
    gridColumn: 'third'
  } as FieldConfig,

  pricePerSqFt: {
    name: 'pricePerSqFt',
    label: 'Price per Sq Ft',
    type: 'number',
    placeholder: 'Auto-calculated or enter manually',
    required: false,
    gridColumn: 'third'
  } as FieldConfig,

  priceCalculation: {
    name: 'priceCalculation',
    label: 'Price Calculation',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: 'total-price-total-area', label: 'Total Price / Total Area' },
      { value: 'price-super-built-up', label: 'Total Price / Super Built Up Area' },
      { value: 'price-built-up', label: 'Total Price / Built Up Area' },
      { value: 'price-carpet-area', label: 'Total Price / Carpet Area' }
    ]
  } as FieldConfig,

  // Unit Configuration Fields
  numberOfBedrooms: {
    name: 'numberOfBedrooms',
    label: 'Number of Bedrooms',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: '0', label: '0 (Studio)' },
      { value: '1', label: '1' },
      { value: '2', label: '2' },
      { value: '3', label: '3' },
      { value: '4', label: '4' },
      { value: '5', label: '5' },
      { value: '6+', label: '6+' }
    ]
  } as FieldConfig,

  numberOfBathrooms: {
    name: 'numberOfBathrooms',
    label: 'Number of Bathrooms',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: '1', label: '1' },
      { value: '2', label: '2' },
      { value: '3', label: '3' },
      { value: '4', label: '4' },
      { value: '5+', label: '5+' }
    ]
  } as FieldConfig,

  numberOfBalconies: {
    name: 'numberOfBalconies',
    label: 'Number of Balconies',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: '0', label: '0' },
      { value: '1', label: '1' },
      { value: '2', label: '2' },
      { value: '3', label: '3' },
      { value: '4+', label: '4+' }
    ]
  } as FieldConfig,

  // Project Timeline Fields
  constructionStatus: {
    name: 'constructionStatus',
    label: 'Construction Status',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: 'pre-launch', label: 'Pre-Launch' },
      { value: 'under-construction', label: 'Under Construction' },
      { value: 'nearing-possession', label: 'Nearing Possession' },
      { value: 'ready-to-move', label: 'Ready to Move' },
      { value: 'completed', label: 'Completed (For resale / operational assets)' }
    ]
  } as FieldConfig,

  possessionDate: {
    name: 'possessionDate',
    label: 'Possession Date',
    type: 'date',
    placeholder: 'mm/dd/yyyy',
    required: true,
    gridColumn: 'third'
  } as FieldConfig,

  launchDate: {
    name: 'launchDate',
    label: 'Launch Date',
    type: 'date',
    placeholder: 'mm/dd/yyyy',
    required: true,
    gridColumn: 'third'
  } as FieldConfig,

  // Type-specific common fields
  totalFloors: {
    name: 'totalFloors',
    label: 'Total Floors',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: '1', label: '1' },
      { value: '2', label: '2' },
      { value: '3', label: '3' },
      { value: '4', label: '4' },
      { value: '5+', label: '5+' }
    ]
  } as FieldConfig,

  furnishing: {
    name: 'furnishing',
    label: 'Furnishing',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: 'furnished', label: 'Furnished' },
      { value: 'semi-furnished', label: 'Semi-furnished' },
      { value: 'un-furnished', label: 'Un-furnished' }
    ]
  } as FieldConfig,

  washrooms: {
    name: 'washrooms',
    label: 'Washrooms',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: '1', label: '1' },
      { value: '2', label: '2' },
      { value: '3', label: '3' },
      { value: '4', label: '4' },
      { value: '5+', label: '5+' }
    ]
  } as FieldConfig
};

// ========================================
// RESIDENTIAL CONFIGURATION (7 Types)
// ========================================

export const RESIDENTIAL_CONFIG: CategoryConfig = {
  'Apartment/Flat': {
    fields: [
      COMMON_FIELDS.surveyNo,
      COMMON_FIELDS.totalLandArea,
      COMMON_FIELDS.totalSuperBuiltUpArea,
      COMMON_FIELDS.totalBuiltUpArea,
      COMMON_FIELDS.totalCarpetArea,
      COMMON_FIELDS.totalPrice,
      COMMON_FIELDS.pricePerSqFt,
      COMMON_FIELDS.priceCalculation,
      {
        name: 'typeOfApartment',
        label: 'Type of Apartment',
        type: 'select',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'studio', label: 'Studio' },
          { value: '1bhk', label: '1 BHK' },
          { value: '2bhk', label: '2 BHK' },
          { value: '3bhk', label: '3 BHK' },
          { value: '4bhk', label: '4 BHK' },
          { value: '5bhk', label: '5 BHK' },
          { value: '5bhk+', label: '5 BHK+' }
        ]
      },
      COMMON_FIELDS.numberOfBedrooms,
      COMMON_FIELDS.numberOfBathrooms,
      COMMON_FIELDS.numberOfBalconies,
      {
        name: 'totalTowersBlocks',
        label: 'Total Towers / Blocks',
        type: 'number',
        placeholder: 'e.g., 5',
        required: true,
        gridColumn: 'third'
      },
      {
        name: 'totalFloorsPerTower',
        label: 'Total Floors per Tower',
        type: 'number',
        placeholder: 'e.g., 20',
        required: true,
        gridColumn: 'third'
      },
      {
        name: 'totalUnitsInProject',
        label: 'Total Units in Project',
        type: 'number',
        placeholder: 'e.g., 500',
        required: true,
        gridColumn: 'third'
      },
      COMMON_FIELDS.constructionStatus,
      COMMON_FIELDS.possessionDate,
      COMMON_FIELDS.launchDate
    ]
  },

  'Villa': {
    fields: [
      COMMON_FIELDS.surveyNo,
      COMMON_FIELDS.totalLandArea,
      COMMON_FIELDS.totalSuperBuiltUpArea,
      COMMON_FIELDS.totalBuiltUpArea,
      COMMON_FIELDS.totalCarpetArea,
      COMMON_FIELDS.totalPrice,
      COMMON_FIELDS.pricePerSqFt,
      COMMON_FIELDS.priceCalculation,
      {
        name: 'totalUnitsVillasHouses',
        label: 'Total Units (Villas / Houses)',
        type: 'number',
        placeholder: 'e.g., 20',
        required: true,
        gridColumn: 'third'
      },
      COMMON_FIELDS.numberOfBedrooms,
      COMMON_FIELDS.numberOfBathrooms,
      COMMON_FIELDS.numberOfBalconies,
      COMMON_FIELDS.totalFloors,
      COMMON_FIELDS.constructionStatus,
      COMMON_FIELDS.possessionDate,
      COMMON_FIELDS.launchDate
    ]
  },

  'Independent House': {
    fields: [
      COMMON_FIELDS.surveyNo,
      COMMON_FIELDS.totalLandArea,
      COMMON_FIELDS.totalSuperBuiltUpArea,
      COMMON_FIELDS.totalBuiltUpArea,
      COMMON_FIELDS.totalCarpetArea,
      COMMON_FIELDS.totalPrice,
      COMMON_FIELDS.pricePerSqFt,
      COMMON_FIELDS.priceCalculation,
      COMMON_FIELDS.numberOfBedrooms,
      COMMON_FIELDS.numberOfBathrooms,
      COMMON_FIELDS.numberOfBalconies,
      COMMON_FIELDS.totalFloors,
      COMMON_FIELDS.constructionStatus,
      COMMON_FIELDS.possessionDate,
      COMMON_FIELDS.launchDate
    ]
  },

  'Row House/Town House': {
    fields: [
      COMMON_FIELDS.surveyNo,
      COMMON_FIELDS.totalLandArea,
      COMMON_FIELDS.totalBuiltUpArea,
      COMMON_FIELDS.totalSuperBuiltUpArea,
      COMMON_FIELDS.totalCarpetArea,
      COMMON_FIELDS.totalPrice,
      COMMON_FIELDS.pricePerSqFt,
      COMMON_FIELDS.priceCalculation,
      {
        name: 'totalUnitsTownhouse',
        label: 'Total Units (Townhouse)',
        type: 'number',
        placeholder: 'e.g., 20',
        required: true,
        gridColumn: 'third'
      },
      {
        name: 'totalUnitsInProject',
        label: 'Total Units in Project',
        type: 'number',
        placeholder: 'e.g., 20',
        required: true,
        gridColumn: 'third'
      },
      {
        name: 'terraceArea',
        label: 'Terrace Area',
        type: 'number',
        placeholder: 'e.g., 20',
        required: true,
        unit: 'Sq Ft',
        gridColumn: 'third'
      },
      COMMON_FIELDS.constructionStatus,
      COMMON_FIELDS.possessionDate,
      COMMON_FIELDS.launchDate
    ]
  },

  'Studio Apartment': {
    fields: [
      COMMON_FIELDS.surveyNo,
      COMMON_FIELDS.totalLandArea,
      COMMON_FIELDS.totalBuiltUpArea,
      COMMON_FIELDS.totalSuperBuiltUpArea,
      COMMON_FIELDS.totalCarpetArea,
      COMMON_FIELDS.totalPrice,
      COMMON_FIELDS.pricePerSqFt,
      COMMON_FIELDS.priceCalculation,
      {
        name: 'totalUnits',
        label: 'Total Units',
        type: 'number',
        placeholder: 'e.g., 50',
        required: true,
        gridColumn: 'third'
      },
      COMMON_FIELDS.numberOfBedrooms,
      COMMON_FIELDS.numberOfBathrooms,
      COMMON_FIELDS.numberOfBalconies,
      COMMON_FIELDS.constructionStatus,
      COMMON_FIELDS.possessionDate,
      COMMON_FIELDS.launchDate,
      COMMON_FIELDS.furnishing
    ]
  },

  'Penthouse': {
    fields: [
      COMMON_FIELDS.surveyNo,
      COMMON_FIELDS.totalLandArea,
      COMMON_FIELDS.totalSuperBuiltUpArea,
      COMMON_FIELDS.totalBuiltUpArea,
      COMMON_FIELDS.totalCarpetArea,
      COMMON_FIELDS.totalPrice,
      COMMON_FIELDS.pricePerSqFt,
      COMMON_FIELDS.priceCalculation,
      COMMON_FIELDS.furnishing,
      COMMON_FIELDS.numberOfBedrooms,
      COMMON_FIELDS.numberOfBathrooms,
      COMMON_FIELDS.numberOfBalconies,
      {
        name: 'totalUnitsInProject',
        label: 'Total Units in Project',
        type: 'number',
        placeholder: 'e.g., 20',
        required: true,
        gridColumn: 'third'
      },
      {
        name: 'terraceArea',
        label: 'Terrace Area',
        type: 'number',
        placeholder: 'e.g., 500',
        required: true,
        unit: 'Sq Ft',
        gridColumn: 'third'
      },
      {
        name: 'duplexTriplex',
        label: 'Duplex/Triplex',
        type: 'select',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'duplex', label: 'Duplex' },
          { value: 'triplex', label: 'Triplex' },
          { value: 'single-level', label: 'Single Level' }
        ]
      },
      COMMON_FIELDS.constructionStatus,
      COMMON_FIELDS.launchDate,
      COMMON_FIELDS.possessionDate
    ]
  },

  'Serviced Apartment': {
    fields: [
      COMMON_FIELDS.surveyNo,
      COMMON_FIELDS.totalLandArea,
      COMMON_FIELDS.totalSuperBuiltUpArea,
      COMMON_FIELDS.totalBuiltUpArea,
      COMMON_FIELDS.totalCarpetArea,
      COMMON_FIELDS.totalPrice,
      COMMON_FIELDS.pricePerSqFt,
      COMMON_FIELDS.priceCalculation,
      COMMON_FIELDS.furnishing,
      COMMON_FIELDS.numberOfBedrooms,
      COMMON_FIELDS.numberOfBathrooms,
      COMMON_FIELDS.numberOfBalconies,
      {
        name: 'totalUnitsServicedApartments',
        label: 'Total Units (Serviced Apartments)',
        type: 'number',
        placeholder: 'e.g., 20',
        required: true,
        gridColumn: 'third'
      },
      {
        name: 'leaseDuration',
        label: 'Lease Duration',
        type: 'text',
        placeholder: 'e.g., 11 months',
        required: false,
        gridColumn: 'third'
      },
      {
        name: 'operatorName',
        label: 'Operator Name',
        type: 'text',
        placeholder: 'Enter operator name',
        required: false,
        gridColumn: 'third'
      },
      COMMON_FIELDS.constructionStatus,
      COMMON_FIELDS.launchDate,
      COMMON_FIELDS.possessionDate
    ]
  }
};

// ========================================
// COMMERCIAL CONFIGURATION (6 Types)
// ========================================

const COMMERCIAL_RETAIL_BASE = [
  COMMON_FIELDS.surveyNo,
  COMMON_FIELDS.totalLandArea,
  COMMON_FIELDS.totalCarpetArea,
  COMMON_FIELDS.totalBuiltUpArea,
  {
    name: 'shopLocatedInside',
    label: 'Shop Located Inside',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: 'mall', label: 'Mall' },
      { value: 'commercial-project', label: 'Commercial Project' },
      { value: 'residential-project', label: 'Residential Project' },
      { value: 'retail-complex', label: 'Retail Complex/building' },
      { value: 'market-high-street', label: 'Market/High Street' },
      { value: 'others', label: 'Others' }
    ]
  } as FieldConfig,
  COMMON_FIELDS.totalPrice,
  {
    name: 'entranceWidth',
    label: 'Entrance Width',
    type: 'number',
    placeholder: 'e.g., 20',
    required: false,
    unit: 'Ft',
    gridColumn: 'third'
  } as FieldConfig,
  {
    name: 'ceilingHeight',
    label: 'Ceiling Height',
    type: 'number',
    placeholder: 'e.g., 12',
    required: true,
    unit: 'Ft',
    gridColumn: 'third'
  } as FieldConfig,
  COMMON_FIELDS.washrooms,
  {
    name: 'totalFloorsRetail',
    label: 'Total Floors',
    type: 'number',
    placeholder: 'Enter',
    required: true,
    gridColumn: 'third'
  } as FieldConfig,
  {
    name: 'propertyOnFloor',
    label: 'Property on floor',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: 'ground', label: 'Ground' },
      { value: 'first', label: 'First' },
      { value: 'second', label: 'Second' },
      { value: 'third', label: 'Third' },
      { value: 'fourth+', label: 'Fourth+' }
    ]
  } as FieldConfig,
  {
    name: 'locatedRetail',
    label: 'Located',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: 'corner', label: 'Corner' },
      { value: 'main-road', label: 'Main Road' },
      { value: 'side-lane', label: 'Side Lane' }
    ]
  } as FieldConfig,
  {
    name: 'parkingType',
    label: 'Parking Type',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: 'dedicated', label: 'Dedicated' },
      { value: 'shared', label: 'Shared' },
      { value: 'none', label: 'None' }
    ]
  } as FieldConfig,
  {
    name: 'suitableForBusinessTypes',
    label: 'Suitable for Business Types',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: 'retail', label: 'Retail' },
      { value: 'food-beverage', label: 'Food & Beverage' },
      { value: 'services', label: 'Services' },
      { value: 'showroom', label: 'Showroom' }
    ]
  } as FieldConfig,
  COMMON_FIELDS.constructionStatus,
  COMMON_FIELDS.launchDate
];

export const COMMERCIAL_CONFIG: CategoryConfig = {
  'Retail Shop': {
    fields: COMMERCIAL_RETAIL_BASE
  },

  'Showroom': {
    fields: COMMERCIAL_RETAIL_BASE
  },

  'Office Space': {
    fields: [
      COMMON_FIELDS.surveyNo,
      {
        name: 'totalCarpetAreaOffice',
        label: 'Total Carpet Area',
        type: 'number',
        placeholder: 'e.g., 2000',
        required: true,
        unit: 'Sq Ft',
        unitOptions: [
          { value: 'Sq Ft', label: 'Sq Ft' },
          { value: 'Sq M', label: 'Sq M' }
        ],
        gridColumn: 'third'
      },
      {
        name: 'totalSuperBuiltUpAreaOffice',
        label: 'Total Super Built Up Area',
        type: 'number',
        placeholder: 'e.g., 2500',
        required: true,
        unit: 'Sq Ft',
        unitOptions: [
          { value: 'Sq Ft', label: 'Sq Ft' },
          { value: 'Sq M', label: 'Sq M' }
        ],
        gridColumn: 'third'
      },
      {
        name: 'typeOfOffice',
        label: 'Type of Office',
        type: 'select',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'ready-to-move', label: 'Ready to move in Office Space' },
          { value: 'bare-shell', label: 'Bare Shell Office space' }
        ]
      },
      COMMON_FIELDS.totalPrice,
      COMMON_FIELDS.washrooms,
      {
        name: 'totalOfficeUnits',
        label: 'Total Office Units',
        type: 'number',
        placeholder: 'e.g., 20',
        required: true,
        gridColumn: 'third'
      },
      {
        name: 'totalFloorsOffice',
        label: 'Total Floors',
        type: 'number',
        placeholder: 'Enter',
        required: true,
        gridColumn: 'third'
      },
      {
        name: 'minimumSeats',
        label: 'Minimum number of seats',
        type: 'number',
        placeholder: 'Enter',
        required: false,
        gridColumn: 'third'
      },
      {
        name: 'maximumSeats',
        label: 'Maximum number of seats',
        type: 'number',
        placeholder: 'Enter',
        required: false,
        gridColumn: 'third'
      },
      {
        name: 'numberOfCabins',
        label: 'Number of Cabins',
        type: 'number',
        placeholder: 'Enter',
        required: false,
        gridColumn: 'third'
      },
      {
        name: 'numberOfMeetingRooms',
        label: 'Number of Meeting Rooms',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: '0', label: '0' },
          { value: '1', label: '1' },
          { value: '2', label: '2' },
          { value: '3', label: '3' },
          { value: '4+', label: '4+' }
        ]
      },
      {
        name: 'conferenceRoom',
        label: 'Conference Room',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' }
        ]
      },
      {
        name: 'receptionArea',
        label: 'Reception Area',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' }
        ]
      },
      {
        name: 'pantryType',
        label: 'Pantry Type',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'dry', label: 'Dry' },
          { value: 'wet', label: 'Wet' },
          { value: 'none', label: 'None' }
        ]
      },
      {
        name: 'furnishingOffice',
        label: 'Furnishing',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'furnished', label: 'Furnished' },
          { value: 'semi-furnished', label: 'Semi-furnished' },
          { value: 'un-furnished', label: 'Un-furnished' }
        ]
      },
      {
        name: 'centralAirConditioning',
        label: 'Central Air Conditioning',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' }
        ]
      },
      {
        name: 'oxygenDuct',
        label: 'Oxygen Duct',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' }
        ]
      },
      {
        name: 'upsOffice',
        label: 'UPS',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' }
        ]
      },
      {
        name: 'numberOfStaircases',
        label: 'Number of Staircases',
        type: 'number',
        placeholder: 'Enter',
        required: false,
        gridColumn: 'third'
      },
      {
        name: 'liftsOffice',
        label: 'Lifts',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' }
        ]
      },
      {
        name: 'parkingOffice',
        label: 'Parking',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'dedicated', label: 'Dedicated' },
          { value: 'shared', label: 'Shared' },
          { value: 'none', label: 'None' }
        ]
      },
      {
        name: 'operationalStartDate',
        label: 'Operational Start Date',
        type: 'date',
        placeholder: 'mm/dd/yyyy',
        required: false,
        gridColumn: 'third'
      },
      COMMON_FIELDS.constructionStatus,
      COMMON_FIELDS.launchDate
    ]
  },

  'Co-working Space': {
    fields: [
      COMMON_FIELDS.surveyNo,
      COMMON_FIELDS.totalLandArea,
      COMMON_FIELDS.totalCarpetArea,
      COMMON_FIELDS.totalSuperBuiltUpArea,
      COMMON_FIELDS.totalPrice,
      COMMON_FIELDS.washrooms,
      {
        name: 'pantryTypeCoworking',
        label: 'Pantry Type',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'dry', label: 'Dry' },
          { value: 'wet', label: 'Wet' },
          { value: 'none', label: 'None' }
        ]
      },
      {
        name: 'typeOfFlooringCoworking',
        label: 'Type of flooring',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'marble', label: 'Marble' },
          { value: 'tiles', label: 'Tiles' },
          { value: 'wooden', label: 'Wooden' },
          { value: 'carpet', label: 'Carpet' }
        ]
      },
      {
        name: 'centralAirConditioningCoworking',
        label: 'Central Air Conditioning',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' }
        ]
      },
      {
        name: 'liftsCoworking',
        label: 'Lifts',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' }
        ]
      },
      {
        name: 'parkingCoworking',
        label: 'Parking',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'dedicated', label: 'Dedicated' },
          { value: 'shared', label: 'Shared' },
          { value: 'none', label: 'None' }
        ]
      },
      {
        name: 'operationalStartDateCoworking',
        label: 'Operational Start Date',
        type: 'date',
        placeholder: 'mm/dd/yyyy',
        required: false,
        gridColumn: 'third'
      },
      COMMON_FIELDS.constructionStatus,
      COMMON_FIELDS.launchDate
    ]
  },

  'Business Center': {
    fields: [
      COMMON_FIELDS.surveyNo,
      COMMON_FIELDS.totalLandArea,
      COMMON_FIELDS.totalCarpetArea,
      COMMON_FIELDS.totalSuperBuiltUpArea,
      COMMON_FIELDS.totalPrice,
      COMMON_FIELDS.washrooms,
      {
        name: 'pantryTypeBusiness',
        label: 'Pantry Type',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'dry', label: 'Dry' },
          { value: 'wet', label: 'Wet' },
          { value: 'none', label: 'None' }
        ]
      },
      {
        name: 'centralAirConditioningBusiness',
        label: 'Central Air Conditioning',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' }
        ]
      },
      {
        name: 'liftsBusiness',
        label: 'Lifts',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' }
        ]
      },
      {
        name: 'parkingBusiness',
        label: 'Parking',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'dedicated', label: 'Dedicated' },
          { value: 'shared', label: 'Shared' },
          { value: 'none', label: 'None' }
        ]
      },
      {
        name: 'operationalStartDateBusiness',
        label: 'Operational Start Date',
        type: 'date',
        placeholder: 'mm/dd/yyyy',
        required: false,
        gridColumn: 'third'
      },
      COMMON_FIELDS.constructionStatus,
      COMMON_FIELDS.launchDate
    ]
  }
};

// ========================================
// PLOT/FARMLANDS CONFIGURATION (4 Types)
// All types have IDENTICAL fields
// ========================================

const PLOT_FARMLANDS_COMMON_FIELDS: FieldConfig[] = [
  COMMON_FIELDS.surveyNo,
  {
    name: 'totalLandAreaPlot',
    label: 'Total Land Area',
    type: 'number',
    placeholder: 'e.g., 5000',
    required: true,
    unit: 'Sq Ft',
    unitOptions: [
      { value: 'Sq Ft', label: 'Sq Ft' },
      { value: 'Sq M', label: 'Sq M' },
      { value: 'Acres', label: 'Acres' }
    ],
    gridColumn: 'third'
  },
  {
    name: 'lengthOfPlot',
    label: 'Length of Plot',
    type: 'number',
    placeholder: 'e.g., 100',
    required: false,
    unit: 'Sq Ft',
    unitOptions: [
      { value: 'Sq Ft', label: 'Sq Ft' },
      { value: 'Meters', label: 'Meters' }
    ],
    gridColumn: 'third'
  },
  {
    name: 'breadthOfPlot',
    label: 'Breadth of Plot',
    type: 'number',
    placeholder: 'e.g., 50',
    required: false,
    unit: 'Sq Ft',
    unitOptions: [
      { value: 'Sq Ft', label: 'Sq Ft' },
      { value: 'Meters', label: 'Meters' }
    ],
    gridColumn: 'third'
  },
  {
    name: 'widthOfFacingRoad',
    label: 'Width of Facing Road',
    type: 'number',
    placeholder: 'e.g., 30',
    required: false,
    unit: 'Sq Ft',
    unitOptions: [
      { value: 'Sq Ft', label: 'Sq Ft' },
      { value: 'Meters', label: 'Meters' }
    ],
    gridColumn: 'third'
  },
  {
    name: 'plotSizeRange',
    label: 'Plot Size Range',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: '0-500', label: '0-500 Sq Ft' },
      { value: '500-1000', label: '500-1000 Sq Ft' },
      { value: '1000-2000', label: '1000-2000 Sq Ft' },
      { value: '2000+', label: '2000+ Sq Ft' }
    ]
  },
  {
    name: 'numberOfOpenSides',
    label: 'Number of Open sides',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: '1', label: '1' },
      { value: '2', label: '2' },
      { value: '3', label: '3' },
      { value: '4', label: '4' }
    ]
  },
  {
    name: 'totalPricePlot',
    label: 'Total Price',
    type: 'number',
    placeholder: 'Enter',
    required: true,
    gridColumn: 'third'
  },
  {
    name: 'anyConstructionDone',
    label: 'Any Construction done?',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' }
    ]
  },
  {
    name: 'propertyFacing',
    label: 'Property Facing',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: 'north', label: 'North' },
      { value: 'south', label: 'South' },
      { value: 'east', label: 'East' },
      { value: 'west', label: 'West' },
      { value: 'north-east', label: 'North-East' },
      { value: 'north-west', label: 'North-West' },
      { value: 'south-east', label: 'South-East' },
      { value: 'south-west', label: 'South-West' }
    ]
  },
  {
    name: 'possessionDatePlot',
    label: 'Possession Date',
    type: 'date',
    placeholder: 'mm/dd/yyyy',
    required: true,
    gridColumn: 'third'
  }
];

export const PLOT_FARMLANDS_CONFIG: CategoryConfig = {
  'Residential Plot': {
    fields: PLOT_FARMLANDS_COMMON_FIELDS
  },
  'Commercial Plot': {
    fields: PLOT_FARMLANDS_COMMON_FIELDS
  },
  'Agricultural Land': {
    fields: PLOT_FARMLANDS_COMMON_FIELDS
  },
  'Industrial Plot': {
    fields: PLOT_FARMLANDS_COMMON_FIELDS
  }
};

// ========================================
// INDUSTRIAL CONFIGURATION (5 Types)
// All types have IDENTICAL fields
// ========================================

const INDUSTRIAL_COMMON_FIELDS: FieldConfig[] = [
  COMMON_FIELDS.surveyNo,
  {
    name: 'totalLandAreaIndustrial',
    label: 'Total Land Area',
    type: 'number',
    placeholder: 'e.g., 10000',
    required: true,
    unit: 'Sq Ft',
    unitOptions: [
      { value: 'Sq Ft', label: 'Sq Ft' },
      { value: 'Sq M', label: 'Sq M' },
      { value: 'Acres', label: 'Acres' }
    ],
    gridColumn: 'third'
  },
  {
    name: 'totalCarpetAreaIndustrial',
    label: 'Total Carpet Area',
    type: 'number',
    placeholder: 'e.g., 8000',
    required: true,
    unit: 'Sq Ft',
    unitOptions: [
      { value: 'Sq Ft', label: 'Sq Ft' },
      { value: 'Sq M', label: 'Sq M' }
    ],
    gridColumn: 'third'
  },
  {
    name: 'totalBuiltUpAreaIndustrial',
    label: 'Total Built Up Area',
    type: 'number',
    placeholder: 'e.g., 9000',
    required: true,
    unit: 'Sq Ft',
    unitOptions: [
      { value: 'Sq Ft', label: 'Sq Ft' },
      { value: 'Sq M', label: 'Sq M' }
    ],
    gridColumn: 'third'
  },
  {
    name: 'washroomsIndustrial',
    label: 'Washrooms',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: '1', label: '1' },
      { value: '2', label: '2' },
      { value: '3', label: '3' },
      { value: '4+', label: '4+' }
    ]
  },
  {
    name: 'totalPriceIndustrial',
    label: 'Total Price',
    type: 'number',
    placeholder: 'e.g., 50000000',
    required: true,
    gridColumn: 'third'
  },
  {
    name: 'constructionStatusIndustrial',
    label: 'Construction Status',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: 'under-construction', label: 'Under Construction' },
      { value: 'ready-to-move', label: 'Ready to Move' },
      { value: 'under-renovation', label: 'Under Renovation' }
    ]
  },
  {
    name: 'launchDateIndustrial',
    label: 'Launch Date',
    type: 'date',
    placeholder: 'mm/dd/yyyy',
    required: true,
    gridColumn: 'third'
  }
];

export const INDUSTRIAL_CONFIG: CategoryConfig = {
  'Warehouse': {
    fields: INDUSTRIAL_COMMON_FIELDS
  },
  'Factory/Manufacturing Unit': {
    fields: INDUSTRIAL_COMMON_FIELDS
  },
  'Industrial Shed': {
    fields: INDUSTRIAL_COMMON_FIELDS
  },
  'Logistics Park': {
    fields: INDUSTRIAL_COMMON_FIELDS
  },
  'Cold Storage': {
    fields: INDUSTRIAL_COMMON_FIELDS
  }
};

// ========================================
// MAIN CONFIGURATION EXPORT
// ========================================

export const PROPERTY_SPECIFICATIONS_CONFIG = {
  Residential: RESIDENTIAL_CONFIG,
  Commercial: COMMERCIAL_CONFIG,
  'Plot/Farmlands': PLOT_FARMLANDS_CONFIG,
  Industrial: INDUSTRIAL_CONFIG
};

// ========================================
// HELPER FUNCTIONS
// ========================================

// Get fields for a specific category and type
export const getFieldsForType = (category: string, type: string): FieldConfig[] => {
  const categoryConfig = PROPERTY_SPECIFICATIONS_CONFIG[category as keyof typeof PROPERTY_SPECIFICATIONS_CONFIG];
  if (!categoryConfig) return [];
  
  const typeConfig = categoryConfig[type];
  if (!typeConfig) return [];
  
  return typeConfig.fields;
};

// Get all types for a specific category
export const getTypesForCategory = (category: string): string[] => {
  const categoryConfig = PROPERTY_SPECIFICATIONS_CONFIG[category as keyof typeof PROPERTY_SPECIFICATIONS_CONFIG];
  if (!categoryConfig) return [];
  
  return Object.keys(categoryConfig);
};

// Check if a category exists
export const isCategoryValid = (category: string): boolean => {
  return category in PROPERTY_SPECIFICATIONS_CONFIG;
};

// Check if a type exists within a category
export const isTypeValid = (category: string, type: string): boolean => {
  const categoryConfig = PROPERTY_SPECIFICATIONS_CONFIG[category as keyof typeof PROPERTY_SPECIFICATIONS_CONFIG];
  if (!categoryConfig) return false;
  
  return type in categoryConfig;
};