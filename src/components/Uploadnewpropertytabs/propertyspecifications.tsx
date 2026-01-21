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

        if (!specs.totalPrice) {
            return;
        }

        let areaValue = 0;
        let areaUnit = 'Sq Ft';

        if (!specs.priceCalculation) {
            areaValue = parseFloat(specs.totalLandArea) || 0;
            areaUnit = specs.totalLandAreaUnit || 'Sq Ft';
        } else {
            switch (specs.priceCalculation) {
                case 'total-price-total-area':
                    areaValue = parseFloat(specs.totalLandArea) || 0;
                    areaUnit = specs.totalLandAreaUnit || 'Sq Ft';
                    break;
                case 'price-super-built-up':
                    areaValue = parseFloat(specs.totalSuperBuiltUpArea) || 0;
                    areaUnit = specs.totalSuperBuiltUpAreaUnit || 'Sq Ft';
                    break;
                case 'price-built-up':
                    areaValue = parseFloat(specs.totalBuiltUpArea) || 0;
                    areaUnit = specs.totalBuiltUpAreaUnit || 'Sq Ft';
                    break;
                case 'price-carpet-area':
                    areaValue = parseFloat(specs.totalCarpetArea) || 0;
                    areaUnit = specs.totalCarpetAreaUnit || 'Sq Ft';
                    break;
                default:
                    return;
            }
        }

        let areaInSqFt = areaValue;
        if (areaUnit === 'Sq M') {
            areaInSqFt = areaValue * 10.764;
        } else if (areaUnit === 'Acres') {
            areaInSqFt = areaValue * 43560;
        }

        if (areaInSqFt > 0) {
            const totalPriceValue = parseFloat(specs.totalPrice) || 0;
            const pricePerSqFt = totalPriceValue / areaInSqFt;

            const outputUnit = specs.pricePerSqFtUnit || 'Sq Ft';
            let finalPrice = pricePerSqFt;

            if (outputUnit === 'Sq M') {
                finalPrice = pricePerSqFt * 10.764;
            } else if (outputUnit === 'per Acre') {
                finalPrice = pricePerSqFt * 43560;
            }

            if (specs.pricePerSqFt !== finalPrice.toFixed(2)) {
                handleSpecificationChange('pricePerSqFt', finalPrice.toFixed(2));
            }
        }
    }, [
        formData.specifications.totalPrice,
        formData.specifications.priceCalculation,
        formData.specifications.totalLandArea,
        formData.specifications.totalLandAreaUnit,
        formData.specifications.totalSuperBuiltUpArea,
        formData.specifications.totalSuperBuiltUpAreaUnit,
        formData.specifications.totalBuiltUpArea,
        formData.specifications.totalBuiltUpAreaUnit,
        formData.specifications.totalCarpetArea,
        formData.specifications.totalCarpetAreaUnit,
        formData.specifications.pricePerSqFtUnit
    ]);

    const allFields = useMemo(() => {
        if (!formData.propertyType || !formData.propertyCategory) {
            return [];
        }

        // For Office Space, check if fitoutStatus is selected
        if (formData.propertyCategory === 'Office Space' && formData.specifications.fitoutStatus) {
            const conditionalKey = `${formData.propertyCategory}-${formData.specifications.fitoutStatus}`;
            console.log('Loading conditional fields for:', conditionalKey);
            return getFieldsForType(formData.propertyType, conditionalKey);
        }

        // For other property types
        return getFieldsForType(formData.propertyType, formData.propertyCategory);
    }, [formData.propertyType, formData.propertyCategory, formData.specifications.fitoutStatus]);

    const visibleFields = useMemo(() => {
        return getVisibleFields(allFields, formData.specifications);
    }, [allFields, formData.specifications]);

    const triggerFieldNames = useMemo(() => {
        return getTriggerFields(allFields);
    }, [allFields]);

    const handleSpecificationChange = (fieldName: string, value: any) => {
        // Log fitout status changes
        if (fieldName === 'fitoutStatus') {
            console.log('Fitout Status changed to:', value);
        }

        // Create new specifications with updated value
        const newSpecs = {
            ...formData.specifications,
            [fieldName]: value
        };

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