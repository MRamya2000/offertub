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

const YES_NO_OPTIONS = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
  { value: 'partial', label: 'Partial' }
];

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
          { value: 'Hazmat Approved', label: 'Hazmat Approved' },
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
          { value: 'Natural ', label: 'Natural' },
          { value: 'Mechanical ', label: 'Mechanical' },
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
        label: 'CCTV Surveillance',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'Yes', label: 'Yes' },
          { value: 'No', label: 'No' },
          // { value: 'Perimeter Fencing', label: 'Perimeter Fencing' },
          // { value: 'Biometric Access', label: 'Biometric Access' }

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
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' }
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
          { value: 'open_shed', label: 'Open Shed' },
          { value: 'peb_shed', label: 'PEB Shed' },
          { value: 'conventional_steel', label: 'Conventional Steel' },
          { value: 'fully_enclosed', label: 'Fully Enclosed' }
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
        name: 'baySizeLength',
        label: 'Bay Size - Length (meters)',
        type: 'number',
        placeholder: 'e.g., 30',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'baySizeWidth',
        label: 'Bay Size - Width (meters)',
        type: 'number',
        placeholder: 'e.g., 20',
        required: true,
        gridColumn: 'third'
      } as FieldConfig,
      {
        name: 'craneProvision',
        label: 'Crane Provision',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' }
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
          { value: 'metal sheet', label: 'Metal Sheet' },
          { value: 'gi sheet', label: 'GI Sheet' },
          { value: 'asbestos', label: 'Asbestos' },
          { value: 'concrete', label: 'Concrete' },
          { value: 'others', label: 'Others' }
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
          { value: 'natural', label: 'Natural' },
          { value: 'mechanical', label: 'Mechanical' },
          { value: 'mixed', label: 'Mixed' }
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
          { value: 'concrete', label: 'Concrete' },
          { value: 'epoxy coated', label: 'Epoxy Coated' },
          { value: 'vdf(vaccum dewatered flooring)', label: 'VDF (Vacuum Dewatered Flooring)' },
          { value: 'others', label: 'Others' }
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
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' }
        ]
      } as FieldConfig,
      {
        name: 'insulationType',
        label: 'Insulation',
        type: 'select',
        placeholder: 'Select an option',
        required: true,
        gridColumn: 'third',
        options: [
          { value: 'puf', label: 'PUF' },
          { value: 'fiberglass', label: 'Fiberglass' },
          { value: 'mineral wool', label: 'Mineral Wool' },
          { value: 'others', label: 'Others' }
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
        name: 'office_space_included',
        label: 'Office Space Included',
        type: 'select',
        required: true,
        options: YES_NO_OPTIONS
      },

      {
        name: 'storage_type',
        label: 'Storage Type',
        type: 'select',
        required: true,
        options: [
          { value: 'multi-purpose', label: 'Multi Purpose' },
          { value: 'fruits & vegetables', label: 'Fruits & Vegetables' },
          { value: 'dairy', label: 'Dairy' },
          { value: 'meat & poultry', label: 'Meat & Poultry' },
          { value: 'pharmaceuticals', label: 'Pharmaceuticals' },
          { value: 'ice cream', label: 'Ice Cream' }
        ]
      },

      {
        name: 'total_storage_capacity',
        label: 'Total Storage Capacity (Tons)',
        type: 'number',
        required: true
      },

      {
        name: 'no_of_chambers',
        label: 'Number of Chambers',
        type: 'number',
        required: true
      },

      {
        name: 'temp_zones',
        label: 'Temperature Zones',
        type: 'text',
        required: true
      },

      {
        name: 'temp_range_min',
        label: 'Minimum Temperature (°C)',
        type: 'number',
        required: true
      },

      {
        name: 'temp_range_max',
        label: 'Maximum Temperature (°C)',
        type: 'number',
        required: true
      },

      {
        name: 'refrigeration_system_type',
        label: 'Refrigeration System Type',
        type: 'select',
        required: true,
        options: [
          { value: 'ammonia-based', label: 'Ammonia Based' },
          { value: 'freon-based', label: 'Freon Based' },
          { value: 'co2-based', label: 'CO2 Based' },
          { value: 'hybrid', label: 'Hybrid' }
        ]
      },

      {
        name: 'compressor_capacity',
        label: 'Compressor Capacity',
        type: 'number',
        required: true
      },

      {
        name: 'backup_refrigiration',
        label: 'Backup Refrigeration',
        type: 'select',
        required: true,
        options: YES_NO_OPTIONS
      },

      {
        name: 'insulation_type',
        label: 'Insulation Type',
        type: 'select',
        required: true,
        options: [
          { value: 'puf', label: 'PUF' },
          { value: 'fiberglass', label: 'Fiberglass' },
          { value: 'mineral wool', label: 'Mineral Wool' },
          { value: 'others', label: 'Others' }
        ]
      },

      {
        name: 'insulation_thickness',
        label: 'Insulation Thickness',
        type: 'number',
        required: true
      },

      {
        name: 'loading_dock_type',
        label: 'Loading Dock Type',
        type: 'select',
        required: true,
        options: [
          { value: 'sealed dock', label: 'Sealed Dock' },
          { value: 'open dock', label: 'Open Dock' },
          { value: 'mixed', label: 'Mixed' }
        ]
      },

      {
        name: 'pre_cooling_chamber',
        label: 'Pre Cooling Chamber',
        type: 'select',
        required: true,
        options: YES_NO_OPTIONS
      },

      {
        name: 'blast_freezing_facility',
        label: 'Blast Freezing Facility',
        type: 'select',
        required: true,
        options: YES_NO_OPTIONS
      },

      {
        name: 'blast_freezer_capacity_tons',
        label: 'Blast Freezer Capacity (Tons)',
        type: 'number',
        required: true,
        condition: { field: 'blast_freezing_facility', value: 'yes' }
      },

      {
        name: 'humidity_control',
        label: 'Humidity Control',
        type: 'select',
        required: true,
        options: YES_NO_OPTIONS,
        condition: { field: 'blast_freezing_facility', value: 'yes' }
      },

      {
        name: 'automated_storage_system',
        label: 'Automated Storage System',
        type: 'select',
        required: true,
        options: YES_NO_OPTIONS,
        condition: { field: 'blast_freezing_facility', value: 'yes' }
      },

      {
        name: 'racking_system',
        label: 'Racking System',
        type: 'select',
        required: true,
        options: [
          { value: 'static racking', label: 'Static Racking' },
          { value: 'mobile racking', label: 'Mobile Racking' },
          { value: 'drive-in racking', label: 'Drive-in Racking' }
        ]
      },

      {
        name: 'material_handling_equip',
        label: 'Material Handling Equipment',
        type: 'select',
        required: true,
        options: [
          { value: 'forklift', label: 'Forklift' },
          { value: 'pallet jack', label: 'Pallet Jack' },
          { value: 'stacker', label: 'Stacker' }
        ]
      },

      {
        name: 'power_backup',
        label: 'Power Backup',
        type: 'select',
        required: true,
        options: YES_NO_OPTIONS
      },

      {
        name: 'generator_capacity_unit',
        label: 'Generator Capacity',
        type: 'number',
        required: true,
        condition: { field: 'power_backup', value: 'yes' }
      },

      {
        name: 'uninterrupted_power_time',
        label: 'Uninterrupted Power Time (Hours)',
        type: 'number',
        required: true,
        condition: { field: 'power_backup', value: 'yes' }
      },

      {
        name: 'temp_monitoring_sys',
        label: 'Temperature Monitoring System',
        type: 'select',
        required: true,
        options: [
          { value: 'manual', label: 'Manual' },
          { value: 'automated', label: 'Automated' }
        ]
      },

      {
        name: 'fire_supression_sys',
        label: 'Fire Suppression System',
        type: 'select',
        required: true,
        options: [
          { value: 'co2 based', label: 'CO2 Based' },
          { value: 'foam based', label: 'Foam Based' },
          { value: 'water sprinkler', label: 'Water Sprinkler' }
        ]
      },

      {
        name: 'fssai_approved',
        label: 'FSSAI Approved',
        type: 'select',
        required: true,
        options: YES_NO_OPTIONS
      },

      {
        name: 'apeda_approved',
        label: 'APEDA Approved',
        type: 'select',
        required: true,
        options: YES_NO_OPTIONS
      }

    ]
  }
};