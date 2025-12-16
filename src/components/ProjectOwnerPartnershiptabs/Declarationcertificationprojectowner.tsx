import React from 'react';
import { CircleAlert } from 'lucide-react'; 

interface Step12Props {
    formData: {
        declarations: {
            informationAccuracy: boolean;
            noPendingLitigation: boolean;
            reraCompliance: boolean;
            financialTransparency: boolean;
            investorProtection: boolean;
            platformTerms: boolean;
        };
    };
    onInputChange: (field: string, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const STEP12_Declarations: React.FC<Step12Props> = ({
    formData,
    onInputChange,
    // onNext,
    // onPrevious,
}) => {
    const declarations = formData.declarations || {
        informationAccuracy: false,
        noPendingLitigation: false,
        reraCompliance: false,
        financialTransparency: false,
        investorProtection: false,
        platformTerms: false,
    };

    const handleDeclarationChange = (field: string, value: boolean) => {
        onInputChange('declarations', {
            ...declarations,
            [field]: value,
        });
    };

    const declarationItems = [
        {
            field: 'informationAccuracy',
            label: 'Information Accuracy',
            description: 'I hereby declare that all information provided in this application is true, accurate, and complete to the best of my knowledge.'
        },
        {
            field: 'noPendingLitigation',
            label: 'No Pending Litigation',
            description: 'There is no pending or ongoing litigation against the project, land, or promoters that would materially affect the project.'
        },
        {
            field: 'reraCompliance',
            label: 'RERA Compliance',
            description: 'The project will be registered with RERA before launching sales, and all RERA norms will be strictly followed.'
        },
        {
            field: 'financialTransparency',
            label: 'Financial Transparency',
            description: 'I commit to maintaining complete financial transparency with investors, including regular reporting and audits.'
        },
        {
            field: 'investorProtection',
            label: 'Investor Protection',
            description: 'Investor funds will be held in escrow/separate account and used exclusively for this project as per agreed milestones.'
        },
        {
            field: 'platformTerms',
            label: 'Platform Terms & Conditions',
            description: 'I have read and agree to the platform\'s Terms of Service, Privacy Policy, and all applicable terms and conditions.'
        },
    ];

    const allDeclarationsChecked = Object.values(declarations).every(value => value === true);

    return (
        <div className="space-y-8">
            {/* Header */}
            {/* <div>
                <h2 className="text-xl font-bold text-[#000A35]">Declarations & Certifications</h2>
                <p className="text-sm text-gray-500 mt-1">
                    Please read and confirm the following declarations
                </p>
            </div> */}

            {/* Important Legal Declaration Banner */}
            <div className="bg-[#FFF3E0] border border-[#FF980066] rounded-lg p-4 flex items-start gap-3">
               <CircleAlert className="text-[#FF9800]  w-5 h-5 " />    
                <div>
                    <div className="text-sm font-semibold text-[#000A35] mb-2">Important Legal Declaration</div>
                    <div className="text-xs text-[#656565] space-y-1">
                        <p>By submitting this application, you acknowledge that:</p>
                        <ul className="list-disc ml-4 space-y-1">
                            <li>False information may lead to legal action and blacklisting</li>
                            <li>All documents will be verified by our legal team</li>
                            <li>You grant permission for background verification</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Mandatory Declarations */}
            <div className="border border-[#E5E5E5] rounded-lg p-6 bg-white">
                <h3 className="text-base font-semibold text-[#000A35] mb-4">Mandatory Declarations</h3>

                <div className="space-y-4">
                    {declarationItems.map((item) => {
                        const isSelected = declarations[item.field as keyof typeof declarations];

                        return (
                            <label
                                key={item.field}
                                className="flex items-start gap-3 p-4 border border-[#E5E5E5] rounded-lg cursor-pointer hover:bg-[#F5F5F5] transition"
                            >
                                {/* Custom Checkbox */}
                                <div
                                    onClick={() => handleDeclarationChange(item.field, !isSelected)}
                                    className={`w-5 h-5 mt-1 flex items-center justify-center border rounded 
                        ${isSelected
                                            ? 'bg-[#5E5E5E] border-[#5E5E5E]'
                                            : 'bg-white border-gray-300'
                                        }`}
                                ></div>

                                <div className="flex-1">
                                    <div className="text-sm font-semibold text-[#000A35] mb-1">{item.label}</div>
                                    <div className="text-xs text-gray-600">{item.description}</div>
                                </div>
                            </label>
                        );
                    })}
                </div>

            </div>

            {/* Warning Banner */}
            {!allDeclarationsChecked && (
                <div className="bg-[#FFF3E0] border border-[#FF980066] rounded-lg p-4 flex items-center gap-3">
                    <CircleAlert className="text-[#FF9800]  w-5 h-5 " /> 
                    <p className="text-sm text-[#000A35]">
                        All declarations must be accepted to proceed
                    </p>
                </div>
            )}

            {/* Success Banner */}
            {allDeclarationsChecked && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
                    <span className="text-green-600 text-xl">✓</span>
                    <p className="text-sm text-green-800 font-medium">
                        All declarations accepted. You may proceed to submit your application.
                    </p>
                </div>
            )}
        </div>
    );
};

export default STEP12_Declarations;