import React from 'react';
import { Shield, Shell, TrendingUp } from 'lucide-react';

interface Step6Props {
    formData: any;
    onInputChange: (field: any, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const Step6_ExperienceBackground: React.FC<Step6Props> = ({ formData, onInputChange, onNext, onPrevious }) => {
    const toggleArrayValue = (field: string, value: string) => {
        const currentArray = formData[field] || [];
        if (currentArray.includes(value)) {
            onInputChange(field, currentArray.filter((item: string) => item !== value));
        } else {
            onInputChange(field, [...currentArray, value]);
        }
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className=" p-8">
                <h2 className="text-3xl font-bold text-[#000A35] mb-2">Experience & Background</h2>
                <p className="text-sm text-gray-500 mb-8">Tell us about your investment experience</p>

                {/* Real Estate Experience */}
                <div className="mb-8 p-6 bg-white border border-[#E5E5E5] rounded-lg">
                    <h3 className="text-base font-semibold text-[#000A35] mb-6">Real Estate Experience</h3>

                    <div className="grid grid-cols-2 gap-6 mb-6">
                        <div>
                            <label className="block text-sm font-medium text-[#000A35] mb-2">
                                Past Projects Backed <span className="text-[#000A35]">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="Number of projects funded/partnered"
                                value={formData.pastProjectsBacked || ''}
                                onChange={(e) => onInputChange('pastProjectsBacked', e.target.value)}
                                className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                            />
                            <p className="text-xs text-gray-500 mt-1">Enter 0 if this is your first project partnership</p>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-[#000A35] mb-2">
                                Total Real Estate Deals <span className="text-[#000A35]">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="Including purchases, sales, investments"
                                value={formData.totalRealEstateDeals || ''}
                                onChange={(e) => onInputChange('totalRealEstateDeals', e.target.value)}
                                className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                            />
                        </div>
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-[#000A35] mb-3">
                            Project Types Experience (Multi-select)
                        </label>

                        <div className="grid grid-cols-2 gap-3">
                            {[
                                'Residential (Apartments)',
                                'Residential (Villas/Plots)',
                                'Commercial Office',
                                'Commercial Retail',
                                'Industrial/Warehouse',
                                'Hospitality',
                                'Mixed-Use',
                                'Never invested (First-time)'
                            ].map((type) => {
                                const isSelected = (formData.projectTypesExperience || []).includes(type);

                                return (
                                    <label
                                        key={type}
                                        className="flex items-center gap-3 p-3 bg-[#F5F5F5] rounded-lg border border-[#E5E5E5] cursor-pointer hover:bg-gray-100 transition-colors"
                                    >
                                        {/* Custom Checkbox */}
                                        <div
                                            onClick={() => toggleArrayValue('projectTypesExperience', type)}
                                            className={`w-5 h-5 flex items-center justify-center border rounded 
                            ${isSelected
                                                    ? 'bg-[#5E5E5E] '
                                                    : 'bg-white border-gray-300'
                                                }`}
                                        >

                                        </div>

                                        <span className="text-sm text-[#000A35]">{type}</span>
                                    </label>
                                );
                            })}
                        </div>
                    </div>

                </div>

                {/* Professional Background */}
                <div className="mb-8 p-6 bg-white border border-[#E5E5E5] rounded-lg">
                    <h3 className="text-base font-semibold text-[#000A35] mb-6">Professional Background</h3>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Primary Occupation/Background <span className="text-[#000A35]">*</span>
                        </label>
                        <select
                            value={formData.primaryOccupation || ''}
                            onChange={(e) => onInputChange('primaryOccupation', e.target.value)}
                            className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953] text-[#000A35]"
                        >
                            <option value="">Select your occupation</option>
                            <option value="entrepreneur">Entrepreneur/Business Owner</option>
                            <option value="corporate">Corporate Executive</option>
                            <option value="professional">Professional (Doctor, Lawyer, CA)</option>
                            <option value="real-estate">Real Estate Professional</option>
                            <option value="finance">Finance/Investment Professional</option>
                            <option value="retired">Retired</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-3">
                            Relevant Industry Experience (Multi-select)
                        </label>
                        <p className="text-xs text-gray-500 mb-3">Select industries that give you an edge in real estate partnerships</p>
                        <div className="grid grid-cols-2 gap-3">
                            {[
                                'Construction/Engineering',
                                'Finance/Banking',
                                'Legal/Regulatory',
                                'Sales/Marketing',
                                'Project Management',
                                'Architecture/Design',
                                'No specific industry experience'
                            ].map((industry) => {
                                const isSelected = (formData.relevantIndustryExperience || []).includes(industry);

                                return (
                                    <label
                                        key={industry}
                                        className="flex items-center gap-3 p-3 bg-[#F5F5F5] rounded-lg border border-[#E5E5E5] cursor-pointer hover:bg-gray-100 transition-colors"
                                    >
                                        {/* Custom Checkbox */}
                                        <div
                                            onClick={() => toggleArrayValue('relevantIndustryExperience', industry)}
                                            className={`w-5 h-5 flex items-center justify-center border rounded 
                        ${isSelected
                                                    ? 'bg-[#5E5E5E] '
                                                    : 'bg-white border-gray-300'
                                                }`}
                                        >

                                        </div>

                                        <span className="text-sm text-[#000A35]">{industry}</span>
                                    </label>
                                );
                            })}
                        </div>

                    </div>
                </div>


                {/* Investment Philosophy */}
                <div className="mb-8 p-6 border border-[#E5E5E5] rounded-lg bg-white">
                    <h3 className="text-base font-semibold text-[#000A35] mb-6">
                        Investment Philosophy
                    </h3>

                    <div className="space-y-4">
                        {/* Conservative */}
                        <div className="p-4 rounded-lg border-2 bg-white border-[#E5E5E5] hover:border-gray-300 transition-all">
                            <div className="flex items-start gap-3">

                                {/* Icon Box */}
                                <div className="p-2 rounded-md bg-green-100">
                                    <Shield className="w-4 h-4 text-green-700" />
                                </div>

                                <div className="flex-1">
                                    <h4 className="text-sm font-semibold text-[#000A35] mb-1">
                                        Conservative
                                    </h4>
                                    <p className="text-xs text-gray-500">
                                        Prefer secured investments, lower but stable returns, proven developers
                                    </p>
                                    <span className="inline-block mt-2 px-3 py-1 text-xs font-medium text-green-800 bg-green-100 rounded">
                                        Typical expectation: 12–15% p.a.
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Moderate */}
                        <div className="p-4 rounded-lg border-2 bg-white border-[#E5E5E5] hover:border-gray-300 transition-all">
                            <div className="flex items-start gap-3">

                                {/* Icon */}
                                <div className="p-2 rounded-md bg-orange-100">
                                    <Shell className="w-4 h-4 text-orange-700" />
                                </div>

                                <div className="flex-1">
                                    <h4 className="text-sm font-semibold text-[#000A35] mb-1">
                                        Moderate
                                    </h4>
                                    <p className="text-xs text-gray-500">
                                        Balanced of security and growth, calculated risks, diversified approach
                                    </p>
                                    <span className="inline-block mt-2 px-3 py-1 text-xs font-medium text-orange-800 bg-orange-100 rounded">
                                        Typical expectation: 18–20% p.a.
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Aggressive */}
                        <div className="p-4 rounded-lg border-2 bg-white border-[#E5E5E5] hover:border-gray-300 transition-all">
                            <div className="flex items-start gap-3">

                                {/* Icon */}
                                <div className="p-2 rounded-md bg-yellow-100">
                                    <TrendingUp className="w-4 h-4 text-yellow-700" />
                                </div>

                                <div className="flex-1">
                                    <h4 className="text-sm font-semibold text-[#000A35] mb-1">
                                        Aggressive
                                    </h4>
                                    <p className="text-xs text-gray-500">
                                        Higher risk tolerance, early-stage projects, higher return potential
                                    </p>
                                    <span className="inline-block mt-2 px-3 py-1 text-xs font-medium text-yellow-800 bg-yellow-100 rounded">
                                        Typical expectation: 25–35% p.a.
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
<div className='h-[1.5px] w-full bg-[#F5F5F5] mt-6'></div>
                    <div className='mt-4'>
                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-3">
                            Investment Priorities
                        </label>
                        <p className="text-xs text-gray-500 mb-3">Rank these factors in order of importance to you</p>
                        <div className="space-y-2">
                            {[
                                'Capital Safety & Security',
                                'Consistent Returns/Cash Flow',
                                'Capital Appreciation',
                                'Tax Benefits',
                                'Portfolio Diversification',
                                'Strategic Control/Involvement'
                            ].map((priority, index) => (
                                <div
                                    key={priority}
                                    className="flex items-center gap-3 p-3 bg-[#F5F5F5] rounded-lg border border-[#E5E5E5]"
                                >
                                    <div className="w-6 h-6 bg-[#D4A953] text-white rounded-full flex items-center justify-center text-xs font-semibold">
                                        {index + 1}
                                    </div>
                                    <span className="text-sm text-[#000A35]">{priority}</span>
                                </div>
                            ))}
                        </div>
                    </div>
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
        </div >
    );
};

export default Step6_ExperienceBackground;