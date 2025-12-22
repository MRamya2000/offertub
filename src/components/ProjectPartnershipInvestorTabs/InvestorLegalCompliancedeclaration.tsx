import React, { useState, useEffect, useRef } from 'react';

interface Step8Props {
    formData: any;
    onInputChange: (field: any, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const Step8_LegalComplianceDeclarations: React.FC<Step8Props> = ({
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

    const toggleDeclaration = (field: string) => {
        onInputChange(field, !formData[field]);
    };

    /* -------- Fetch Existing Data -------- */
    useEffect(() => {
        if (hasLoadedRef.current) return;

        const fetchDeclarations = async () => {
            const token = localStorage.getItem('access_token');
            if (!token) {
                setFetchLoading(false);
                hasLoadedRef.current = true;
                return;
            }

            try {
                const res = await fetch(
                    'http://offertub-backend.caterhealth.in/api/legal-compliance-declaration/get/',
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

                    if (data && Object.keys(data).length > 0) {
                        console.log('✅ Existing data found - data already saved, can proceed directly');
                        setDataExists(true);

                        // Populate form
                        setTimeout(() => {
                            if (data.confirm_legitimate_funds !== undefined) {
                                onInputChange('amlCompliance', data.confirm_legitimate_funds);
                            }
                            if (data.confirm_legal_sources !== undefined) {
                                onInputChange('legalFunds', data.confirm_legal_sources);
                            }
                            if (data.consent_background_verification !== undefined) {
                                onInputChange('backgroundVerification', data.consent_background_verification);
                            }
                            if (data.accept_terms_and_partnership !== undefined) {
                                onInputChange('termsAcceptance', data.accept_terms_and_partnership);
                            }
                        }, 100);
                    } else {
                        console.log('✅ No existing data - will use POST on save');
                        setDataExists(false);
                    }
                } else {
                    console.log('✅ No existing data found - will use POST on save');
                    setDataExists(false);
                }
            } catch (err) {
                console.error('Failed to fetch declarations', err);
                setDataExists(false);
            } finally {
                setFetchLoading(false);
                hasLoadedRef.current = true;
            }
        };

        fetchDeclarations();
    }, []);

    /* -------- All declarations must be checked -------- */
    const allChecked =
        formData.amlCompliance &&
        formData.legalFunds &&
        formData.backgroundVerification &&
        formData.termsAcceptance;

    /* -------- Save Handler -------- */
    const handleSaveAndContinue = async () => {
        setError(null);

        if (!allChecked) {
            setError('Please accept all declarations to continue');
            return;
        }

        // If data already exists, just proceed to next step without API call
        if (dataExists) {
            console.log('✅ Data already exists, proceeding to next step...');
            onNext();
            return;
        }

        const token = localStorage.getItem('access_token');
        if (!token) {
            setError('Session expired. Please login again.');
            return;
        }

        const payload = {
            confirm_legitimate_funds: formData.amlCompliance,
            confirm_legal_sources: formData.legalFunds,
            consent_background_verification: formData.backgroundVerification,
            accept_terms_and_partnership: formData.termsAcceptance
        };

        try {
            setLoading(true);

            console.log('Sending payload:', JSON.stringify(payload, null, 2));

            const url = 'http://offertub-backend.caterhealth.in/api/legal-compliance-declaration/create/';

            console.log(`🔄 Using POST to: ${url}`);

            const res = await fetch(url, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            const responseText = await res.text();
            console.log('Response status:', res.status);
            console.log('Response body:', responseText);

            // If already exists, mark as existing and proceed
            if (!res.ok && responseText.includes('already exists')) {
                console.log('✅ Declaration already exists, proceeding to next step...');
                setDataExists(true);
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
                    } else if (errorData?.error) {
                        throw new Error(errorData.error);
                    }
                } catch (parseErr) {
                    throw new Error(responseText || 'Failed to save declarations');
                }
            }

            // Parse success response
            const responseData = responseText ? JSON.parse(responseText) : null;
            console.log('✅ Success! Response:', responseData);

            // Mark as existing after successful save
            setDataExists(true);

            onNext();

        } catch (err: any) {
            console.error('❌ Error:', err);
            setError(err.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    /* -------- Loading State -------- */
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
                <h2 className="text-3xl font-bold text-[#000A35] mb-2">
                    Legal & Compliance Declarations
                </h2>
                <p className="text-sm text-gray-500 mb-8">
                    Important legal declarations and consents
                </p>

                {/* Error */}
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm text-red-600">{error}</p>
                    </div>
                )}

                {/* Success message if data already exists */}
                {dataExists && (
                    <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-sm text-green-700">✓ Your declarations have been saved. You can proceed to the next step.</p>
                    </div>
                )}

                {/* Declarations */}
                <div className="p-6 border border-gray-200 rounded-lg bg-white">
                    <div className="space-y-4">
                        {[
                            {
                                key: 'amlCompliance',
                                label:
                                    'I confirm that my funds are from legitimate sources and I comply with AML regulations'
                            },
                            {
                                key: 'legalFunds',
                                label:
                                    'I declare that the investment funds are from legal and disclosed sources'
                            },
                            {
                                key: 'backgroundVerification',
                                label:
                                    'I consent to background verification and due diligence checks'
                            },
                            {
                                key: 'termsAcceptance',
                                label:
                                    "I accept the platform's Terms of Service and Partnership Agreement"
                            }
                        ].map(({ key, label }) => {
                            const isChecked = formData[key];

                            return (
                                <label
                                    key={key}
                                    className="flex items-start gap-3 cursor-pointer group"
                                >
                                    <div
                                        onClick={() => toggleDeclaration(key)}
                                        className={`w-5 h-5 mt-0.5 flex items-center justify-center border rounded transition-all
                                            ${
                                                isChecked
                                                    ? 'bg-[#5E5E5E]'
                                                    : 'bg-white border-gray-300'
                                            }`}
                                    />
                                    <span className="text-sm text-[#000A35]">
                                        {label}
                                    </span>
                                </label>
                            );
                        })}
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
                        disabled={!allChecked || loading}
                        className={`px-8 py-2.5 text-sm font-semibold text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2
                            ${
                                allChecked
                                    ? 'bg-[#D4A953] hover:bg-[#C69A31]'
                                    : 'bg-gray-300'
                            }`}
                    >
                        {loading ? (
                            <>
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                Saving...
                            </>
                        ) : (
                            dataExists ? 'Continue' : 'Save & Continue'
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Step8_LegalComplianceDeclarations;