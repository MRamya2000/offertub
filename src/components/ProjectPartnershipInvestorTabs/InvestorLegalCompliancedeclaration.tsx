import React from 'react';

interface Step8Props {
    formData: any;
    onInputChange: (field: any, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const Step8_LegalComplianceDeclarations: React.FC<Step8Props> = ({ formData, onInputChange, onNext, onPrevious }) => {
    const toggleDeclaration = (field: string) => {
        onInputChange(field, !formData[field]);
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className=" p-8">
                <h2 className="text-3xl font-bold text-[#000A35] mb-2">Legal & Compliance Declarations</h2>
                <p className="text-sm text-gray-500 mb-8">Important legal declarations and consents</p>

                {/* Declarations */}
                <div className="p-6 border border-gray-200 rounded-lg">
                    <div className="space-y-4">

                        {[
                            {
                                key: 'amlCompliance',
                                label: 'I confirm that my funds are from legitimate sources and I comply with AML regulations'
                            },
                            {
                                key: 'legalFunds',
                                label: 'I declare that the investment funds are from legal and disclosed sources'
                            },
                            {
                                key: 'backgroundVerification',
                                label: 'I consent to background verification and due diligence checks'
                            },
                            {
                                key: 'termsAcceptance',
                                label: 'I accept the platform\'s Terms of Service and Partnership Agreement'
                            }
                        ].map(({ key, label }) => {
                            const isChecked = formData[key];

                            return (
                                <label key={key} className="flex items-start gap-3 cursor-pointer group">

                                    {/* Custom Checkbox */}
                                    <div
                                        onClick={() => toggleDeclaration(key)}
                                        className={`w-5 h-5 mt-0.5 flex items-center justify-center border rounded transition-all
                            ${isChecked
                                                ? 'bg-[#5E5E5E]'
                                                : 'bg-white border-gray-300'
                                            }`}
                                    >
                                        
                                    </div>

                                    {/* Label text */}
                                    <span className="text-sm text-[#000A35] group-hover:text-[#000A35]">
                                        {label}
                                    </span>
                                </label>
                            );
                        })}
                    </div>
                </div>


                {/* Navigation */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t">
                    <button
                        onClick={onPrevious}
                        className="px-6 py-2.5 text-sm font-medium text-[#000A35] hover:text-[#000A35] bg-white rounded-lg"
                    >
                        ← Previous
                    </button>
                    <span className="text-sm text-gray-400">Last saved: Just now</span>
                    <button
                        onClick={onNext}
                        className="px-8 py-2.5 text-sm font-semibold text-white bg-[#D4A953] rounded-lg hover:bg-[#C69A31]"
                    >
                        Save & Continue
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Step8_LegalComplianceDeclarations;