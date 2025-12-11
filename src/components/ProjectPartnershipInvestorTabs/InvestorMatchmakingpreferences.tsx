import React from 'react';

interface Step7Props {
    formData: any;
    onInputChange: (field: any, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const Step7_MatchmakingPreferences: React.FC<Step7Props> = ({ formData, onInputChange, onNext, onPrevious }) => {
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
                <h2 className="text-3xl font-bold text-[#000A35] mb-2">Matchmaking Preferences</h2>
                <p className="text-sm text-gray-500 mb-8">Set your project preferences and filters</p>

                {/* Investment Ticket Size */}
                <div className="mb-8 p-6 border border-gray-200 rounded-lg bg-white">
                    <h3 className="text-base font-semibold text-[#000A35] mb-6">Investment Ticket Size</h3>
                    
                    <div className="grid grid-cols-2 gap-6 mb-6">
                        <div>
                            <label className="block text-sm font-medium text-[#000A35] mb-2">
                                Minimum Investment Per Project <span className="text-[#000A35]">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="e.g., 5,00,00,000"
                                value={formData.minimumInvestmentPerProject || ''}
                                onChange={(e) => onInputChange('minimumInvestmentPerProject', e.target.value)}
                                className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-[#000A35] mb-2">
                                Maximum Investment Per Project <span className="text-[#000A35]">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="e.g., 50,00,00,000"
                                value={formData.maximumInvestmentPerProject || ''}
                                onChange={(e) => onInputChange('maximumInvestmentPerProject', e.target.value)}
                                className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-3">
                            Preferred Ticket Size Range <span className="text-[#000A35]">*</span>
                        </label>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { value: '5-10cr', label: '₹5-10 Cr' },
                                { value: '10-25cr', label: '₹10-25 Cr' },
                                { value: '25-50cr', label: '₹25-50 Cr' },
                                { value: '50-100cr', label: '₹50-100 Cr' },
                                { value: '100+cr', label: '₹100+ Cr' }
                            ].map((range) => (
                                <div
                                    key={range.value}
                                    onClick={() => toggleArrayValue('preferredTicketSizeRange', range.value)}
                                    className={`p-4 rounded-lg border-2 cursor-pointer text-center transition-all ${
                                        (formData.preferredTicketSizeRange || []).includes(range.value)
                                            ? 'bg-[#FFF9E6] border-[#D4A953]'
                                            : 'bg-white border-gray-200 hover:border-gray-300'
                                    }`}
                                >
                                    <p className="text-sm font-medium text-[#000A35]">{range.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Geographic Preferences */}
                <div className="mb-8 p-6 border border-gray-200 rounded-lg bg-white">
                    <h3 className="text-base font-semibold text-[#000A35] mb-2">Geographic Preferences</h3>
                    <p className="text-xs text-gray-500 mb-6">Select cities and regions where you prefer to invest</p>
                    
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-[#000A35] mb-3">Tier 1 Cities</label>
                        <div className="grid grid-cols-3 gap-3">
                            {['Mumbai', 'Delhi NCR', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune'].map((city) => (
                                <div
                                    key={city}
                                    onClick={() => toggleArrayValue('tier1Cities', city)}
                                    className={`p-3 rounded-lg border-2 cursor-pointer text-center transition-all ${
                                        (formData.tier1Cities || []).includes(city)
                                            ? 'bg-[#FFF9E6] border-[#D4A953]'
                                            : 'bg-white border-gray-200 hover:border-gray-300'
                                    }`}
                                >
                                    <p className="text-sm text-[#000A35]">{city}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-[#000A35] mb-3">Tier 2 Cities</label>
                        <div className="grid grid-cols-3 gap-3">
                            {['Ahmedabad', 'Kochi', 'Jaipur', 'Lucknow', 'Chandigarh', 'Coimbatore'].map((city) => (
                                <div
                                    key={city}
                                    onClick={() => toggleArrayValue('tier2Cities', city)}
                                    className={`p-3 rounded-lg border-2 cursor-pointer text-center transition-all ${
                                        (formData.tier2Cities || []).includes(city)
                                            ? 'bg-[#FFF9E6] border-[#D4A953]'
                                            : 'bg-white border-gray-200 hover:border-gray-300'
                                    }`}
                                >
                                    <p className="text-sm text-[#000A35]">{city}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-[#000A35] mb-3">Other Tier 2</label>
                        <div className="grid grid-cols-1 gap-3">
                            <div
                                onClick={() => toggleArrayValue('tier2Cities', 'Other Tier 2')}
                                className={`p-3 rounded-lg border-2 cursor-pointer text-center transition-all ${
                                    (formData.tier2Cities || []).includes('Other Tier 2')
                                        ? 'bg-[#FFF9E6] border-[#D4A953]'
                                        : 'bg-white border-gray-200 hover:border-gray-300'
                                }`}
                            >
                                <p className="text-sm text-[#000A35]">Other Tier 2</p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Other Locations/Regions (Optional)
                        </label>
                        <input
                            type="text"
                            placeholder="e.g., Goa, Gujarat, NCR outskirts"
                            value={formData.otherLocations || ''}
                            onChange={(e) => onInputChange('otherLocations', e.target.value)}
                            className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                        />
                    </div>
                </div>

                {/* Project Type Preferences */}
                <div className="mb-8 p-6 border border-gray-200 rounded-lg bg-white">
                    <h3 className="text-base font-semibold text-[#000A35] mb-2">Project Type Preferences</h3>
                    <p className="text-xs text-gray-500 mb-6">Select the types of projects you want to partner in</p>
                    
                    <div className="grid grid-cols-2 gap-3">
                        {[
                            'Residential - Apartments',
                            'Residential - Villas/Plots',
                            'Commercial - Office',
                            'Commercial - Retail',
                            'Industrial/Warehouse',
                            'Hospitality',
                            'Mixed-Use',
                            'Open to all types'
                        ].map((type) => (
                            <div
                                key={type}
                                onClick={() => toggleArrayValue('projectTypePreferences', type)}
                                className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                                    (formData.projectTypePreferences || []).includes(type)
                                        ? 'bg-[#FFF9E6] border-[#D4A953]'
                                        : 'bg-white border-gray-200 hover:border-gray-300'
                                }`}
                            >
                                <p className="text-sm text-[#000A35]">{type}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Exit Timeline Preference */}
                <div className="mb-8 p-6 border border-gray-200 rounded-lg bg-white">
                    <h3 className="text-base font-semibold text-[#000A35] mb-2">Exit Timeline Preference</h3>
                    <p className="text-xs text-gray-500 mb-6">What is your preferred investment horizon?</p>
                    
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { value: '2-3years', label: '2-3 Years', desc: 'Quick turnaround projects' },
                            { value: '3-5years', label: '3-5 Years', desc: 'Standard development timeline' },
                            { value: '5-7years', label: '5-7 Years', desc: 'Long-term appreciation' },
                            { value: 'flexible', label: 'Flexible', desc: 'Project-dependent' }
                        ].map((timeline) => (
                            <div
                                key={timeline.value}
                                onClick={() => onInputChange('exitTimelinePreference', timeline.value)}
                                className={`p-5 rounded-lg border-2 cursor-pointer transition-all ${
                                    formData.exitTimelinePreference === timeline.value
                                        ? 'bg-[#FFF9E6] border-[#D4A953]'
                                        : 'bg-white border-gray-200 hover:border-gray-300'
                                }`}
                            >
                                <h4 className="text-sm font-semibold text-[#000A35] mb-1">{timeline.label}</h4>
                                <p className="text-xs text-gray-500">{timeline.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Additional Preferences */}
                <div className="mb-8 p-6 border border-gray-200 rounded-lg bg-white">
                    <h3 className="text-base font-semibold text-[#000A35] mb-6">Additional Preferences</h3>
                    
                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Any Specific Deal-breakers? (Optional)
                        </label>
                        <textarea
                            placeholder="e.g., No joint ventures with more than 3 partners; No litigated land"
                            value={formData.specificDealBreakers || ''}
                            onChange={(e) => onInputChange('specificDealBreakers', e.target.value)}
                            rows={4}
                            maxLength={300}
                            className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953] resize-none"
                        />
                        <p className="text-xs text-gray-500 mt-1">0 / 300 characters</p>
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

export default Step7_MatchmakingPreferences;