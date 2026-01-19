import React, { useState, useMemo, useEffect } from 'react';
import { House, Building2, ChevronDown, Camera } from 'lucide-react';
import { getFieldsForType } from '../../types/propertyFieldConfig';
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

    const [uploadedImages, setUploadedImages] = useState<File[]>([]);

    // Automatic Price Calculation Logic
    useEffect(() => {
        const specs = formData.specifications;

        // Only calculate if we have totalPrice and priceCalculation selected
        if (!specs.totalPrice) {
            return;
        }

        let areaValue = 0;
        let areaUnit = 'Sq Ft';

        // If no priceCalculation selected, use totalLandArea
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

        // Convert area to Sq Ft if it's in Sq M for consistent calculation
        let areaInSqFt = areaValue;
        if (areaUnit === 'Sq M') {
            areaInSqFt = areaValue * 10.764; // 1 Sq M = 10.764 Sq Ft
        } else if (areaUnit === 'Acres') {
            areaInSqFt = areaValue * 43560; // 1 Acre = 43560 Sq Ft
        }

        // Calculate price per sq ft
        if (areaInSqFt > 0) {
            const totalPriceValue = parseFloat(specs.totalPrice) || 0;
            const pricePerSqFt = totalPriceValue / areaInSqFt;

            // Get the desired output unit for price per sq ft
            const outputUnit = specs.pricePerSqFtUnit || 'Sq Ft';
            let finalPrice = pricePerSqFt;

            // Convert to output unit if needed
            if (outputUnit === 'Sq M') {
                finalPrice = pricePerSqFt * 10.764; // Price per Sq M
            } else if (outputUnit === 'per Acre') {
                finalPrice = pricePerSqFt * 43560;
            }


            // Update price per sq ft field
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

    // Get the base fields (for Office Space, this includes typeOfOffice dropdown)
    const baseFields = useMemo(() => {
        if (!formData.propertyType || !formData.propertyCategory) {
            return [];
        }
        return getFieldsForType(formData.propertyType, formData.propertyCategory);
    }, [formData.propertyType, formData.propertyCategory]);

    // Get conditional fields based on Office Type selection
    const conditionalFields = useMemo(() => {
        // Only for Office Space with typeOfOffice selected
        if (formData.propertyCategory === 'Office Space' && formData.specifications.typeOfOffice) {
            return getFieldsForType(formData.propertyType, formData.propertyCategory, formData.specifications.typeOfOffice);
        }
        return [];
    }, [formData.propertyType, formData.propertyCategory, formData.specifications.typeOfOffice]);

    // Combine base and conditional fields
    const dynamicFields = useMemo(() => {
        if (formData.propertyCategory === 'Office Space') {
            // For Office Space, show base fields first (which includes typeOfOffice dropdown)
            // Then show conditional fields based on selection
            if (conditionalFields.length > 0) {
                return [...baseFields, ...conditionalFields];
            }
            return baseFields;
        }
        // For other types, just return base fields
        return baseFields;
    }, [baseFields, conditionalFields, formData.propertyCategory]);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files) {
            const filesArray = Array.from(files);
            setUploadedImages(prev => [...prev, ...filesArray]);
        }
    };

    const removeImage = (index: number) => {
        setUploadedImages(prev => prev.filter((_, i) => i !== index));
    };

    // Handle specification field change
    const handleSpecificationChange = (fieldName: string, value: any) => {
        // If typeOfOffice changes, we need to re-render conditional fields
        if (fieldName === 'typeOfOffice') {
            onInputChange('specifications', {
                ...formData.specifications,
                [fieldName]: value
            });
        } else {
            onInputChange('specifications', {
                ...formData.specifications,
                [fieldName]: value
            });
        }
    };

    // Render individual field based on its configuration
    const renderField = (field: FieldConfig) => {
        const fieldValue = formData.specifications[field.name] || '';
        const hasUnit = field.unitOptions && field.unitOptions.length > 0;

        switch (field.type) {
            case 'text':
            case 'number':
                // Check if this is the pricePerSqFt field (auto-calculated)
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

    // Group fields by grid columns (3 fields per row)
    const renderFieldsInGrid = () => {
        const rows = [];
        for (let i = 0; i < dynamicFields.length; i += 3) {
            const rowFields = dynamicFields.slice(i, i + 3);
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
                    {/* Configurations Available Section */}
                    {/* <div className="mb-8">
                        <div className="flex items-center justify-between mb-5">
                            <div className="flex items-center gap-3">
                                <House className="w-6 h-6" color="#C69A3A" />
                                <h4 className="text-sm font-semibold text-gray-900">Configurations Available</h4>
                            </div>
                        </div>
                    </div> */}

                    {/* Add Pictures Section */}
                    {/* <div className="mb-8">
                        <div className="flex items-center gap-3 mb-5">
                            <h4 className="text-sm font-semibold text-[#000A35]">Add Pictures</h4>
                        </div>

                        {uploadedImages.length === 0 ? (
                            <label className="cursor-pointer block">
                                <input
                                    type="file"
                                    multiple
                                    accept="image/*"
                                    className="hidden"
                                    onChange={handleImageUpload}
                                />
                                <div className="text-center py-10 bg-[#F5F5F5] rounded-xl border border-[#E5E5E5]">
                                    <div className="flex flex-col items-center justify-center">
                                        <div className="w-14 h-14 bg-[#FFF9E6] rounded-full flex items-center justify-center mb-3">
                                            <Camera className="w-7 h-7 text-[#C69A31]" />
                                        </div>
                                        <p className="text-sm font-medium text-[#000A35] mb-1">Add Pictures of the project</p>
                                        <p className="text-xs text-[#6B7280]">Use 9:16 ratio for best results</p>
                                    </div>
                                </div>
                            </label>
                        ) : (
                            <div>
                                <div className="grid grid-cols-4 gap-4 mb-4">
                                    {uploadedImages.map((image, index) => (
                                        <div key={index} className="relative group">
                                            <img
                                                src={URL.createObjectURL(image)}
                                                alt={`Upload ${index + 1}`}
                                                className="w-full h-32 object-cover rounded-lg border border-gray-200"
                                            />
                                            <button
                                                onClick={() => removeImage(index)}
                                                className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                                            >
                                                ×
                                            </button>
                                        </div>
                                    ))}
                                </div>
                                <label className="cursor-pointer">
                                    <input
                                        type="file"
                                        multiple
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleImageUpload}
                                    />
                                    <div className="text-center py-6 bg-[#F9FAFB] rounded-xl border border-dashed border-[#C69A31] hover:bg-yellow-50 transition-colors">
                                        <p className="text-sm font-medium text-[#C69A31]">+ Add More Pictures</p>
                                    </div>
                                </label>
                            </div>
                        )}
                    </div> */}

                    {/* Dynamic Project Details Section */}
                    {dynamicFields.length > 0 ? (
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