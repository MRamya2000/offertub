import React from 'react';
import { Clock3, TrendingUp, Shell, DollarSign, Shield, Building2 } from 'lucide-react';

interface Step2Data {
    partnershipRole: 'silent' | 'active' | '';
    investmentStructures: string[];
    sectorPreferences: string[];
}

interface Step2Props {
    formData: Step2Data;
    onInputChange: (field: keyof Step2Data, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const Step2_InvestmentStylePreferences: React.FC<Step2Props> = ({ formData, onInputChange, onNext, onPrevious }) => {
    const toggleArray = (field: 'investmentStructures' | 'sectorPreferences', value: string) => {
        const current = formData[field];
        if (current.includes(value)) {
            onInputChange(field, current.filter(item => item !== value));
        } else {
            onInputChange(field, [...current, value]);
        }
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className="">
                <h2 className="text-3xl font-bold text-[#000A35] mb-2">Investment Style & Preferences</h2>
                <p className="text-sm text-gray-500 mb-8">Help us understand your partnership preferences</p>

                {/* Partnership Role */}
                <div className="mb-8 div bg-white  rounded-[16px] border border-[#E5E5E5] p-8 mb-8">
                    <label className="block text-sm font-medium text-[#000A35] mb-4">
                        Partnership Role Preference <span className="text-[#000A35]">*</span>
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                        <div
                            onClick={() => onInputChange('partnershipRole', 'silent')}
                            className={`p-6 rounded-lg border-2 cursor-pointer flex flex-row gap-6 ${formData.partnershipRole === 'silent'
                                ? 'bg-[#FFF9E6] border-[#D4A953]'
                                : 'bg-[#F5F5F5] border-gray-200'
                                }`}
                        >
                            <div className='w-10 h-10  bg-white  rounded-[4px] border border-[#E5E5E5] p-2 mt-2'>
                                <Shield className="w-5 h-5 " color='#C69A31' />
                            </div>


                            <div>
                                <h3 className="text-base font-semibold text-[#000A35] mb-1">Silent Partner</h3>
                                <p className="text-[11px] text-gray-500">Provide capital, minimal operational involvement, regular updates</p>
                                <button className="text-xs text-green-700 bg-[#E8F5E9] border border-[#4CAF504D] font-medium mt-2 p-2 rounded-md ">Typical return: 12-18% p.a.</button>
                            </div>
                        </div>

                        <div
                            onClick={() => onInputChange('partnershipRole', 'active')}
                            className={`p-6 rounded-lg border-2 cursor-pointer flex flex-row gap-6 ${formData.partnershipRole === 'active'
                                ? 'bg-[#FFF9E6] border-[#D4A953]'
                                : 'bg-gray-50 border-gray-200'
                                }`}


                        >
                            <div className='w-10 h-10  bg-white  rounded-[4px] border border-[#E5E5E5] p-2 mt-2'>
                                <Building2 className="w-5 h-5 " color='#C69A31' />
                            </div>
                            <div>
                                <h3 className="text-base font-semibold text-[#000A35] mb-1">Active Partner</h3>
                                <p className="text-[11px] text-gray-500">Strategic involvement, decision-making rights, board participation</p>
                                <button className="text-xs text-[#E65100] font-medium mt-2 bg-[#FFF3E0] border border-[#FF98004D] p-2 rounded-lg">Typical return: 20-30% p.a. + equity</button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Investment Structure */}
                <div className="mb-8 bg-white  rounded-[16px] border border-[#E5E5E5] p-8 ">
                    <label className="block text-sm font-medium text-[#000A35] mb-4">
                        Investment Structure Preference <span className="text-[#000A35]">*</span> (Multi-select)
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { value: 'equity', label: 'Equity Partnership', desc: 'Share ownership, capital appreciation, long-term gains', icon: <Clock3 className="w-4 h-4 " color='#C69A31' /> },
                            { value: 'debt', label: 'Debt Partnership', desc: 'Fixed returns, secured lending, predictable cash flow', icon: <DollarSign className="w-4 h-4 " color='#C69A31' /> },
                            { value: 'hybrid', label: 'Hybrid Model', desc: 'Combination of equity and debt, balanced risk-reward', icon: <TrendingUp className="w-4 h-4 " color='#C69A31' /> },
                            { value: 'revenue', label: 'Revenue Share', desc: 'Share of project sales, performance-linked returns', icon: <Shell className="w-4 h-4 " color='#C69A31' /> },
                        ].map(item => (
                            <div
                                key={item.value}
                                onClick={() => toggleArray('investmentStructures', item.value)}
                                className={`p-5 rounded-lg border-2 cursor-pointer flex flex-row gap-3 ${formData.investmentStructures.includes(item.value)
                                    ? 'bg-[#FFF9E6] border-[#D4A953]'
                                    : 'bg-[#F5F5F5] border-[#E5E5E5]'
                                    }`}
                            >   <div>
                                    <p className='mt-1'>{item.icon}</p>
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-[#000A35] mb-1">{item.label}</h4>
                                    <p className="text-xs text-gray-500">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Sector Preferences */}
                <div className="mb-8 bg-white  rounded-[16px] border border-[#E5E5E5] p-8">
                    <label className="block text-sm font-medium text-[#000A35] mb-4">
                        Sector Preferences <span className="text-[#000A35]">*</span> (Multi-select)
                    </label>
                    <div className="grid grid-cols-3 gap-4">
                        {[
                            'Residential Projects',
                            'Commercial Projects',
                            'Plotted Developments',
                            'Industrial/Warehouse',
                            'Mixed-Use Developments',
                            'Hospitality Projects'
                        ].map(sector => (
                            <div
                                key={sector}
                                onClick={() => toggleArray('sectorPreferences', sector)}
                                className={`p-4 rounded-lg border-2 cursor-pointer text-center ${formData.sectorPreferences.includes(sector)
                                    ? 'bg-[#FFF9E6] border-[#D4A953]'
                                    : 'bg-white border-gray-200'
                                    }`}
                            >
                                <p className="text-sm font-medium text-[#000A35]">{sector}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex items-center justify-between mt-8 pt-6 border-t">
                    <button
                        onClick={onPrevious}
                        className="px-6 py-2.5 text-sm font-medium text-gray-700 hover:text-[#000A35] bg-white rounded-lg"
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

export default Step2_InvestmentStylePreferences;