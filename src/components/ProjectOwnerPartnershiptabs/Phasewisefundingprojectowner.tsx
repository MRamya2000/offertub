import React, { useState } from 'react';

interface Phase {
    id: string;
    name: string;
    fundingRequired: string;
    duration: string;
}

interface Step7Props {
    formData: {
        phases: Phase[];
    };
    onInputChange: (field: string, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const STEP7_PhaseFunding: React.FC<Step7Props> = ({
    formData,
    onInputChange,
    onNext,
    onPrevious,
}) => {
    const defaultPhases: Phase[] = [
        { id: 'phase1', name: 'Phase 1: Land Payment', fundingRequired: '', duration: '' },
        { id: 'phase2', name: 'Phase 2: Approvals', fundingRequired: '', duration: '' },
        { id: 'phase3', name: 'Phase 3: Construction', fundingRequired: '', duration: '' },
        { id: 'phase4', name: 'Phase 4: Marketing', fundingRequired: '', duration: '' },
    ];

    const phases = formData.phases && formData.phases.length > 0 ? formData.phases : defaultPhases;

    const updatePhase = (index: number, field: keyof Phase, value: string) => {
        const updatedPhases = [...phases];
        updatedPhases[index] = { ...updatedPhases[index], [field]: value };
        onInputChange('phases', updatedPhases);
    };

    const addCustomPhase = () => {
        const newPhase: Phase = {
            id: `custom-${Date.now()}`,
            name: `Phase ${phases.length + 1}: Custom Phase`,
            fundingRequired: '',
            duration: ''
        };
        onInputChange('phases', [...phases, newPhase]);
    };

    return (
        <div className="space-y-8">
            {/* <div>
                <h2 className="text-xl font-bold text-[#000A35]">Stage/Phase-wise Funding Requirement</h2>
                <p className="text-sm text-gray-500 mt-1">Break down your funding needs by project stage</p>
            </div> */}

            <div className="space-y-4">
                {phases.map((phase, index) => (
                    <div key={phase.id} className="border border-[#E5E5E5] rounded-lg p-6 bg-white space-y-4">
                        <h3 className="text-base font-semibold text-[#000A35] mb-4">{phase.name}</h3>
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">
                                    Funding Required (₹)
                                </label>
                                <input
                                    type="number"
                                    placeholder="Amount needed for this phase"
                                    value={phase.fundingRequired}
                                    onChange={(e) => updatePhase(index, 'fundingRequired', e.target.value)}
                                    className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31]"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">
                                    Duration (months)
                                </label>
                                <input
                                    type="number"
                                    placeholder="Timeline for this phase"
                                    value={phase.duration}
                                    onChange={(e) => updatePhase(index, 'duration', e.target.value)}
                                    className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31]"
                                />
                            </div>
                        </div>
                    </div>
                ))}

                <button
                    type="button"
                    onClick={addCustomPhase}
                    className="w-full py-3 border-2  border-[#C69A31] rounded-lg text-[#C69A31] font-medium hover:bg-[#FFF9E6] transition"
                >
                    + Add Custom Phase
                </button>
            </div>
        </div>
    );
};

export default STEP7_PhaseFunding;