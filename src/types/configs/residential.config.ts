// ========================================
// RESIDENTIAL CONFIGURATION (All Types)
// ========================================

import { type FieldConfig, COMMON_FIELDS } from './common.fields';

export interface TypeConfig {
  fields: FieldConfig[];
}

export interface CategoryConfig {
  [typeName: string]: TypeConfig;
}

export const RESIDENTIAL_CONFIG: CategoryConfig = {
  // ==================== APARTMENT/FLAT ====================
  'Apartment/Flat': {
    fields: [
      {
        name: 'totalLandArea',
        label: 'Total Land Area',
        type: 'number',
        placeholder: 'e.g., 2000',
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
        name: 'totalSuperBuiltUpArea',
        label: 'Total Super Built Up Area',
        type: 'number',
        placeholder: 'e.g., 1500',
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
        placeholder: 'e.g., 1300',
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
        placeholder: 'e.g., 1100',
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
        name: 'typeOfApartment',
        label: 'Configuration Type',
        type: 'select',
        required: true,
        gridColumn: 'third',
        options: [
          { value: '1bhk', label: '1 BHK' },
          { value: '2bhk', label: '2 BHK' },
          { value: '3bhk', label: '3 BHK' },
          { value: '4bhk', label: '4 BHK' },
          { value: '5bhk+', label: '5 BHK+' }
        ]
      } as FieldConfig,
      {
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
          { value: '6', label: '6+' }
        ]
      } as FieldConfig,
      {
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
          { value: '5', label: '5+' }
        ]
      } as FieldConfig,
      {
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
          { value: '4', label: '4+' }
        ]
      } as FieldConfig,
      COMMON_FIELDS.furnishing,
      {
        name: 'totalFloorsPerTower',
        label: 'Total Floors in Building',
        type: 'number',
        placeholder: 'e.g., 15',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'unitOnFloor',
        label: 'Units on Floor',
        type: 'number',
        placeholder: 'e.g., 4',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'totalUnitsInProject',
        label: 'Total Units in Project',
        type: 'number',
        placeholder: 'e.g., 200',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'totalTowersBlocks',
        label: 'Total Towers / Blocks',
        type: 'number',
        placeholder: 'e.g., 5',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      COMMON_FIELDS.exclusiveamenities
    ]
  },

  // ==================== VILLA ====================
  'Villa': {
    fields: [
      {
        name: 'totalLandArea',
        label: 'Total Land Area',
        type: 'number',
        placeholder: 'e.g., 3000',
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
        name: 'totalSuperBuiltUpArea',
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
      } as FieldConfig,
      {
        name: 'totalBuiltUpArea',
        label: 'Total Built Up Area',
        type: 'number',
        placeholder: 'e.g., 2200',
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
        placeholder: 'e.g., 2000',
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
        name: 'typeOfApartment',
        label: 'Configuration Type',
        type: 'select',
        required: true,
        gridColumn: 'third',
        options: [
          { value: '2bhk', label: '2 BHK' },
          { value: '3bhk', label: '3 BHK' },
          { value: '4bhk', label: '4 BHK' },
          { value: '5bhk', label: '5 BHK' },
          { value: '5bhk+', label: '5 BHK+' }
        ]
      } as FieldConfig,
      {
        name: 'numberOfBedrooms',
        label: 'Number of Bedrooms',
        type: 'select',
        required: true,
        gridColumn: 'third',
        options: [
          { value: '2', label: '2' },
          { value: '3', label: '3' },
          { value: '4', label: '4' },
          { value: '5', label: '5' },
          { value: '6', label: '6+' }
        ]
      } as FieldConfig,
      {
        name: 'numberOfBathrooms',
        label: 'Number of Bathrooms',
        type: 'select',
        required: true,
        gridColumn: 'third',
        options: [
          { value: '2', label: '2' },
          { value: '3', label: '3' },
          { value: '4', label: '4' },
          { value: '5', label: '5+' }
        ]
      } as FieldConfig,
      {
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
          { value: '4', label: '4+' }
        ]
      } as FieldConfig,
      COMMON_FIELDS.furnishing,
      {
        name: 'totalUnitsInProject',
        label: 'Total Units in Project',
        type: 'number',
        placeholder: 'e.g., 50',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'totalFloorsInUnit',
        label: 'Total Floors in Unit',
        type: 'select',
        required: true,
        gridColumn: 'third',
        options: [
          { value: '1', label: '1' },
          { value: '2', label: '2' },
          { value: '3', label: '3' },
          { value: '4', label: '4' },
          { value: '5', label: '5+' }
        ]
      } as FieldConfig,
      COMMON_FIELDS.exclusiveamenities
    ]
  },

  // ==================== ROW HOUSE/TOWN HOUSE ====================
  'Row House/Town House': {
    fields: [
      {
        name: 'totalLandArea',
        label: 'Total Land Area',
        type: 'number',
        placeholder: 'e.g., 2500',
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
        name: 'totalSuperBuiltUpArea',
        label: 'Total Super Built Up Area',
        type: 'number',
        placeholder: 'e.g., 2000',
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
        placeholder: 'e.g., 1800',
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
        placeholder: 'e.g., 1600',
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
        name: 'typeOfApartment',
        label: 'Configuration Type',
        type: 'select',
        required: true,
        gridColumn: 'third',
        options: [
          { value: '2bhk', label: '2 BHK' },
          { value: '3bhk', label: '3 BHK' },
          { value: '4bhk', label: '4 BHK' },
          { value: '5bhk', label: '5 BHK' },
          { value: '5bhk+', label: '5 BHK+' }
        ]
      } as FieldConfig,
      {
        name: 'numberOfBedrooms',
        label: 'Number of Bedrooms',
        type: 'select',
        required: true,
        gridColumn: 'third',
        options: [
          { value: '2', label: '2' },
          { value: '3', label: '3' },
          { value: '4', label: '4' },
          { value: '5', label: '5' },
          { value: '6', label: '6+' }
        ]
      } as FieldConfig,
      {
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
          { value: '5', label: '5+' }
        ]
      } as FieldConfig,
      {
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
          { value: '4', label: '4+' }
        ]
      } as FieldConfig,
      COMMON_FIELDS.furnishing,
      {
        name: 'totalUnitsInTownRowHouse',
        label: 'Total Units (Townhouses)',
        type: 'number',
        placeholder: 'e.g., 30',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'terrace_area',
        label: 'Terrace Area',
        type: 'number',
        placeholder: 'e.g., 500',
        required: true,
        unit: 'Sq Ft',
        unitOptions: [
          { value: 'Sq Ft', label: 'Sq Ft' },
          { value: 'Sq M', label: 'Sq M' }
        ],
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'duplex_triplex',
        label: 'Duplex/Triplex',
        type: 'select',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'duplex', label: 'Duplex' },
          { value: 'triplex', label: 'Triplex' },
          {vale:'none', label:'None'}
        ]
      } as FieldConfig,
      COMMON_FIELDS.exclusiveamenities
    ]
  },

  // ==================== PENTHOUSE/STUDIO APARTMENT ====================
  'PentHouse/Studio Apartment': {
    fields: [
      {
        name: 'totalLandArea',
        label: 'Total Land Area',
        type: 'number',
        placeholder: 'e.g., 2000',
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
        name: 'totalSuperBuiltUpArea',
        label: 'Total Super Built Up Area',
        type: 'number',
        placeholder: 'e.g., 1800',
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
        placeholder: 'e.g., 1600',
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
        placeholder: 'e.g., 1400',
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
        name: 'typeOfApartment',
        label: 'Configuration Type',
        type: 'select',
        required: true,
        gridColumn: 'third',
        options: [
          { value: '0bhk', label: 'Studio' },
          { value: '1bhk', label: '1 BHK' },
          { value: '2bhk', label: '2 BHK' },
          { value: '3bhk', label: '3 BHK' },
          { value: '4bhk', label: '4 BHK' },
          { value: '5bhk', label: '5 BHK' },
          { value: '5bhk+', label: '5 BHK+' }
        ]
      } as FieldConfig,
      {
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
          { value: '6', label: '6+' }
        ]
      } as FieldConfig,
      {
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
          { value: '5', label: '5+' }
        ]
      } as FieldConfig,
      {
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
          { value: '4', label: '4+' }
        ]
      } as FieldConfig,
      COMMON_FIELDS.furnishing,
      {
        name: 'totalFloorsPerTower',
        label: 'Total Floors in Building',
        type: 'number',
        placeholder: 'e.g., 20',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'unitOnFloor',
        label: 'Units on Floor',
        type: 'number',
        placeholder: 'e.g., 2',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'totalUnitsInProject',
        label: 'Total Units in Project',
        type: 'number',
        placeholder: 'e.g., 80',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'totalTowersBlocks',
        label: 'Total Towers / Blocks',
        type: 'number',
        placeholder: 'e.g., 2',
        required: false,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'terraceArea',
        label: 'Terrace Area',
        type: 'number',
        placeholder: 'e.g., 800',
        required: false,
        unit: 'Sq Ft',
        unitOptions: [
          { value: 'Sq Ft', label: 'Sq Ft' },
          { value: 'Sq M', label: 'Sq M' }
        ],
        gridColumn: 'third'
      } as FieldConfig,
      COMMON_FIELDS.exclusiveamenities
    ]
  },

  // ==================== INDEPENDENT HOUSE ====================
  'Independent House': {
    fields: [
      {
        name: 'totalLandArea',
        label: 'Total Land Area',
        type: 'number',
        placeholder: 'e.g., 3500',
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
        name: 'totalSuperBuiltUpArea',
        label: 'Total Super Built Up Area',
        type: 'number',
        placeholder: 'e.g., 2800',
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
        placeholder: 'e.g., 2500',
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
        placeholder: 'e.g., 2200',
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
        name: 'typeOfApartment',
        label: 'Configuration Type',
        type: 'select',
        required: true,
        gridColumn: 'third',
        options: [
          { value: '2bhk', label: '2 BHK' },
          { value: '3bhk', label: '3 BHK' },
          { value: '4bhk', label: '4 BHK' },
          { value: '5bhk', label: '5 BHK' },
          { value: '5bhk+', label: '5 BHK+' }
        ]
      } as FieldConfig,
      {
        name: 'numberOfBedrooms',
        label: 'Number of Bedrooms',
        type: 'select',
        required: true,
        gridColumn: 'third',
        options: [
          { value: '2', label: '2' },
          { value: '3', label: '3' },
          { value: '4', label: '4' },
          { value: '5', label: '5' },
          { value: '6', label: '6+' }
        ]
      } as FieldConfig,
      {
        name: 'numberOfBathrooms',
        label: 'Number of Bathrooms',
        type: 'select',
        required: true,
        gridColumn: 'third',
        options: [
          { value: '2', label: '2' },
          { value: '3', label: '3' },
          { value: '4', label: '4' },
          { value: '5', label: '5+' }
        ]
      } as FieldConfig,
      {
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
          { value: '4', label: '4+' }
        ]
      } as FieldConfig,
      COMMON_FIELDS.furnishing,
      {
        name: 'totalFloorsPerTower',
        label: 'Total Floors in Building',
        type: 'number',
        placeholder: 'e.g., 3',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'unitOnFloor',
        label: 'Units on Floor',
        type: 'number',
        placeholder: 'e.g., 1',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'totalUnitsInProject',
        label: 'Total Units in Project',
        type: 'number',
        placeholder: 'e.g., 1',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      COMMON_FIELDS.exclusiveamenities
    ]
  },

  // ==================== SERVICED APARTMENT ====================
  'Serviced Apartment': {
    fields: [
      {
        name: 'totalLandArea',
        label: 'Total Land Area',
        type: 'number',
        placeholder: 'e.g., 1500',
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
        name: 'totalSuperBuiltUpArea',
        label: 'Total Super Built Up Area',
        type: 'number',
        placeholder: 'e.g., 1200',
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
        placeholder: 'e.g., 1000',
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
        placeholder: 'e.g., 900',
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
        name: 'typeOfApartment',
        label: 'Configuration Type',
        type: 'select',
        required: true,
        gridColumn: 'third',
        options: [
          { value: '0bhk', label: 'Studio' },
          { value: '1bhk', label: '1 BHK' },
          { value: '2bhk', label: '2 BHK' },
          { value: '3bhk', label: '3 BHK' },
          { value: '4bhk', label: '4 BHK' },
          { value: '5bhk+', label: '5 BHK+' }
        ]
      } as FieldConfig,
      {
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
          { value: '6', label: '6+' }
        ]
      } as FieldConfig,
      {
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
          { value: '5', label: '5+' }
        ]
      } as FieldConfig,
      {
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
          { value: '4', label: '4+' }
        ]
      } as FieldConfig,
      COMMON_FIELDS.furnishing,
      {
        name: 'totalFloorsPerTower',
        label: 'Total Floors in Building',
        type: 'number',
        placeholder: 'e.g., 10',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'unitOnFloor',
        label: 'Units on Floor',
        type: 'number',
        placeholder: 'e.g., 6',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'totalUnitsInProject',
        label: 'Total Units in Project',
        type: 'number',
        placeholder: 'e.g., 100',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'totalTowersBlocks',
        label: 'Total Towers / Blocks',
        type: 'number',
        placeholder: 'e.g., 2',
        required: false,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'leaseDuration',
        label: 'Lease Duration',
        type: 'text',
        placeholder: 'e.g., 12 months, 24 months',
        required: false,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'operatorName',
        label: 'Operator Name',
        type: 'text',
        placeholder: 'e.g., ABC Hospitality',
        required: false,
        gridColumn: 'third'
      } as FieldConfig,
      COMMON_FIELDS.exclusiveamenities
    ]
  }
};