// ========================================
// PLOT/FARMLANDS CONFIGURATION (4 Types - all same fields)
// ========================================

import { type FieldConfig, COMMON_FIELDS } from './common.fields';

export interface TypeConfig {
  fields: FieldConfig[];
}

export interface CategoryConfig {
  [typeName: string]: TypeConfig;
}

// Shared fields for all Plot/Farmlands types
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
  } as FieldConfig,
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
  } as FieldConfig,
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
  } as FieldConfig,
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
  } as FieldConfig,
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
  } as FieldConfig,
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
  } as FieldConfig,
  {
    name: 'totalPricePlot',
    label: 'Total Price',
    type: 'number',
    placeholder: 'Enter',
    required: true,
    gridColumn: 'third'
  } as FieldConfig,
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
  } as FieldConfig,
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
  } as FieldConfig,
  {
    name: 'possessionDatePlot',
    label: 'Possession Date',
    type: 'date',
    placeholder: 'mm/dd/yyyy',
    required: true,
    gridColumn: 'third'
  } as FieldConfig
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