import React from 'react';

interface Step2Props {
    formData: {
        projectName: string;
        projectType: string;
        surveyPlotNumber: string;
        areaLocality: string;
        city: string;
        state: string;
        totalLandArea: string;
        landAreaUnit: string;
        permissibleFSI: string;
        totalBuiltUpArea: string;
        totalSaleableArea: string;
        totalNumberOfUnits: string;
        projectCategory: string;
    };
    onInputChange: (field: string, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const STEP2_ProjectBasics: React.FC<Step2Props> = ({
    formData,
    onInputChange,
    onNext,
    onPrevious,
}) => {
    const projectTypes = [
        { value: 'residential-apartments', icon: '🏢', label: 'Residential Apartments', sublabel: 'Multi-storey residential units' },
        { value: 'residential-villas', icon: '🏡', label: 'Residential Villas', sublabel: 'Independent villa homes' },
        { value: 'plotted-development', icon: '📄', label: 'Plotted Development', sublabel: 'Subdivided plots for sale' },
        { value: 'commercial-office', icon: '🏢', label: 'Commercial Office', sublabel: 'Office space/IT parks' },
        { value: 'commercial-retail', icon: '🛍️', label: 'Commercial Retail', sublabel: 'Retail/mall spaces' },
        { value: 'industrial-warehouse', icon: '🏭', label: 'Industrial/Warehouse', sublabel: 'Warehousing or factories' },
        { value: 'mixed-use', icon: '🏗️', label: 'Mixed Use', sublabel: 'Residential + Commercial' },
        { value: 'hospitality', icon: '🏨', label: 'Hospitality', sublabel: 'Hotels/resorts' },
    ];

    const projectCategories = [
        { value: 'luxury', label: 'Luxury/Premium' },
        { value: 'mid-segment', label: 'Mid-Segment' },
        { value: 'affordable', label: 'Affordable' },
        { value: 'ultra-luxury', label: 'Ultra-Luxury' },
        { value: 'budget', label: 'Budget/Economical' },
    ];

    return (
        <div className="space-y-8">
            {/* Basic Project Information Header */}
            <div>
                <h2 className="text-xl font-bold text-gray-900">Basic Project Information</h2>
                <p className="text-sm text-gray-500 mt-1">Tell us about your project</p>
            </div>

            {/* Project Identification */}
            <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-4">Project Identification</h3>
                
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Project Name *
                    </label>
                    <input
                        type="text"
                        placeholder="The official project name/title"
                        value={formData.projectName}
                        onChange={(e) => onInputChange('projectName', e.target.value)}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                    />
                    <p className="text-xs text-gray-400 mt-1">Maximum 100 characters</p>
                </div>
            </div>

            {/* Project Type */}
            <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-4">Project Type</h3>
                
                <div className="grid grid-cols-4 gap-4">
                    {projectTypes.map((option) => (
                        <div
                            key={option.value}
                            onClick={() => onInputChange('projectType', option.value)}
                            className={`p-4 border-2 rounded-lg cursor-pointer text-center transition ${
                                formData.projectType === option.value
                                    ? 'border-[#C69A31] bg-[#FFF9E6]'
                                    : 'border-gray-200 hover:border-gray-300'
                            }`}
                        >
                            <div className="text-3xl mb-2">{option.icon}</div>
                            <div className="text-sm font-semibold text-gray-900">{option.label}</div>
                            <div className="text-xs text-gray-500 mt-1">{option.sublabel}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Project Location */}
            <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-4">Project Location</h3>
                
                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Survey/Plot Number
                        </label>
                        <input
                            type="text"
                            placeholder="e.g., 123/4A"
                            value={formData.surveyPlotNumber}
                            onChange={(e) => onInputChange('surveyPlotNumber', e.target.value)}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Area/Locality *
                        </label>
                        <input
                            type="text"
                            placeholder="e.g., Indiranagar, Bandra"
                            value={formData.areaLocality}
                            onChange={(e) => onInputChange('areaLocality', e.target.value)}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            City *
                        </label>
                        <input
                            type="text"
                            placeholder="Select city"
                            value={formData.city}
                            onChange={(e) => onInputChange('city', e.target.value)}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            State *
                        </label>
                        <select
                            value={formData.state}
                            onChange={(e) => onInputChange('state', e.target.value)}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        >
                            <option value="">Select state</option>
                            <option value="maharashtra">Maharashtra</option>
                            <option value="karnataka">Karnataka</option>
                            <option value="delhi">Delhi</option>
                            <option value="tamil-nadu">Tamil Nadu</option>
                            <option value="telangana">Telangana</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Land & Project Scale */}
            <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-4">Land & Project Scale</h3>
                
                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Total Land Area *
                        </label>
                        <div className="flex gap-2">
                            <input
                                type="number"
                                placeholder="0.00"
                                value={formData.totalLandArea}
                                onChange={(e) => onInputChange('totalLandArea', e.target.value)}
                                className="flex-1 px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                            />
                            <select
                                value={formData.landAreaUnit}
                                onChange={(e) => onInputChange('landAreaUnit', e.target.value)}
                                className="w-32 px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                            >
                                <option value="acres">Acres</option>
                                <option value="sqft">Sq.Ft</option>
                                <option value="sqm">Sq.M</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Permissible FSI/FAR
                        </label>
                        <input
                            type="text"
                            placeholder="e.g., 1.5"
                            value={formData.permissibleFSI}
                            onChange={(e) => onInputChange('permissibleFSI', e.target.value)}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Total Built-up Area (sq.ft.) *
                        </label>
                        <input
                            type="text"
                            placeholder="As per approved plans"
                            value={formData.totalBuiltUpArea}
                            onChange={(e) => onInputChange('totalBuiltUpArea', e.target.value)}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Total Saleable Area (sq.ft.) *
                        </label>
                        <input
                            type="text"
                            placeholder="Actual saleable area"
                            value={formData.totalSaleableArea}
                            onChange={(e) => onInputChange('totalSaleableArea', e.target.value)}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        />
                    </div>

                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Total Number of Units
                        </label>
                        <input
                            type="text"
                            placeholder="Total units/apartments"
                            value={formData.totalNumberOfUnits}
                            onChange={(e) => onInputChange('totalNumberOfUnits', e.target.value)}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        />
                    </div>
                </div>
            </div>

            {/* Project Category */}
            <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-4">Project Category</h3>
                
                <div className="flex gap-3">
                    {projectCategories.map((category) => (
                        <button
                            key={category.value}
                            type="button"
                            onClick={() => onInputChange('projectCategory', category.value)}
                            className={`px-6 py-3 rounded-lg text-sm font-medium transition ${
                                formData.projectCategory === category.value
                                    ? 'bg-[#C69A31] text-white'
                                    : 'bg-white border border-gray-300 text-gray-700 hover:border-[#C69A31]'
                            }`}
                        >
                            {category.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default STEP2_ProjectBasics;