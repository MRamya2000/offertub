
// Import all category configurations
import { RESIDENTIAL_CONFIG } from './configs/residential.config';
import { COMMERCIAL_CONFIG } from './configs/commercial.config';
import { PLOT_FARMLANDS_CONFIG } from './configs/plotFarmlands.config';
import { INDUSTRIAL_CONFIG } from './configs/industrial.config';
import type { FieldConfig, FieldCondition } from './configs/common.fields';

// Export types for external use
export type { FieldConfig, FieldCondition };

// Legacy interfaces (keep for backward compatibility)
export interface Configuration {
    id: string;
    name: string;
    priceFrom: number;
    priceTo: number;
    availableUnits: number;
    pricePerUnit: number;
    bedrooms?: number;
    bathrooms?: number;
    superBuiltUpArea?: number;
    builtUpArea?: number;
    carpetArea?: number;
    totalArea?: number;
    frontage?: number;
    plotSizeAcres?: number;
    soilType?: string;
    waterAvailability?: string;
    pricePerAcre?: number;
    plotSizeSqft?: number;
    powerLoadKW?: number;
    permittedUses?: string;
    pricePerSqft?: number;
}

export interface TypeConfig {
  fields: FieldConfig[];
}

export interface CategoryConfig {
  [typeName: string]: TypeConfig;
}

// ========================================
// UNIFIED CONFIGURATION EXPORT
// ========================================

export const PROPERTY_SPECIFICATIONS_CONFIG = {
  Residential: RESIDENTIAL_CONFIG,
  Commercial: COMMERCIAL_CONFIG,
  'Plot/Farmlands': PLOT_FARMLANDS_CONFIG,
  Industrial: INDUSTRIAL_CONFIG
};


export const getFieldsForType = (
  category: string, 
  type: string, 
  officeType?: string
): FieldConfig[] => {
  const categoryConfig = PROPERTY_SPECIFICATIONS_CONFIG[
    category as keyof typeof PROPERTY_SPECIFICATIONS_CONFIG
  ];
  
  if (!categoryConfig) return [];

  // For Office Space, check if we need conditional fields
  if (type === 'Office Space' && officeType) {
    const conditionalKey = `${type}-${officeType}`;
    const conditionalConfig = categoryConfig[conditionalKey];
    if (conditionalConfig) {
      return conditionalConfig.fields;
    }
  }

  const typeConfig = categoryConfig[type];
  if (!typeConfig) return [];

  return typeConfig.fields;
};


export const getTypesForCategory = (category: string): string[] => {
  const categoryConfig = PROPERTY_SPECIFICATIONS_CONFIG[
    category as keyof typeof PROPERTY_SPECIFICATIONS_CONFIG
  ];
  
  if (!categoryConfig) return [];

  // Filter out conditional types (those with dashes like "Office Space-ready-to-move")
  return Object.keys(categoryConfig).filter(key => !key.includes('-'));
};


export const isCategoryValid = (category: string): boolean => {
  return category in PROPERTY_SPECIFICATIONS_CONFIG;
};


export const isTypeValid = (category: string, type: string): boolean => {
  const categoryConfig = PROPERTY_SPECIFICATIONS_CONFIG[
    category as keyof typeof PROPERTY_SPECIFICATIONS_CONFIG
  ];
  
  if (!categoryConfig) return false;
  return type in categoryConfig;
};

// ========================================
// CONDITIONAL FIELD HELPERS
// ========================================

export const shouldShowField = (
  field: FieldConfig,
  specifications: { [key: string]: any }
): boolean => {
  // If no condition, always show
  if (!field.condition) {
    return true;
  }

  const { field: conditionField, value: conditionValue, operator = 'equals' } = field.condition;
  const actualValue = specifications[conditionField];

  switch (operator) {
    case 'equals':
      return actualValue === conditionValue;
    case 'notEquals':
      return actualValue !== conditionValue;
    case 'includes':
      return Array.isArray(actualValue) && actualValue.includes(conditionValue);
    default:
      return actualValue === conditionValue;
  }
};


export const getVisibleFields = (
  fields: FieldConfig[],
  specifications: { [key: string]: any }
): FieldConfig[] => {
  return fields.filter(field => shouldShowField(field, specifications));
};


export const getConditionalFields = (fields: FieldConfig[]): FieldConfig[] => {
  return fields.filter(field => field.condition !== undefined);
};


export const getTriggerFields = (fields: FieldConfig[]): string[] => {
  const triggerFieldSet = new Set<string>();
  
  fields.forEach(field => {
    if (field.condition) {
      triggerFieldSet.add(field.condition.field);
    }
  });
  
  return Array.from(triggerFieldSet);
};


export const getDependentFields = (
  fields: FieldConfig[],
  triggerFieldName: string
): FieldConfig[] => {
  return fields.filter(
    field => field.condition?.field === triggerFieldName
  );
};


export const cleanHiddenFields = (
  specifications: { [key: string]: any },
  fields: FieldConfig[]
): { [key: string]: any } => {
  const cleanedSpecs = { ...specifications };
  
  fields.forEach(field => {
    if (field.condition && !shouldShowField(field, specifications)) {
      delete cleanedSpecs[field.name];
      // Also delete unit field if it exists
      delete cleanedSpecs[`${field.name}_unit`];
    }
  });
  
  return cleanedSpecs;
};


export const validateVisibleFields = (
  specifications: { [key: string]: any },
  fields: FieldConfig[]
): { isValid: boolean; missingFields: string[] } => {
  const visibleFields = getVisibleFields(fields, specifications);
  const missingFields: string[] = [];
  
  visibleFields.forEach(field => {
    if (field.required) {
      const value = specifications[field.name];
      if (value === undefined || value === null || value === '') {
        missingFields.push(field.label || field.name);
      }
    }
  });
  
  return {
    isValid: missingFields.length === 0,
    missingFields
  };
};

