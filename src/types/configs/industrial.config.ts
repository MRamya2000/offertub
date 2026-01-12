// ========================================
// INDUSTRIAL CONFIGURATION (5 Types - all same fields)
// ========================================

import { type FieldConfig, COMMON_FIELDS } from './common.fields';

export interface TypeConfig {
  fields: FieldConfig[];
}

export interface CategoryConfig {
  [typeName: string]: TypeConfig;
}

// Shared fields for all Industrial types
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
  } as FieldConfig,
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
  } as FieldConfig,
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
  } as FieldConfig,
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
  } as FieldConfig,
  {
    name: 'totalPriceIndustrial',
    label: 'Total Price',
    type: 'number',
    placeholder: 'e.g., 50000000',
    required: true,
    gridColumn: 'third'
  } as FieldConfig,
  COMMON_FIELDS.constructionStatus,
  
  {
    name: 'launchDateIndustrial',
    label: 'Launch Date',
    type: 'date',
    placeholder: 'mm/dd/yyyy',
    required: true,
    gridColumn: 'third'
  } as FieldConfig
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