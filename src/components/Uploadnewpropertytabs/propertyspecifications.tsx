import React, { useState, useMemo, useEffect } from 'react';
import { House, Building2, ChevronDown } from 'lucide-react';
import { 
    getFieldsForType,
    getVisibleFields,
    getTriggerFields,
    cleanHiddenFields
} from '../../types/propertyFieldConfig';
import type { FieldConfig } from '../../types/propertyFieldConfig';

interface PropertyFormData {
    propertyType: string;
    propertyCategory: string;
    specifications: {
        [key: string]: any;
    };
    configurations: any[];
}

interface PropertySpecificationsProps {
    formData: PropertyFormData;
    isExpanded: boolean;
    onToggle: () => void;
    onInputChange: (field: string, value: any) => void;
    onAddConfiguration: () => void;
}

const PropertySpecifications: React.FC<PropertySpecificationsProps> = ({
    formData,
    isExpanded,
    onToggle,
    onInputChange
}) => {
    const STYLES = {
        input: "w-full px-4 py-2.5 text-sm border border-gray-300 bg-[#F5F5F5] rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all",
        select: "w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg !outline-none focus:!outline-none focus:!ring-0 focus:!border-gray-300 focus:!shadow-none transition-all appearance-none bg-white cursor-pointer",
        label: "text-sm font-semibold text-[#000A35] mb-2.5",
        section: "mb-5 overflow-hidden",
        sectionHeader: "bg-white flex items-center justify-between text-[#000A35] px-7 py-5 bg-gray-50 cursor-pointer rounded-xl shadow-sm border border-gray-200 transition-colors",
        iconContainer: "w-11 h-11 flex items-center justify-center bg-[#FFF9E6] rounded-xl text-2xl text-[#C69A3A]"
    };

    const [] = useState<File[]>([]);

    // Automatic Price Calculation Logic
    useEffect(() => {
        const specs = formData.specifications;

        // Only calculate if we have totalPrice
        if (!specs.totalPrice || parseFloat(specs.totalPrice) === 0) {
            return;
        }

        let areaValue = 0;
        let areaUnit = 'Sq Ft';
        let calculationMethod = specs.priceCalculation || specs.sqftCalcType;

        // ============================================
        // RESIDENTIAL & COMMERCIAL - Use priceCalculation dropdown
        // ============================================
        if (formData.propertyType === 'Residential' || formData.propertyType === 'Commercial') {
            // For Retail Shop and Showroom (no priceCalculation dropdown)
            // Always use totalLandArea
            if (formData.propertyCategory === 'Retail Shop' || formData.propertyCategory === 'Showroom') {
                areaValue = parseFloat(specs.totalLandArea) || 0;
                areaUnit = specs.totalLandAreaUnit || 'Sq Ft';
            }
            // For Office Space and others with priceCalculation dropdown
            else {
                // If no calculation method selected, default to totalLandArea
                if (!calculationMethod) {
                    areaValue = parseFloat(specs.totalLandArea) || 0;
                    areaUnit = specs.totalLandAreaUnit || 'Sq Ft';
                } else {
                    // Normalize the method name for comparison
                    // Handle display text like "Total Price / Super Built Up Area"
                    let normalizedMethod = calculationMethod.toLowerCase().trim();
                    
                    // Remove common prefixes that might be in display text
                    normalizedMethod = normalizedMethod
                        .replace(/^total price \/ /gi, '')
                        .replace(/^price \/ /gi, '')
                        .replace(/^calculate by /gi, '');
                    
                    // Normalize all separators to dashes
                    normalizedMethod = normalizedMethod
                        .replace(/\s+/g, '-')
                        .replace(/\//g, '-')
                        .replace(/_/g, '-')
                        .replace(/--+/g, '-')  // Remove multiple consecutive dashes
                        .trim();
                    
                    console.log('🔍 Commercial/Residential - Calculation Method:', {
                        raw: calculationMethod,
                        normalized: normalizedMethod
                    });

                    // Check in order: Most specific to least specific
                    if (normalizedMethod.includes('super') && normalizedMethod.includes('built')) {
                        // Super Built-Up Area
                        console.log('✅ Matched: Super Built-Up Area');
                        areaValue = parseFloat(specs.totalSuperBuiltUpArea) || 0;
                        areaUnit = specs.totalSuperBuiltUpAreaUnit || 'Sq Ft';
                    }
                    else if (normalizedMethod.includes('built') && !normalizedMethod.includes('super')) {
                        // Built-Up Area (not super)
                        console.log('✅ Matched: Built-Up Area');
                        areaValue = parseFloat(specs.totalBuiltUpArea) || 0;
                        areaUnit = specs.totalBuiltUpAreaUnit || 'Sq Ft';
                    }
                    else if (normalizedMethod.includes('carpet')) {
                        // Carpet Area
                        console.log('✅ Matched: Carpet Area');
                        areaValue = parseFloat(specs.totalCarpetArea) || 0;
                        areaUnit = specs.totalCarpetAreaUnit || 'Sq Ft';
                    }
                    else if (normalizedMethod.includes('land') || normalizedMethod.includes('area')) {
                        // Land Area / Total Area
                        console.log('✅ Matched: Land Area');
                        areaValue = parseFloat(specs.totalLandArea) || 0;
                        areaUnit = specs.totalLandAreaUnit || 'Sq Ft';
                    }
                    else {
                        // Fallback
                        areaValue = parseFloat(specs.totalLandArea) || 0;
                        areaUnit = specs.totalLandAreaUnit || 'Sq Ft';
                    }
                }
            }
        }
        // ============================================
        // PLOT/FARMLANDS - Use farmlandPricecalculation dropdown
        // ============================================
        else if (formData.propertyType === 'Plot/Farmlands') {
            const farmlandCalcMethod = specs.farmlandPricecalculation || specs.priceCalculation;
            
            // Check if user selected "Length × Breadth" (plot-dimensions)
            if (farmlandCalcMethod === 'plot-dimensions' || farmlandCalcMethod === 'plot_dimensions') {
                // Calculate area from length × breadth
                const length = parseFloat(specs.lengthOfPlot) || 0;
                const breadth = parseFloat(specs.breadthOfPlot) || 0;
                
                if (length > 0 && breadth > 0) {
                    areaValue = length * breadth;
                    areaUnit = 'Sq Ft'; // Length and breadth are in feet, so result is Sq Ft
                    // console.log('🌾 Farmland: Using Length × Breadth', { length, breadth, area: areaValue });
                } else {
                    // If length or breadth is missing, can't calculate
                    // console.log('🌾 Farmland: Waiting for length and breadth values');
                    return;
                }
            } 
            // Default: Use total land area (total-price-total-area)
            else {
                areaValue = parseFloat(specs.totalLandArea) || parseFloat(specs.totalPlotArea) || 0;
                areaUnit = specs.totalLandAreaUnit || specs.totalPlotAreaUnit || 'Sq Ft';
                // console.log('🌾 Farmland: Using Total Land Area', { area: areaValue, unit: areaUnit });
            }
        }
        // ============================================
        // INDUSTRIAL - Use priceCalculation/sqftCalcType dropdown (FIXED WITH DEBUG)
        // ============================================
        else if (formData.propertyType === 'Industrial') {
            calculationMethod = specs.priceCalculation || specs.sqftCalcType;
            
            console.log('🔍🔍🔍 INDUSTRIAL PRICE CALCULATION DEBUG:');
            console.log('  Raw calculationMethod:', calculationMethod);
            console.log('  typeof calculationMethod:', typeof calculationMethod);
            console.log('  Area values:', {
                totalLandArea: specs.totalLandArea,
                totalsuperBuiltUpArea: specs.totalsuperBuiltUpArea,
                totalSuperBuiltUpArea: specs.totalSuperBuiltUpArea,
                totalBuiltUpArea: specs.totalBuiltUpArea,
                totalCarpetArea: specs.totalCarpetArea
            });
            
            // If no calculation method selected, default to totalSuperBuiltUpArea
            if (!calculationMethod) {
                console.log('⚠️ No calculation method, using default: Super Built-Up Area');
                areaValue = parseFloat(specs.totalsuperBuiltUpArea) || parseFloat(specs.totalSuperBuiltUpArea) || 
                           parseFloat(specs.totalLandArea) || parseFloat(specs.totalPlotArea) || 0;
                areaUnit = specs.totalSuperBuiltUpAreaUnit || specs.totalLandAreaUnit || specs.totalPlotAreaUnit || 'Sq Ft';
            } 
            // Try EXACT match first (if dropdown sends backend format)
            else if (calculationMethod === 'total_land_area' || calculationMethod === 'totalLandArea') {
                console.log('✅ EXACT MATCH: total_land_area');
                areaValue = parseFloat(specs.totalLandArea) || parseFloat(specs.totalPlotArea) || 0;
                areaUnit = specs.totalLandAreaUnit || specs.totalPlotAreaUnit || 'Sq Ft';
            }
            else if (calculationMethod === 'total_super_built_up_area' || calculationMethod === 'totalSuperBuiltUpArea') {
                console.log('✅ EXACT MATCH: total_super_built_up_area');
                areaValue = parseFloat(specs.totalsuperBuiltUpArea) || parseFloat(specs.totalSuperBuiltUpArea) || 0;
                areaUnit = specs.totalSuperBuiltUpAreaUnit || 'Sq Ft';
            }
            else if (calculationMethod === 'total_built_up_area' || calculationMethod === 'totalBuiltUpArea') {
                console.log('✅ EXACT MATCH: total_built_up_area');
                areaValue = parseFloat(specs.totalBuiltUpArea) || 0;
                areaUnit = specs.totalBuiltUpAreaUnit || 'Sq Ft';
            }
            else if (calculationMethod === 'total_carpet_area' || calculationMethod === 'totalCarpetArea') {
                console.log('✅ EXACT MATCH: total_carpet_area');
                areaValue = parseFloat(specs.totalCarpetArea) || 0;
                areaUnit = specs.totalCarpetAreaUnit || 'Sq Ft';
            }
            // If no exact match, try normalization (for display text)
            else {
                console.log('⚠️ No exact match, trying normalization...');
                
                let normalizedMethod = calculationMethod.toLowerCase().trim();
                
                // Remove the prefixes that your dropdown actually sends
                normalizedMethod = normalizedMethod
                    .replace(/^total-price-/gi, '')      // "total-price-total-area" → "total-area"
                    .replace(/^price-/gi, '');            // "price-super-built-up" → "super-built-up"
                
                // Already in dash format, no need to change separators
                normalizedMethod = normalizedMethod.trim();
                
                console.log('🔍 Industrial - Calculation Method:', {
                    raw: calculationMethod,
                    normalized: normalizedMethod
                });

                // Check in order: Most specific to least specific
                if (normalizedMethod.includes('super') && normalizedMethod.includes('built')) {
                    // "super-built-up" or "super-built-up-area"
                    console.log('✅ Matched: Super Built-Up Area');
                    areaValue = parseFloat(specs.totalsuperBuiltUpArea) || parseFloat(specs.totalSuperBuiltUpArea) || 0;
                    areaUnit = specs.totalSuperBuiltUpAreaUnit || 'Sq Ft';
                }
                else if (normalizedMethod.includes('built') && !normalizedMethod.includes('super')) {
                    // "built-up" or "built-up-area"
                    console.log('✅ Matched: Built-Up Area');
                    areaValue = parseFloat(specs.totalBuiltUpArea) || 0;
                    areaUnit = specs.totalBuiltUpAreaUnit || 'Sq Ft';
                }
                else if (normalizedMethod.includes('carpet')) {
                    // "carpet" or "carpet-area"
                    console.log('✅ Matched: Carpet Area');
                    areaValue = parseFloat(specs.totalCarpetArea) || 0;
                    areaUnit = specs.totalCarpetAreaUnit || 'Sq Ft';
                }
                else if (normalizedMethod.includes('land') || normalizedMethod.includes('plot') || 
                         normalizedMethod === 'total-area' || normalizedMethod.includes('total-area')) {
                    // "land", "plot", "total-area"
                    console.log('✅ Matched: Land/Total Area');
                    areaValue = parseFloat(specs.totalLandArea) || parseFloat(specs.totalPlotArea) || 0;
                    areaUnit = specs.totalLandAreaUnit || specs.totalPlotAreaUnit || 'Sq Ft';
                }
                else {
                    // Fallback
                    console.log('⚠️ NO MATCH - Normalized value:', normalizedMethod);
                    console.log('⚠️ Using fallback: Super Built-Up Area');
                    areaValue = parseFloat(specs.totalsuperBuiltUpArea) || parseFloat(specs.totalSuperBuiltUpArea) || 
                               parseFloat(specs.totalLandArea) || parseFloat(specs.totalPlotArea) || 0;
                    areaUnit = specs.totalSuperBuiltUpAreaUnit || specs.totalLandAreaUnit || specs.totalPlotAreaUnit || 'Sq Ft';
                }
            }
        }

        // If no area value, can't calculate
        if (areaValue === 0) {
            return;
        }

        // ============================================
        // CONVERT ALL AREAS TO SQ FT
        // ============================================
        let areaInSqFt = areaValue;

        if (areaUnit === 'Sq M') {
            areaInSqFt = areaValue * 10.764;
        } else if (areaUnit === 'Acres') {
            areaInSqFt = areaValue * 43560;
        } else if (areaUnit === 'Hectares') {
            areaInSqFt = areaValue * 107639;
        }

        // ============================================
        // CALCULATE PRICE PER SQ FT
        // ============================================
        const totalPriceValue = parseFloat(specs.totalPrice) || 0;
        const pricePerSqFt = totalPriceValue / areaInSqFt;
        const roundedPrice = Math.round(pricePerSqFt * 100) / 100;

        console.log('💰 Price Calculation:', {
            propertyType: formData.propertyType,
            propertyCategory: formData.propertyCategory,
            calculationMethod,
            totalPrice: totalPriceValue,
            areaValue,
            areaUnit,
            areaInSqFt,
            pricePerSqFt: roundedPrice
        });

        // Update field if value changed
        if (specs.pricePerSqFt !== roundedPrice.toString()) {
            handleSpecificationChange('pricePerSqFt', roundedPrice.toString());
        }

    }, [
        formData.propertyType,
        formData.propertyCategory,
        formData.specifications.totalPrice,
        formData.specifications.priceCalculation,
        formData.specifications.sqftCalcType,                // ← ADDED for industrial
        formData.specifications.farmlandPricecalculation,
        formData.specifications.lengthOfPlot,
        formData.specifications.breadthOfPlot,
        formData.specifications.totalLandArea,
        formData.specifications.totalLandAreaUnit,
        formData.specifications.totalsuperBuiltUpArea,       // ← ADDED (lowercase version)
        formData.specifications.totalSuperBuiltUpArea,
        formData.specifications.totalSuperBuiltUpAreaUnit,
        formData.specifications.totalBuiltUpArea,
        formData.specifications.totalBuiltUpAreaUnit,
        formData.specifications.totalCarpetArea,
        formData.specifications.totalCarpetAreaUnit,
        formData.specifications.totalPlotArea,
        formData.specifications.totalPlotAreaUnit
    ]);

    // ========================================
    // STEP 1: Get ALL fields for the property type
    // ========================================
    const allFields = useMemo(() => {
        if (!formData.propertyType || !formData.propertyCategory) {
            return [];
        }

        // ============================================
        // COMMERCIAL - Office Space with Fitout Status
        // ============================================
        if (formData.propertyType === 'Commercial' &&
            formData.propertyCategory === 'Office Space' &&
            formData.specifications.fitoutStatus) {
            const conditionalKey = `${formData.propertyCategory}-${formData.specifications.fitoutStatus}`;
            console.log('Loading conditional fields for Office Space:', conditionalKey);
            return getFieldsForType(formData.propertyType, conditionalKey);
        }

        // ============================================
        // PLOT/FARMLANDS - Conditional Fields
        // ============================================
        if (formData.propertyType === 'Plot/Farmlands') {
            const hasConstruction = formData.specifications.anyConstructionDone === 'yes';
            const hasIrrigation = formData.specifications.irrigationFacility === 'yes';
            const isAgricultural = formData.propertyCategory === 'Agricultural Land';

            // Agricultural Land with both conditions
            if (isAgricultural && hasConstruction && hasIrrigation) {
                return getFieldsForType(formData.propertyType, 'Agricultural Land-construction-yes-irrigation-yes');
            }
            // Agricultural Land with irrigation only
            else if (isAgricultural && hasIrrigation) {
                return getFieldsForType(formData.propertyType, 'Agricultural Land-irrigation-yes');
            }
            // Any plot type with construction
            else if (hasConstruction) {
                const conditionalKey = `${formData.propertyCategory}-construction-yes`;
                return getFieldsForType(formData.propertyType, conditionalKey);
            }
        }

        // ============================================
        // DEFAULT - Base fields for selected type
        // ============================================
        return getFieldsForType(formData.propertyType, formData.propertyCategory);

    }, [
        formData.propertyType,
        formData.propertyCategory,
        formData.specifications.fitoutStatus,
        formData.specifications.anyConstructionDone,
        formData.specifications.irrigationFacility
    ]);

    // ========================================
    // STEP 2: Filter to only VISIBLE fields based on conditions
    // ========================================
    const visibleFields = useMemo(() => {
        return getVisibleFields(allFields, formData.specifications);
    }, [allFields, formData.specifications]);

    // ========================================
    // STEP 3: Get trigger fields (fields that control other fields)
    // ========================================
    const triggerFieldNames = useMemo(() => {
        return getTriggerFields(allFields);
    }, [allFields]);

    // ========================================
    // STEP 4: Updated handleSpecificationChange with auto-cleanup
    // ========================================
    const handleSpecificationChange = (fieldName: string, value: any) => {
        // Log trigger field changes
        if (fieldName === 'fitoutStatus' || fieldName === 'blastFreezingFacility') {
            console.log(`${fieldName} changed to:`, value);
        }

        // Create new specifications with updated value
        const newSpecs = {
            ...formData.specifications,
            [fieldName]: value
        };

        // If this is a trigger field, clean up hidden conditional fields
        if (triggerFieldNames.includes(fieldName)) {
            console.log(`${fieldName} is a trigger field, cleaning up hidden fields...`);
            const cleanedSpecs = cleanHiddenFields(newSpecs, allFields);
            onInputChange('specifications', cleanedSpecs);
        } else {
            onInputChange('specifications', newSpecs);
        }
    };

    // Render individual field based on its configuration
    const renderField = (field: FieldConfig) => {
        const fieldValue = formData.specifications[field.name] || '';
        const hasUnit = field.unitOptions && field.unitOptions.length > 0;

        switch (field.type) {
            case 'text':
            case 'number':
                const isAutoCalculated = field.name === 'pricePerSqFt';
                const isPriceField = field.name === 'totalPrice';

                return (
                    <div key={field.name} className="flex flex-col">
                        <label className={`${STYLES.label} flex items-center gap-1.5`}>
                            {field.label}
                            {field.required && <span className="text-red-500">*</span>}
                            {isAutoCalculated && (
                                <span className="text-xs text-gray-500 font-normal ml-1">(Auto-calculated)</span>
                            )}
                        </label>
                        <div className={hasUnit ? "flex gap-2" : ""}>
                            <input
                                type={isPriceField ? 'number' : field.type}
                                className={`${STYLES.input} ${isAutoCalculated ? 'bg-gray-100 cursor-not-allowed' : ''}`}
                                placeholder={field.placeholder || ''}
                                value={fieldValue}
                                onChange={(e) => handleSpecificationChange(field.name, e.target.value)}
                                disabled={field.disabled || isAutoCalculated}
                                readOnly={isAutoCalculated}
                                style={isAutoCalculated ? { backgroundColor: '#f0f0f0', cursor: 'not-allowed' } : {}}
                            />
                            {hasUnit && (
                                <select
                                    className={`${STYLES.select} w-32`}
                                    value={formData.specifications[`${field.name}Unit`] || field.unit || field.unitOptions![0].value}
                                    onChange={(e) => handleSpecificationChange(`${field.name}Unit`, e.target.value)}
                                    style={{
                                        boxShadow: 'none',
                                        outline: 'none'
                                    }}
                                    onFocus={(e) => {
                                        e.target.style.outline = 'none';
                                        e.target.style.boxShadow = 'none';
                                    }}
                                >
                                    {field.unitOptions!.map((opt) => (
                                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                                    ))}
                                </select>
                            )}
                            {field.unit && !hasUnit && (
                                <span className="ml-2 flex items-center text-sm text-gray-600">{field.unit}</span>
                            )}
                        </div>
                    </div>
                );

            case 'select':
                return (
                    <div key={field.name} className="flex flex-col">
                        <label className={STYLES.label}>
                            {field.label}
                            {field.required && <span className="text-red-500 ml-1">*</span>}
                        </label>
                        <select
                            className={`${STYLES.select} ${fieldValue ? 'text-gray-900' : 'text-gray-400'}`}
                            style={{
                                boxShadow: 'none',
                                outline: 'none'
                            }}
                            value={fieldValue}
                            onChange={(e) => {
                                handleSpecificationChange(field.name, e.target.value);
                                setTimeout(() => (e.target as HTMLSelectElement).blur(), 0);
                            }}
                            onFocus={(e) => {
                                e.target.style.outline = 'none';
                                e.target.style.boxShadow = 'none';
                            }}
                        >
                            <option value="">Select</option>
                            {field.options?.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                    </div>
                );

            case 'date':
                return (
                    <div key={field.name} className="flex flex-col">
                        <label className={`${STYLES.label} flex items-center gap-1.5`}>
                            {field.label}
                            {field.required && <span className="text-red-500">*</span>}
                        </label>
                        <input
                            type="date"
                            className={STYLES.input}
                            placeholder={field.placeholder || 'mm/dd/yyyy'}
                            value={fieldValue}
                            onChange={(e) => handleSpecificationChange(field.name, e.target.value)}
                        />
                    </div>
                );

            case 'textarea':
                return (
                    <div key={field.name} className="flex flex-col">
                        <label className={`${STYLES.label} flex items-center gap-1.5`}>
                            {field.label}
                            {field.required && <span className="text-red-500">*</span>}
                        </label>
                        <textarea
                            className={STYLES.input}
                            placeholder={field.placeholder || ''}
                            value={fieldValue}
                            onChange={(e) => handleSpecificationChange(field.name, e.target.value)}
                            rows={3}
                        />
                    </div>
                );

            default:
                return null;
        }
    };

    // ========================================
    // RENDER FIELDS IN GRID
    // ========================================
    const renderFieldsInGrid = () => {
        const rows = [];
        for (let i = 0; i < visibleFields.length; i += 3) {
            const rowFields = visibleFields.slice(i, i + 3);
            rows.push(
                <div key={`row-${i}`} className="grid grid-cols-3 gap-5 mb-5">
                    {rowFields.map(renderField)}
                </div>
            );
        }
        return rows;
    };

    return (
        <div className={STYLES.section}>
            <div className={STYLES.sectionHeader} onClick={onToggle}>
                <div className="flex items-center gap-4">
                    <div className={STYLES.iconContainer}>
                        <House />
                    </div>
                    <div>
                        <h3 className="text-base font-bold text-[#000A35]">Property Specifications</h3>
                        <p className="text-xs text-gray-500 mt-0.5">Configurations, dimensions, and project details</p>
                    </div>
                </div>
                <span className={`text-gray-400 text-sm transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
                    <ChevronDown className={`${isExpanded ? 'text-[#C69A31]' : 'text-gray-400'}`} />
                </span>
            </div>

            {isExpanded && (
                <div className="px-7 py-7 bg-white rounded-xl shadow-sm border border-[#E5E5E5] mt-5">
                    {/* Dynamic Project Details Section */}
                    {visibleFields.length > 0 ? (
                        <div>
                            <div className="flex items-center gap-3 mb-5">
                                <Building2 className="w-6 h-6" color="#C69A3A" />
                                <h4 className="text-sm font-semibold text-gray-900">Project Details</h4>
                            </div>                            

                            {renderFieldsInGrid()}
                        </div>
                    ) : (
                        <div className="text-center py-10 bg-[#F5F5F5] rounded-xl border border-[#E5E5E5]">
                            <Building2 className="w-10 h-10 mx-auto mb-4" color="#C69A3A" />
                            <p className="text-sm font-semibold text-gray-900 mb-1">Select Property Category and Type</p>
                            <p className="text-xs text-gray-500">Please select a property category and type in Basic Property Information to see relevant fields</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default PropertySpecifications;