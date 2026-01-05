import React, {useState} from 'react';
import { House, Building2, ChevronDown, X, Camera } from 'lucide-react';
import { FIELD_OPTIONS } from '../../types/property-types-config';

interface Configuration {
    id: string;
    name: string;
    priceFrom: number;
    priceTo: number;
    availableUnits: number;
    pricePerUnit: number;

    // Residential specific
    superBuiltUpArea?: number;
    builtUpArea?: number;
    carpetArea?: number;

    // Commercial specific
    totalArea?: number;
    frontage?: number;

    // Farmlands specific
    plotSizeAcres?: number;
    soilType?: string;
    waterAvailability?: string;
    pricePerAcre?: number;

    // Industrial specific
    plotSizeSqft?: number;
    powerLoadKW?: number;
    permittedUses?: string;
    pricePerSqft?: number;
}

interface PropertyFormData {
    propertyType: string;

    // Residential fields
    totalTowers: string;
    totalFloors: string;
    totalUnits: string;
    possessionDate: string;
    constructionStatus: string;
    launchDate: string;
    amenities: string[];
    parkingRatio: string;
    constructionMaterial: string;

    // Commercial fields
    totalPlotCount: string;
    plotSizeRange: string;
    roadWidth: string;
    fsifarAllowed: string;
    expectedRentalYield: string;
    cornerSignalProximity: string;

    // Farmlands fields
    boreDepthYield: string;
    irrigationSetup: string;
    fencingStatus: string;
    cropSuitability: string;
    agriApprovalsStatus: string;

    // Industrial fields
    powerLoadAvailability: string;
    waterSupplyProvision: string;
    fireNocStatus: string;
    pollutionControlStage: string;
    internalRoadWidth: string;

    configurations: Configuration[];
}

interface PropertySpecificationsProps {
    formData: PropertyFormData;
    isExpanded: boolean;
    onToggle: () => void;
    onInputChange: (field: keyof PropertyFormData, value: any) => void;
    onAddConfiguration: () => void;
}

const PropertySpecifications: React.FC<PropertySpecificationsProps> = ({
    formData,
    isExpanded,
    onToggle,
    onInputChange,
    onAddConfiguration
}) => {
    const STYLES = {
        input: "w-full px-4 py-2.5 text-sm border border-gray-300 bg-[#F5F5F5] rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all",
        label: "text-sm font-semibold text-[#000A35] mb-2.5",
        section: " mb-5 overflow-hidden ",
        sectionHeader: "bg-white flex items-center justify-between text-[#000A35] px-7 py-5 bg-gray-50 cursor-pointer  rounded-xl shadow-sm border border-gray-200 transition-colors",
        iconContainer: "w-11 h-11 flex items-center justify-center bg-[#FFF9E6] rounded-xl text-2xl text-[#C69A3A]",
        checkbox: "w-4 h-4 text-yellow-600 border-gray-300 rounded focus:ring-yellow-500"
    };

    const handleMultiSelectChange = (field: keyof PropertyFormData, value: string) => {
        const currentValues = formData[field] as string[];
        const newValues = currentValues.includes(value)
            ? currentValues.filter(v => v !== value)
            : [...currentValues, value];
        onInputChange(field, newValues);
    };

    const handleConfigurationChange = (configId: string, field: keyof Configuration, value: any) => {
        const updatedConfigs = formData.configurations.map(config =>
            config.id === configId ? { ...config, [field]: value } : config
        );
        onInputChange('configurations', updatedConfigs);
    };

    const removeConfiguration = (configId: string) => {
        const updatedConfigs = formData.configurations.filter(config => config.id !== configId);
        onInputChange('configurations', updatedConfigs);
    };

    const calculatePricePerUnit = (config: Configuration) => {
        const avgPrice = (config.priceFrom + config.priceTo) / 2;

        if (formData.propertyType === 'Residential' && config.carpetArea) {
            return Math.round(avgPrice / config.carpetArea);
        } else if (formData.propertyType === 'Commercial' && config.totalArea) {
            return Math.round(avgPrice / config.totalArea);
        } else if (formData.propertyType === 'Farmlands' && config.plotSizeAcres) {
            return Math.round(avgPrice / config.plotSizeAcres);
        } else if (formData.propertyType === 'Industrial' && config.plotSizeSqft) {
            return Math.round(avgPrice / config.plotSizeSqft);
        }
        return 0;
    };

    // Configuration type options based on property type
    const getConfigTypeOptions = () => {
        switch (formData.propertyType) {
            case 'Residential':
                return ['1 BHK', '2 BHK', '3 BHK', '4 BHK', 'Duplex', 'Penthouse'];
            case 'Commercial':
                return ['Office Space', 'Retail', 'Warehouse', 'Showroom'];
            case 'Farmlands':
                return ['Small Plot', 'Medium Plot', 'Large Plot'];
            case 'Industrial':
                return ['Small Plot', 'Medium Plot', 'Large Plot'];
            default:
                return [];
        }
    };

    const [uploadedImages, setUploadedImages] = useState<File[]>([]);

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

    const renderConfigurationFields = (config: Configuration) => {
        switch (formData.propertyType) {
            case 'Residential':
                return (
                    <>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Type <span className="text-red-500">*</span>
                                </label>
                                <select
                                    className={`${STYLES.input} appearance-none bg-white cursor-pointer`}
                                    value={config.name}
                                    onChange={(e) => handleConfigurationChange(config.id, 'name', e.target.value)}
                                >
                                    <option value="">Select type</option>
                                    {getConfigTypeOptions().map(type => (
                                        <option key={type} value={type}>{type}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Super Built-up Area (sq.ft.) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    className={STYLES.input}
                                    placeholder="e.g., 1800"
                                    value={config.superBuiltUpArea || ''}
                                    onChange={(e) => handleConfigurationChange(config.id, 'superBuiltUpArea', parseFloat(e.target.value))}
                                />
                            </div>

                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Built-up Area (sq.ft.) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    className={STYLES.input}
                                    placeholder="e.g., 1600"
                                    value={config.builtUpArea || ''}
                                    onChange={(e) => handleConfigurationChange(config.id, 'builtUpArea', parseFloat(e.target.value))}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mt-4">
                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Carpet Area (sq.ft.) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    className={STYLES.input}
                                    placeholder="e.g., 1400"
                                    value={config.carpetArea || ''}
                                    onChange={(e) => handleConfigurationChange(config.id, 'carpetArea', parseFloat(e.target.value))}
                                />
                            </div>

                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Price Range From (₹) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    className={STYLES.input}
                                    placeholder="e.g., 2.2 Cr"
                                    value={config.priceFrom || ''}
                                    onChange={(e) => handleConfigurationChange(config.id, 'priceFrom', parseFloat(e.target.value))}
                                />
                            </div>

                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Price Range To (₹) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    className={STYLES.input}
                                    placeholder="e.g., 2.5 Cr"
                                    value={config.priceTo || ''}
                                    onChange={(e) => handleConfigurationChange(config.id, 'priceTo', parseFloat(e.target.value))}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mt-4">
                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Total Units Available <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    className={STYLES.input}
                                    placeholder="e.g., 50"
                                    value={config.availableUnits || ''}
                                    onChange={(e) => handleConfigurationChange(config.id, 'availableUnits', parseInt(e.target.value))}
                                />
                            </div>

                            <div className="flex flex-col">
                                <label className={STYLES.label}>Price per sq.ft.</label>
                                <div className="px-4 py-2.5 text-sm bg-green-50 border border-green-200 rounded-lg text-green-700">
                                    Auto-calculated: ₹{calculatePricePerUnit(config).toLocaleString()}/sq.ft.
                                </div>
                            </div>
                        </div>
                    </>
                );

            case 'Commercial':
                return (
                    <>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Type <span className="text-red-500">*</span>
                                </label>
                                <select
                                    className={`${STYLES.input} appearance-none bg-white cursor-pointer`}
                                    value={config.name}
                                    onChange={(e) => handleConfigurationChange(config.id, 'name', e.target.value)}
                                >
                                    <option value="">Select type</option>
                                    {getConfigTypeOptions().map(type => (
                                        <option key={type} value={type}>{type}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Total Area (sq.ft.) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    className={STYLES.input}
                                    placeholder="e.g., 5000"
                                    value={config.totalArea || ''}
                                    onChange={(e) => handleConfigurationChange(config.id, 'totalArea', parseFloat(e.target.value))}
                                />
                            </div>

                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Frontage (in feet) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    className={STYLES.input}
                                    placeholder="e.g., 80"
                                    value={config.frontage || ''}
                                    onChange={(e) => handleConfigurationChange(config.id, 'frontage', parseFloat(e.target.value))}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mt-4">
                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Price Range From (₹) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    className={STYLES.input}
                                    placeholder="e.g., 5 Cr"
                                    value={config.priceFrom || ''}
                                    onChange={(e) => handleConfigurationChange(config.id, 'priceFrom', parseFloat(e.target.value))}
                                />
                            </div>

                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Price Range To (₹) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    className={STYLES.input}
                                    placeholder="e.g., 7 Cr"
                                    value={config.priceTo || ''}
                                    onChange={(e) => handleConfigurationChange(config.id, 'priceTo', parseFloat(e.target.value))}
                                />
                            </div>

                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Available Units <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    className={STYLES.input}
                                    placeholder="e.g., 10"
                                    value={config.availableUnits || ''}
                                    onChange={(e) => handleConfigurationChange(config.id, 'availableUnits', parseInt(e.target.value))}
                                />
                            </div>
                        </div>

                        <div className="flex flex-col mt-4">
                            <label className={STYLES.label}>Price per sq.ft.</label>
                            <div className="px-4 py-2.5 text-sm bg-green-50 border border-green-200 rounded-lg text-green-700">
                                Auto-calculated: ₹{calculatePricePerUnit(config).toLocaleString()}/sq.ft.
                            </div>
                        </div>
                    </>
                );

            case 'Farmlands':
                return (
                    <>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Plot Size (acres) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    className={STYLES.input}
                                    placeholder="e.g., 2.5"
                                    value={config.plotSizeAcres || ''}
                                    onChange={(e) => handleConfigurationChange(config.id, 'plotSizeAcres', parseFloat(e.target.value))}
                                />
                            </div>

                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Soil Type <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    className={STYLES.input}
                                    placeholder="e.g., Red Soil"
                                    value={config.soilType || ''}
                                    onChange={(e) => handleConfigurationChange(config.id, 'soilType', e.target.value)}
                                />
                            </div>

                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Water Availability <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    className={STYLES.input}
                                    placeholder="e.g., Borewell"
                                    value={config.waterAvailability || ''}
                                    onChange={(e) => handleConfigurationChange(config.id, 'waterAvailability', e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mt-4">
                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Price Range From (₹) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    className={STYLES.input}
                                    placeholder="e.g., 50 L"
                                    value={config.priceFrom || ''}
                                    onChange={(e) => handleConfigurationChange(config.id, 'priceFrom', parseFloat(e.target.value))}
                                />
                            </div>

                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Price Range To (₹) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    className={STYLES.input}
                                    placeholder="e.g., 75 L"
                                    value={config.priceTo || ''}
                                    onChange={(e) => handleConfigurationChange(config.id, 'priceTo', parseFloat(e.target.value))}
                                />
                            </div>

                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Available Plots <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    className={STYLES.input}
                                    placeholder="e.g., 20"
                                    value={config.availableUnits || ''}
                                    onChange={(e) => handleConfigurationChange(config.id, 'availableUnits', parseInt(e.target.value))}
                                />
                            </div>
                        </div>

                        <div className="flex flex-col mt-4">
                            <label className={STYLES.label}>Price per acre</label>
                            <div className="px-4 py-2.5 text-sm bg-green-50 border border-green-200 rounded-lg text-green-700">
                                Auto-calculated: ₹{calculatePricePerUnit(config).toLocaleString()}/acre
                            </div>
                        </div>
                    </>
                );

            case 'Industrial':
                return (
                    <>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Plot Size (sq.ft.) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    className={STYLES.input}
                                    placeholder="e.g., 10000"
                                    value={config.plotSizeSqft || ''}
                                    onChange={(e) => handleConfigurationChange(config.id, 'plotSizeSqft', parseFloat(e.target.value))}
                                />
                            </div>

                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Power Load (kW) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    className={STYLES.input}
                                    placeholder="e.g., 500"
                                    value={config.powerLoadKW || ''}
                                    onChange={(e) => handleConfigurationChange(config.id, 'powerLoadKW', parseFloat(e.target.value))}
                                />
                            </div>

                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Permitted Uses <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    className={STYLES.input}
                                    placeholder="e.g., Manufacturing"
                                    value={config.permittedUses || ''}
                                    onChange={(e) => handleConfigurationChange(config.id, 'permittedUses', e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mt-4">
                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Price Range From (₹) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    className={STYLES.input}
                                    placeholder="e.g., 2 Cr"
                                    value={config.priceFrom || ''}
                                    onChange={(e) => handleConfigurationChange(config.id, 'priceFrom', parseFloat(e.target.value))}
                                />
                            </div>

                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Price Range To (₹) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    className={STYLES.input}
                                    placeholder="e.g., 3 Cr"
                                    value={config.priceTo || ''}
                                    onChange={(e) => handleConfigurationChange(config.id, 'priceTo', parseFloat(e.target.value))}
                                />
                            </div>

                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Available Plots <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    className={STYLES.input}
                                    placeholder="e.g., 15"
                                    value={config.availableUnits || ''}
                                    onChange={(e) => handleConfigurationChange(config.id, 'availableUnits', parseInt(e.target.value))}
                                />
                            </div>
                        </div>

                        <div className="flex flex-col mt-4">
                            <label className={STYLES.label}>Price per sq.ft.</label>
                            <div className="px-4 py-2.5 text-sm bg-green-50 border border-green-200 rounded-lg text-green-700">
                                Auto-calculated: ₹{calculatePricePerUnit(config).toLocaleString()}/sq.ft.
                            </div>
                        </div>
                    </>
                );

            default:
                return null;
        }
    };

    return (
        <div className={STYLES.section}>
            <div className={STYLES.sectionHeader} onClick={onToggle}>
                <div className="flex items-center gap-4 ">
                    <div className={STYLES.iconContainer}>
                        <House />
                    </div>
                    <div>
                        <h3 className="text-base font-bold text-[#000A35]">Property Specifications</h3>
                        <p className="text-xs text-gray-500 mt-0.5">Configurations, dimensions, and project details</p>
                    </div>
                </div>
                <span className={`text-gray-400 text-sm transition-transform ${isExpanded ? ' rotate-180' : ''}`}>
                    <ChevronDown className={`${isExpanded ? 'text-[#C69A31]' : 'text-gray-400'}`} />
                </span>
            </div>

            {isExpanded && (
                <div className="px-7 py-7 bg-white rounded-xl shadow-sm border border-[#E5E5E5] mt-5">
                    {/* Configurations Available */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-5">
                            <div className="flex items-center gap-3">
                                <House className="w-6 h-6" color="#C69A3A" />
                                <h4 className="text-sm font-semibold text-gray-900">Configurations Available</h4>
                            </div>
                            {/* <button
                                onClick={onAddConfiguration}
                                className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-yellow-600 rounded-lg hover:bg-yellow-700 shadow-sm transition-all"
                            >
                                <span className="text-base font-bold">+</span>
                                <span>Add Configuration</span>
                            </button> */}
                        </div>

                        {/* {formData.configurations.length === 0 ? (
                            <div className="text-center py-14 bg-[#F5F5F5] rounded-xl border border-[#E5E5E5]">
                                <House className="w-10 h-10 mx-auto mb-4" color="#C69A3A" />
                                <p className="text-sm font-semibold text-gray-900 mb-1">No configurations added yet</p>
                                <p className="text-xs text-gray-500">Click "Add Configuration" to add property configurations</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {formData.configurations.map((config, index) => (
                                    <div key={config.id} className="p-5 bg-[#F5F5F5] rounded-lg border border-[#E5E5E5] relative">
                                        <div className="flex items-center justify-between mb-4">
                                            <h5 className="text-sm font-semibold text-gray-900">Configuration {index + 1}</h5>
                                            <button
                                                onClick={() => removeConfiguration(config.id)}
                                                className="text-red-500 hover:text-red-700 transition-colors"
                                            >
                                                <X className="w-5 h-5" />
                                            </button>
                                        </div>
                                        {renderConfigurationFields(config)}
                                    </div>
                                ))}
                            </div>
                        )} */}
                    </div>

                    {/* Add Pictures Section */}
                    <div className="mb-8">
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
                    </div>

                    {/* Project Details - Conditional based on property type */}
                    {formData.propertyType === 'Residential' && (
                        <div>
                            <div className="flex items-center gap-3 mb-5">
                                <Building2 className="w-6 h-6" color="#C69A3A" />
                                <h4 className="text-sm font-semibold text-gray-900">Project Details</h4>
                            </div>

                            <div className="grid grid-cols-3 gap-5 mb-6">
                                <div className="flex flex-col">
                                    <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                        Total Area (in Sqft)
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className={STYLES.input}
                                        placeholder="mm/dd/yyyy"
                                        value={formData.totalTowers}
                                        onChange={(e) => onInputChange('totalTowers', e.target.value)}
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                        Total Built Up Area
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className={STYLES.input}
                                        placeholder="Enter"
                                        value={formData.totalFloors}
                                        onChange={(e) => onInputChange('totalFloors', e.target.value)}
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <label className={STYLES.label}>
                                        Price Calculation
                                        <span className="text-red-500 ml-1">*</span>
                                    </label>
                                    <select
                                        className={`${STYLES.input} appearance-none bg-white cursor-pointer text-gray-400`}
                                        value={formData.totalUnits}
                                        onChange={(e) => onInputChange('totalUnits', e.target.value)}
                                    >
                                        <option value="">Select</option>
                                        <option value="per-sqft">Per Sq.ft.</option>
                                        <option value="per-unit">Per Unit</option>
                                        <option value="total">Total Price</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-5 mb-6">
                                <div className="flex flex-col">
                                    <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                        Total Towers/Blocks
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className={STYLES.input}
                                        placeholder="e.g., 500"
                                        value={formData.possessionDate}
                                        onChange={(e) => onInputChange('possessionDate', e.target.value)}
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                        Total Floors per Tower
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className={STYLES.input}
                                        placeholder="e.g., 500"
                                        value={formData.constructionStatus}
                                        onChange={(e) => onInputChange('constructionStatus', e.target.value)}
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                        Total Units in Project
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className={STYLES.input}
                                        placeholder="e.g., 500"
                                        value={formData.launchDate}
                                        onChange={(e) => onInputChange('launchDate', e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-5">
                                <div className="flex flex-col">
                                    <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                        Possession Date
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className={STYLES.input}
                                        placeholder="mm/dd/yyyy"
                                        value={formData.parkingRatio}
                                        onChange={(e) => onInputChange('parkingRatio', e.target.value)}
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <label className={STYLES.label}>
                                        Construction Status
                                        <span className="text-red-500 ml-1">*</span>
                                    </label>
                                    <select
                                        className={`${STYLES.input} appearance-none bg-white cursor-pointer text-gray-400`}
                                        value={formData.constructionMaterial}
                                        onChange={(e) => onInputChange('constructionMaterial', e.target.value)}
                                    >
                                        <option value="">Select Status</option>
                                        {FIELD_OPTIONS.constructionStatus.map((opt) => (
                                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="flex flex-col">
                                    <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                        Launch Date
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className={STYLES.input}
                                        placeholder="mm/dd/yyyy"
                                        value={formData.launchDate}
                                        onChange={(e) => onInputChange('launchDate', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Commercial Project Details */}
                    {formData.propertyType === 'Commercial' && (
                        <div>
                            <div className="flex items-center gap-3 mb-5">
                                <Building2 className="w-6 h-6" color="#C69A3A" />
                                <h4 className="text-sm font-semibold text-gray-900">Project Details</h4>
                            </div>

                            <div className="grid grid-cols-3 gap-5 mb-6">
                                <div className="flex flex-col">
                                    <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                        Total Plot Count
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className={STYLES.input}
                                        placeholder="e.g., 25"
                                        value={formData.totalPlotCount}
                                        onChange={(e) => onInputChange('totalPlotCount', e.target.value)}
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                        Plot Size Range
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className={STYLES.input}
                                        placeholder="e.g., 2000-5000 sq.ft"
                                        value={formData.plotSizeRange}
                                        onChange={(e) => onInputChange('plotSizeRange', e.target.value)}
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <label className={STYLES.label}>
                                        Road Width
                                        <span className="text-red-500 ml-1">*</span>
                                    </label>
                                    <select
                                        className={`${STYLES.input} appearance-none bg-white cursor-pointer text-gray-400`}
                                        value={formData.roadWidth}
                                        onChange={(e) => onInputChange('roadWidth', e.target.value)}
                                    >
                                        <option value="">Select road width</option>
                                        {FIELD_OPTIONS.roadWidth.map((opt) => (
                                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-5">
                                <div className="flex flex-col">
                                    <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                        Expected Rental Yield (%)
                                    </label>
                                    <input
                                        type="text"
                                        className={STYLES.input}
                                        placeholder="e.g., 8%"
                                        value={formData.expectedRentalYield}
                                        onChange={(e) => onInputChange('expectedRentalYield', e.target.value)}
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                        Corner/Signal Proximity
                                    </label>
                                    <input
                                        type="text"
                                        className={STYLES.input}
                                        placeholder="e.g., Corner plot near main signal"
                                        value={formData.cornerSignalProximity}
                                        onChange={(e) => onInputChange('cornerSignalProximity', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Farmlands Project Details */}
                    {formData.propertyType === 'Farmlands' && (
                        <div>
                            <div className="flex items-center gap-3 mb-5">
                                <Building2 className="w-6 h-6" color="#C69A3A" />
                                <h4 className="text-sm font-semibold text-gray-900">Land Details</h4>
                            </div>

                            <div className="grid grid-cols-2 gap-5 mb-6">
                                <div className="flex flex-col">
                                    <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                        Bore Depth & Yield
                                    </label>
                                    <input
                                        type="text"
                                        className={STYLES.input}
                                        placeholder="e.g., 300 ft depth, 5000 liters/hour"
                                        value={formData.boreDepthYield}
                                        onChange={(e) => onInputChange('boreDepthYield', e.target.value)}
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <label className={STYLES.label}>
                                        Irrigation Setup
                                        <span className="text-red-500 ml-1">*</span>
                                    </label>
                                    <select
                                        className={`${STYLES.input} appearance-none bg-white cursor-pointer text-gray-400`}
                                        value={formData.irrigationSetup}
                                        onChange={(e) => onInputChange('irrigationSetup', e.target.value)}
                                    >
                                        <option value="">Select irrigation type</option>
                                        {FIELD_OPTIONS.irrigationSetup.map((opt) => (
                                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-5 mb-6">
                                <div className="flex flex-col">
                                    <label className={STYLES.label}>
                                        Fencing Status
                                        <span className="text-red-500 ml-1">*</span>
                                    </label>
                                    <select
                                        className={`${STYLES.input} appearance-none bg-white cursor-pointer text-gray-400`}
                                        value={formData.fencingStatus}
                                        onChange={(e) => onInputChange('fencingStatus', e.target.value)}
                                    >
                                        <option value="">Select fencing status</option>
                                        {FIELD_OPTIONS.fencingStatus.map((opt) => (
                                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="flex flex-col">
                                    <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                        Crop Suitability
                                    </label>
                                    <input
                                        type="text"
                                        className={STYLES.input}
                                        placeholder="e.g., Paddy, Vegetables, Mango"
                                        value={formData.cropSuitability}
                                        onChange={(e) => onInputChange('cropSuitability', e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col">
                                <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                    Agri-Approvals / Conversion Status
                                </label>
                                <input
                                    type="text"
                                    className={STYLES.input}
                                    placeholder="e.g., Agricultural land, conversion in process"
                                    value={formData.agriApprovalsStatus}
                                    onChange={(e) => onInputChange('agriApprovalsStatus', e.target.value)}
                                />
                            </div>
                        </div>
                    )}

                    {/* Industrial Project Details */}
                    {formData.propertyType === 'Industrial' && (
                        <div>
                            <div className="flex items-center gap-3 mb-5">
                                <Building2 className="w-6 h-6" color="#C69A3A" />
                                <h4 className="text-sm font-semibold text-gray-900">Industrial Specifications</h4>
                            </div>

                            <div className="grid grid-cols-2 gap-5 mb-6">
                                <div className="flex flex-col">
                                    <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                        Power Load Availability (kW/MW)
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className={STYLES.input}
                                        placeholder="e.g., 500 kW"
                                        value={formData.powerLoadAvailability}
                                        onChange={(e) => onInputChange('powerLoadAvailability', e.target.value)}
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                        Water Supply Provision
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className={STYLES.input}
                                        placeholder="e.g., Industrial grade, 10,000 liters/day"
                                        value={formData.waterSupplyProvision}
                                        onChange={(e) => onInputChange('waterSupplyProvision', e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-5 mb-6">
                                <div className="flex flex-col">
                                    <label className={STYLES.label}>
                                        Fire NOC Status
                                        <span className="text-red-500 ml-1">*</span>
                                    </label>
                                    <select
                                        className={`${STYLES.input} appearance-none bg-white cursor-pointer text-gray-400`}
                                        value={formData.fireNocStatus}
                                        onChange={(e) => onInputChange('fireNocStatus', e.target.value)}
                                    >
                                        <option value="">Select status</option>
                                        {FIELD_OPTIONS.fireNocStatus.map((opt) => (
                                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="flex flex-col">
                                    <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                        Pollution Control Consent Stage
                                    </label>
                                    <input
                                        type="text"
                                        className={STYLES.input}
                                        placeholder="e.g., Applied, Approved"
                                        value={formData.pollutionControlStage}
                                        onChange={(e) => onInputChange('pollutionControlStage', e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col">
                                <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                    Internal Road Width
                                </label>
                                <input
                                    type="text"
                                    className={STYLES.input}
                                    placeholder="e.g., 40 feet"
                                    value={formData.internalRoadWidth}
                                    onChange={(e) => onInputChange('internalRoadWidth', e.target.value)}
                                />
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default PropertySpecifications;