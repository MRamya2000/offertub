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

  // Price Fields
  totalPrice: {
    name: 'totalPrice',
    label: 'Total Price',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: 'select-price-onwards', label: 'Select Price Onwards' },
      { value: 'price-range', label: 'Price Range' },
      { value: 'fixed-price', label: 'Fixed Price' }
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
      { value: 'under-construction', label: 'Under Construction' },
      { value: 'ready-to-move', label: 'Ready to Move' },
      { value: 'under-renovation', label: 'Under Renovation' }
    ]
  } as FieldConfig,

  launchDate: {
    name: 'launchDate',
    label: 'Launch Date',
    type: 'date',
    placeholder: 'mm/dd/yyyy',
    required: true,
    gridColumn: 'third'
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
// COMMERCIAL CONFIGURATION (3 Types Only)
// ========================================

const COMMERCIAL_RETAIL_BASE = [
  COMMON_FIELDS.surveyNo,
  {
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
  {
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
  {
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
    placeholder: 'e.g., 20',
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
      { value: 'main-road', label: 'Main Road' },
      { value: 'corner', label: 'Corner Property' },
      { value: 'inside-complex', label: 'Inside Complex' },
      { value: 'market-area', label: 'Market Area' }
    ]
  } as FieldConfig,
  {
    name: 'parkingType',
    label: 'Parking Type',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: 'open-parking', label: 'Open Parking' },
      { value: 'covered-parking', label: 'Covered Parking' },
      { value: 'podium-parking', label: 'Podium Parking' },
      { value: 'mechanical-parking', label: 'Mechanical Parking' },
      { value: 'visitor-parking', label: 'Visitor Parking' },
      { value: 'none', label: 'No Parking' }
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
      },
      {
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
      },
      {
        name: 'typeOfOffice',
        label: 'Type of Office',
        type: 'select',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'ready-to-move', label: 'Ready to move in Office Space' },
          { value: 'bare-shell', label: 'Bare Shell Office space' },
          { value: 'coworking', label: 'Co Working Spaces' }
        ]
      }
    ]
  },

  // Office Space - Ready to Move In (conditional fields based on typeOfOffice)
  'Office Space-ready-to-move': {
    fields: [
      COMMON_FIELDS.totalPrice,
      {
        name: 'totalOfficeUnits',
        label: 'Total Office Units',
        type: 'number',
        placeholder: 'e.g., 20',
        required: true,
        gridColumn: 'third'
      },
      {
        name: 'totalFloors',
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
      COMMON_FIELDS.washrooms,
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
          { value: 'dry', label: 'Dry pantry' },
          { value: 'wet', label: 'Wet Pantry' },
          { value: 'cafeteria', label: 'Cafeteria' },
          { value: 'shared', label: 'Shared Pantry' },
          { value: 'none', label: 'No Pantry' }
        ]
      },
      {
        name: 'furnishing',
        label: 'Furnishing',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'fully-furnished', label: 'Fully Furnished' },
          { value: 'semi-furnished', label: 'Semi-furnished' },
          { value: 'bare-shell', label: 'Bare Shell' },
          { value: 'warm-shell', label: 'Warm Shell' }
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
        name: 'ups',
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
        name: 'lifts',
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
        name: 'parking',
        label: 'Parking',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'open-parking', label: 'Open Parking' },
          { value: 'covered-parking', label: 'Covered Parking' },
          { value: 'podium-parking', label: 'Podium Parking' },
          { value: 'mechanical-parking', label: 'Mechanical Parking' },
          { value: 'visitor-parking', label: 'Visitor Parking' },
          { value: 'none', label: 'No Parking' }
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

  // Office Space - Bare Shell (conditional fields)
  'Office Space-bare-shell': {
    fields: [
      COMMON_FIELDS.totalPrice,
      {
        name: 'totalOfficeUnits',
        label: 'Total Office Units',
        type: 'number',
        placeholder: 'e.g., 20',
        required: true,
        gridColumn: 'third'
      },
      {
        name: 'totalFloors',
        label: 'Total Floors',
        type: 'number',
        placeholder: 'Enter',
        required: true,
        gridColumn: 'third'
      },
      {
        name: 'constructionStatusOfWalls',
        label: 'Construction Status of Walls',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'completed', label: 'Completed' },
          { value: 'in-progress', label: 'In Progress' },
          { value: 'not-started', label: 'Not Started' }
        ]
      },
      {
        name: 'doorsConstructed',
        label: 'Doors Constructed?',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' }
        ]
      },
      COMMON_FIELDS.washrooms,
      {
        name: 'pantryType',
        label: 'Pantry Type',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'dry', label: 'Dry pantry' },
          { value: 'wet', label: 'Wet Pantry' },
          { value: 'cafeteria', label: 'Cafeteria' },
          { value: 'shared', label: 'Shared Pantry' },
          { value: 'none', label: 'No Pantry' }
        ]
      },
      {
        name: 'typeOfFlooring',
        label: 'Type of flooring',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'tiles', label: 'Tiles' },
          { value: 'vitrified', label: 'Vitrified Tiles' },
          { value: 'marble', label: 'Marble' },
          { value: 'granite', label: 'Granite' },
          { value: 'wooden', label: 'Wooden' },
          { value: 'concrete', label: 'Bare Concrete' }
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
        name: 'yourFloor',
        label: 'Your Floor',
        type: 'number',
        placeholder: 'Enter floor number',
        required: false,
        gridColumn: 'third'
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
        name: 'lifts',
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
        name: 'parking',
        label: 'Parking',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'open-parking', label: 'Open Parking' },
          { value: 'covered-parking', label: 'Covered Parking' },
          { value: 'podium-parking', label: 'Podium Parking' },
          { value: 'mechanical-parking', label: 'Mechanical Parking' },
          { value: 'visitor-parking', label: 'Visitor Parking' },
          { value: 'none', label: 'No Parking' }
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

  // Office Space - Co Working Spaces (conditional fields)
  'Office Space-coworking': {
    fields: [
      {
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
      },
      COMMON_FIELDS.totalPrice,
      COMMON_FIELDS.washrooms,
      {
        name: 'pantryType',
        label: 'Pantry Type',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'dry', label: 'Dry pantry' },
          { value: 'wet', label: 'Wet Pantry' },
          { value: 'cafeteria', label: 'Cafeteria' },
          { value: 'shared', label: 'Shared Pantry' },
          { value: 'none', label: 'No Pantry' }
        ]
      },
      {
        name: 'typeOfFlooring',
        label: 'Type of flooring',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'tiles', label: 'Tiles' },
          { value: 'vitrified', label: 'Vitrified Tiles' },
          { value: 'marble', label: 'Marble' },
          { value: 'granite', label: 'Granite' },
          { value: 'wooden', label: 'Wooden' },
          { value: 'concrete', label: 'Bare Concrete' }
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
        name: 'lifts',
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
        name: 'parking',
        label: 'Parking',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'open-parking', label: 'Open Parking' },
          { value: 'covered-parking', label: 'Covered Parking' },
          { value: 'podium-parking', label: 'Podium Parking' },
          { value: 'mechanical-parking', label: 'Mechanical Parking' },
          { value: 'visitor-parking', label: 'Visitor Parking' },
          { value: 'none', label: 'No Parking' }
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
  }
};

// ========================================
// MAIN CONFIGURATION EXPORT
// ========================================

export const PROPERTY_SPECIFICATIONS_CONFIG = {
  Commercial: COMMERCIAL_CONFIG
};

// ========================================
// HELPER FUNCTIONS
// ========================================

// Get fields for a specific category and type
export const getFieldsForType = (category: string, type: string, officeType?: string): FieldConfig[] => {
  const categoryConfig = PROPERTY_SPECIFICATIONS_CONFIG[category as keyof typeof PROPERTY_SPECIFICATIONS_CONFIG];
  if (!categoryConfig) return [];

  // For Office Space, check if we need conditional fields
  if (type === 'Office Space' && officeType) {
    const conditionalKey = `${type}-${officeType}`;
    const conditionalConfig = categoryConfig[conditionalKey];
    if (conditionalConfig) {
      return conditionalConfig.fields;
    }
  }

  const typeConfig = categoryConfig[type];
  if (!typeConfig) return [];

  return typeConfig.fields;
};

// Get all types for a specific category
export const getTypesForCategory = (category: string): string[] => {
  const categoryConfig = PROPERTY_SPECIFICATIONS_CONFIG[category as keyof typeof PROPERTY_SPECIFICATIONS_CONFIG];
  if (!categoryConfig) return [];

  // Filter out conditional types (those with dashes)
  return Object.keys(categoryConfig).filter(key => !key.includes('-'));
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