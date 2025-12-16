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
    // onNext,
    // onPrevious,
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
            {/* <div>
                <h2 className="text-xl font-bold text-[#000A35]">Partnership Terms</h2>
                <p className="text-sm text-gray-500 mt-1">
                    Define your partnership terms to attract the right investors
                </p>
            </div> */}

            {/* Expected Returns */}
            <div className="border border-[#E5E5E5] rounded-lg p-6 bg-white">
                <h3 className="text-base font-semibold text-[#000A35] mb-4">Expected Returns</h3>

                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Expected ROI for investors (%) *
                        </label>
                        <input
                            type="number"
                            placeholder="e.g., 18% per annum"
                            value={formData.expectedROI}
                            onChange={(e) => onInputChange('expectedROI', e.target.value)}
                            className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            Be realistic - overpromise creates market inefficiencies
                        </p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Profit Sharing Ratio (Investor %)
                        </label>
                        <input
                            type="number"
                            placeholder="e.g., 60% to investors"
                            value={formData.profitSharingRatio}
                            onChange={(e) => onInputChange('profitSharingRatio', e.target.value)}
                            className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        />
                    </div>
                </div>
            </div>

            {/* Exit & Liquidity Options */}
            <div className="border border-[#E5E5E5] rounded-lg p-6 bg-white">
                <h3 className="text-base font-semibold text-[#000A35] mb-4">Exit & Liquidity Options</h3>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Expected Exit Timeline
                        </label>
                        <select
                            value={formData.expectedExitTimeline}
                            onChange={(e) => onInputChange('expectedExitTimeline', e.target.value)}
                            className="w-full px-4 py-3 bg-[#F5F5F5] text-[#000A35] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        >
                            <option value="">Select exit timeline</option>
                            <option value="2-3-years">2-3 years</option>
                            <option value="3-5-years">3-5 years</option>
                            <option value="5-7-years">5-7 years</option>
                            <option value="7-10-years">7-10 years</option>
                            <option value="flexible">Flexible</option>
                        </select>
                    </div>

                    <label className="flex items-start gap-3 p-4 border border-[#E5E5E5] rounded-lg cursor-pointer hover:bg-[#F5F5F5] transition">
                        {/* Custom Checkbox */}
                        <div
                            onClick={() => onInputChange('investorBuybackOption', !formData.investorBuybackOption)}
                            className={`w-5 h-5 mt-1 flex items-center justify-center border rounded 
            ${formData.investorBuybackOption
                                    ? 'bg-[#5E5E5E] border-[#5E5E5E]'
                                    : 'bg-white border-gray-300'
                                }`}
                        ></div>

                        <div>
                            <div className="text-sm font-semibold text-[#000A35]">Promoter Buyback Option</div>
                            <div className="text-xs text-gray-500 mt-1">
                                You will buy back investor stake at predetermined terms
                            </div>
                        </div>
                    </label>

                </div>
            </div>

            {/* Investor Decision Rights */}
            <div className="border border-[#E5E5E5] rounded-lg p-6 bg-white">
                <h3 className="text-base font-semibold text-[#000A35] mb-2">Investor Decision Rights</h3>
                <p className="text-sm text-gray-500 mb-4">
                    Select areas where investors will have decision-making rights
                </p>

                <div className="space-y-3">
                    {investorRightsOptions.map((option) => {
                        const isSelected = (formData.investorDecisionRights || []).includes(option.value);

                        return (
                            <label
                                key={option.value}
                                className="flex items-start gap-3 p-4 border border-[#E5E5E5] rounded-lg cursor-pointer hover:bg-[#F5F5F5] transition"
                            >
                                {/* Custom Checkbox */}
                                <div
                                    onClick={() => toggleInvestorRight(option.value)}
                                    className={`w-5 h-5 mt-1 flex items-center justify-center border rounded 
                        ${isSelected
                                            ? 'bg-[#5E5E5E] border-[#5E5E5E]'
                                            : 'bg-white border-gray-300'
                                        }`}
                                ></div>

                                <div className="flex-1">
                                    <div className="text-sm font-semibold text-[#000A35]">{option.label}</div>
                                    <div className="text-xs text-gray-500 mt-1">{option.description}</div>
                                </div>
                            </label>
                        );
                    })}
                </div>

            </div>

            {/* Info Banner */}
            <div className="bg-blue-50 border border-blue-200 border-l-[#1976D2] border-l-4 rounded-lg p-4">
                <p className="text-sm text-[#000A35]">
                     <strong>Note:</strong> These terms are indicative. Final legal agreements will be drafted by legal counsel upon investor matching.
                </p>
            </div>
        </div>
    );
};

export default STEP11_PartnershipTerms;