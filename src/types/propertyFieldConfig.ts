// ========================================
// MAIN PROPERTY FIELD CONFIGURATION INDEX
// Imports all category configs and exports unified interface
// ========================================

// Import all category configurations
import { RESIDENTIAL_CONFIG } from './configs/residential.config';
import { COMMERCIAL_CONFIG } from './configs/commercial.config';
import { PLOT_FARMLANDS_CONFIG } from './configs/plotFarmlands.config';
import { INDUSTRIAL_CONFIG } from './configs/industrial.config';
import type { FieldConfig } from './configs/common.fields';

// Export types for external use
export type { FieldConfig };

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

// ========================================
// HELPER FUNCTIONS
// ========================================

/**
 * Get fields for a specific property category and type
 * @param category - Property category (Residential, Commercial, etc.)
 * @param type - Property type (Apartment/Flat, Office Space, etc.)
 * @param officeType - Optional office subtype for Office Space conditional rendering
 */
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

/**
 * Get all types for a specific category
 * @param category - Property category
 * @returns Array of property type names
 */
export const getTypesForCategory = (category: string): string[] => {
  const categoryConfig = PROPERTY_SPECIFICATIONS_CONFIG[
    category as keyof typeof PROPERTY_SPECIFICATIONS_CONFIG
  ];
  
  if (!categoryConfig) return [];

  // Filter out conditional types (those with dashes like "Office Space-ready-to-move")
  return Object.keys(categoryConfig).filter(key => !key.includes('-'));
};

/**
 * Check if a category exists
 * @param category - Property category to check
 */
export const isCategoryValid = (category: string): boolean => {
  return category in PROPERTY_SPECIFICATIONS_CONFIG;
};

/**
 * Check if a type exists within a category
 * @param category - Property category
 * @param type - Property type
 */
export const isTypeValid = (category: string, type: string): boolean => {
  const categoryConfig = PROPERTY_SPECIFICATIONS_CONFIG[
    category as keyof typeof PROPERTY_SPECIFICATIONS_CONFIG
  ];
  
  if (!categoryConfig) return false;
  return type in categoryConfig;
};