import React from 'react';

interface Step4Props {
    formData: {
        reraStatus: string;
        reraNumber: string;
        buildingApprovalAuthority: string;
        buildingApprovalNumber: string;
        landUseClassification: string;
        nocStatuses: string[];
    };
    onInputChange: (field: string, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const STEP4_Approvals: React.FC<Step4Props> = ({
    formData,
    onInputChange,
    // onNext,
    // onPrevious,
}) => {
    const reraStatuses = [
        { value: 'registered', label: 'Registered' },
        { value: 'submitted', label: 'Submitted' },
        { value: 'not-applied', label: 'Not Applied' },
    ];

    const landUseOptions = [
        { value: 'residential', label: 'Residential' },
        { value: 'commercial', label: 'Commercial' },
        { value: 'mixed', label: 'Mixed Use' },
        { value: 'industrial', label: 'Industrial' },
    ];

    const nocOptions = [
        { value: 'fire', label: 'Fire NOC', col: 1 },
        { value: 'electricity', label: 'Electricity NOC', col: 2 },
        { value: 'water', label: 'Water NOC', col: 1 },
        { value: 'sewage', label: 'Sewage NOC', col: 2 },
        { value: 'environment', label: 'Environment NOC', col: 1 },
        { value: 'airport', label: 'Airport NOC', col: 2 },
        { value: 'railway', label: 'Railway NOC', col: 1 },
        { value: 'road-widening', label: 'Road Widening NOC', col: 2 },
        { value: 'tree-cutting', label: 'Tree Cutting NOC', col: 1 },
    ];

    const toggleNOC = (value: string) => {
        const currentArray = formData.nocStatuses || [];
        if (currentArray.includes(value)) {
            onInputChange('nocStatuses', currentArray.filter(item => item !== value));
        } else {
            onInputChange('nocStatuses', [...currentArray, value]);
        }
    };

    return (
        <div className="space-y-8">
            {/* RERA Status */}
            <div className="border border-[#E5E5E5] rounded-lg p-6 bg-white">
                <h3 className="text-base font-semibold text-[#000A35] mb-4">RERA Status</h3>

                <div className="space-y-4">
                    {reraStatuses.map((status) => (
                        <label
                            key={status.value}
                            className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition ${formData.reraStatus === status.value
                                    ? 'border-[] bg-[#FFF9E6]'
                                    : 'border-[#E5E5E5] hover:border-gray-300'
                                }`}
                        >
                            <input
                                type="radio"
                                name="reraStatus"
                                value={status.value}
                                checked={formData.reraStatus === status.value}
                                onChange={(e) => onInputChange('reraStatus', e.target.value)}
                                className="w-4 h-4 text-[#C69A31] border-gray-300 "
                            />
                            <span className="text-sm font-medium text-[#000A35]">{status.label}</span>
                        </label>
                    ))}

                    {formData.reraStatus === 'registered' && (
                        <div className="mt-4">
                            <label className="block text-sm font-medium text-[#000A35] mb-2">
                                RERA Number
                            </label>
                            <input
                                type="text"
                                placeholder="Enter RERA number"
                                value={formData.reraNumber}
                                onChange={(e) => onInputChange('reraNumber', e.target.value)}
                                className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                            />
                        </div>
                    )}
                </div>
            </div>

            {/* Building Approval */}
            <div className="border border-[#E5E5E5] rounded-lg p-6 bg-white">
                <h3 className="text-base font-semibold text-[#000A35] mb-4">Building Approval</h3>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Approval Authority
                        </label>
                        <input
                            type="text"
                            placeholder="Enter approval authority"
                            value={formData.buildingApprovalAuthority}
                            onChange={(e) => onInputChange('buildingApprovalAuthority', e.target.value)}
                            className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Building Approval Number
                        </label>
                        <input
                            type="text"
                            placeholder="Enter building approval number"
                            value={formData.buildingApprovalNumber}
                            onChange={(e) => onInputChange('buildingApprovalNumber', e.target.value)}
                            className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Land Use Classification
                        </label>
                        <select
                            value={formData.landUseClassification}
                            onChange={(e) => onInputChange('landUseClassification', e.target.value)}
                            className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31] focus:border-transparent"
                        >
                            <option value="">Select classification</option>
                            {landUseOptions.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* NOCs */}
            <div className="border border-[#E5E5E5] rounded-lg p-6 bg-white">
                <h3 className="text-base font-semibold text-[#000A35] mb-4">NOCs</h3>

                <div className="grid grid-cols-2 gap-4">
                    {nocOptions.map((noc) => {
                        const isSelected = (formData.nocStatuses || []).includes(noc.value);

                        return (
                            <label
                                key={noc.value}
                                className="flex items-center gap-3 p-3 bg-[#F5F5F5] rounded-lg border border-[#E5E5E5] cursor-pointer hover:bg-gray-100 transition-colors"
                            >
                                {/* Custom Checkbox */}
                                <div
                                    onClick={() => toggleNOC(noc.value)}
                                    className={`w-5 h-5 flex items-center justify-center border rounded 
                        ${isSelected
                                            ? 'bg-[#5E5E5E] border-[#5E5E5E]'
                                            : 'bg-white border-gray-300'
                                        }`}
                                ></div>

                                <span className="text-sm text-[#000A35]">{noc.label}</span>
                            </label>
                        );
                    })}
                </div>

            </div>
        </div>
    );
};

export default STEP4_Approvals;