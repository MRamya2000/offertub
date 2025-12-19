import React, { useState, useEffect, useRef } from 'react';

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
    const [loading, setLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [existingDataId, setExistingDataId] = useState<number | null>(null);
    const hasLoadedRef = useRef(false);

    // Helper function to format number with commas
    const formatAmount = (amount: number): string => {
        return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    };

    // Helper function to convert amount string to number
    const parseAmount = (amount: string): number => {
        const cleanAmount = amount.replace(/,/g, '');
        return parseInt(cleanAmount) || 0;
    };

    // Helper function to map API cheque size to dropdown value
    const reverseChequeSize = (value: string, isMax: boolean): string => {
        if (value === '10l_50l') {
            return isMax ? '50L' : '10L';
        }
        if (value === '1cr_plus') {
            return isMax ? '5Cr' : '1Cr';
        }
        return '';
    };

    // Helper function to map API liquidity to display value
    const reverseLiquidity = (value: string): string => {
        const mapping: { [key: string]: string } = {
            'immediate': 'Immediate',
            '1_3_months': '1-3 months',
            '3_6_months': '3-6 months',
            '6_plus_months': '6+ months'
        };
        return mapping[value] || value;
    };

    // Helper function to map comfortable cheque size to API format
    const mapChequeSize = (value: string): string => {
        const mapping: { [key: string]: string } = {
            '10L': '10l_50l',
            '50L': '10l_50l',
            '1Cr': '1cr_plus',
            '5Cr': '1cr_plus',
            '10Cr': '1cr_plus',
            '50Cr': '1cr_plus'
        };
        return mapping[value] || value;
    };

    // Helper function to map liquidity to API format
    const mapLiquidity = (value: string): string => {
        const mapping: { [key: string]: string } = {
            'Immediate': 'immediate',
            '1-3 months': '1_3_months',
            '3-6 months': '3_6_months',
            '6+ months': '6_plus_months'
        };
        return mapping[value] || value.toLowerCase().replace(/\s+/g, '_');
    };

    // Fetch existing investment capacity data
    useEffect(() => {
        if (hasLoadedRef.current) return;

        const fetchInvestmentCapacity = async () => {
            try {
                setFetchLoading(true);
                const accessToken = localStorage.getItem('access_token');
                
                if (!accessToken) {
                    console.log('No access token found');
                    setFetchLoading(false);
                    hasLoadedRef.current = true;
                    return;
                }

                const response = await fetch('http://offertub-backend.caterhealth.in/api/investment-capacity/get/', {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${accessToken}`,
                        'Content-Type': 'application/json',
                    },
                });

                if (!response.ok) {
                    console.log('No existing investment capacity data found');
                    setFetchLoading(false);
                    hasLoadedRef.current = true;
                    return;
                }

                const responseData = await response.json();
                console.log('Investment Capacity API Response:', responseData);
                
                const data = responseData?.data;

                if (data) {
                    // Store the ID for update operation
                    if (data.id) {
                        setExistingDataId(data.id);
                    }

                    setTimeout(() => {
                        // Populate fields with formatted values
                        if (data.maximum_lump_sum_capacity) {
                            onInputChange('maxLumpSum', formatAmount(data.maximum_lump_sum_capacity));
                        }
                        if (data.comfortable_cheque_size_minimum) {
                            onInputChange('comfortableChequeMin', reverseChequeSize(data.comfortable_cheque_size_minimum, false));
                        }
                        if (data.comfortable_cheque_size_maximum) {
                            onInputChange('comfortableChequeMax', reverseChequeSize(data.comfortable_cheque_size_maximum, true));
                        }
                        if (data.liquidity_assessment) {
                            onInputChange('liquidity', reverseLiquidity(data.liquidity_assessment));
                        }
                        if (data.maximum_exposure_per_builder_developer) {
                            onInputChange('maxExposureBuilder', formatAmount(data.maximum_exposure_per_builder_developer));
                        }
                        if (data.maximum_exposure_per_project) {
                            onInputChange('maxExposureProject', formatAmount(data.maximum_exposure_per_project));
                        }
                        if (data.maximum_exposure_per_city) {
                            onInputChange('maxExposureCity', formatAmount(data.maximum_exposure_per_city));
                        }
                    }, 100);
                }
            } catch (error) {
                console.error('Error fetching investment capacity:', error);
            } finally {
                setFetchLoading(false);
                hasLoadedRef.current = true;
            }
        };

        fetchInvestmentCapacity();
    }, []);

    const handleSaveAndContinue = async () => {
        // Validation
        if (!formData.maxLumpSum) {
            setError('Please enter maximum lump sum capacity');
            return;
        }
        if (!formData.comfortableChequeMin) {
            setError('Please select minimum comfortable cheque size');
            return;
        }
        if (!formData.comfortableChequeMax) {
            setError('Please select maximum comfortable cheque size');
            return;
        }
        if (!formData.liquidity) {
            setError('Please select liquidity assessment');
            return;
        }
        if (!formData.maxExposureBuilder) {
            setError('Please enter maximum exposure per builder/developer');
            return;
        }
        if (!formData.maxExposureProject) {
            setError('Please enter maximum exposure per project');
            return;
        }
        if (!formData.maxExposureCity) {
            setError('Please enter maximum exposure per city');
            return;
        }

        try {
            setLoading(true);
            setError(null);

            const accessToken = localStorage.getItem('access_token');
            if (!accessToken) {
                setError('No access token found. Please login again.');
                return;
            }

            // Map the form data to API format
            const payload = {
                maximum_lump_sum_capacity: parseAmount(formData.maxLumpSum),
                comfortable_cheque_size_minimum: mapChequeSize(formData.comfortableChequeMin),
                comfortable_cheque_size_maximum: mapChequeSize(formData.comfortableChequeMax),
                liquidity_assessment: mapLiquidity(formData.liquidity),
                maximum_exposure_per_builder_developer: parseAmount(formData.maxExposureBuilder),
                maximum_exposure_per_project: parseAmount(formData.maxExposureProject),
                maximum_exposure_per_city: parseAmount(formData.maxExposureCity)
            };

            console.log('Sending payload:', payload);
            console.log('Existing data ID:', existingDataId);

            // Determine if we should use POST (create) or PUT (update)
            const apiUrl = existingDataId 
                ? `http://offertub-backend.caterhealth.in/api/investment-capacity/update/${existingDataId}/`
                : 'http://offertub-backend.caterhealth.in/api/investment-capacity/create/';
            
            const method = existingDataId ? 'PUT' : 'POST';

            console.log(`Using ${method} request to:`, apiUrl);

            const response = await fetch(apiUrl, {
                method: method,
                headers: {
                    'Authorization': `Bearer ${accessToken}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload)
            });

            const responseData = await response.json();
            console.log('API Response:', responseData);

            if (!response.ok) {
                throw new Error(responseData.message || `Failed to ${existingDataId ? 'update' : 'save'} investment capacity`);
            }

            // Store the ID if this was a create operation
            if (!existingDataId && responseData?.data?.id) {
                setExistingDataId(responseData.data.id);
            }

            // If successful, proceed to next step
            onNext();

        } catch (err: any) {
            console.error('Error saving investment capacity:', err);
            setError(err.message || 'Failed to save investment capacity. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (fetchLoading) {
        return (
            <div className="max-w-5xl mx-auto flex items-center justify-center h-64">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#D4A953] mx-auto"></div>
                    <p className="mt-4 text-[#656565]">Loading investment capacity data...</p>
                </div>
            </div>
        );
    }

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

                {/* Error Message */}
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm text-red-600">{error}</p>
                    </div>
                )}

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
                        disabled={loading}
                        className="px-6 py-2.5 text-sm font-medium text-[#000A35] hover:text-[#000A35] bg-white rounded-lg disabled:opacity-50"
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
                                {existingDataId ? 'Updating...' : 'Saving...'}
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

export default Step3_InvestmentCapacityDeclaration;