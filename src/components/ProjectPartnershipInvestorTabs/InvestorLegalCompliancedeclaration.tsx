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
            <div className="bg-white rounded-lg p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Legal & Compliance Declarations</h2>
                <p className="text-sm text-gray-500 mb-8">Important legal declarations and consents</p>

                {/* Declarations */}
                <div className="p-6 border border-gray-200 rounded-lg">
                    <div className="space-y-4">
                        <label className="flex items-start gap-3 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={formData.amlCompliance || false}
                                onChange={() => toggleDeclaration('amlCompliance')}
                                className="w-5 h-5 mt-0.5 text-[#D4A953] border-gray-300 rounded focus:ring-[#D4A953]"
                            />
                            <span className="text-sm text-gray-900 group-hover:text-gray-700">
                                I confirm that my funds are from legitimate sources and I comply with AML regulations
                            </span>
                        </label>

                        <label className="flex items-start gap-3 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={formData.legalFunds || false}
                                onChange={() => toggleDeclaration('legalFunds')}
                                className="w-5 h-5 mt-0.5 text-[#D4A953] border-gray-300 rounded focus:ring-[#D4A953]"
                            />
                            <span className="text-sm text-gray-900 group-hover:text-gray-700">
                                I declare that the investment funds are from legal and disclosed sources
                            </span>
                        </label>

                        <label className="flex items-start gap-3 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={formData.backgroundVerification || false}
                                onChange={() => toggleDeclaration('backgroundVerification')}
                                className="w-5 h-5 mt-0.5 text-[#D4A953] border-gray-300 rounded focus:ring-[#D4A953]"
                            />
                            <span className="text-sm text-gray-900 group-hover:text-gray-700">
                                I consent to background verification and due diligence checks
                            </span>
                        </label>

                        <label className="flex items-start gap-3 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={formData.termsAcceptance || false}
                                onChange={() => toggleDeclaration('termsAcceptance')}
                                className="w-5 h-5 mt-0.5 text-[#D4A953] border-gray-300 rounded focus:ring-[#D4A953]"
                            />
                            <span className="text-sm text-gray-900 group-hover:text-gray-700">
                                I accept the platform's Terms of Service and Partnership Agreement
                            </span>
                        </label>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t">
                    <button
                        onClick={onPrevious}
                        className="px-6 py-2.5 text-sm font-medium text-gray-700 hover:text-gray-900"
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