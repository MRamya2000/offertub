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
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' }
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
          { value: 'Multiple Types', label: 'Multiple Types' }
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
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' }
        ]
      } as FieldConfig,

      {
        name: 'rackingType',
        label: 'Racking Type',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Drive-in', label: 'Drive-in' },
          { value: 'Push Back ', label: 'Push-Back' },
          { value: 'Pallet Racking', label: 'Pallet Racking' },
          { value: 'Cantilever', label: 'Cantilever' },
          { value: 'Others', label: 'Others' }
        ],
        condition: { field: 'rackingSysteminstalled', value: 'Fiberglass' }
      } as FieldConfig,
      {
        name: 'fireSuppressionSystem',
        label: 'Fire Suppression System',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Sprinkler System', label: 'Sprinkler System' },
          { value: 'Fire Extinguishers', label: 'Fire Extinguishers' },
          { value: 'Fire Hose Reels', label: 'Fire Hose Reels' },
          { value: 'PUFne', label: 'PUFne' }
        ],
        condition: { field: 'rackingSysteminstalled', value: 'Fiberglass' }

      } as FieldConfig,
      {
        name: 'ventilationType',
        label: 'Ventilation Type',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Natural Ventilation', label: 'Natural Ventilation' },
          { value: 'Mechanical Ventilation', label: 'Mechanical Ventilation' },
          { value: 'Mixed', label: 'Mixed' }
        ],
        condition: { field: 'rackingSysteminstalled', value: 'Fiberglass' }
      } as FieldConfig,
      {
        name: 'access_24_7',
        label: '24/7 Access',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' }
        ],
        condition: { field: 'rackingSysteminstalled', value: 'Fiberglass' }
      } as FieldConfig,
      {
        name: 'CCT',
        label: 'CCTV',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Boom Barrier', label: 'Boom Barrier' },
          { value: 'Security Personnel 24/7', label: 'Security Personnel 24/7' },
          { value: 'Perimeter Fencing', label: 'Perimeter Fencing' },
          { value: 'Biometric Access', label: 'Biometric Access' }

        ],
        condition: { field: 'rackingSysteminstalled', value: 'Fiberglass' }
      }
      
    ]
  },

  'Factory/Manufacturing Unit': {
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
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' }
        ]

      } as FieldConfig,
      {
        name: 'manufacturingType',
        label: 'Manufacturing Type',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Heavy Manufacturing', label: 'Heavy Manufacturing' },
          { value: 'Light Manufacturing', label: 'Light Manufacturing' },
          { value: 'Processing Unit', label: 'Processing Unit' },
          { value: 'Assembly plant', label: 'Assembly plant' },
          { value: 'Cconcrete', label: 'Cconcrete' }
        ]
      } as FieldConfig,
      {
        name: 'productionArea',
        label: 'Production Area',
        type: 'number',
        placeholder: 'e.g., 5000',
        required: true,
        unit: 'Sq Ft',
        unitOptions: [
          { value: 'Sq Ft', label: 'Sq Ft' },
        { value: 'Sq M', label: 'Sq M' },
        ],
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'rawMaterialStorageArea',
        label: 'Raw Material Storage Area',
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
        name: 'finishedGoodsStorageArea',
        label: 'Finished Goods Storage Area',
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
        name: 'craneFacility',
        label: 'Crane Facility',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' }
        ]
      } as FieldConfig,
      {
        name: 'waterSupply',
        label: 'Water Supply',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Muncipal', label: 'Muncipal' },
          { value: 'Tanker', label: 'Tanker' },
          { value: 'Borewell', label: 'Borewell' },
          { value: 'RO Plant', label: 'RO Plant' }
        ]
      } as FieldConfig,
      {
        name: 'pollutionControlBoardApproval',
        label: 'Pollution Control Board Approval',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' }
        ]
      } as FieldConfig,
      {
        name: 'QualityControlLab',
        label: 'Quality Control Lab',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' }
        ]
      } as FieldConfig,
      {
        name: 'workerAmenities',
        label: 'Worker Amenities',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' }
        ]
      } as FieldConfig,
      {
        name: 'loadingbayType',
        label: 'Loading Bay Type',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Drive-in', label: 'Drive-in' },
          { value: 'Raised platform', label: 'Raised Platform' },
          { value: 'Ground Level', label: 'Ground level' },
          { value: 'Multiple Types', label: 'Multiple Types' }
        ]
      } as FieldConfig,
      {
        name: 'numberofEntryExitPoints',
        label: 'Number of Entry/Exit Points',
        type: 'number',
        placeholder: 'e.g., 2',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'firePUFCavailable',
        label: 'Fire PUFC Available',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' }
        ]
      } as FieldConfig

  ]
  },
  'Industrial Shed': {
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
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' }
        ]

      } as FieldConfig,
      {
        name: 'shedStructureType',
        label: 'Shed Structure Type',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Pre-engineered', label: 'Pre-engineered' },
          { value: 'Conventional', label: 'Conventional' },
          { value: 'Modular', label: 'Modular' }
        ]
      } as FieldConfig,
      {
        name: 'ShedHeight',
        label: 'Shed Height (at Eave)',
        type: 'number',
        placeholder: 'e.g., 25',
        required: true,
        unit: 'Feet',
        unitOptions: [
          { value: 'Feet', label: 'Feet' },
          { value: 'Meters', label: 'Meters' }
        ],
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'baySize',
        label: 'Bay Size',
        type: 'number',
        placeholder: 'e.g., 30',
        required: true,
        unit: 'length',
        unitOptions: [
          { value: 'length', label: 'length' },
          { value: 'Width', label: 'Width' }
        ]
      } as FieldConfig,
      {
        name: 'craneProvision',
        label: 'Crane Provision',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' }
        ]
      } as FieldConfig,
      {
        name: 'roofingMaterial',
        label: 'Roofing Material',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Metal Sheets', label: 'Metal Sheets' },
          { value: 'GI Sheet', label: 'GI Sheet' },
          { value: 'Asbestos', label: 'Asbestos' },
          { value: 'Concrete', label: 'Concrete' },
          { value: 'Others', label: 'Others' }
        ]
      } as FieldConfig,
      {
        name: 'sideWallHeight',
        label: 'Side Wall Height',
        type: 'number',
        placeholder: 'e.g., 20',
        required: true,
        gridColumn: 'third',
        unit: 'Feet',
        unitOptions: [ 
          { value: 'Feet', label: 'Feet' },
          { value: 'Meters', label: 'Meters'}
        ]
      } as FieldConfig,
      {
        name: 'ventilationSystem',
        label: 'Ventilation System',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Ridge Ventilators', label: 'Ridge Ventilators' },
          { value: 'Turbo Ventilators', label: 'Turbo Ventilators' },
          { value: 'Louvers', label: 'Louvers' },
          { value: 'Exhaust Fans', label: 'Exhaust Fans' },
          { value: 'Mixed', label: 'Mixed' }
        ]
      } as FieldConfig,
      {
        name: 'flooringType',
        label: 'Flooring Type',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Concrete', label: 'Concrete' },
          { value: 'Epoxy Coating', label: 'Epoxy Coating' },
          { value: 'VDF(Vaccum Dewatered Flooring)', label: 'VDF(Vaccum Dewatered Flooring)' },
          { value: 'Others', label: 'Others' }
        ]
      } as FieldConfig,
      {
        name: 'gutterSystem',
        label: 'Gutter System',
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
        name: 'insulationType',
        label: 'Insulation Type',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' },
          { value: 'Mineral Wool', label: 'Mineral Wool' },
          { value: 'Others', label: 'Others' }
        ]
      }
    ]
  },
  'Logistics Park': {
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
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' }
        ]

      } as FieldConfig,
      {
        name: 'numberofWarehouses',
        label: 'Number of Warehouses/Sheds',
        type: 'number',
        placeholder: 'e.g., 10',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name:'containerparkingfacility',
        label: 'Container Parking Facility',
        type: 'number',
        placeholder: 'number of containers',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'truckparkingcapacity',
        label: 'Truck Parking Capacity',
        type: 'number',
        placeholder: 'e.g., 20',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name:'loadingunloadingbays',
        label: 'Loading/Unloading Bays',
        type: 'number',
        placeholder: 'e.g., 5',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name:'dockDoors',
        label: 'Dock Doors',
        type: 'number',
        placeholder: 'e.g., 10',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name:'Weighbridgeavailable',
        label: 'Weighbridge Available',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' },
        ]
      } as FieldConfig,
      {
        name: 'weighbridgeCapacity',
        label: 'Weighbridge Capacity',
        type: 'number',
        placeholder: 'e.g., 50',
        required: true,
        unit: 'Tons',
        unitOptions: [
          { value: 'Tons', label: 'Tons' },
          { value: 'Kg', label: 'Kg' }
        ],
        gridColumn: 'third',
        condition: { field: 'Weighbridgeavailable', value: 'Fiberglass' },
      } as FieldConfig,
      {
        name: 'operations_24_7',
        label: '24/7 Operations',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' }
        ],
        condition: { field: 'Weighbridgeavailable', value: 'Fiberglass' },
      } as FieldConfig,
      {
        name: 'securityFeatures',
        label: 'Security Features',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'CCTV', label: 'CCTV' },
          { value: 'Boom Barrier', label: 'Boom Barrier' },
          { value: 'Perimeter Fencing', label: 'Perimeter Fencing' },
          { value: 'Security Personnel 24/7', label: 'Security Personnel 24/7' },
          { value: 'Biometric Access', label: 'Biometric Access' }
        ],
        condition: { field: 'Weighbridgeavailable', value: 'Fiberglass' },
      } as FieldConfig,
      {
        name: 'diverAmenities',
        label: 'Driver Amenities',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Restrooms', label: 'Restrooms' },
          { value: 'Washroom', label: 'Washroom' },
          { value: 'Canteen', label: 'Canteen' },
          { value: 'Parking Waiting Area', label: 'Parking Waiting Area' }
        ],
        condition: { field: 'Weighbridgeavailable', value: 'Fiberglass' },
      } as FieldConfig,
      {
        name: 'materialHandlingEquipment',
        label: 'Material Handling Equipment',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Forklifts', label: 'Forklifts' },
          { value: 'Pallet Jacks', label: 'Pallet Jacks' },
          { value: 'Conveyor Systems', label: 'Conveyor Systems' },
          { value: 'Dock Levelers', label: 'Dock Levelers' },
          { value: 'PUFne', label: 'PUFne' }
        ],
        condition: { field: 'Weighbridgeavailable', value: 'Fiberglass' },
      } as FieldConfig,
      {
        name: 'customerBondedWarehouse',
        label: 'Customer Bonded Warehouse',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' }
        ],
        condition: { field: 'Weighbridgeavailable', value: 'Fiberglass' },
      } as FieldConfig
    ]
  },
  'Cold Storage': {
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
      COMMON_FIELDS.washrooms,
      {
        name: 'officeSpaceincluded',
        label: 'Office Space Included',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' }
        ]
      } as FieldConfig,
      {
        name: 'storageType',
        label: 'Storage Type',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Multi-Purpose', label: 'Multi-Purpose' },
          { value: 'Fruit & Vegetables', label: 'Fruit & Vegetables' },
          { value: 'Dairy', label: 'Dairy' },
          { value: 'Meat & Poultry', label: 'Meat & Poultry' },
          { value: 'Pharmaceuticals', label: 'Pharmaceuticals' },
          { value: 'Ice Cream', label: 'Ice Cream' },
        ]
      } as FieldConfig,
      {
        name: 'totalStorageCapacity',
        label: 'Total Storage Capacity',
        type: 'number',
        placeholder: 'e.g., 5000',
        required: true,
        unit: 'Tons',
        unitOptions: [
          { value: 'Tons', label: 'Tons' },
          { value: 'Kg', label: 'Kg' }
        ],
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'numberOfChambers',
        label: 'Number of Chambers',
        type: 'number',
        placeholder: 'e.g., 10',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'temperatureZones',
        label: 'Temperature Zones',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Single Zone', label: 'Single Zone' },
          { value: 'Multi Zone', label: 'Multi Zone' }
        ]
      } as FieldConfig,
      {
        name: 'temperatureRange',
        label: 'Temperature Range (°C)',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Above 0°C', label: 'Above 0°C' },
          { value: '0°C to -20°C', label: '0°C to -20°C' },
          { value: 'Below -20°C', label: 'Below -20°C' }
        ]
      } as FieldConfig,
      {
        name: 'refrigerationSystemType',
        label: 'Refrigeration System Type',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Ammonia-based', label: 'Ammonia-based' },
          { value: 'Freon-based', label: 'Freon-based' },
          { value: 'CO2-based', label: 'CO2-based' },
          { value: 'Hybrid', label: 'Hybrid' }
        ]
      } as FieldConfig,
      {
        name: 'compressorCapacity',
        label: 'Compressor Capacity',
        type: 'number',
        placeholder: 'e.g., 100',
        required: true,
        gridColumn: 'third',
      } as FieldConfig,
      {
        name: 'backupRefrigeration',
        label: 'Backup Refrigeration',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' }
        ]
      } as FieldConfig,
      {
        name: 'insulationType',
        label: 'Insulation Type',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'PUF Panels', label: 'PUF Panels' },
          { value: 'Mineral Wool', label: 'Mineral Wool' },
          { value: 'XPS Panels', label: 'XPS Panels' },
          { value: 'Concrete', label: 'Concrete' }
        ]
      } as FieldConfig,
      {
        name: 'insulationThickness',
        label: 'Insulation Thickness',
        type: 'number',
        placeholder: 'e.g., 6',
        required: true,
        unit: 'units',
        unitOptions: [
          { value: 'Inches', label: 'Inches' },
          { value: 'Centimeters', label: 'Centimeters' }
        ]
      } as FieldConfig,
      {
        name: 'LoadingDockType',
        label: 'Loading Dock Type',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Sealed Dock', label: 'Sealed Dock' },
          { value: 'Open Dock', label: 'Open Dock' },
          { value: 'Multiple Types', label: 'Multiple Types' }
        ]
      } as FieldConfig,
      {
        name: 'numberOfDocks',
        label: 'Number of Docks',
        type: 'number',
        placeholder: 'e.g., 5',
        required: false,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'precoolingChamber',
        label: 'Pre-cooling Chamber',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' }
        ]
      } as FieldConfig,
      
      // ========================================
      // TRIGGER FIELD
      // ========================================
      {
        name: 'blastFreezingFacility',
        label: 'Blast Freezing Facility',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' }
        ]
      } as FieldConfig,

      // ========================================
      // CONDITIONAL FIELDS (Show when blastFreezingFacility = 'Fiberglass')
      // ========================================
      {
        name: 'blastFreezerCapacity',
        label: 'Blast Freezer Capacity',
        type: 'number',
        placeholder: 'e.g., 20',
        required: true,
        unit: 'Tons',
        unitOptions: [
          { value: 'Tons', label: 'Tons' },
          { value: 'Kg', label: 'Kg' }
        ],
        gridColumn: 'third',
        condition: {
          field: 'blastFreezingFacility',
          value: 'Fiberglass'
        }
      } as FieldConfig,

      {
        name: 'humidityControl',
        label: 'Humidity Control',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' }
        ],
        condition: {
          field: 'blastFreezingFacility',
          value: 'Fiberglass'
        }
      } as FieldConfig,

      {
        name: 'automatedStorageSystem',
        label: 'Automated Storage System',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' }
        ],
        condition: {
          field: 'blastFreezingFacility',
          value: 'Fiberglass'
        }
      } as FieldConfig,

      {
        name: 'rackingSystem',
        label: 'Racking System',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Static racking', label: 'Static racking' },
          { value: 'Mobile racking', label: 'Mobile racking' },
          { value: 'Drive-in racking', label: 'Drive-in racking' },
          { value: 'PUFne', label: 'PUFne' }
        ],
        condition: {
          field: 'blastFreezingFacility',
          value: 'Fiberglass'
        }
      } as FieldConfig,

      {
        name: 'materialHandlingEquipment',
        label: 'Material Handling Equipment',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Pallet Jack', label: 'Pallet Jack' },
          { value: 'Forklift', label: 'Forklift' },
          { value: 'Conveyor System', label: 'Conveyor System' },
          { value: 'Stacker', label: 'Stacker' }

        ],
        condition: {
          field: 'blastFreezingFacility',
          value: 'Fiberglass'
        }
      } as FieldConfig,

      {
        name: 'powerBackup',
        label: 'Power Backup',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' }
        ],
        condition: {
          field: 'blastFreezingFacility',
          value: 'Fiberglass'
        }
      } as FieldConfig,

      {
        name: 'GeneratorCapacity',
        label: 'Generator Capacity',
        type: 'number',
        placeholder: 'e.g., 100',
        required: true,
        unit: 'kVA',
        unitOptions: [
          { value: 'kVA', label: 'kVA' },
          { value: 'kW', label: 'kW' }
        ],
        gridColumn: 'third',
        condition: {
          field: 'powerBackup',
          value: 'Fiberglass'
        }
      } as FieldConfig,
      {
        name: 'UninterruptedPowerTime',
        label: 'Uninterrupted Power Time',
        type: 'number',
        placeholder: 'e.g., 4',
        required: true,
        unit: 'Hours',
        unitOptions: [
          { value: 'Hours', label: 'Hours' },
          { value: 'Minutes', label: 'Minutes' }
        ],
        gridColumn: 'third',
        condition: {
          field: 'powerBackup',
          value: 'Fiberglass'
        }
      }  as FieldConfig,

      {
        name: 'temperatureMonitoringSystem',
        label: 'Temperature Monitoring System',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Manual', label: 'Manual' },
          { value: 'Automated', label: 'Automated' }
        ],
        condition: {
          field: 'powerBackup',
          value: 'Fiberglass'
        }
      } as FieldConfig,
      {
        name: 'FireSuppressionSystem',
        label: 'Fire Suppression System',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'CO2 Based', label: 'CO2 Based' },
          { value: 'PUF', label: 'PUF' }
        ],
        condition: {
          field: 'powerBackup',
          value: 'Fiberglass'
        }
      } as FieldConfig,
      {
        name: 'FSSAIapproved',
        label: 'FSSAI Approved',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' }
        ],
        condition: {
          field: 'powerBackup',
          value: 'Fiberglass'
        }
      } as FieldConfig,

      {
        name: 'APEDAapproved',
        label: 'APEDA Approved(for exports)',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Fiberglass', label: 'Fiberglass' },
          { value: 'PUF', label: 'PUF' }
        ],
        condition: {
          field: 'powerBackup',
          value: 'Fiberglass'
        }
      } as FieldConfig

    ]
  }
};