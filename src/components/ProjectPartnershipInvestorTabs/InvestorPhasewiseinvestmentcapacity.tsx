import React, { useState, useEffect, useRef } from 'react';
import { FileText, Building2, TrendingUp } from 'lucide-react';

interface Step4Props {
    formData: any;
    onInputChange: (field: any, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const Step4_PhaseWiseInvestmentCapacity: React.FC<Step4Props> = ({ formData, onInputChange, onNext, onPrevious }) => {
    const [loading, setLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [dataExists, setDataExists] = useState(false); // Changed from existingDataId
    const hasLoadedRef = useRef(false);

    // Helper function to parse amount string to number
    const parseAmount = (amount: string): number => {
        const cleanAmount = amount.replace(/,/g, '');
        return parseInt(cleanAmount) || 0;
    };

    // Helper function to format amount for display (add commas)
    const formatAmount = (amount: number): string => {
        return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    };

    // Fetch existing data on component mount
    useEffect(() => {
        if (hasLoadedRef.current) return;

        const fetchExistingData = async () => {
            try {
                setFetchLoading(true);
                const accessToken = localStorage.getItem('access_token');

                if (!accessToken) {
                    console.log('No access token found');
                    setFetchLoading(false);
                    hasLoadedRef.current = true;
                    return;
                }

                const response = await fetch('http://offertub-backend.caterhealth.in/api/phase-investment-capacity/get/', {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${accessToken}`,
                        'Content-Type': 'application/json',
                    },
                });

                console.log('GET Response status:', response.status);

                if (response.ok) {
                    const responseData = await response.json();
                    console.log('Fetched existing data:', responseData);

                    // If we got data, mark that data exists
                    if (responseData && Object.keys(responseData).length > 0) {
                        console.log('✅ Existing data found - will use UPDATE on save');
                        setDataExists(true);

                        // Populate form fields with existing data
                        setTimeout(() => {
                            if (responseData.approvals_max_capacity_amount) {
                                onInputChange('approvalCapacity', formatAmount(responseData.approvals_max_capacity_amount));
                            }
                            if (responseData.approvals_percentage_of_project_cost) {
                                onInputChange('approvalPercent', responseData.approvals_percentage_of_project_cost.toString());
                            }
                            if (responseData.construction_max_capacity_amount) {
                                onInputChange('constructionCapacity', formatAmount(responseData.construction_max_capacity_amount));
                            }
                            if (responseData.construction_percentage_of_project_cost) {
                                onInputChange('constructionPercent', responseData.construction_percentage_of_project_cost.toString());
                            }
                            if (responseData.construction_can_deploy_in_tranches !== undefined) {
                                onInputChange('constructionTranches', responseData.construction_can_deploy_in_tranches);
                            }
                            if (responseData.marketing_max_capacity_amount) {
                                onInputChange('marketingCapacity', formatAmount(responseData.marketing_max_capacity_amount));
                            }
                            if (responseData.marketing_percentage_of_project_cost) {
                                onInputChange('marketingPercent', responseData.marketing_percentage_of_project_cost.toString());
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
            } catch (error) {
                console.error('Error fetching existing data:', error);
                setDataExists(false);
            } finally {
                setFetchLoading(false);
                hasLoadedRef.current = true;
            }
        };

        fetchExistingData();
    }, []);

    const handleSaveAndContinue = async () => {
        // Validation
        if (!formData.approvalCapacity) {
            setError('Please enter approvals phase capacity');
            return;
        }
        if (!formData.approvalPercent) {
            setError('Please enter approvals percentage of project cost');
            return;
        }
        if (!formData.constructionCapacity) {
            setError('Please enter construction phase capacity');
            return;
        }
        if (!formData.constructionPercent) {
            setError('Please enter construction percentage of project cost');
            return;
        }
        if (!formData.marketingCapacity) {
            setError('Please enter marketing phase capacity');
            return;
        }
        if (!formData.marketingPercent) {
            setError('Please enter marketing percentage of project cost');
            return;
        }

        try {
            setLoading(true);
            setError(null);

            const accessToken = localStorage.getItem('access_token');
            if (!accessToken) {
                setError('No access token found. Please login again.');
                setLoading(false);
                return;
            }

            // Build payload
            const payload = {
                approvals_max_capacity_amount: parseAmount(formData.approvalCapacity),
                approvals_percentage_of_project_cost: parseInt(formData.approvalPercent) || 0,
                construction_max_capacity_amount: parseAmount(formData.constructionCapacity),
                construction_percentage_of_project_cost: parseInt(formData.constructionPercent) || 0,
                construction_can_deploy_in_tranches: formData.constructionTranches || false,
                marketing_max_capacity_amount: parseAmount(formData.marketingCapacity),
                marketing_percentage_of_project_cost: parseInt(formData.marketingPercent) || 0
            };

            console.log('Sending payload:', JSON.stringify(payload, null, 2));
            console.log('Data exists?', dataExists);

            // NO ID IN URL - backend uses access token to identify user's record
            const url = dataExists
                ? 'http://offertub-backend.caterhealth.in/api/phase-investment-capacity/update/'
                : 'http://offertub-backend.caterhealth.in/api/phase-investment-capacity/create/';

            const method = dataExists ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method,
                headers: {
                    'Authorization': `Bearer ${accessToken}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            const responseText = await response.text();

            console.log('Response status:', response.status);

            // If we get "already exists" error, automatically retry with UPDATE
            if (!response.ok && responseText.includes('already exists')) {
                console.log('⚠️ Got "already exists" error - switching to UPDATE...');
                setDataExists(true);

                const retryResponse = await fetch('http://offertub-backend.caterhealth.in/api/phase-investment-capacity/update/', {
                    method: 'PUT',
                    headers: {
                        'Authorization': `Bearer ${accessToken}`,
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(payload)
                });

                const retryText = await retryResponse.text();
                console.log('Retry response status:', retryResponse.status);

                if (!retryResponse.ok) {
                    const retryData = retryText ? JSON.parse(retryText) : null;
                    throw new Error(retryData?.message || retryData?.detail || 'Failed to update phase-wise investment capacity');
                }

                const retryData = retryText ? JSON.parse(retryText) : null;
                console.log('✅ Retry success! Response:', retryData);

                onNext();
                return;
            }

            if (!response.ok) {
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
                    throw new Error(`Server error ${response.status}`);
                }
            }

            // Parse success response
            const responseData = responseText ? JSON.parse(responseText) : null;
            console.log('✅ Success! Response:', responseData);

            // Mark that data now exists for future saves
            if (!dataExists) {
                setDataExists(true);
            }

            // Proceed to next step
            onNext();

        } catch (err: any) {
            console.error('❌ Error:', err);
            setError(err.message || 'Failed to save phase-wise investment capacity. Please try again.');
        } finally {
            setLoading(false);
        }
    };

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

    return (
        <div className="max-w-5xl mx-auto">
            <div className="">
                <h2 className="text-3xl font-bold text-[#000A35] mb-2">Phase-wise Investment Capacity</h2>
                <p className="text-sm text-gray-500 mb-8">Indicate your capacity for different project phases</p>

                {/* Error Message */}
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm text-red-600">{error}</p>
                    </div>
                )}

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8">
                    <p className="text-sm text-yellow-800">
                        Real estate projects require funding at different stages. Indicate your capacity for each phase.
                    </p>
                </div>

                <div className="space-y-6">
                    {/* Approvals Phase */}
                    <div className="p-6 bg-[#F5F5F5] rounded-lg bg-white rounded-[16px] border border-[#E5E5E5] p-8 mb-8">
                        <div className="flex items-start gap-3 mb-4">
                            <span className="text-xl bg-[#FFF9E6] p-2"><FileText className='w-4 h-4' color="#C69A31" /></span>
                            <div className="flex-1">
                                <h3 className="text-base font-semibold text-[#000A35] mb-1">Approvals Phase Capacity</h3>
                                <p className="text-sm text-gray-500">Land acquisition, regulatory approvals, initial permissions</p>
                                <p className="text-xs text-gray-500 mt-1">⏱ Typical timeline: 6-18 months</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">
                                    Maximum Capacity (₹) <span className="text-[#000A35]">*</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Amount in rupees"
                                    value={formData.approvalCapacity}
                                    onChange={(e) => onInputChange('approvalCapacity', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">
                                    % of Total Project Cost <span className="text-[#000A35]">*</span>
                                </label>
                                <input
                                    type="number"
                                    placeholder="e.g., 25"
                                    value={formData.approvalPercent}
                                    onChange={(e) => onInputChange('approvalPercent', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Construction Phase */}
                    <div className="p-6 bg-[#F5F5F5] rounded-lg bg-white rounded-[16px] border border-[#E5E5E5] p-8 mb-8">
                        <div className="flex items-start gap-3 mb-4">
                            <span className="text-xl bg-[#FFF9E6] p-2"><Building2 className='w-4 h-4' color="#C69A31" /></span>
                            <div className="flex-1">
                                <h3 className="text-base font-semibold text-[#000A35] mb-1">Construction Phase Capacity</h3>
                                <p className="text-sm text-gray-500">Main construction, material procurement, labor costs</p>
                                <p className="text-xs text-gray-500 mt-1">⏱ Typical timeline: 24-48 months</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">
                                    Maximum Capacity (₹) <span className="text-[#000A35]">*</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Amount in rupees"
                                    value={formData.constructionCapacity}
                                    onChange={(e) => onInputChange('constructionCapacity', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">
                                    % of Total Project Cost <span className="text-[#000A35]">*</span>
                                </label>
                                <input
                                    type="number"
                                    placeholder="e.g., 60"
                                    value={formData.constructionPercent}
                                    onChange={(e) => onInputChange('constructionPercent', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                />
                            </div>
                        </div>
                        <div className="mt-4">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={formData.constructionTranches || false}
                                    onChange={(e) => onInputChange('constructionTranches', e.target.checked)}
                                    className="w-4 h-4 text-[#D4A953] border-gray-300 rounded focus:ring-2 focus:ring-[#D4A953]"
                                />
                                <span className="text-sm text-[#000A35]">Can deploy in tranches/stages</span>
                            </label>
                        </div>
                    </div>

                    {/* Marketing Phase */}
                    <div className="p-6 bg-[#F5F5F5] rounded-lg bg-white rounded-[16px] border border-[#E5E5E5] p-8 mb-8">
                        <div className="flex items-start gap-3 mb-4">
                            <span className="text-xl bg-[#FFF9E6] p-2"><TrendingUp className='w-4 h-4' color="#C69A31" /></span>
                            <div className="flex-1">
                                <h3 className="text-base font-semibold text-[#000A35] mb-1">Marketing/Working Capital Phase</h3>
                                <p className="text-sm text-gray-500">Sales & marketing, including working, operational expenses</p>
                                <p className="text-xs text-gray-500 mt-1">⏱ Typical timeline: 12-36 months</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">
                                    Maximum Capacity (₹) <span className="text-[#000A35]">*</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Amount in rupees"
                                    value={formData.marketingCapacity}
                                    onChange={(e) => onInputChange('marketingCapacity', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">
                                    % of Total Project Cost <span className="text-[#000A35]">*</span>
                                </label>
                                <input
                                    type="number"
                                    placeholder="e.g., 15"
                                    value={formData.marketingPercent}
                                    onChange={(e) => onInputChange('marketingPercent', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                />
                            </div>
                        </div>
                    </div>
                </div>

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

export default Step4_PhaseWiseInvestmentCapacity;