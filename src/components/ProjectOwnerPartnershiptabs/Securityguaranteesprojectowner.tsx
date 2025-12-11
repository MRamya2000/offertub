import React from 'react';

interface Step8Props {
    formData: {
        primarySecurityOffered: string[];
    };
    onInputChange: (field: string, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const STEP8_SecurityGuarantees: React.FC<Step8Props> = ({
    formData,
    onInputChange,
    onNext,
    onPrevious,
}) => {
    const securityOptions = [
        {
            value: 'land-mortgage',
            label: 'Land/Property Mortgage',
            description: 'Registered charge on property'
        },
        {
            value: 'charge-receivables',
            label: 'Charge on Receivables',
            description: 'First claim on customer payments'
        },
        {
            value: 'spv-shares',
            label: 'Pledge of SPV Shares',
            description: 'Shareholding as collateral'
        },
        {
            value: 'personal-guarantee',
            label: 'Personal Guarantee',
            description: 'Promoter guarantee'
        },
        {
            value: 'corporate-guarantee',
            label: 'Corporate Guarantee',
            description: 'Group company guarantee'
        },
        {
            value: 'bank-guarantee',
            label: 'Bank Guarantee',
            description: 'Bank-backed security'
        },
    ];

    const toggleSecurity = (value: string) => {
        const currentArray = formData.primarySecurityOffered || [];
        if (currentArray.includes(value)) {
            onInputChange('primarySecurityOffered', currentArray.filter(item => item !== value));
        } else {
            onInputChange('primarySecurityOffered', [...currentArray, value]);
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-xl font-bold text-gray-900">Security & Guarantees</h2>
                <p className="text-sm text-gray-500 mt-1">Strong security increases investor confidence</p>
            </div>

            {/* Info Banner */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start gap-3">
                <span className="text-yellow-600 text-xl">🛡️</span>
                <p className="text-sm text-yellow-800">
                    Strong security increases investor confidence and helps secure better terms
                </p>
            </div>

            {/* Primary Security Offered */}
            <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-4">Primary Security Offered</h3>

                <div className="space-y-3">
                    {securityOptions.map((option) => (
                        <label
                            key={option.value}
                            className={`flex items-start gap-3 p-4 border-2 rounded-lg cursor-pointer transition ${
                                (formData.primarySecurityOffered || []).includes(option.value)
                                    ? 'border-[#C69A31] bg-[#FFF9E6]'
                                    : 'border-gray-200 hover:border-gray-300'
                            }`}
                        >
                            <input
                                type="checkbox"
                                checked={(formData.primarySecurityOffered || []).includes(option.value)}
                                onChange={() => toggleSecurity(option.value)}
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
        </div>
    );
};

export default STEP8_SecurityGuarantees;