import React from 'react';
import { Shield } from 'lucide-react';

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
    // onNext,
    // onPrevious,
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
            {/* <div>
                <h2 className="text-xl font-bold text-[#000A35]">Security & Guarantees</h2>
                <p className="text-sm text-gray-500 mt-1">Strong security increases investor confidence</p>
            </div> */}

            {/* Info Banner */}
            <div className="bg-[#FFF9E6] border border-[#E8C46866] rounded-lg p-4 flex items-start gap-3">
                <Shield className="text-yellow-600 w-5 h-5 " />
                <p className="text-sm text-[#000A35]">
                    Strong security increases investor confidence and helps secure better terms
                </p>
            </div>

            {/* Primary Security Offered */}
            <div className="border border-[#E5E5E5] rounded-lg p-6 bg-white">
                <h3 className="text-base font-semibold text-[#000A35] mb-4">Primary Security Offered</h3>

                <div className="space-y-3">
                    {securityOptions.map((option) => {
                        const isSelected = (formData.primarySecurityOffered || []).includes(option.value);

                        return (
                            <label
                                key={option.value}
                                className={`flex items-start gap-3 p-4 border-2 rounded-lg cursor-pointer transition 
                    `}
                            >
                                {/* Custom Checkbox */}
                                <div
                                    onClick={() => toggleSecurity(option.value)}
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
        </div>
    );
};

export default STEP8_SecurityGuarantees;