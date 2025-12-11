import React from 'react';

interface Step6Props {
    formData: {
        totalFundingRequired: string;
        minimumTicketSize: string;
        maximumTicketSize: string;
        preferredNumberOfPartners: string;
        preferredFundingStructure: string[];
    };
    onInputChange: (field: string, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const STEP6_FundingRequirement: React.FC<Step6Props> = ({
    formData,
    onInputChange,
    onNext,
    onPrevious,
}) => {
    const fundingStructures = [
        { 
            value: 'equity', 
            label: 'Equity Partnership', 
            description: 'Share ownership and profits' 
        },
        { 
            value: 'debt', 
            label: 'Debt Funding', 
            description: 'Fixed interest-based lending' 
        },
        { 
            value: 'hybrid', 
            label: 'Hybrid Model', 
            description: 'Combination of equity and debt' 
        },
        { 
            value: 'revenue', 
            label: 'Revenue Share', 
            description: 'Performance-linked returns' 
        },
        { 
            value: 'profit', 
            label: 'Profit Share', 
            description: 'Share net profits' 
        },
    ];

    const partnerOptions = [
        { value: '1', label: '1 Partner' },
        { value: '2-3', label: '2-3 Partners' },
        { value: '4-5', label: '4-5 Partners' },
        { value: '6-10', label: '6-10 Partners' },
        { value: '10+', label: '10+ Partners' },
        { value: 'open', label: 'Open to Multiple' },
    ];

    const toggleFundingStructure = (value: string) => {
        const currentArray = formData.preferredFundingStructure || [];
        if (currentArray.includes(value)) {
            onInputChange('preferredFundingStructure', currentArray.filter(item => item !== value));
        } else {
            onInputChange('preferredFundingStructure', [...currentArray, value]);
        }
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-xl font-bold text-gray-900">Funding Requirement Summary</h2>
                <p className="text-sm text-gray-500 mt-1">
                    Specify your funding needs and preferred investment terms
                </p>
            </div>

            {/* Funding Requirement */}
            <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-4">
                    Funding Requirement
                </h3>

                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Total Funding Required (₹) *
                        </label>
                        <input
                            type="number"
                            placeholder="Amount you're seeking from investors"
                            value={formData.totalFundingRequired}
                            onChange={(e) => onInputChange('totalFundingRequired', e.target.value)}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Minimum Ticket Size Per Investor (₹)
                            </label>
                            <input
                                type="number"
                                placeholder="Minimum investment amount"
                                value={formData.minimumTicketSize}
                                onChange={(e) => onInputChange('minimumTicketSize', e.target.value)}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Maximum Ticket Size Per Investor (₹)
                            </label>
                            <input
                                type="number"
                                placeholder="Maximum investment amount (optional)"
                                value={formData.maximumTicketSize}
                                onChange={(e) => onInputChange('maximumTicketSize', e.target.value)}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Preferred Number of Partners
                        </label>
                        <select
                            value={formData.preferredNumberOfPartners}
                            onChange={(e) => onInputChange('preferredNumberOfPartners', e.target.value)}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        >
                            <option value="">Select preferred number</option>
                            {partnerOptions.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Preferred Funding Structure */}
            <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-4">
                    Preferred Funding Structure
                </h3>

                <div className="grid grid-cols-2 gap-4">
                    {fundingStructures.map((structure) => (
                        <label
                            key={structure.value}
                            className={`p-4 border-2 rounded-lg cursor-pointer transition ${
                                (formData.preferredFundingStructure || []).includes(structure.value)
                                    ? 'border-[#C69A31] bg-[#FFF9E6]'
                                    : 'border-gray-200 hover:border-gray-300'
                            }`}
                        >
                            <div className="flex items-start gap-3">
                                <input
                                    type="checkbox"
                                    checked={(formData.preferredFundingStructure || []).includes(structure.value)}
                                    onChange={() => toggleFundingStructure(structure.value)}
                                    className="mt-1 w-4 h-4 text-[#C69A31] border-gray-300 rounded focus:ring-[#C69A31]"
                                />
                                <div>
                                    <div className="text-sm font-semibold text-gray-900">{structure.label}</div>
                                    <div className="text-xs text-gray-500 mt-1">{structure.description}</div>
                                </div>
                            </div>
                        </label>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default STEP6_FundingRequirement;