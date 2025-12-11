import React from 'react';

interface Step11Props {
    formData: {
        expectedROI: string;
        profitSharingRatio: string;
        expectedExitTimeline: string;
        investorBuybackOption: boolean;
        investorDecisionRights: string[];
    };
    onInputChange: (field: string, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const STEP11_PartnershipTerms: React.FC<Step11Props> = ({
    formData,
    onInputChange,
    onNext,
    onPrevious,
}) => {
    const investorRightsOptions = [
        { value: 'budget-approval', label: 'Budget approvals above threshold', description: 'Major expense approvals' },
        { value: 'contractor-selection', label: 'Contractor selection', description: 'Approval for key contractors' },
        { value: 'unit-pricing', label: 'Unit pricing changes', description: 'Changes to selling prices' },
        { value: 'project-timeline', label: 'Project timeline changes', description: 'Schedule modifications' },
        { value: 'additional-funding', label: 'Additional funding decisions', description: 'Future capital calls' },
        { value: 'quarterly-review', label: 'Quarterly review meetings', description: 'Monitoring progress reviews' },
        { value: 'monthly-reporting', label: 'Monthly financial reporting', description: 'Regular financial updates' },
    ];

    const toggleInvestorRight = (value: string) => {
        const currentArray = formData.investorDecisionRights || [];
        if (currentArray.includes(value)) {
            onInputChange('investorDecisionRights', currentArray.filter(item => item !== value));
        } else {
            onInputChange('investorDecisionRights', [...currentArray, value]);
        }
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-xl font-bold text-gray-900">Partnership Terms</h2>
                <p className="text-sm text-gray-500 mt-1">
                    Define your partnership terms to attract the right investors
                </p>
            </div>

            {/* Expected Returns */}
            <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-4">Expected Returns</h3>

                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Expected ROI for investors (%) *
                        </label>
                        <input
                            type="number"
                            placeholder="e.g., 18% per annum"
                            value={formData.expectedROI}
                            onChange={(e) => onInputChange('expectedROI', e.target.value)}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            Be realistic - overpromise creates market inefficiencies
                        </p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Profit Sharing Ratio (Investor %)
                        </label>
                        <input
                            type="number"
                            placeholder="e.g., 60% to investors"
                            value={formData.profitSharingRatio}
                            onChange={(e) => onInputChange('profitSharingRatio', e.target.value)}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        />
                    </div>
                </div>
            </div>

            {/* Exit & Liquidity Options */}
            <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-4">Exit & Liquidity Options</h3>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Expected Exit Timeline
                        </label>
                        <select
                            value={formData.expectedExitTimeline}
                            onChange={(e) => onInputChange('expectedExitTimeline', e.target.value)}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        >
                            <option value="">Select exit timeline</option>
                            <option value="2-3-years">2-3 years</option>
                            <option value="3-5-years">3-5 years</option>
                            <option value="5-7-years">5-7 years</option>
                            <option value="7-10-years">7-10 years</option>
                            <option value="flexible">Flexible</option>
                        </select>
                    </div>

                    <label className="flex items-start gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                        <input
                            type="checkbox"
                            checked={formData.investorBuybackOption}
                            onChange={(e) => onInputChange('investorBuybackOption', e.target.checked)}
                            className="mt-1 w-4 h-4 text-[#C69A31] border-gray-300 rounded focus:ring-[#C69A31]"
                        />
                        <div>
                            <div className="text-sm font-semibold text-gray-900">Promoter Buyback Option</div>
                            <div className="text-xs text-gray-500 mt-1">
                                You will buy back investor stake at predetermined terms
                            </div>
                        </div>
                    </label>
                </div>
            </div>

            {/* Investor Decision Rights */}
            <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-2">Investor Decision Rights</h3>
                <p className="text-sm text-gray-500 mb-4">
                    Select areas where investors will have decision-making rights
                </p>

                <div className="space-y-3">
                    {investorRightsOptions.map((option) => (
                        <label
                            key={option.value}
                            className="flex items-start gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
                        >
                            <input
                                type="checkbox"
                                checked={(formData.investorDecisionRights || []).includes(option.value)}
                                onChange={() => toggleInvestorRight(option.value)}
                                className="mt-1 w-4 h-4 text-[#C69A31] border-gray-300 rounded focus:ring-[#C69A31]"
                            />
                            <div className="flex-1">
                                <div className="text-sm font-semibold text-gray-900">{option.label}</div>
                                <div className="text-xs text-gray-500 mt-1">{option.description}</div>
                            </div>
                        </label>
                    ))}
                </div>
            </div>

            {/* Info Banner */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                    💡 <strong>Note:</strong> These terms are indicative. Final legal agreements will be drafted by legal counsel upon investor matching.
                </p>
            </div>
        </div>
    );
};

export default STEP11_PartnershipTerms;