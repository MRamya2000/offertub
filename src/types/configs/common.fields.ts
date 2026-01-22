// ========================================
// COMMON FIELD DEFINITIONS (Reusable across all property types)
// ========================================

export interface FieldCondition {
  field: string;                                      
  value: string | number | boolean;                   
  operator?: 'equals' | 'notEquals' | 'includes';  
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
  condition?: FieldCondition;  
}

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

  totallandArea: {
    name: 'totalLandArea',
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
  } as FieldConfig,

  totalCarpetArea: {
    name: 'totalCarpetArea',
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
  } as FieldConfig,

  totalBuiltUpArea: {
    name: 'totalBuiltUpArea',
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
  } as FieldConfig,

  totalsuperBuiltUpArea: {
    name: 'totalsuperBuiltUpArea',
    label: 'Total Super Built Up Area',
    type: 'number',
    placeholder: 'e.g., 9500',
    required: false,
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
    placeholder: 'e.g., 500',
    required: false,
    gridColumn: 'third'
  } as FieldConfig,

  pricePerSqFt: {
    name: 'pricePerSqFt',
    label: 'Price per Sq Ft',
    type: 'number',
    placeholder: '₹ 1500',
    required: false,
    gridColumn: 'third'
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

  launchDate: {
    name: 'launchDate',
    label: 'Launch Date',
    type: 'date',
    placeholder: 'mm/dd/yyyy',
    required: true,
    gridColumn: 'third'
  } as FieldConfig,

  possessionDate: {
    name: 'possessionDate',
    label: 'Possession Date',
    type: 'date',
    placeholder: 'mm/dd/yyyy',
    required: false,
    gridColumn: 'third'
  } as FieldConfig,

  exclusiveamenities: {
    name: 'exclusiveamenities',
    label: 'Exclusive Amenities',
    type: 'text',
    placeholder: 'List exclusive amenities here',
    required: false,
    gridColumn: 'third'
  } as FieldConfig,

  // Common Commercial Fields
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
  } as FieldConfig,

  parkingType: {
    name: 'parkingType',
    label: 'Parking Type',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'open', label: 'Open' },
      { value: 'covered', label: 'Covered' },
      { value: 'basement', label: 'Basement' },
      { value: 'mechanical', label: 'Mechanical' }
    ]
  } as FieldConfig,

  centralAirConditioning: {
    name: 'centralAirConditioning',
    label: 'Central Air Conditioning',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' }
    ]
  } as FieldConfig,

  fireSafetySystem: {
    name: 'fireSafetySystem',
    label: 'Fire Safety System',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' }
    ]
  } as FieldConfig,

  securitySystem: {
    name: 'securitySystem',
    label: 'Security System',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' }
    ]
  } as FieldConfig,

  pantryType: {
    name: 'pantryType',
    label: 'Pantry Type',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'dry', label: 'Dry pantry' },
      { value: 'wet', label: 'Wet Pantry' },
      // { value: 'cafeteria', label: 'Cafeteria' },
      // { value: 'shared', label: 'Shared Pantry' },
      { value: 'none', label: 'None' }
    ]
  } as FieldConfig,

  typeOfFlooring: {
    name: 'typeOfFlooring',
    label: 'Type of Flooring Status',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'vertified', label: 'Vertified' },
      { value: 'wooden', label: 'Wodden' },
      { value: 'marble', label: 'Marble' },
      { value: 'granite', label: 'Granite' },
      { value: 'carpet', label: 'Carpet' },
      { value: 'others', label: 'Others' }
    ]
  } as FieldConfig,

  furnishing: {
    name: 'furnishing',
    label: 'Furnishing Status',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'fully-furnished', label: 'Fully Furnished' },
      { value: 'semi-furnished', label: 'Semi-furnished' },
      { value: 'unfurnished', label: 'Unfurnished' }
    ]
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

  oxygenDuct: {
    name: 'oxygenDuct',
    label: 'Oxygen duct',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' }
    ]
  } as FieldConfig,

  upsAvailable: {
    name: 'upsAvailable',
    label: 'UPS Available',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' }
    ]
  } as FieldConfig,

  numberOfLifts: {
    name: 'numberOfLifts',
    label: 'Number of Lifts',
    type: 'number',
    placeholder: 'Number of Lifts',
    required: false,
    gridColumn: 'third'
  } as FieldConfig,

  operationalStartDate: {
    name: 'operationalStartDate',
    label: 'Operational Start Date',
    type: 'date',
    placeholder: 'mm/dd/yyyy',
    required: false,
    gridColumn: 'third'
  } as FieldConfig,

  powerLoad: {
    name: 'powerLoad',
    label: 'Power Load (KVA)',
    type: 'number',
    placeholder: 'Electrical load capacity',
    required: false,
    gridColumn: 'third'
  } as FieldConfig,

  parkingSpaces: {
    name: 'parkingSpaces',
    label: 'Parking Spaces',
    type: 'number',
    placeholder: 'Parking Spaces',
    required: false,
    gridColumn: 'third'
  } as FieldConfig
};