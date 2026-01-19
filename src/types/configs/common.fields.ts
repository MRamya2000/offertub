// ========================================
// COMMON FIELD DEFINITIONS (Reusable across all property types)
// ========================================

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
    type: 'number',
    placeholder: 'Enter total price',
    required: true,
    gridColumn: 'third'
  } as FieldConfig,

  pricePerSqFt: {
    name: 'pricePerSqFt',
    label: 'Price per Sq Ft',
    type: 'number',
    placeholder: 'Auto-calculated',
    required: false,
    gridColumn: 'third',
    unitOptions: [
      { value: 'Sq Ft', label: 'Sq Ft' },
      { value: 'Sq M', label: 'Sq M' },
      { value: 'per Acre', label: 'per Acre' }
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
    required: true,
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

  // Other common fields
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

  // ========================================
  // STANDARDIZED DROPDOWN FIELDS (Same options across all categories/types)
  // ========================================

  pantryType: {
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

  oxygenDuct: {
    name: 'oxygenDuct',
    label: 'Oxygen Duct',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' },
      { value: 'partial', label: 'Partial' }
    ]
  } as FieldConfig,

  ups: {
    name: 'ups',
    label: 'UPS',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' },
      { value: 'partial', label: 'Partial' }
    ]
  } as FieldConfig,

  parkingType: {
    name: 'parkingType',
    label: 'Parking Type',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: 'open-parking', label: 'Open Parking' },
      { value: 'covered-parking', label: 'Covered Parking' },
      { value: 'basement-parking', label: 'Basement Parking' },
      { value: 'podium-parking', label: 'Podium Parking' },
      { value: 'mechanical-parking', label: 'Mechanical Parking' },
      { value: 'visitor-parking', label: 'Visitor Parking' },
      { value: 'none', label: 'No Parking' }
    ]
  } as FieldConfig
};