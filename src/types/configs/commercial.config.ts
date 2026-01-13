// ========================================
// COMMERCIAL CONFIGURATION (Office Space with 3 variants, Retail Shop, Showroom)
// ========================================

import {type FieldConfig, COMMON_FIELDS } from './common.fields';

export interface TypeConfig {
  fields: FieldConfig[];
}

export interface CategoryConfig {
  [typeName: string]: TypeConfig;
}

// Shared fields for Retail Shop and Showroom (identical)
const COMMERCIAL_RETAIL_BASE: FieldConfig[] = [
  COMMON_FIELDS.surveyNo,
  COMMON_FIELDS.totalPrice,
  COMMON_FIELDS.pricePerSqFt,
  COMMON_FIELDS.priceCalculation,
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
  // COMMON_FIELDS.totalPrice,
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
      COMMON_FIELDS.totalPrice,
      COMMON_FIELDS.pricePerSqFt,
      COMMON_FIELDS.priceCalculation,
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
      } as FieldConfig
    ]
  },

  // Office Space - Ready to Move In (conditional fields based on typeOfOffice)
  'Office Space-ready-to-move': {
    fields: [
      {
        name: 'totalOfficeUnits',
        label: 'Total Office Units',
        type: 'number',
        placeholder: 'e.g., 20',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'totalFloors',
        label: 'Total Floors',
        type: 'number',
        placeholder: 'Enter',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'minimumSeats',
        label: 'Minimum number of seats',
        type: 'number',
        placeholder: 'Enter',
        required: false,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'maximumSeats',
        label: 'Maximum number of seats',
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
      } as FieldConfig,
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
      } as FieldConfig,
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
      } as FieldConfig,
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
      } as FieldConfig,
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
      } as FieldConfig,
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
      } as FieldConfig,
      {
        name: 'numberOfStaircases',
        label: 'Number of Staircases',
        type: 'number',
        placeholder: 'Enter',
        required: false,
        gridColumn: 'third'
      } as FieldConfig,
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
      } as FieldConfig,
      {
        name: 'parking',
        label: 'Parking',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'dedicated', label: 'Dedicated' },
          { value: 'shared', label: 'Shared' },
          { value: 'none', label: 'None' }
        ]
      } as FieldConfig,
      {
        name: 'operationalStartDate',
        label: 'Operational Start Date',
        type: 'date',
        placeholder: 'mm/dd/yyyy',
        required: false,
        gridColumn: 'third'
      } as FieldConfig,
      COMMON_FIELDS.constructionStatus,
      COMMON_FIELDS.launchDate
    ]
  },

  // Office Space - Bare Shell (conditional fields)
  'Office Space-bare-shell': {
    fields: [
      {
        name: 'totalOfficeUnits',
        label: 'Total Office Units',
        type: 'number',
        placeholder: 'e.g., 20',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'totalFloors',
        label: 'Total Floors',
        type: 'number',
        placeholder: 'Enter',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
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
      } as FieldConfig,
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
      } as FieldConfig,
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
      } as FieldConfig,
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
      } as FieldConfig,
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
      } as FieldConfig,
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
      } as FieldConfig,
      {
        name: 'yourFloor',
        label: 'Your Floor',
        type: 'number',
        placeholder: 'Enter floor number',
        required: false,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'numberOfStaircases',
        label: 'Number of Staircases',
        type: 'number',
        placeholder: 'Enter',
        required: false,
        gridColumn: 'third'
      } as FieldConfig,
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
      } as FieldConfig,
      {
        name: 'parking',
        label: 'Parking',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'dedicated', label: 'Dedicated' },
          { value: 'shared', label: 'Shared' },
          { value: 'none', label: 'None' }
        ]
      } as FieldConfig,
      {
        name: 'operationalStartDate',
        label: 'Operational Start Date',
        type: 'date',
        placeholder: 'mm/dd/yyyy',
        required: false,
        gridColumn: 'third'
      } as FieldConfig,
      COMMON_FIELDS.constructionStatus,
      COMMON_FIELDS.launchDate
    ]
  },

  // Office Space - Co Working Spaces (conditional fields)
  'Office Space-coworking': {
    fields: [
      COMMON_FIELDS.totalPrice,
      COMMON_FIELDS.pricePerSqFt,
      COMMON_FIELDS.priceCalculation,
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
      } as FieldConfig,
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
      } as FieldConfig,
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
      } as FieldConfig,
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
      } as FieldConfig,
      {
        name: 'parking',
        label: 'Parking',
        type: 'select',
        required: false,
        gridColumn: 'third',
        options: [
          { value: 'dedicated', label: 'Dedicated' },
          { value: 'shared', label: 'Shared' },
          { value: 'none', label: 'None' }
        ]
      } as FieldConfig,
      {
        name: 'operationalStartDate',
        label: 'Operational Start Date',
        type: 'date',
        placeholder: 'mm/dd/yyyy',
        required: false,
        gridColumn: 'third'
      } as FieldConfig,
      COMMON_FIELDS.constructionStatus,
      COMMON_FIELDS.launchDate
    ]
  }
};