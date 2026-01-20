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


export const INDUSTRIAL_CONFIG: CategoryConfig = {

  'Warehouse': {
    fields: [
      COMMON_FIELDS.totallandArea,
      COMMON_FIELDS.totalsuperBuiltUpArea,
      COMMON_FIELDS.totalBuiltUpArea,
      COMMON_FIELDS.totalCarpetArea,
      COMMON_FIELDS.constructionStatus,
      COMMON_FIELDS.launchDate,
      COMMON_FIELDS.possessionDate,
      COMMON_FIELDS.totalPrice,
      COMMON_FIELDS.pricePerSqFt,
      COMMON_FIELDS.priceCalculation,

      {
        name: 'clearheight',
        label: 'Clear Height',
        type: 'number',
        placeholder: 'e.g., 30',
        required: true,
        unit: 'Feet',
        unitOptions: [
          { value: 'Feet', label: 'Feet' },
          { value: 'Meters', label: 'Meters' }
        ],
        gridColumn: 'third'
      } as FieldConfig,

      {
        name: 'loadingcapacity',
        label: 'Loading Capacity',
        type: 'number',
        placeholder: 'e.g., 20',
        required: true,
        unit: 'Tons',
        unitOptions: [
          { value: 'Tons', label: 'Tons' },
          { value: 'Kg', label: 'Kg' }
        ],
        gridColumn: 'third'
      } as FieldConfig,

      {
        name: 'powersupply',
        label: 'Power Supply',
        type: 'text',
        placeholder: 'e.g., 500',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      COMMON_FIELDS.washrooms,
      {
        name: 'officeSpaceincluded',
        label: 'Office Space Included',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Yes', label: 'Yes' },
          { value: 'No', label: 'No' }
        ]

      } as FieldConfig,
      {
        name: 'warehouseType',
        label: 'Warehouse Type',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'General Purpose', label: 'General Purpose' },
          { value: 'Climate Controlled', label: 'Climate Controlled' },
          { value: 'Hazardous Materials', label: 'Hazardous Materials' },
          { value: 'Bonded Warehouse', label: 'Bonded Warehouse' }
        ]
      } as FieldConfig,
      {
        name: 'loadingDocks',
        label: 'Loading Docks',
        type: 'number',
        placeholder: 'e.g., 5',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'docktype',
        label: 'Dock Type',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Drive-in', label: 'Drive-in' },
          { value: 'Raised platform', label: 'Raised Platform' },
          { value: 'Ground Level', label: 'Ground level' },
          { value: 'Mixed', label: 'Mixed' }
        ]
      } as FieldConfig,
      {
        name: 'floorloadcapacity',
        label: 'Floor Load Capacity',
        type: 'number',
        placeholder: 'e.g., 1000',
        required: true,
        unit: 'Tons',
        unitOptions: [
          { value: 'Kg', label: 'Kg' },
          { value: 'Tons', label: 'Tons' }
        ],
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'rackingSysteminstalled',
        label: 'Racking System Installed',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Yes', label: 'Yes' },
          { value: 'No', label: 'No' }
        ]
      } as FieldConfig
    ]
  },
  // 'Factory/Manufacturing Unit': {
  //   fields: INDUSTRIAL_COMMON_FIELDS
  // },
  // 'Industrial Shed': {
  //   fields: INDUSTRIAL_COMMON_FIELDS
  // },
  // 'Logistics Park': {
  //   fields: INDUSTRIAL_COMMON_FIELDS
  // },
  // 'Cold Storage': {
  //   fields: INDUSTRIAL_COMMON_FIELDS
  // }

};