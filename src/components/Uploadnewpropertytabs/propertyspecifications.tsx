import React from 'react';
import { House, Building2, ChevronDown } from 'lucide-react';

interface Configuration {
    id: string;
    name: string;
    bedrooms: number;
    bathrooms: number;
    area: number;
    price: number;
}

interface PropertyFormData {
    totalTowers: string;
    totalFloors: string;
    totalUnits: string;
    possessionDate: string;
    constructionStatus: string;
    launchDate: string;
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
        iconContainer: "w-11 h-11 flex items-center justify-center bg-[#FFF9E6] rounded-xl text-2xl text-[#C69A3A]"
    };

    const constructionStatusOptions = [
        { value: 'planning', label: 'Planning' },
        { value: 'under-construction', label: 'Under Construction' },
        { value: 'ready-to-move', label: 'Ready to Move' },
        { value: 'completed', label: 'Completed' }
    ];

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
                <div className="px-7 py-7 bg-white rounded-xl shadow-sm border border-gray-200 mt-5">
                    {/* Configurations Available */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-5">
                            <div className="flex items-center gap-3">
                                <House className="w-6 h-6" color="#C69A3A" />
                                <h4 className="text-sm font-semibold text-gray-900">Configurations Available</h4>
                            </div>
                            <button
                                onClick={onAddConfiguration}
                                className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-yellow-600 rounded-lg hover:bg-yellow-700 shadow-sm transition-all"
                            >
                                <span className="text-base font-bold">+</span>
                                <span>Add Configuration</span>
                            </button>
                        </div>

                        {formData.configurations.length === 0 ? (
                            <div className="text-center py-14 bg-[#F5F5F5] rounded-xl border-2  border-gray-200">
                                <House className="w-10 h-10 mx-auto mb-4" color="#C69A3A" />
                                <p className="text-sm font-semibold text-gray-900 mb-1">No configurations added yet</p>
                                <p className="text-xs text-gray-500">Click "Add Configuration" to add property configurations</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {formData.configurations.map((config) => (
                                    <div key={config.id} className="p-5 bg-gray-50 rounded-lg border border-gray-200">
                                        Configuration item
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Project Details */}
                    <div>
                        <div className="flex items-center gap-3 mb-5">
                            <Building2 className="w-6 h-6" color="#C69A3A" />
                            <h4 className="text-sm font-semibold text-gray-900">Project Details</h4>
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
                                    placeholder="e.g., 5"
                                    value={formData.totalTowers}
                                    onChange={(e) => onInputChange('totalTowers', e.target.value)}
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
                                    placeholder="e.g., 20"
                                    value={formData.totalFloors}
                                    onChange={(e) => onInputChange('totalFloors', e.target.value)}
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
                                    value={formData.totalUnits}
                                    onChange={(e) => onInputChange('totalUnits', e.target.value)}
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
                                    value={formData.possessionDate}
                                    onChange={(e) => onInputChange('possessionDate', e.target.value)}
                                />
                            </div>

                            <div className="flex flex-col">
                                <label className={STYLES.label}>
                                    Construction Status
                                    <span className="text-red-500 ml-1">*</span>
                                </label>
                                <select
                                    className={`${STYLES.input} appearance-none bg-white cursor-pointer text-gray-400`}
                                    value={formData.constructionStatus}
                                    onChange={(e) => onInputChange('constructionStatus', e.target.value)}
                                >
                                    <option value="">Select Status</option>
                                    {constructionStatusOptions.map((opt) => (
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
                </div>
            )}
        </div>
    );
};

export default PropertySpecifications;