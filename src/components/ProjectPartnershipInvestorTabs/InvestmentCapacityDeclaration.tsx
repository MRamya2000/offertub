import React from 'react';

interface Step3Data {
    maxLumpSum: string;
    comfortableChequeMin: string;
    comfortableChequeMax: string;
    liquidity: string;
    maxExposureBuilder: string;
    maxExposureProject: string;
    maxExposureCity: string;
}

interface Step3Props {
    formData: Step3Data;
    onInputChange: (field: keyof Step3Data, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const Step3_InvestmentCapacityDeclaration: React.FC<Step3Props> = ({ formData, onInputChange, onNext, onPrevious }) => {
    return (
        <div className="max-w-5xl mx-auto">
            <div className="">
                <h2 className="text-3xl font-bold text-[#000A35] mb-2">Investment Capacity Declaration</h2>
                <p className="text-sm text-gray-500 mb-8">Help us understand your investment capacity</p>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
                    <p className="text-sm text-blue-800">
                        ℹ️ Your capacity information is confidential and used only for appropriate project matching
                    </p>
                </div>

                <div className="space-y-8">
                    <div className='mb-8 bg-white  rounded-[16px] border border-[#E5E5E5] p-8'>
                        <h3 className="text-lg font-semibold text-[#000A35] mb-4">Overall Investment Capacity</h3>
                        
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-[#000A35] mb-2">
                                Maximum Lump Sum Capacity <span className="text-[#000A35]">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="e.g., 50,00,00,000"
                                value={formData.maxLumpSum}
                                onChange={(e) => onInputChange('maxLumpSum', e.target.value)}
                                className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg"
                            />
                            <p className="text-xs text-gray-500 mt-1">Maximum single investment you can commit (₹000's)</p>
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm font-medium text-[#000A35] mb-2">
                                Comfortable Cheque Size Range <span className="text-[#000A35]">*</span>
                            </label>
                            <div className="grid grid-cols-2 gap-4">
                                <select
                                    value={formData.comfortableChequeMin}
                                    onChange={(e) => onInputChange('comfortableChequeMin', e.target.value)}
                                    className="px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg text-[#000A35]"
                                >
                                    <option value="">Minimum</option>
                                    <option value="10L">₹10 Lakhs</option>
                                    <option value="50L">₹50 Lakhs</option>
                                    <option value="1Cr">₹1 Crore</option>
                                </select>
                                <select
                                    value={formData.comfortableChequeMax}
                                    onChange={(e) => onInputChange('comfortableChequeMax', e.target.value)}
                                    className="px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg text-[#000A35]"
                                >
                                    <option value="">Maximum</option>
                                    <option value="5Cr">₹5 Crores</option>
                                    <option value="10Cr">₹10 Crores</option>
                                    <option value="50Cr">₹50 Crores</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className='mb-8 bg-white  rounded-[16px] border border-[#E5E5E5] p-8'>
                        <h3 className="text-lg font-semibold text-[#000A35] mb-4">Liquidity Assessment</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {['Immediate', '1-3 months', '3-6 months', '6+ months'].map(option => (
                                <div
                                    key={option}
                                    onClick={() => onInputChange('liquidity', option)}
                                    className={`p-5 rounded-lg border-2 cursor-pointer ${
                                        formData.liquidity === option
                                            ? 'bg-[#FFF9E6] border-[#D4A953]'
                                            : 'bg-[#F5F5F5] border-[#E5E5E5]'
                                    }`}
                                >
                                    <h4 className="text-sm font-semibold text-[#000A35]">{option}</h4>
                                    <p className="text-xs text-gray-500 mt-1">
                                        {option === 'Immediate' && 'Funds readily available'}
                                        {option === '1-3 months' && 'Minor liquidation needed'}
                                        {option === '3-6 months' && 'Significant liquidation'}
                                        {option === '6+ months' && 'Dependent on asset sell/refinancing'}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className='mb-8 bg-white  rounded-[16px] border border-[#E5E5E5] p-8'>
                        <h3 className="text-lg font-semibold text-[#000A35] mb-4">Risk Exposure Limits</h3>
                        
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">
                                    Maximum Exposure Per Builder/Developer
                                </label>
                                <input
                                    type="text"
                                    placeholder="e.g., 10,00,00,000"
                                    value={formData.maxExposureBuilder}
                                    onChange={(e) => onInputChange('maxExposureBuilder', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg"
                                />
                                <p className="text-xs text-gray-500 mt-1">Maximum you'll invest with a single developer</p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">
                                    Maximum Exposure Per Project
                                </label>
                                <input
                                    type="text"
                                    placeholder="e.g., 10,00,00,000"
                                    value={formData.maxExposureProject}
                                    onChange={(e) => onInputChange('maxExposureProject', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg"
                                />
                                <p className="text-xs text-gray-500 mt-1">Maximum bet on any single project</p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">
                                    Maximum Exposure Per City
                                </label>
                                <input
                                    type="text"
                                    placeholder="e.g., 30,00,00,000"
                                    value={formData.maxExposureCity}
                                    onChange={(e) => onInputChange('maxExposureCity', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg"
                                />
                                <p className="text-xs text-gray-500 mt-1">Maximum concentration in one geographic area</p>
                            </div>
                        </div>
                    </div>
                </div>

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

export default Step3_InvestmentCapacityDeclaration;