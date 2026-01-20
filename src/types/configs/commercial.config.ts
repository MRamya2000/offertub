// ========================================
// COMMERCIAL CONFIGURATION (Office Space, Retail Shop, Showroom)
// ========================================

import { type FieldConfig, COMMON_FIELDS } from './common.fields';

export interface TypeConfig {
  fields: FieldConfig[];
}

export interface CategoryConfig {
  [typeName: string]: TypeConfig;
}

// ========================================
// RETAIL SHOP CONFIGURATION (NO FITOUT STATUS)
// ========================================
const RETAIL_SHOP_FIELDS: FieldConfig[] = [
  {
    name: 'totalLandArea',
    label: 'Total Land Area',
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
  COMMON_FIELDS.constructionStatus,
  COMMON_FIELDS.launchDate,
  COMMON_FIELDS.possessionDate,
  COMMON_FIELDS.totalPrice,
  COMMON_FIELDS.pricePerSqFt,
  COMMON_FIELDS.priceCalculation,
  {
    name: 'commercialSubType',
    label: 'Commercial Sub Type',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: 'retail', label: 'Retail' },
      { value: 'fnb', label: 'F&B' },
      { value: 'salon-spa', label: 'Salon/Spa' },
      { value: 'medical', label: 'Medical' },
      { value: 'showroom', label: 'Showroom' },
      { value: 'office', label: 'Office' },
      { value: 'others', label: 'Others' }
    ]
  } as FieldConfig,
  {
    name: 'totalFloorsInBuilding',
    label: 'Total Floors in Building',
    type: 'number',
    placeholder: 'Total Floors in Building',
    required: false,
    gridColumn: 'third'
  } as FieldConfig,
  {
    name: 'unitOnFloor',
    label: 'Unit on floor',
    type: 'text',
    placeholder: 'Unit on floor',
    required: false,
    gridColumn: 'third'
  } as FieldConfig,
  COMMON_FIELDS.washrooms,
  COMMON_FIELDS.parkingSpaces,
  COMMON_FIELDS.parkingType,
  COMMON_FIELDS.centralAirConditioning,
  COMMON_FIELDS.powerLoad,
  COMMON_FIELDS.fireSafetySystem,
  COMMON_FIELDS.securitySystem,
  {
    name: 'shopLocatedInside',
    label: 'Shop Located Inside',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: 'shopping-mall', label: 'Shopping Mall' },
      { value: 'high-street', label: 'High Street' },
      { value: 'market-complex', label: 'Market Complex' },
      { value: 'residential-project', label: 'Residential Project' },
      { value: 'standalone', label: 'Standalone' },
      { value: 'commercial-complex', label: 'Commercial Complex' }
    ]
  } as FieldConfig,
  {
    name: 'ceilingHeight',
    label: 'Ceiling Height',
    type: 'number',
    placeholder: 'e.g., 20',
    required: false,
    unit: 'Feet',
    gridColumn: 'third'
  } as FieldConfig,
  {
    name: 'propertyOnFloor',
    label: 'Property on floor',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'ground', label: 'Ground' },
      { value: 'first', label: 'First' },
      { value: 'second', label: 'Second' },
      { value: 'third', label: 'Third' },
      { value: 'fourth-plus', label: 'Fourth+' }
    ]
  } as FieldConfig,
  {
    name: 'entranceWidth',
    label: 'Entrance Width',
    type: 'number',
    placeholder: 'e.g., 20',
    required: false,
    unit: 'Feet',
    gridColumn: 'third'
  } as FieldConfig,
  {
    name: 'suitableForBusinessTypes',
    label: 'Suitable for Business Types',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'retail', label: 'Retail' },
      { value: 'fnb', label: 'F&B' },
      { value: 'salon-spa', label: 'Salon/Spa' },
      { value: 'medical', label: 'Medical' },
      { value: 'showroom', label: 'Showroom' },
      { value: 'office', label: 'Office' },
      { value: 'others', label: 'Others' }
    ]
  } as FieldConfig
];

// ========================================
// SHOWROOM CONFIGURATION (NO FITOUT STATUS)
// ========================================
const SHOWROOM_FIELDS: FieldConfig[] = [
  {
    name: 'totalLandArea',
    label: 'Total Land Area',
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
  COMMON_FIELDS.constructionStatus,
  COMMON_FIELDS.launchDate,
  COMMON_FIELDS.possessionDate,
  COMMON_FIELDS.totalPrice,
  COMMON_FIELDS.pricePerSqFt,
  COMMON_FIELDS.priceCalculation,
  {
    name: 'commercialSubType',
    label: 'Commercial Sub Type',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: 'retail', label: 'Retail' },
      { value: 'fnb', label: 'F&B' },
      { value: 'salon-spa', label: 'Salon/Spa' },
      { value: 'medical', label: 'Medical' },
      { value: 'showroom', label: 'Showroom' },
      { value: 'office', label: 'Office' },
      { value: 'others', label: 'Others' }
    ]
  } as FieldConfig,
  {
    name: 'totalFloorsInBuilding',
    label: 'Total Floors in Building',
    type: 'number',
    placeholder: 'Total Floors in Building',
    required: false,
    gridColumn: 'third'
  } as FieldConfig,
  {
    name: 'unitOnFloor',
    label: 'Unit on floor',
    type: 'text',
    placeholder: 'Unit on floor',
    required: false,
    gridColumn: 'third'
  } as FieldConfig,
  COMMON_FIELDS.washrooms,
  COMMON_FIELDS.parkingSpaces,
  COMMON_FIELDS.parkingType,
  COMMON_FIELDS.centralAirConditioning,
  COMMON_FIELDS.powerLoad,
  COMMON_FIELDS.fireSafetySystem,
  COMMON_FIELDS.securitySystem,
  {
    name: 'displayWindowAvailable',
    label: 'Display Window Available',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' }
    ]
  } as FieldConfig,
  {
    name: 'frontageWidth',
    label: 'Frontage Width',
    type: 'number',
    placeholder: 'e.g., 20',
    required: false,
    unit: 'Feet',
    gridColumn: 'third'
  } as FieldConfig,
  {
    name: 'streetVisibility',
    label: 'Street Visibility',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'high', label: 'High' },
      { value: 'medium', label: 'Medium' },
      { value: 'low', label: 'Low' }
    ]
  } as FieldConfig,
  {
    name: 'loadingDock',
    label: 'Loading Dock',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' }
    ]
  } as FieldConfig
];

// ========================================
// OFFICE SPACE - BASE FIELDS (COMMON TO ALL FITOUT TYPES)
// ========================================
const OFFICE_SPACE_BASE: FieldConfig[] = [
  {
    name: 'totalLandArea',
    label: 'Total Land Area',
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
  COMMON_FIELDS.constructionStatus,
  COMMON_FIELDS.launchDate,
  COMMON_FIELDS.possessionDate,
  COMMON_FIELDS.totalPrice,
  COMMON_FIELDS.pricePerSqFt,
  COMMON_FIELDS.priceCalculation,
  {
    name: 'commercialSubType',
    label: 'Commercial Sub Type',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: 'office-space', label: 'Office Space' },
      { value: 'retail-shop', label: 'Retail Shop' },
      { value: 'showroom', label: 'Showroom' },
      // { value: 'parking-area', label: 'Parking Area' }
    ]
  } as FieldConfig,
  // FITOUT STATUS - ONLY FOR OFFICE SPACE
  {
    name: 'fitoutStatus',
    label: 'Fitout Status',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: 'bare-shell', label: 'Bare Shell' },
      { value: 'fully-fitted', label: 'Fully fitted' },
      { value: 'co-working-space', label: 'Co-Working Space' }
    ]
  } as FieldConfig,
  {
    name: 'totalFloorsInBuilding',
    label: 'Total Floors in Building',
    type: 'number',
    placeholder: 'Total Floors in Building',
    required: false,
    gridColumn: 'third'
  } as FieldConfig,
  {
    name: 'unitOnFloor',
    label: 'Unit on floor',
    type: 'text',
    placeholder: 'Unit on floor',
    required: false,
    gridColumn: 'third'
  } as FieldConfig,
  COMMON_FIELDS.washrooms,
  COMMON_FIELDS.parkingSpaces,
  COMMON_FIELDS.parkingType,
  COMMON_FIELDS.centralAirConditioning,
  COMMON_FIELDS.powerLoad,
  COMMON_FIELDS.fireSafetySystem,
  COMMON_FIELDS.securitySystem
];

// ========================================
// OFFICE SPACE - FULLY FITTED (Conditional Fields)
// ========================================
const OFFICE_SPACE_FULLY_FITTED_ADDITIONAL: FieldConfig[] = [
  {
    name: 'minimumSeats',
    label: 'Minimum Seats',
    type: 'number',
    placeholder: 'Enter',
    required: false,
    gridColumn: 'third'
  } as FieldConfig,
  {
    name: 'maximumSeats',
    label: 'Maximum Seats',
    type: 'number',
    placeholder: 'Enter',
    required: false,
    gridColumn: 'third'
  } as FieldConfig,
  {
    name: 'numberOfCabins',
    label: 'Number of Cabins',
    type: 'number',
    placeholder: 'Enter',
    required: false,
    gridColumn: 'third'
  } as FieldConfig,
  {
    name: 'numberOfMeetingRooms',
    label: 'Number of Meeting Rooms',
    type: 'number',
    placeholder: 'Enter',
    required: false,
    gridColumn: 'third'
  } as FieldConfig,
  {
    name: 'numberOfConferenceRooms',
    label: 'Number of Conference Rooms',
    type: 'number',
    placeholder: 'Enter',
    required: false,
    gridColumn: 'third'
  } as FieldConfig,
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
  } as FieldConfig,
  COMMON_FIELDS.pantryType,
  COMMON_FIELDS.typeOfFlooring,
  COMMON_FIELDS.oxygenDuct,
  COMMON_FIELDS.upsAvailable,
  COMMON_FIELDS.numberOfLifts,
  COMMON_FIELDS.operationalStartDate,
  {
    name: 'exclusiveAmenities',
    label: 'Exclusive Amenities',
    type: 'textarea',
    placeholder: 'List down all the amenities',
    required: false,
    gridColumn: 'full'
  } as FieldConfig
];

// ========================================
// OFFICE SPACE - CO-WORKING SPACE (Conditional Fields)
// ========================================
const OFFICE_SPACE_COWORKING_ADDITIONAL: FieldConfig[] = [
  {
    name: 'coWorkingOperatorName',
    label: 'Co-working Operator Name',
    type: 'text',
    placeholder: 'Enter Name',
    required: false,
    gridColumn: 'third'
  } as FieldConfig,
  {
    name: 'membershipPlansAvailable',
    label: 'Membership Plans Available',
    type: 'textarea',
    placeholder: 'Hot desk, dedicated desk, private cabin',
    required: false,
    gridColumn: 'full'
  } as FieldConfig,
  COMMON_FIELDS.pantryType,
  COMMON_FIELDS.typeOfFlooring,
  COMMON_FIELDS.oxygenDuct,
  COMMON_FIELDS.upsAvailable,
  COMMON_FIELDS.numberOfLifts,
  COMMON_FIELDS.operationalStartDate
];

// ========================================
// OFFICE SPACE - BARE SHELL (Conditional Fields)
// ========================================
const OFFICE_SPACE_BARE_SHELL_ADDITIONAL: FieldConfig[] = [
  {
    name: 'wallsConstructed',
    label: 'Walls Constructed',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' }
    ]
  } as FieldConfig,
  {
    name: 'doorsInstalled',
    label: 'Doors Installed',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' }
    ]
  } as FieldConfig,
  COMMON_FIELDS.pantryType,
  COMMON_FIELDS.typeOfFlooring,
  COMMON_FIELDS.oxygenDuct,
  COMMON_FIELDS.upsAvailable,
  COMMON_FIELDS.numberOfLifts,
  COMMON_FIELDS.operationalStartDate,
  {
    name: 'exclusiveAmenities',
    label: 'Exclusive Amenities',
    type: 'textarea',
    placeholder: 'List down all the amenities',
    required: false,
    gridColumn: 'full'
  } as FieldConfig
];

// ========================================
// EXPORT CONFIGURATION
// ========================================
export const COMMERCIAL_CONFIG: CategoryConfig = {
  // Retail Shop - No fitout status
  'Retail Shop': {
    fields: RETAIL_SHOP_FIELDS
  },

  // Showroom - No fitout status
  'Showroom': {
    fields: SHOWROOM_FIELDS
  },

  // Office Space - Base fields (includes fitout status dropdown)
  'Office Space': {
    fields: OFFICE_SPACE_BASE
  },

  // Office Space conditional configurations based on fitoutStatus selection
  'Office Space-bare-shell': {
    fields: [...OFFICE_SPACE_BASE, ...OFFICE_SPACE_BARE_SHELL_ADDITIONAL]
  },

  'Office Space-fully-fitted': {
    fields: [...OFFICE_SPACE_BASE, ...OFFICE_SPACE_FULLY_FITTED_ADDITIONAL]
  },

  'Office Space-co-working-space': {
    fields: [...OFFICE_SPACE_BASE, ...OFFICE_SPACE_COWORKING_ADDITIONAL]
  }
};