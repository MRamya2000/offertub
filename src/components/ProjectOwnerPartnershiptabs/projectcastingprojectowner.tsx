import React from 'react';

interface Step5Props {
    formData: {
        landCost: string;
        approvalLicensingCosts: string;
        constructionCosts: string;
        infrastructureUtilities: string;
        marketingSales: string;
        administrativeOverheads: string;
        contingencyReserve: string;
        ownFundsInvested: string;
        bankFinancialInstitution: string;
        existingInvestors: string;
        customerAdvances: string;
    };
    onInputChange: (field: string, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const STEP5_ProjectCosting: React.FC<Step5Props> = ({
    formData,
    onInputChange,
    // onNext,
    // onPrevious,
}) => {
    const calculateTotalProjectCost = () => {
        const costs = [
            parseFloat(formData.landCost) || 0,
            parseFloat(formData.approvalLicensingCosts) || 0,
            parseFloat(formData.constructionCosts) || 0,
            parseFloat(formData.infrastructureUtilities) || 0,
            parseFloat(formData.marketingSales) || 0,
            parseFloat(formData.administrativeOverheads) || 0,
            parseFloat(formData.contingencyReserve) || 0,
        ];
        return costs.reduce((sum, cost) => sum + cost, 0);
    };

    const calculateFundsInvested = () => {
        const funds = [
            parseFloat(formData.ownFundsInvested) || 0,
            parseFloat(formData.bankFinancialInstitution) || 0,
            parseFloat(formData.existingInvestors) || 0,
            parseFloat(formData.customerAdvances) || 0,
        ];
        return funds.reduce((sum, fund) => sum + fund, 0);
    };

    const calculateFundingGap = () => {
        return calculateTotalProjectCost() - calculateFundsInvested();
    };

    const costFields = [
        { field: 'landCost', label: '1. Land Cost (₹)', placeholder: 'Total land acquisition cost' },
        { field: 'approvalLicensingCosts', label: '2. Approval & Licensing Costs (₹)', placeholder: 'Architect, consultant, RERA fees' },
        { field: 'constructionCosts', label: '3. Construction Costs (₹) *', placeholder: 'Civil, electrical, plumbing, finishing' },
        { field: 'infrastructureUtilities', label: '4. Infrastructure & Utilities (₹)', placeholder: 'Roads, water, sewage, landscaping' },
        { field: 'marketingSales', label: '5. Marketing & Sales (₹)', placeholder: 'Advertising, commission, materials' },
        { field: 'administrativeOverheads', label: '6. Administrative & Overheads (₹)', placeholder: 'Project management, office, legal' },
        { field: 'contingencyReserve', label: '7. Contingency Reserve (₹)', placeholder: 'Recommended: 5-10% of total cost' },
    ];

    const fundingFields = [
        { field: 'ownFundsInvested', label: 'Own Funds Invested (₹)', placeholder: 'Your capital invested' },
        { field: 'bankFinancialInstitution', label: 'Bank/Financial Institution (₹)', placeholder: 'Disbursed loan amount' },
        { field: 'existingInvestors', label: 'Existing Investors (₹)', placeholder: 'Other investor contributions' },
        { field: 'customerAdvances', label: 'Customer Advances (₹)', placeholder: 'Pre-bookings received' },
    ];

    return (
        <div className="space-y-8">
            {/* Header */}
            {/* <div>
                <h2 className="text-xl font-bold text-[#000A35]">Project Costing</h2>
                <p className="text-sm text-gray-500 mt-1">
                    Provide realistic cost estimates - investors review these carefully
                </p>
            </div> */}

            {/* Detailed Project Cost Breakdown */}
            <div className="border border-gray-200 rounded-lg p-6 bg-white">
                <h3 className="text-base font-semibold text-[#000A35] mb-4">
                    Detailed Project Cost Breakdown
                </h3>

                <div className="space-y-4">
                    {costFields.map((item) => (
                        <div key={item.field}>
                            <label className="block text-sm font-medium text-[#000A35] mb-2">
                                {item.label}
                            </label>
                            <input
                                type="number"
                                placeholder={item.placeholder}
                                value={formData[item.field as keyof typeof formData]}
                                onChange={(e) => onInputChange(item.field, e.target.value)}
                                className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                            />
                        </div>
                    ))}
                </div>

                {/* Total Project Cost */}
                <div className="mt-6 bg-[#FFF9E6]  rounded-lg p-4 flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#000A35]">Total Project Cost</span>
                    <span className="text-lg font-bold text-[#C69A31]">
                        ₹{calculateTotalProjectCost().toLocaleString('en-IN')}
                    </span>
                </div>
            </div>

            {/* Funds Already Invested */}
            <div className="border border-gray-200 rounded-lg p-6 bg-white">
                <h3 className="text-base font-semibold text-[#000A35] mb-4">
                    Funds Already Invested
                </h3>

                <div className="grid grid-cols-2 gap-6">
                    {fundingFields.map((item) => (
                        <div key={item.field}>
                            <label className="block text-sm font-medium text-[#000A35] mb-2">
                                {item.label}
                            </label>
                            <input
                                type="number"
                                placeholder={item.placeholder}
                                value={formData[item.field as keyof typeof formData]}
                                onChange={(e) => onInputChange(item.field, e.target.value)}
                                className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                            />
                        </div>
                    ))}
                </div>

                {/* Funding Gap Analysis */}
                <div className="mt-6  bg-[#FFF9E6] border border-[#E8C46866] rounded-lg p-4 ">
                    <h4 className="text-sm font-semibold text-[#000A35] mb-3">Funding Gap Analysis</h4>
                    <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                            <div className="text-xs text-gray-600 mb-1">Total Project Cost</div>
                            <div className="text-base font-bold text-[#000A35]">
                                ₹{calculateTotalProjectCost().toLocaleString('en-IN')}
                            </div>
                        </div>
                        <div>
                            <div className="text-xs text-gray-600 mb-1">Funds Invested</div>
                            <div className="text-base font-bold text-[#000A35]">
                                ₹{calculateFundsInvested().toLocaleString('en-IN')}
                            </div>
                        </div>
                        <div>
                            <div className="text-xs text-gray-600 mb-1">Funding Gap</div>
                            <div className="text-base font-bold text-[#C69A31]">
                                ₹{calculateFundingGap().toLocaleString('en-IN')}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default STEP5_ProjectCosting;