import React, { useEffect, useRef, useState } from 'react';

interface Step7Props {
    formData: any;
    onInputChange: (field: any, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const Step7_MatchmakingPreferences: React.FC<Step7Props> = ({
    formData,
    onInputChange,
    onNext,
    onPrevious
}) => {
    const [loading, setLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [dataExists, setDataExists] = useState(false);
    const hasLoadedRef = useRef(false);

    /* ---------------- Helpers ---------------- */

    const toggleArrayValue = (field: string, value: string) => {
        const current = formData[field] || [];
        onInputChange(
            field,
            current.includes(value)
                ? current.filter((v: string) => v !== value)
                : [...current, value]
        );
    };

    const parseAmount = (value: string) =>
        parseInt(value.replace(/,/g, ''), 10) || 0;

    const formatAmount = (amount: number): string => {
        return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    };

    const ticketMap: any = {
        '5-10cr': '5_10',
        '10-25cr': '10_25',
        '25-50cr': '25_50',
        '50-100cr': '50_100',
        '100+cr': '100_plus'
    };

    const reverseTicketMap: any = {
        '5_10': '5-10cr',
        '10_25': '10-25cr',
        '25_50': '25-50cr',
        '50_100': '50-100cr',
        '100_plus': '100+cr'
    };

    const exitMap: any = {
        '2-3years': '2_3_years',
        '3-5years': '3_5_years',
        '5-7years': '5_7_years',
        'flexible': 'flexible'
    };

    const reverseExitMap: any = {
        '2_3_years': '2-3years',
        '3_5_years': '3-5years',
        '5_7_years': '5-7years',
        'flexible': 'flexible'
    };

    /* ---------------- Fetch Existing Preferences ---------------- */

    useEffect(() => {
        if (hasLoadedRef.current) return;

        const fetchPreferences = async () => {
            const token = localStorage.getItem('access_token');
            if (!token) {
                setFetchLoading(false);
                hasLoadedRef.current = true;
                return;
            }

            try {
                const res = await fetch(
                    'http://offertub-backend.caterhealth.in/api/matchmaking-preferences/get/',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                console.log('GET Response status:', res.status);

                if (res.ok) {
                    const data = await res.json();
                    console.log('Fetched existing data:', data);

                    // ✅ IF DATA EXISTS → MARK FOR UPDATE
                    if (data && Object.keys(data).length > 0) {
                        console.log('✅ Existing data found - will use UPDATE on save');
                        setDataExists(true);

                        // Populate form
                        setTimeout(() => {
                            if (data.min_investment_per_project) {
                                onInputChange(
                                    'minimumInvestmentPerProject',
                                    formatAmount(data.min_investment_per_project)
                                );
                            }
                            if (data.max_investment_per_project) {
                                onInputChange(
                                    'maximumInvestmentPerProject',
                                    formatAmount(data.max_investment_per_project)
                                );
                            }
                            if (data.preferred_ticket_size_ranges) {
                                onInputChange(
                                    'preferredTicketSizeRange',
                                    data.preferred_ticket_size_ranges.map((v: string) => reverseTicketMap[v])
                                );
                            }
                            if (data.tier1_cities) {
                                onInputChange('tier1Cities', data.tier1_cities);
                            }
                            if (data.tier2_cities) {
                                onInputChange('tier2Cities', data.tier2_cities);
                            }
                            if (data.other_locations) {
                                onInputChange('otherLocations', data.other_locations);
                            }
                            if (data.project_types) {
                                onInputChange('projectTypePreferences', data.project_types);
                            }
                            if (data.exit_timeline_preference) {
                                onInputChange(
                                    'exitTimelinePreference',
                                    reverseExitMap[data.exit_timeline_preference]
                                );
                            }
                            if (data.any_specific_deal_breakers) {
                                onInputChange('specificDealBreakers', data.any_specific_deal_breakers);
                            }
                        }, 100);
                    } else {
                        console.log('✅ No existing data - will use CREATE on save');
                        setDataExists(false);
                    }
                } else {
                    console.log('✅ No existing data found - will use CREATE on save');
                    setDataExists(false);
                }
            } catch (err) {
                console.error('Failed to fetch preferences', err);
                setDataExists(false);
            } finally {
                setFetchLoading(false);
                hasLoadedRef.current = true;
            }
        };

        fetchPreferences();
    }, []);

    /* ---------------- Save Handler ---------------- */

    const handleSaveAndContinue = async () => {
        setError(null);

        const min = parseAmount(formData.minimumInvestmentPerProject || '');
        const max = parseAmount(formData.maximumInvestmentPerProject || '');

        if (!min || !max || min >= max) {
            setError('Minimum investment must be less than maximum investment');
            return;
        }

        if (!formData.preferredTicketSizeRange?.length) {
            setError('Please select at least one preferred ticket size range');
            return;
        }

        if (!formData.exitTimelinePreference) {
            setError('Please select exit timeline preference');
            return;
        }

        const token = localStorage.getItem('access_token');
        if (!token) {
            setError('Session expired. Please login again.');
            return;
        }

        const payload = {
            min_investment_per_project: min,
            max_investment_per_project: max,
            preferred_ticket_size_ranges: formData.preferredTicketSizeRange.map(
                (v: string) => ticketMap[v]
            ),
            tier1_cities: formData.tier1Cities || [],
            tier2_cities: formData.tier2Cities || [],
            other_locations: formData.otherLocations || '',
            project_types: formData.projectTypePreferences || [],
            exit_timeline_preference: exitMap[formData.exitTimelinePreference],
            any_specific_deal_breakers: formData.specificDealBreakers || ''
        };

        try {
            setLoading(true);

            console.log('Sending payload:', JSON.stringify(payload, null, 2));
            console.log('Data exists?', dataExists);

            // NO ID IN URL - backend uses access token to identify user's record
            const url = dataExists
                ? 'http://offertub-backend.caterhealth.in/api/matchmaking-preferences/update/'
                : 'http://offertub-backend.caterhealth.in/api/matchmaking-preferences/create/';

            const method = dataExists ? 'PUT' : 'POST';

            console.log(`🔄 Using ${method} to: ${url}`);

            const res = await fetch(url, {
                method,
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            const responseText = await res.text();
            console.log('Response status:', res.status);

            /* 🔁 Fallback if backend says already exists */
            if (!res.ok && responseText.includes('already exists')) {
                console.log('⚠️ Got "already exists" error - switching to UPDATE...');
                setDataExists(true);

                const retryRes = await fetch(
                    'http://offertub-backend.caterhealth.in/api/matchmaking-preferences/update/',
                    {
                        method: 'PUT',
                        headers: {
                            Authorization: `Bearer ${token}`,
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(payload)
                    }
                );

                const retryText = await retryRes.text();
                console.log('Retry response status:', retryRes.status);

                if (!retryRes.ok) {
                    throw new Error(retryText || 'Failed to update preferences');
                }

                const retryData = retryText ? JSON.parse(retryText) : null;
                console.log('✅ Retry success! Response:', retryData);

                onNext();
                return;
            }

            if (!res.ok) {
                // Try to extract error from Django HTML
                const match = responseText.match(/<pre class="exception_value">(.*?)<\/pre>/);
                if (match) {
                    const errorMsg = match[1].replace(/&#x27;/g, "'");
                    throw new Error(errorMsg);
                }

                // Try to parse as JSON
                try {
                    const errorData = JSON.parse(responseText);
                    if (errorData?.errors) {
                        const errors = Object.values(errorData.errors).join(', ');
                        throw new Error(errors);
                    } else if (errorData?.message) {
                        throw new Error(errorData.message);
                    } else if (errorData?.detail) {
                        throw new Error(errorData.detail);
                    }
                } catch (parseErr) {
                    throw new Error(responseText || 'Failed to save preferences');
                }
            }

            // Parse success response
            const responseData = responseText ? JSON.parse(responseText) : null;
            console.log('✅ Success! Response:', responseData);

            /* ✅ Mark as existing after first save */
            if (!dataExists) {
                setDataExists(true);
            }

            onNext();

        } catch (err: any) {
            console.error('❌ Error:', err);
            setError(err.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    /* ---------------- Loading State ---------------- */

    if (fetchLoading) {
        return (
            <div className="max-w-5xl mx-auto flex items-center justify-center h-64">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#D4A953] mx-auto"></div>
                    <p className="mt-4 text-[#656565]">Loading data...</p>
                </div>
            </div>
        );
    }

    /* ---------------- UI ---------------- */

    return (
        <div className="max-w-5xl mx-auto">
            <div className="p-8">
                <h2 className="text-3xl font-bold text-[#000A35] mb-2">
                    Matchmaking Preferences
                </h2>
                <p className="text-sm text-gray-500 mb-8">
                    Set your project preferences and filters
                </p>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm text-red-600">{error}</p>
                    </div>
                )}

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
                                    className={`p-4 rounded-lg border-2 cursor-pointer text-center transition-all ${(formData.preferredTicketSizeRange || []).includes(range.value)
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
                                    className={`p-3 rounded-lg border-2 cursor-pointer text-center transition-all ${(formData.tier1Cities || []).includes(city)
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
                                    className={`p-3 rounded-lg border-2 cursor-pointer text-center transition-all ${(formData.tier2Cities || []).includes(city)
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
                                className={`p-3 rounded-lg border-2 cursor-pointer text-center transition-all ${(formData.tier2Cities || []).includes('Other Tier 2')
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
                                className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${(formData.projectTypePreferences || []).includes(type)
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
                                className={`p-5 rounded-lg border-2 cursor-pointer transition-all ${formData.exitTimelinePreference === timeline.value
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
                        <p className="text-xs text-gray-500 mt-1">{formData.specificDealBreakers?.length || 0} / 300 characters</p>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t">
                    <button
                        onClick={onPrevious}
                        disabled={loading}
                        className="px-6 py-2.5 text-sm font-medium text-[#000A35] bg-white rounded-lg disabled:opacity-50"
                    >
                        ← Previous
                    </button>
                    <span className="text-sm text-gray-400">Last saved: Just now</span>
                    <button
                        onClick={handleSaveAndContinue}
                        disabled={loading}
                        className="px-8 py-2.5 text-sm font-semibold text-white bg-[#D4A953] rounded-lg hover:bg-[#C69A31] disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                        {loading ? (
                            <>
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                {dataExists ? 'Updating...' : 'Saving...'}
                            </>
                        ) : (
                            'Save & Continue'
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Step7_MatchmakingPreferences;