import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Step9Props {
    formData: any;
    onInputChange: (field: any, value: any) => void;
    onPrevious: () => void;
}

const Step9_ReviewSubmitApplication: React.FC<Step9Props> = ({ formData, onPrevious }) => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [reviewData, setReviewData] = useState<any>(null);
    const [declarations, setDeclarations] = useState({
        informationCorrect: false,
        termsAccepted: false
    });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const hasLoadedRef = useRef(false);

    // Fetch review data on mount
    useEffect(() => {
        if (hasLoadedRef.current) return;

        const fetchReviewData = async () => {
            const token = localStorage.getItem('access_token');
            if (!token) {
                setError('Session expired. Please login again.');
                setFetchLoading(false);
                hasLoadedRef.current = true;
                return;
            }

            try {
                setFetchLoading(true);
                const response = await fetch(
                    'http://offertub-backend.caterhealth.in/api/review-and-submit-application/',
                    {
                        method: 'GET',
                        headers: {
                            'Authorization': `Bearer ${token}`,
                            'Content-Type': 'application/json'
                        }
                    }
                );

                console.log('Review GET Response status:', response.status);

                if (response.ok) {
                    const data = await response.json();
                    console.log('Review data:', data);
                    setReviewData(data);

                    // Check if already submitted
                    if (data.submitted) {
                        setIsSubmitted(true);
                    }

                    // Pre-populate declarations if they exist
                    if (data.final_declarations) {
                        setDeclarations({
                            informationCorrect: data.final_declarations.declaration_information_correct || false,
                            termsAccepted: data.final_declarations.declaration_terms_accepted || false
                        });
                    }
                } else {
                    console.error('Failed to fetch review data');
                }
            } catch (err) {
                console.error('Error fetching review data:', err);
                setError('Failed to load review data');
            } finally {
                setFetchLoading(false);
                hasLoadedRef.current = true;
            }
        };

        fetchReviewData();
    }, []);

    const toggleDeclaration = (field: 'informationCorrect' | 'termsAccepted') => {
        setDeclarations(prev => ({
            ...prev,
            [field]: !prev[field]
        }));
    };

    const allDeclarationsChecked = declarations.informationCorrect && declarations.termsAccepted;

    const handleSubmit = async () => {
        setError(null);

        if (!allDeclarationsChecked) {
            setError('Please accept all declarations before submitting');
            return;
        }

        const token = localStorage.getItem('access_token');
        if (!token) {
            setError('Session expired. Please login again.');
            return;
        }

        const payload = {
            declaration_information_correct: declarations.informationCorrect,
            declaration_terms_accepted: declarations.termsAccepted
        };

        try {
            setLoading(true);

            console.log('Submitting application with payload:', JSON.stringify(payload, null, 2));

            const response = await fetch(
                'http://offertub-backend.caterhealth.in/api/review-and-submit-application/',
                {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(payload)
                }
            );

            const responseText = await response.text();
            console.log('Submit Response status:', response.status);
            console.log('Submit Response body:', responseText);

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
                    } else if (errorData?.error) {
                        throw new Error(errorData.error);
                    }
                } catch (parseErr) {
                    throw new Error(responseText || 'Failed to submit application');
                }
            }

            // Parse success response
            const responseData = responseText ? JSON.parse(responseText) : null;
            console.log('✅ Application submitted successfully!', responseData);

            // setIsSubmitted(true);
            // navigate('/investor-partnership-dashboard');


            // Show success message and redirect after 2 seconds
            setTimeout(() => {
                navigate('/investor-partnership-dashboard');
            }, 2000);

        } catch (err: any) {
            console.error('❌ Submission error:', err);
            setError(err.message || 'Failed to submit application. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (fetchLoading) {
        return (
            <div className="max-w-5xl mx-auto flex items-center justify-center h-64">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#D4A953] mx-auto"></div>
                    <p className="mt-4 text-[#656565]">Loading review data...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto">
            <div className="p-8">
                <h2 className="text-3xl font-bold text-[#000A35] mb-2">Review & Submit Application</h2>
                <p className="text-sm text-gray-500 mb-8">Please verify all information before submission</p>

                {/* Error Message */}
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm text-red-600">{error}</p>
                    </div>
                )}

                {/* Success Message */}
                {isSubmitted && (
                    <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-sm text-green-700">✓ Application submitted successfully! Redirecting to dashboard...</p>
                    </div>
                )}

                {/* Entity Information */}
                <div className="mb-6 p-6 border border-gray-200 rounded-lg bg-white">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-base font-semibold text-[#000A35]">Entity Information</h3>
                    </div>
                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Entity Type</span>
                            <span className="text-sm font-medium text-[#000A35]">
                                {reviewData?.review_data?.entity_information?.entity_type || 'Not provided'}
                            </span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Full Name</span>
                            <span className="text-sm font-medium text-[#000A35]">
                                {reviewData?.review_data?.entity_information?.full_name || 'Not provided'}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Partnership Preferences */}
                <div className="mb-6 p-6 border border-gray-200 rounded-lg bg-white">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-base font-semibold text-[#000A35]">Partnership Preferences</h3>
                    </div>
                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Partnership Role</span>
                            <span className="text-sm font-medium text-[#000A35]">
                                {reviewData?.review_data?.partnership_preferences?.partnership_role
                                    ? (reviewData.review_data.partnership_preferences.partnership_role === 'silent'
                                        ? 'Silent Partner'
                                        : 'Active Partner')
                                    : 'Not selected'}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Financial Profile */}
                <div className="mb-6 p-6 border border-gray-200 rounded-lg bg-white">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-base font-semibold text-[#000A35]">Financial Profile</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className='bg-[#F5F5F5] p-2 rounded-lg'>
                            <span className="text-sm text-gray-600 block mb-1">Total Capacity</span>
                            <span className="text-sm font-medium text-[#000A35]">
                                ₹{reviewData?.review_data?.financial_profile?.total_capacity?.toLocaleString() || '0'}
                            </span>
                        </div>
                        <div className='bg-[#F5F5F5] p-2 rounded-lg'>
                            <span className="text-sm text-gray-600 block mb-1">Per Project Limit</span>
                            <span className="text-sm font-medium text-[#000A35]">
                                ₹{reviewData?.review_data?.financial_profile?.per_project_limit?.toLocaleString() || '0'}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Document Verification Status */}
                <div className="mb-6 p-6 border border-gray-200 rounded-lg bg-white">
                    <h3 className="text-base font-semibold text-[#000A35] mb-4">Document Verification Status</h3>

                    <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-[#F5F5F5] rounded-lg">
                            <div className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                                <span className="text-sm font-medium text-[#000A35]">Identity Verification</span>
                            </div>
                            <span className={`text-xs font-medium px-3 py-1 rounded-full ${reviewData?.review_data?.document_verification_status?.identity_verification === 'complete'
                                    ? 'text-[#2E7D32] bg-green-100'
                                    : 'text-yellow-700 bg-yellow-100'
                                }`}>
                                {reviewData?.review_data?.document_verification_status?.identity_verification === 'complete'
                                    ? 'Complete'
                                    : 'Pending'}
                            </span>
                        </div>

                        <div className="flex items-center justify-between p-3 bg-[#F5F5F5] rounded-lg">
                            <div className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                                <span className="text-sm font-medium text-[#000A35]">Financial Verification</span>
                            </div>
                            <span className={`text-xs font-medium px-3 py-1 rounded-full ${reviewData?.review_data?.document_verification_status?.financial_verification === 'complete'
                                    ? 'text-[#2E7D32] bg-green-100'
                                    : 'text-yellow-700 bg-yellow-100'
                                }`}>
                                {reviewData?.review_data?.document_verification_status?.financial_verification === 'complete'
                                    ? 'Complete'
                                    : 'Pending'}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Final Declarations */}
                <div className="mb-6 p-6 border border-gray-200 rounded-lg bg-white">
                    <h3 className="text-base font-semibold text-[#000A35] mb-4">Final Declarations</h3>

                    <div className="space-y-4">
                        <label className="flex items-start gap-3 cursor-pointer group">
                            <div
                                onClick={() => toggleDeclaration('informationCorrect')}
                                className={`w-5 h-5 mt-0.5 flex items-center justify-center border rounded transition-all ${declarations.informationCorrect
                                        ? 'bg-[#5E5E5E]'
                                        : 'bg-white border-gray-300'
                                    }`}
                            />
                            <span className="text-sm text-[#000A35]">
                                I confirm that all information provided is accurate and complete to the best of my knowledge
                            </span>
                        </label>

                        <label className="flex items-start gap-3 cursor-pointer group">
                            <div
                                onClick={() => toggleDeclaration('termsAccepted')}
                                className={`w-5 h-5 mt-0.5 flex items-center justify-center border rounded transition-all ${declarations.termsAccepted
                                        ? 'bg-[#5E5E5E]'
                                        : 'bg-white border-gray-300'
                                    }`}
                            />
                            <span className="text-sm text-[#000A35]">
                                I agree to the Terms & Conditions and Privacy Policy governing project partnerships
                            </span>
                        </label>
                    </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-[#D4A953] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-white text-sm font-bold">!</span>
                        </div>
                        <div>
                            <h4 className="text-sm font-semibold text-[#000A35] mb-1">What happens next?</h4>
                            <p className="text-xs text-[#000A35] mb-2">
                                Our team will review your application within 3-5 business days
                            </p>
                            <p className="text-xs text-[#000A35]">
                                Upon approval, you will get access to the exclusive Project Partnerships Dashboard
                            </p>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t">
                    <button
                        onClick={onPrevious}
                        disabled={loading || isSubmitted}
                        className="px-6 py-2.5 text-sm font-medium text-[#000A35] hover:text-[#000A35] bg-white rounded-lg disabled:opacity-50"
                    >
                        ← Previous
                    </button>
                    <span className="text-sm text-gray-400">Last saved: Just now</span>
                    <button
                        onClick={handleSubmit}
                        disabled={!allDeclarationsChecked || loading || isSubmitted}
                        className={`px-8 py-2.5 text-sm font-semibold text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 ${allDeclarationsChecked && !isSubmitted
                                ? 'bg-[#D4A953] hover:bg-[#C69A31]'
                                : 'bg-gray-300'
                            }`}
                    >
                        {loading ? (
                            <>
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                Submitting...
                            </>
                        ) : isSubmitted ? (
                            'Submitted ✓'
                        ) : (
                            'Submit Application'
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Step9_ReviewSubmitApplication;