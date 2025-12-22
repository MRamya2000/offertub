import React, { useState, useEffect, useRef } from 'react';
import { FileText } from 'lucide-react';

interface Step5Props {
    formData: any;
    onInputChange: (field: any, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const Step5_FinancialStrengthSources: React.FC<Step5Props> = ({ formData, onInputChange, onNext, onPrevious }) => {
    const [loading, setLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [dataExists, setDataExists] = useState(false);
    const [uploadedFileName, setUploadedFileName] = useState<string>('');
    const hasLoadedRef = useRef(false);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            onInputChange('netWorthCertificate', file);
            setUploadedFileName(file.name);
        }
    };

    const calculateTotal = () => {
        const business = parseInt(formData.businessIncome) || 0;
        const salary = parseInt(formData.salaryIncome) || 0;
        const realEstate = parseInt(formData.realEstateHoldings) || 0;
        const equity = parseInt(formData.equityStockMarket) || 0;
        const inheritance = parseInt(formData.inheritanceWealth) || 0;
        const other = parseInt(formData.otherSources) || 0;
        return business + salary + realEstate + equity + inheritance + other;
    };

    // Helper function to parse amount string to number
    const parseAmount = (amount: string): number => {
        const cleanAmount = amount.replace(/,/g, '');
        return parseInt(cleanAmount) || 0;
    };

    // Helper function to format amount for display
    const formatAmount = (amount: number): string => {
        return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    };

    // Helper function to map verification method to API format
    const mapVerificationMethod = (value: string): string => {
        const mapping: { [key: string]: string } = {
            'ca-certificate': 'ca_certificate',
            'bank-statement': 'bank_statement',
            'itr': 'itr',
            'asset-valuation': 'asset_valuation'
        };
        return mapping[value] || value;
    };

    // Helper function to reverse map verification method from API
    const reverseMapVerificationMethod = (value: string): string => {
        const mapping: { [key: string]: string } = {
            'ca_certificate': 'ca-certificate',
            'bank_statement': 'bank-statement',
            'itr': 'itr',
            'asset_valuation': 'asset-valuation'
        };
        return mapping[value] || value;
    };

    // Helper function to map annual income bracket to API format
    const mapIncomeBracket = (value: string): string => {
        const mapping: { [key: string]: string } = {
            '1-5cr': '1_5',
            '5-10cr': '5_10',
            '10-25cr': '10_25',
            '25-50cr': '25_50',
            '50+cr': '50_plus'
        };
        return mapping[value] || value;
    };

    // Helper function to reverse map income bracket from API
    const reverseMapIncomeBracket = (value: string): string => {
        const mapping: { [key: string]: string } = {
            '1_5': '1-5cr',
            '5_10': '5-10cr',
            '10_25': '10-25cr',
            '25_50': '25-50cr',
            '50_plus': '50+cr'
        };
        return mapping[value] || value;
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

                const response = await fetch('http://offertub-backend.caterhealth.in/api/net-worth/get/', {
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

                    if (responseData && Object.keys(responseData).length > 0) {
                        console.log('✅ Existing data found - will use UPDATE on save');
                        setDataExists(true);

                        setTimeout(() => {
                            if (responseData.declared_net_worth) {
                                // Remove .00 and format with commas
                                const amount = Math.floor(parseFloat(responseData.declared_net_worth));
                                onInputChange('declaredNetWorth', formatAmount(amount));
                            }
                            if (responseData.verification_method) {
                                onInputChange('verificationMethod', reverseMapVerificationMethod(responseData.verification_method));
                            }
                            if (responseData.verification_document_filename) {
                                setUploadedFileName(responseData.verification_document_filename);
                            }
                            if (responseData.annual_income_bracket) {
                                onInputChange('annualIncomeBracket', reverseMapIncomeBracket(responseData.annual_income_bracket));
                            }
                            if (responseData.business_income_pct !== undefined) {
                                onInputChange('businessIncome', responseData.business_income_pct.toString());
                            }
                            if (responseData.salary_income_pct !== undefined) {
                                onInputChange('salaryIncome', responseData.salary_income_pct.toString());
                            }
                            if (responseData.real_estate_income_pct !== undefined) {
                                onInputChange('realEstateHoldings', responseData.real_estate_income_pct.toString());
                            }
                            if (responseData.equity_market_income_pct !== undefined) {
                                onInputChange('equityStockMarket', responseData.equity_market_income_pct.toString());
                            }
                            if (responseData.inheritance_income_pct !== undefined) {
                                onInputChange('inheritanceWealth', responseData.inheritance_income_pct.toString());
                            }
                            if (responseData.other_income_pct !== undefined) {
                                onInputChange('otherSources', responseData.other_income_pct.toString());
                            }
                            if (responseData.credit_facilities_available) {
                                const amount = Math.floor(parseFloat(responseData.credit_facilities_available));
                                onInputChange('creditFacilities', formatAmount(amount));
                            }
                            if (responseData.sanctioned_but_undrawn_limits) {
                                const amount = Math.floor(parseFloat(responseData.sanctioned_but_undrawn_limits));
                                onInputChange('undrawnLimits', formatAmount(amount));
                            }
                            if (responseData.existing_obligations_summary) {
                                onInputChange('existingObligations', responseData.existing_obligations_summary);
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
        if (!formData.declaredNetWorth) {
            setError('Please enter declared net worth');
            return;
        }
        if (!formData.verificationMethod) {
            setError('Please select verification method');
            return;
        }
        if (!formData.netWorthCertificate && !uploadedFileName) {
            setError('Please upload net worth certificate');
            return;
        }
        if (!formData.annualIncomeBracket) {
            setError('Please select annual income bracket');
            return;
        }

        // Parse percentages as integers
        const businessPct = parseInt(formData.businessIncome) || 0;
        const salaryPct = parseInt(formData.salaryIncome) || 0;
        const realEstatePct = parseInt(formData.realEstateHoldings) || 0;
        const equityPct = parseInt(formData.equityStockMarket) || 0;
        const inheritancePct = parseInt(formData.inheritanceWealth) || 0;
        const otherPct = parseInt(formData.otherSources) || 0;

        // Validate total is 100%
        const exactTotal = businessPct + salaryPct + realEstatePct + equityPct + inheritancePct + otherPct;

        if (exactTotal !== 100) {
            setError(`Source of funds must total exactly 100%. Current total: ${exactTotal}%`);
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

            // Build payload matching backend exactly (with decimal strings for amounts)
            const payload: any = {
                declared_net_worth: `${parseAmount(formData.declaredNetWorth)}.00`,
                verification_method: mapVerificationMethod(formData.verificationMethod),
                verification_document_filename: formData.netWorthCertificate?.name || uploadedFileName,
                annual_income_bracket: mapIncomeBracket(formData.annualIncomeBracket),
                business_income_pct: businessPct,
                salary_income_pct: salaryPct,
                real_estate_income_pct: realEstatePct,
                equity_market_income_pct: equityPct,
                inheritance_income_pct: inheritancePct,
                other_income_pct: otherPct
            };

            // Add optional fields with correct format
            if (formData.creditFacilities && formData.creditFacilities.trim() !== '') {
                payload.credit_facilities_available = `${parseAmount(formData.creditFacilities)}.00`;
            }
            if (formData.undrawnLimits && formData.undrawnLimits.trim() !== '') {
                payload.sanctioned_but_undrawn_limits = `${parseAmount(formData.undrawnLimits)}.00`;
            }
            if (formData.existingObligations && formData.existingObligations.trim() !== '') {
                payload.existing_obligations_summary = formData.existingObligations;
            }

            console.log('Sending payload:', JSON.stringify(payload, null, 2));
            console.log('Data exists?', dataExists);

            // NO ID IN URL - backend uses access token to identify user's record
            const url = dataExists
                ? 'http://offertub-backend.caterhealth.in/api/net-worth/update/'
                : 'http://offertub-backend.caterhealth.in/api/net-worth/create/';
            const method = dataExists ? 'PUT' : 'POST';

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

                const retryResponse = await fetch('http://offertub-backend.caterhealth.in/api/net-worth/update/', {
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
                    throw new Error(retryData?.message || retryData?.detail || 'Failed to update financial strength data');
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

            onNext();

        } catch (err: any) {
            console.error('❌ Error:', err);
            setError(err.message || 'Failed to save financial strength data. Please try again.');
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
                <h2 className="text-3xl font-bold text-[#000A35] mb-2">Financial Strength & Sources</h2>
                <p className="text-sm text-gray-500 mb-8">Verify your financial capacity</p>

                {/* Error Message */}
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm text-red-600">{error}</p>
                    </div>
                )}

                {/* Warning Message about file upload */}
                <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-yellow-800">
                        ⚠️ Note: Due to technical limitations, the file will be stored locally. You may need to upload it separately after registration.
                    </p>
                </div>

                {/* Net Worth Declaration */}
                <div className="mb-8 p-6 bg-white border border-gray-200 rounded-lg">
                    <h3 className="text-base font-semibold text-[#000A35] mb-6">Net Worth Declaration</h3>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-[#000A35] mb-2">
                                Declared Net Worth <span className="text-[#000A35]">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="e.g., 100,00,00,000"
                                value={formData.declaredNetWorth}
                                onChange={(e) => onInputChange('declaredNetWorth', e.target.value)}
                                className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#000A35] mb-2">
                                Verification Method <span className="text-[#000A35]">*</span>
                            </label>
                            <select
                                value={formData.verificationMethod}
                                onChange={(e) => onInputChange('verificationMethod', e.target.value)}
                                className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953] text-[#000A35]"
                            >
                                <option value="">Select verification method</option>
                                <option value="ca-certificate">CA Certificate</option>
                                <option value="bank-statement">Bank Statement</option>
                                <option value="itr">ITR Documents</option>
                                <option value="asset-valuation">Asset Valuation Report</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#000A35] mb-2">
                                Upload CA Net Worth Certificate (PDF, Max 10MB) <span className="text-[#000A35]">*</span>
                            </label>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#D4A953] transition-colors cursor-pointer bg-[#F5F5F5]">
                                <input
                                    type="file"
                                    id="networth-upload"
                                    className="hidden"
                                    accept=".pdf"
                                    onChange={handleFileUpload}
                                />
                                <label htmlFor="networth-upload" className="cursor-pointer flex flex-col items-center gap-1">
                                    <div className='bg-white w-10 h-10 p-2 rounded-md'><FileText className="w-6 h-6 mx-auto mb-3 text-[#D4A953]" /></div>
                                    <p className="text-sm font-medium text-[#000A35] mb-1">Click to upload or drag and drop</p>
                                    <p className="text-xs text-gray-500">PDF files only, maximum 10MB</p>
                                </label>
                                {(formData.netWorthCertificate || uploadedFileName) && (
                                    <p className="text-xs text-green-600 mt-2">✓ {uploadedFileName || formData.netWorthCertificate?.name || 'File uploaded'}</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Income/Turnover Profile */}
                <div className="mb-8 p-6 border border-gray-200 rounded-lg bg-white">
                    <h3 className="text-base font-semibold text-[#000A35] mb-6">Income/Turnover Profile</h3>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-[#000A35] mb-3">
                            Annual Income Bracket <span className="text-[#000A35]">*</span>
                        </label>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { value: '1-5cr', label: '₹1-5 Crore' },
                                { value: '5-10cr', label: '₹5-10 Crore' },
                                { value: '10-25cr', label: '₹10-25 Crore' },
                                { value: '25-50cr', label: '₹25-50 Crore' },
                                { value: '50+cr', label: '₹50+ Crore' }
                            ].map(bracket => (
                                <div
                                    key={bracket.value}
                                    onClick={() => onInputChange('annualIncomeBracket', bracket.value)}
                                    className={`p-4 rounded-lg border-2 cursor-pointer text-center transition-all ${
                                        formData.annualIncomeBracket === bracket.value
                                            ? 'bg-[#FFF9E6] border-[#D4A953]'
                                            : 'bg-white border-gray-200 hover:border-gray-300'
                                    }`}
                                >
                                    <p className="text-sm font-medium text-[#000A35]">{bracket.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Source of Funds */}
                <div className="mb-8 p-6 border border-gray-200 rounded-lg bg-white">
                    <h3 className="text-base font-semibold text-[#000A35] mb-2">Source of Funds</h3>
                    <p className="text-xs text-gray-500 mb-6">Please indicate the percentage breakdown of your fund sources (must total 100%)</p>

                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">Business Income</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="number"
                                        placeholder="0"
                                        value={formData.businessIncome}
                                        onChange={(e) => onInputChange('businessIncome', e.target.value)}
                                        className="flex-1 px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                    />
                                    <span className="text-sm text-gray-500">%</span>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">Salary/Professional Income</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="number"
                                        placeholder="0"
                                        value={formData.salaryIncome}
                                        onChange={(e) => onInputChange('salaryIncome', e.target.value)}
                                        className="flex-1 px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                    />
                                    <span className="text-sm text-gray-500">%</span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">Real Estate Holdings</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="number"
                                        placeholder="0"
                                        value={formData.realEstateHoldings}
                                        onChange={(e) => onInputChange('realEstateHoldings', e.target.value)}
                                        className="flex-1 px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                    />
                                    <span className="text-sm text-gray-500">%</span>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">Equity/Stock Market</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="number"
                                        placeholder="0"
                                        value={formData.equityStockMarket}
                                        onChange={(e) => onInputChange('equityStockMarket', e.target.value)}
                                        className="flex-1 px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                    />
                                    <span className="text-sm text-gray-500">%</span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">Inheritance/Family Wealth</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="number"
                                        placeholder="0"
                                        value={formData.inheritanceWealth}
                                        onChange={(e) => onInputChange('inheritanceWealth', e.target.value)}
                                        className="flex-1 px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                    />
                                    <span className="text-sm text-gray-500">%</span>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">Other</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="number"
                                        placeholder="0"
                                        value={formData.otherSources}
                                        onChange={(e) => onInputChange('otherSources', e.target.value)}
                                        className="flex-1 px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                    />
                                    <span className="text-sm text-gray-500">%</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between p-2 bg-[#F5F5F5] rounded-lg">
                            <div>
                                <span className="text-sm font-semibold text-[#000A35]">Total:</span>
                                <p className="text-xs text-gray-500">Must equal 100%</p>
                            </div>
                            <div>
                                <span className={`text-base font-bold ${calculateTotal() === 100 ? 'text-green-600' : 'text-[#C69A31]'}`}>
                                    {calculateTotal()}%
                                </span>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Bankable Limit */}
                <div className="mb-8 p-6 border border-gray-200 rounded-lg bg-white">
                    <h3 className="text-base font-semibold text-[#000A35] mb-6">Bankable Limit (Optional)</h3>

                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-[#000A35] mb-2">Credit Facilities Available</label>
                            <input
                                type="text"
                                placeholder="Total credit limit"
                                value={formData.creditFacilities}
                                onChange={(e) => onInputChange('creditFacilities', e.target.value)}
                                className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-[#000A35] mb-2">Sanctioned but Undrawn Limits</label>
                            <input
                                type="text"
                                placeholder="Available credit"
                                value={formData.undrawnLimits}
                                onChange={(e) => onInputChange('undrawnLimits', e.target.value)}
                                className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                            />
                        </div>
                    </div>
                </div>

                {/* Existing Obligations */}
                <div className="mb-8 p-6 border border-gray-200 rounded-lg bg-white">
                    <h3 className="text-base font-semibold text-[#000A35] mb-6">Existing Obligations</h3>

                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">Summary of Current Commitments</label>
                        <textarea
                            placeholder="e.g., 3 ongoing projects totaling ₹15 Cr; 2 REIT investments"
                            value={formData.existingObligations}
                            onChange={(e) => onInputChange('existingObligations', e.target.value)}
                            rows={4}
                            maxLength={500}
                            className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953] resize-none"
                        />
                        <p className="text-xs text-gray-500 mt-1">{formData.existingObligations?.length || 0} / 500 characters</p>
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

export default Step5_FinancialStrengthSources;