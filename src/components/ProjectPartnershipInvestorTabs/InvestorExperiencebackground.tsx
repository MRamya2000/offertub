import React, { useState, useEffect, useRef } from 'react';
import { Shield, Shell, TrendingUp } from 'lucide-react';

interface Step6Props {
    formData: any;
    onInputChange: (field: any, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const Step6_ExperienceBackground: React.FC<Step6Props> = ({ formData, onInputChange, onNext, onPrevious }) => {
    const [loading, setLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [dataExists, setDataExists] = useState(false);
    const hasLoadedRef = useRef(false);

    const toggleArrayValue = (field: string, value: string) => {
        const currentArray = formData[field] || [];
        if (currentArray.includes(value)) {
            onInputChange(field, currentArray.filter((item: string) => item !== value));
        } else {
            onInputChange(field, [...currentArray, value]);
        }
    };

    // Mapping functions for project types
    const mapProjectTypeToAPI = (displayValue: string): string => {
        const mapping: { [key: string]: string } = {
            'Residential (Apartments)': 'residential(Apartments)',
            'Residential (Villas/Plots)': 'residential_villas',
            'Commercial Office': 'commercial_office',
            'Commercial Retail': 'commercial_retail',
            'Industrial/Warehouse': 'industrial/warehouse',
            'Hospitality': 'hospitality',
            'Mixed-Use': 'mixed_use',
            'Never invested (First-time)': 'never_invested(first-time)'
        };
        return mapping[displayValue] || displayValue;
    };

    const mapProjectTypeFromAPI = (apiValue: string): string => {
        const reverseMapping: { [key: string]: string } = {
            'residential(Apartments)': 'Residential (Apartments)',
            'residential_villas': 'Residential (Villas/Plots)',
            'commercial_office': 'Commercial Office',
            'commercial_retail': 'Commercial Retail',
            'industrial/warehouse': 'Industrial/Warehouse',
            'hospitality': 'Hospitality',
            'mixed_use': 'Mixed-Use',
            'never_invested(first-time)': 'Never invested (First-time)'
        };
        return reverseMapping[apiValue] || apiValue;
    };

    // Mapping functions for industry experience - CORRECTED TO MATCH BACKEND
    const mapIndustryToAPI = (displayValue: string): string => {
        const mapping: { [key: string]: string } = {
            'Construction/Engineering': 'construction/engineering',
            'Finance/Banking': 'finance/banking',
            'Legal/Regulatory': 'legal/regulatory',
            'Sales/Marketing': 'sales/marketing',
            'Project Management': 'project_management',
            'Architecture/Design': 'architecture/design',
            'No specific industry experience': 'no_specific_industry_experience'
        };
        return mapping[displayValue] || displayValue;
    };

    const mapIndustryFromAPI = (apiValue: string): string => {
        const reverseMapping: { [key: string]: string } = {
            'construction/engineering': 'Construction/Engineering',
            'finance/banking': 'Finance/Banking',
            'legal/regulatory': 'Legal/Regulatory',
            'sales/marketing': 'Sales/Marketing',
            'project_management': 'Project Management',
            'architecture/design': 'Architecture/Design',
            'no_specific_industry_experience': 'No specific industry experience'
        };
        return reverseMapping[apiValue] || apiValue;
    };

    // Mapping functions for primary occupation
    const mapOccupationToAPI = (displayValue: string): string => {
        const mapping: { [key: string]: string } = {
            'entrepreneur': 'business',
            'corporate': 'corporate',
            'professional': 'professional',
            'real-estate': 'real_estate',
            'finance': 'finance',
            'retired': 'retired',
            'other': 'other'
        };
        return mapping[displayValue] || displayValue;
    };

    const mapOccupationFromAPI = (apiValue: string): string => {
        const reverseMapping: { [key: string]: string } = {
            'business': 'entrepreneur',
            'corporate': 'corporate',
            'professional': 'professional',
            'real_estate': 'real-estate',
            'finance': 'finance',
            'retired': 'retired',
            'other': 'other'
        };
        return reverseMapping[apiValue] || apiValue;
    };

    // Mapping functions for risk appetite
    const mapRiskAppetiteToAPI = (displayValue: string): string => {
        const mapping: { [key: string]: string } = {
            'conservative': 'conservative',
            'medium': 'moderate',
            'aggressive': 'aggressive'
        };
        return mapping[displayValue] || displayValue;
    };

    const mapRiskAppetiteFromAPI = (apiValue: string): string => {
        const reverseMapping: { [key: string]: string } = {
            'conservative': 'conservative',
            'moderate': 'medium',
            'aggressive': 'aggressive'
        };
        return reverseMapping[apiValue] || apiValue;
    };

    // Mapping functions for investment priorities - CORRECTED TO MATCH BACKEND
    const mapPriorityToAPI = (displayValue: string): string => {
        const mapping: { [key: string]: string } = {
            'safety': 'capital _safety_and_security',
            'returns': 'consistent_returns_or_cashflow',
            'appreciation': 'capital_appreciation',
            'tax': 'tax_benifits',
            'diversification': 'portfolio_diversification',
            'control': 'strategic_control_or_involvement'
        };
        return mapping[displayValue] || displayValue;
    };

    const mapPriorityFromAPI = (apiValue: string): string => {
        const reverseMapping: { [key: string]: string } = {
            'capital _safety_and_security': 'safety',
            'consistent_returns_or_cashflow': 'returns',
            'capital_appreciation': 'appreciation',
            'tax_benifits': 'tax',
            'portfolio_diversification': 'diversification',
            'strategic_control_or_involvement': 'control'
        };
        return reverseMapping[apiValue] || apiValue;
    };
    const hasCreatedRef = useRef(false);
    // Fetch existing data on component mount
    useEffect(() => {

        if (hasLoadedRef.current) return;


        const fetchExistingData = async () => {
            try {
                setFetchLoading(true);
                const accessToken = localStorage.getItem('access_token');

                if (!accessToken) {
                    setDataExists(false);
                    return;
                }

                const response = await fetch(
                    'http://offertub-backend.caterhealth.in/api/experience-background/get/',
                    {
                        method: 'GET',
                        headers: {
                            Authorization: `Bearer ${accessToken}`,
                            'Content-Type': 'application/json',
                        },
                    }
                );

                const responseData = await response.json();
                console.log('GET Response:', responseData);

                /**
                 * ✅ IMPORTANT FIX
                 * Only treat data as existing if success === true
                 */
                if (response.ok && responseData?.success === true) {
                    console.log('✅ Existing data found – will UPDATE');
                    setDataExists(true);

                    const data = responseData.data || responseData;

                    if (data.pastProjectsBacked !== undefined) {
                        onInputChange('pastProjectsBacked', data.pastProjectsBacked.toString());
                    }
                    if (data.totalRealEstateDeals !== undefined) {
                        onInputChange('totalRealEstateDeals', data.totalRealEstateDeals.toString());
                    }
                    if (data.projectTypesExperience) {
                        onInputChange(
                            'projectTypesExperience',
                            data.projectTypesExperience.map(mapProjectTypeFromAPI)
                        );
                    }
                    if (data.primaryOccupation) {
                        onInputChange(
                            'primaryOccupation',
                            mapOccupationFromAPI(data.primaryOccupation)
                        );
                    }
                    if (data.relevantIndustryExperience) {
                        onInputChange(
                            'relevantIndustryExperience',
                            data.relevantIndustryExperience.map(mapIndustryFromAPI)
                        );
                    }
                    if (data.riskAppetite) {
                        onInputChange(
                            'riskAppetite',
                            mapRiskAppetiteFromAPI(data.riskAppetite)
                        );
                    }
                    if (data.investmentPriorities) {
                        onInputChange(
                            'investmentPriorities',
                            data.investmentPriorities.map(mapPriorityFromAPI)
                        );
                    }
                } else {
                    console.log('ℹ️ No existing data – will CREATE');
                    setDataExists(false);
                }
            } catch (error) {
                console.error('GET error:', error);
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
        if (!formData.pastProjectsBacked && formData.pastProjectsBacked !== '0') {
            setError('Please enter number of past projects backed');
            return;
        }
        if (!formData.totalRealEstateDeals && formData.totalRealEstateDeals !== '0') {
            setError('Please enter total real estate deals');
            return;
        }
        if (!formData.projectTypesExperience || formData.projectTypesExperience.length === 0) {
            setError('Please select at least one project type experience');
            return;
        }
        if (!formData.primaryOccupation) {
            setError('Please select your primary occupation');
            return;
        }
        if (!formData.relevantIndustryExperience || formData.relevantIndustryExperience.length === 0) {
            setError('Please select at least one relevant industry experience');
            return;
        }
        if (!formData.riskAppetite) {
            setError('Please select your risk appetite');
            return;
        }
        if (!formData.investmentPriorities || formData.investmentPriorities.length === 0) {
            setError('Please select at least one investment priority');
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

            // Map display values to API values
            const mappedProjectTypes = (formData.projectTypesExperience || []).map(mapProjectTypeToAPI);
            const mappedIndustries = (formData.relevantIndustryExperience || []).map(mapIndustryToAPI);
            const mappedPriorities = (formData.investmentPriorities || []).map(mapPriorityToAPI);

            // Build payload matching backend exactly
            const payload = {
                pastProjectsBacked: parseInt(formData.pastProjectsBacked) || 0,
                totalRealEstateDeals: parseInt(formData.totalRealEstateDeals) || 0,
                projectTypesExperience: mappedProjectTypes,
                primaryOccupation: mapOccupationToAPI(formData.primaryOccupation),
                relevantIndustryExperience: mappedIndustries,
                riskAppetite: mapRiskAppetiteToAPI(formData.riskAppetite),
                investmentPriorities: mappedPriorities
            };

            console.log('Sending payload:', JSON.stringify(payload, null, 2));
            console.log('Data exists?', dataExists);

            // NO ID IN URL - backend uses access token to identify user's record
            const shouldCreate = !hasCreatedRef.current;

            const url = shouldCreate
                ? 'http://offertub-backend.caterhealth.in/api/experience-background/create/'
                : 'http://offertub-backend.caterhealth.in/api/experience-background/update/';

            const method = shouldCreate ? 'POST' : 'PUT';



            console.log(`🔄 Using ${method} to: ${url}`);

            const response = await fetch(url, {
                method: method,
                headers: {
                    'Authorization': `Bearer ${accessToken}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload)
            });

            const responseText = await response.text();
            console.log('Response status:', response.status);

            // If we get "already exists" error, automatically retry with UPDATE
            if (!response.ok && responseText.includes('already exists')) {
                console.log('⚠️ Got "already exists" error - switching to UPDATE...');
                setDataExists(true);

                const retryResponse = await fetch('http://offertub-backend.caterhealth.in/api/experience-background/update/', {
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
                    throw new Error(retryData?.message || retryData?.detail || 'Failed to update experience & background data');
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
            if (shouldCreate) {
                hasCreatedRef.current = true;
                hasCreatedRef.current = true;
                setDataExists(true);

            }

            // Proceed to next step
            onNext();

        } catch (err: any) {
            console.error('❌ Error:', err);
            setError(err.message || 'Failed to save experience & background data. Please try again.');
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
            <div className="p-8">
                <h2 className="text-3xl font-bold text-[#000A35] mb-2">Experience & Background</h2>
                <p className="text-sm text-gray-500 mb-8">Tell us about your investment experience</p>

                {/* Error Message */}
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm text-red-600">{error}</p>
                    </div>
                )}

                {/* Real Estate Experience */}
                <div className="mb-8 p-6 bg-white border border-[#E5E5E5] rounded-lg">
                    <h3 className="text-base font-semibold text-[#000A35] mb-6">Real Estate Experience</h3>

                    <div className="grid grid-cols-2 gap-6 mb-6">
                        <div>
                            <label className="block text-sm font-medium text-[#000A35] mb-2">
                                Past Projects Backed <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="number"
                                placeholder="Number of projects funded/partnered"
                                value={formData.pastProjectsBacked || ''}
                                onChange={(e) => onInputChange('pastProjectsBacked', e.target.value)}
                                className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                            />
                            <p className="text-xs text-gray-500 mt-1">Enter 0 if this is your first project partnership</p>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-[#000A35] mb-2">
                                Total Real Estate Deals <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="number"
                                placeholder="Including purchases, sales, investments"
                                value={formData.totalRealEstateDeals || ''}
                                onChange={(e) => onInputChange('totalRealEstateDeals', e.target.value)}
                                className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                            />
                        </div>
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-[#000A35] mb-3">
                            Project Types Experience (Multi-select) <span className="text-red-500">*</span>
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
                                        <div
                                            onClick={() => toggleArrayValue('projectTypesExperience', type)}
                                            className={`w-5 h-5 flex items-center justify-center border rounded 
                                                ${isSelected ? 'bg-[#5E5E5E]' : 'bg-white border-gray-300'}`}
                                        />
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
                            Primary Occupation/Background <span className="text-red-500">*</span>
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
                            Relevant Industry Experience (Multi-select) <span className="text-red-500">*</span>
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
                                        <div
                                            onClick={() => toggleArrayValue('relevantIndustryExperience', industry)}
                                            className={`w-5 h-5 flex items-center justify-center border rounded 
                                                ${isSelected ? 'bg-[#5E5E5E]' : 'bg-white border-gray-300'}`}
                                        />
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
                        Investment Philosophy <span className="text-red-500">*</span>
                    </h3>

                    <div className="space-y-4">
                        {/* Conservative */}
                        <div
                            onClick={() => onInputChange('riskAppetite', 'conservative')}
                            className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${formData.riskAppetite === 'conservative'
                                ? 'bg-green-50 border-green-500'
                                : 'bg-white border-[#E5E5E5] hover:border-gray-300'
                                }`}
                        >
                            <div className="flex items-start gap-3">
                                <div className="p-2 rounded-md bg-green-100">
                                    <Shield className="w-4 h-4 text-green-700" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-sm font-semibold text-[#000A35] mb-1">Conservative</h4>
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
                        <div
                            onClick={() => onInputChange('riskAppetite', 'medium')}
                            className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${formData.riskAppetite === 'medium'
                                ? 'bg-orange-50 border-orange-500'
                                : 'bg-white border-[#E5E5E5] hover:border-gray-300'
                                }`}
                        >
                            <div className="flex items-start gap-3">
                                <div className="p-2 rounded-md bg-orange-100">
                                    <Shell className="w-4 h-4 text-orange-700" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-sm font-semibold text-[#000A35] mb-1">Moderate</h4>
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
                        <div
                            onClick={() => onInputChange('riskAppetite', 'aggressive')}
                            className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${formData.riskAppetite === 'aggressive'
                                ? 'bg-yellow-50 border-yellow-500'
                                : 'bg-white border-[#E5E5E5] hover:border-gray-300'
                                }`}
                        >
                            <div className="flex items-start gap-3">
                                <div className="p-2 rounded-md bg-yellow-100">
                                    <TrendingUp className="w-4 h-4 text-yellow-700" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-sm font-semibold text-[#000A35] mb-1">Aggressive</h4>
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
                                Investment Priorities (Multi-select) <span className="text-red-500">*</span>
                            </label>
                            <p className="text-xs text-gray-500 mb-3">Select your investment priorities</p>
                            <div className="space-y-2">
                                {[
                                    { value: 'safety', label: 'Capital Safety & Security' },
                                    { value: 'returns', label: 'Consistent Returns/Cash Flow' },
                                    { value: 'appreciation', label: 'Capital Appreciation' },
                                    { value: 'tax', label: 'Tax Benefits' },
                                    { value: 'diversification', label: 'Portfolio Diversification' },
                                    { value: 'control', label: 'Strategic Control/Involvement' }
                                ].map((priority) => {
                                    const isSelected = (formData.investmentPriorities || []).includes(priority.value);

                                    return (
                                        <div
                                            key={priority.value}
                                            onClick={() => toggleArrayValue('investmentPriorities', priority.value)}
                                            className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${isSelected
                                                ? 'bg-[#FFF9E6] border-[#D4A953]'
                                                : 'bg-[#F5F5F5] border-[#E5E5E5] hover:bg-gray-100'
                                                }`}
                                        >
                                            <div
                                                className={`w-5 h-5 flex items-center justify-center border rounded ${isSelected ? 'bg-[#5E5E5E]' : 'bg-white border-gray-300'
                                                    }`}
                                            />
                                            <span className="text-sm text-[#000A35]">{priority.label}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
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

export default Step6_ExperienceBackground;