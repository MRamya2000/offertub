// ========================================
// RESIDENTIAL CONFIGURATION (6 Types)
// ========================================

import { type FieldConfig, COMMON_FIELDS } from './common.fields';

export interface TypeConfig {
  fields: FieldConfig[];
}

export interface CategoryConfig {
  [typeName: string]: TypeConfig;
}

export const RESIDENTIAL_CONFIG: CategoryConfig = {
  'Apartment/Flat': {
    fields: [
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
      COMMON_FIELDS.totalPrice,
      COMMON_FIELDS.pricePerSqFt,
      COMMON_FIELDS.priceCalculation,
      {
        name: 'totalTowersBlocks',
        label: 'Total Towers / Blocks',
        type: 'number',
        placeholder: 'e.g., 500',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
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
          { value: '6+', label: '6+' }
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
          { value: '5+', label: '5+' }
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
          { value: '4+', label: '4+' }
        ]
      } as FieldConfig,
      {
        name: 'totalFloorsPerTower',
        label: 'Total Floors per tower',
        type: 'number',
        placeholder: 'Enter',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'totalUnitsInProject',
        label: 'Total Units in Project',
        type: 'number',
        placeholder: 'e.g., 20',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      COMMON_FIELDS.constructionStatus,
      COMMON_FIELDS.launchDate,
      COMMON_FIELDS.possessionDate
    ]
  },

  'Villa': {
    fields: [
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
          { value: '5+', label: '5+' }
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
          { value: '4+', label: '4+' }
        ]
      } as FieldConfig,
      {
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
      COMMON_FIELDS.constructionStatus,
      COMMON_FIELDS.possessionDate,
      COMMON_FIELDS.launchDate
    ]
  },

  'Row House/Town House': {
    fields: [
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
      COMMON_FIELDS.possessionDate,
      COMMON_FIELDS.launchDate
    ]
  },

  'Studio Apartment': {
    fields: [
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
      COMMON_FIELDS.totalPrice,
      COMMON_FIELDS.pricePerSqFt,
      COMMON_FIELDS.priceCalculation,
      {
        name: 'totalUnits',
        label: 'Total Units',
        type: 'number',
        placeholder: 'e.g., 20',
        required: true,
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
          { value: '5+', label: '5+' }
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
          { value: '4+', label: '4+' }
        ]
      } as FieldConfig,
      COMMON_FIELDS.constructionStatus,
      COMMON_FIELDS.possessionDate,
      COMMON_FIELDS.launchDate,
      COMMON_FIELDS.furnishing,
    ]
  },

  'Penthouse': {
    fields: [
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
        name: 'totalUnitsInProject',
        label: 'Total Units in Project',
        type: 'number',
        placeholder: 'e.g., 20',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'terraceArea',
        label: 'Terrace Area',
        type: 'number',
        placeholder: 'e.g., 20',
        required: true,
        unit: 'Sq Ft',
        gridColumn: 'third'
      } as FieldConfig,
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
      } as FieldConfig,
      COMMON_FIELDS.constructionStatus,
      COMMON_FIELDS.possessionDate,
      COMMON_FIELDS.launchDate
    ]
  },

  'Serviced Apartment': {
    fields: [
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
      COMMON_FIELDS.totalPrice,
      COMMON_FIELDS.pricePerSqFt,
      COMMON_FIELDS.priceCalculation,
      {
        name: 'furnishing',
        label: 'Furnishing',
        type: 'select',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'furnished', label: 'Furnished' },
          { value: 'semi-furnished', label: 'Semi-furnished' },
          { value: 'unfurnished', label: 'Un-furnished' }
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
          { value: '6+', label: '6+' }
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
          { value: '5+', label: '5+' }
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
          { value: '4+', label: '4+' }
        ]
      } as FieldConfig,
      {
        name: 'totalUnitsServicedApartments',
        label: 'Total Units (Serviced Apartments)',
        type: 'number',
        placeholder: 'e.g., 20',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'leaseDuration',
        label: 'Lease Duration',
        type: 'text',
        placeholder: 'e.g., 11 months',
        required: false,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'operatorName',
        label: 'Operator Name',
        type: 'text',
        placeholder: 'Enter',
        required: false,
        gridColumn: 'third'
      } as FieldConfig,
      COMMON_FIELDS.constructionStatus,
      COMMON_FIELDS.launchDate,
      COMMON_FIELDS.possessionDate
    ]
  }
};