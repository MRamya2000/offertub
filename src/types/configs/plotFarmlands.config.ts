// ========================================
// PLOT/FARMLANDS CONFIGURATION (With Conditional Fields)
// ========================================

import { type FieldConfig, COMMON_FIELDS } from './common.fields';

export interface TypeConfig {
  fields: FieldConfig[];
}

export interface CategoryConfig {
  [typeName: string]: TypeConfig;
}

// ========================================
// BASE FIELDS - Common to all Plot/Farmlands types
// ========================================
const PLOT_FARMLANDS_BASE_FIELDS: FieldConfig[] = [
  {
    name: 'totalLandArea',
    label: 'Total Land Area',
    type: 'number',
    placeholder: 'e.g., 2000',
    required: true,
    unit: 'Sq Ft',
    unitOptions: [
      { value: 'Sq Ft', label: 'Sq Ft' },
      { value: 'Acres', label: 'Acres' },
      { value: 'Sq M', label: 'Sq M' }
    ],
    gridColumn: 'third'
  } as FieldConfig,
  {
    name: 'lengthOfPlot',
    label: 'Length of Plot',
    type: 'number',
    placeholder: 'e.g., 40',
    required: false,
    unit: 'Feet',
    unitOptions: [
      { value: 'Feet', label: 'Feet' },
      { value: 'Meters', label: 'Meters' }
    ],
    gridColumn: 'third'
  } as FieldConfig,
  {
    name: 'breadthOfPlot',
    label: 'Breadth of Plot',
    type: 'number',
    placeholder: 'e.g., 50',
    required: false,
    unit: 'Feet',
    unitOptions: [
      { value: 'Feet', label: 'Feet' },
      { value: 'Meters', label: 'Meters' }
    ],
    gridColumn: 'third'
  } as FieldConfig,
  {
    name: 'widthOfFacingRoad',
    label: 'Width of Facing Road',
    type: 'number',
    placeholder: 'e.g., 30',
    required: false,
    unit: 'Feet',
    unitOptions: [
      { value: 'Feet', label: 'Feet' },
      { value: 'Meters', label: 'Meters' }
    ],
    gridColumn: 'third'
  } as FieldConfig,
  
  {
    name: 'plotSizeRange',
    label: 'Plot Size Range',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: '0-500 sq ft', label: '0-500 sq ft' },
      { value: '500-1000 sq ft', label: '500-1000 sq ft' },
      { value: '1000-2000 sq ft', label: '1000-2000 sq ft' },
      { value: '2000+ sq ft', label: '2000+ sq ft' }
    ]
  } as FieldConfig,
  {
    name: 'numberOfOpenSides',
    label: 'Number of Open Sides',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: '1', label: '1 Side' },
      { value: '2', label: '2 Sides' },
      { value: '3', label: '3 Sides' },
      { value: '4', label: '4 Sides (All Open)' }
    ]
  } as FieldConfig,
  {
    name: 'boundaryWall',
    label: 'Boundary Wall',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' }
    ]
  } as FieldConfig,
  {
    name: 'anyConstructionDone',
    label: 'Any Construction Done?',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' }
    ]
  } as FieldConfig,
  COMMON_FIELDS.pricePerSqFt,
  COMMON_FIELDS.totalPrice,
  {
    name: 'farmlandPricecalculation',
    label: ' Price Calculation ',
    type: 'select',
    required: true,
    gridColumn: 'third',
    options: [
      { value: 'total-price-total-area', label: 'Total Price / Total Area' },
      { value: 'plot-dimensions', label: 'Length × Breadth' }
    ]

  } as FieldConfig
];

// ========================================
// CONDITIONAL FIELDS - Shown when "Any Construction Done?" = "Yes"
// ========================================
const CONSTRUCTION_CONDITIONAL_FIELDS: FieldConfig[] = [
  {
    name: 'constructionDetails',
    label: 'Construction Details',
    type: 'textarea',
    placeholder: 'Describe the existing construction (e.g., foundation laid, walls built, etc.)',
    required: false,
    gridColumn: 'full',
    helperText: 'Required when construction is done'
  } as FieldConfig,
  {
    name: 'propertyFacing',
    label: 'Property Facing',
    type: 'select',
    required: false,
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
    ],
    helperText: 'Required when construction is done'
  } as FieldConfig
];

// ========================================
// RESIDENTIAL PLOT
// ========================================
const RESIDENTIAL_PLOT_FIELDS: FieldConfig[] = [
  ...PLOT_FARMLANDS_BASE_FIELDS,
  {
    name: 'zoningApprovedFor',
    label: 'Zoning/Usage Approved For',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'residential', label: 'Residential' },
      { value: 'mixed-use', label: 'Mixed-Use' }
    ]
  } as FieldConfig
];

// ========================================
// INDUSTRIAL PLOT
// ========================================
const INDUSTRIAL_PLOT_FIELDS: FieldConfig[] = [
  ...PLOT_FARMLANDS_BASE_FIELDS,
  {
    name: 'zoningApprovedFor',
    label: 'Zoning/Usage Approved For',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'light-industry', label: 'Light Industry' },
      { value: 'heavy-industry', label: 'Heavy Industry' },
      { value: 'warehouse', label: 'Warehouse' },
      { value: 'mixed-use', label: 'Mixed-Use' }
    ]
  } as FieldConfig
];

// ========================================
// COMMERCIAL PLOT
// ========================================
const COMMERCIAL_PLOT_FIELDS: FieldConfig[] = [
  ...PLOT_FARMLANDS_BASE_FIELDS,
  {
    name: 'zoningApprovedFor',
    label: 'Zoning/Usage Approved For',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'commercial', label: 'Commercial' },
      { value: 'retail', label: 'Retail' },
      { value: 'office', label: 'Office' },
      { value: 'mixed-use', label: 'Mixed-Use' }
    ]
  } as FieldConfig
];

// ========================================
// AGRICULTURAL LAND - Base Fields
// ========================================
const AGRICULTURAL_LAND_BASE_FIELDS: FieldConfig[] = [
  ...PLOT_FARMLANDS_BASE_FIELDS,
  {
    name: 'soilType',
    label: 'Soil Type',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'red-soil', label: 'Red Soil' },
      { value: 'black-soil', label: 'Black Soil' },
      { value: 'alluvial', label: 'Alluvial' },
      { value: 'clayey', label: 'Clayey' },
      { value: 'sandy', label: 'Sandy' },
      { value: 'loamy', label: 'Loamy' }
    ]
  } as FieldConfig,
  {
    name: 'waterSource',
    label: 'Water Source',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'borewell', label: 'Borewell' },
      { value: 'river', label: 'River' },
      { value: 'pond', label: 'Pond' },
      { value: 'municipal', label: 'Municipal Supply' },
      { value: 'none', label: 'None' }
    ]
  } as FieldConfig,
  {
    name: 'currentCrop',
    label: 'Current Crop (if any)',
    type: 'text',
    placeholder: 'e.g., Rice, Wheat, Vegetables',
    required: false,
    gridColumn: 'third'
  } as FieldConfig,
  {
    name: 'irrigationFacility',
    label: 'Irrigation Facility',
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
// AGRICULTURAL LAND - Conditional Field (when irrigationFacility = "Yes")
// ========================================
const AGRICULTURAL_IRRIGATION_CONDITIONAL_FIELDS: FieldConfig[] = [
  {
    name: 'irrigationType',
    label: 'Irrigation Type',
    type: 'select',
    required: false,
    gridColumn: 'third',
    options: [
      { value: 'drip', label: 'Drip Irrigation' },
      { value: 'sprinkler', label: 'Sprinkler' },
      { value: 'flood', label: 'Flood Irrigation' },
      { value: 'mixed', label: 'Mixed Systems' }
    ],
    helperText: 'Required when irrigation facility is available'
  } as FieldConfig
];

// ========================================
// EXPORT CONFIGURATION
// ========================================
export const PLOT_FARMLANDS_CONFIG: CategoryConfig = {
  'Residential Plot': {
    fields: RESIDENTIAL_PLOT_FIELDS
  },

  'Industrial Plot': {
    fields: INDUSTRIAL_PLOT_FIELDS
  },

  'Commercial Plot': {
    fields: COMMERCIAL_PLOT_FIELDS
  },

  'Agricultural Land': {
    fields: AGRICULTURAL_LAND_BASE_FIELDS
  },

  // Conditional configurations
  'Residential Plot-construction-yes': {
    fields: [...RESIDENTIAL_PLOT_FIELDS, ...CONSTRUCTION_CONDITIONAL_FIELDS]
  },

  'Industrial Plot-construction-yes': {
    fields: [...INDUSTRIAL_PLOT_FIELDS, ...CONSTRUCTION_CONDITIONAL_FIELDS]
  },

  'Commercial Plot-construction-yes': {
    fields: [...COMMERCIAL_PLOT_FIELDS, ...CONSTRUCTION_CONDITIONAL_FIELDS]
  },

  'Agricultural Land-construction-yes': {
    fields: [...AGRICULTURAL_LAND_BASE_FIELDS, ...CONSTRUCTION_CONDITIONAL_FIELDS]
  },

  'Agricultural Land-irrigation-yes': {
    fields: [...AGRICULTURAL_LAND_BASE_FIELDS, ...AGRICULTURAL_IRRIGATION_CONDITIONAL_FIELDS]
  },

  'Agricultural Land-construction-yes-irrigation-yes': {
    fields: [
      ...AGRICULTURAL_LAND_BASE_FIELDS,
      ...CONSTRUCTION_CONDITIONAL_FIELDS,
      ...AGRICULTURAL_IRRIGATION_CONDITIONAL_FIELDS
    ]
  }
};