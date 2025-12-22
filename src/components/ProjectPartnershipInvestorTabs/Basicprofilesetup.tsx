import React, { useEffect, useState, useRef } from 'react';
import { User, Building2, MapPin } from 'lucide-react';

interface Step1Data {
    entityType: 'individual' | 'company' | '';
    fullName: string;
    mobileNumber: string;
    emailId: string;
    alternateContact: string;
    residentialAddress: string;
    city: string;
    state: string;
    pincode: string;
    companyName: string;
    entityTypeCompany: string;
    panNumber: string;
    cinNumber: string;
    contactPersonName: string;
    designation: string;
}

interface Step1Props {
    formData: Step1Data;
    onInputChange: (field: keyof Step1Data, value: any) => void;
    onNext: () => void;
}

const Step1_BasicProfileSetup: React.FC<Step1Props> = ({ formData, onInputChange, onNext }) => {
    const [loading, setLoading] = useState(true);
    const [saveLoading, setSaveLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [dataExists, setDataExists] = useState(false);
    const hasLoadedRef = useRef(false);

    useEffect(() => {
        // Only fetch once using ref
        if (hasLoadedRef.current) return;
        
        const fetchProfileData = async () => {
            try {
                setLoading(true);
                setError(null);
                
                // Try to get the access token
                const accessToken = localStorage.getItem('access_token');
                
                console.log('Access token exists:', !!accessToken);
                
                if (!accessToken) {
                    console.log('No access token found in localStorage');
                    setError('Session expired. Please login again.');
                    setLoading(false);
                    hasLoadedRef.current = true;
                    return;
                }

                console.log('Making API request to fetch investor basic profile...');
                
                const response = await fetch('http://offertub-backend.caterhealth.in/api/investor-basic-profile-ind/get-and-update/', {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${accessToken}`,
                        'Content-Type': 'application/json',
                    },
                });

                console.log('GET Response status:', response.status);

                if (response.status === 401) {
                    console.error('Unauthorized - Token may be expired or invalid');
                    setError('Session expired. Please login again.');
                    localStorage.removeItem('access_token');
                    setLoading(false);
                    hasLoadedRef.current = true;
                    return;
                }

                if (response.ok) {
                    const responseData = await response.json();
                    console.log('Full API Response:', responseData);
                    
                    // Check if data exists
                    if (responseData && Object.keys(responseData).length > 0) {
                        console.log('✅ Existing data found - will use UPDATE on save');
                        setDataExists(true);

                        setTimeout(() => {
                            // Populate common fields
                            if (responseData.alternate_contact_number) {
                                onInputChange('alternateContact', responseData.alternate_contact_number);
                            }
                            if (responseData.residential_address) {
                                onInputChange('residentialAddress', responseData.residential_address);
                            }
                            if (responseData.city) {
                                onInputChange('city', responseData.city);
                            }
                            if (responseData.state) {
                                onInputChange('state', responseData.state);
                            }
                            if (responseData.pin_code) {
                                onInputChange('pincode', responseData.pin_code);
                            }

                            console.log('Basic profile fields populated successfully');
                        }, 100);
                    } else {
                        console.log('✅ No existing data - will use CREATE on save');
                        setDataExists(false);
                    }
                } else {
                    console.log('✅ No existing data found - will use CREATE on save');
                    setDataExists(false);
                }

                // Also fetch main profile for entity type and other fields
                const profileResponse = await fetch('http://offertub-backend.caterhealth.in/api/investor/profile-get/', {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${accessToken}`,
                        'Content-Type': 'application/json',
                    },
                });

                if (profileResponse.ok) {
                    const profileData = await profileResponse.json();
                    console.log('Profile data:', profileData);
                    
                    const profile = profileData?.profile;

                    if (profile && profile.entity_type) {
                        const entityType = profile.entity_type.toLowerCase();
                        
                        setTimeout(() => {
                            // Set entity type
                            onInputChange('entityType', entityType);

                            // Populate fields based on entity type
                            if (entityType === 'individual') {
                                if (profile.full_name) {
                                    onInputChange('fullName', profile.full_name);
                                }
                                if (profile.mobile_number) {
                                    onInputChange('mobileNumber', profile.mobile_number);
                                }
                                if (profile.email) {
                                    onInputChange('emailId', profile.email);
                                }
                                if (profile.pan_number) {
                                    onInputChange('panNumber', profile.pan_number);
                                }
                                
                                console.log('Individual fields populated successfully');
                            } else if (entityType === 'company') {
                                if (profile.company_name) onInputChange('companyName', profile.company_name);
                                if (profile.contact_person_name) onInputChange('contactPersonName', profile.contact_person_name);
                                if (profile.pan_number) onInputChange('panNumber', profile.pan_number);
                                if (profile.cin_number) onInputChange('cinNumber', profile.cin_number);
                                if (profile.designation) onInputChange('designation', profile.designation);
                                if (profile.entity_type_company) onInputChange('entityTypeCompany', profile.entity_type_company);
                                
                                console.log('Company fields populated successfully');
                            }
                        }, 150);
                    }
                }
            } catch (error) {
                console.error('Error fetching profile data:', error);
                setError('Failed to load profile data. You can still fill the form manually.');
            } finally {
                setLoading(false);
                hasLoadedRef.current = true;
            }
        };

        fetchProfileData();
    }, []);

    const handleSaveAndContinue = async () => {
        setError(null);

        // Validation
        if (!formData.entityType) {
            setError('Please select entity type');
            return;
        }

        if (formData.entityType === 'individual') {
            if (!formData.fullName || !formData.mobileNumber || !formData.emailId || 
                !formData.residentialAddress || !formData.city || !formData.state || !formData.pincode) {
                setError('Please fill all required fields for Individual');
                return;
            }
        }

        if (formData.entityType === 'company') {
            if (!formData.companyName || !formData.entityTypeCompany || !formData.panNumber || 
                !formData.contactPersonName || !formData.designation) {
                setError('Please fill all required fields for Company');
                return;
            }
        }

        try {
            setSaveLoading(true);

            const accessToken = localStorage.getItem('access_token');
            if (!accessToken) {
                setError('Session expired. Please login again.');
                setSaveLoading(false);
                return;
            }

            // Build payload for basic profile endpoint
            const payload: any = {
                residential_address: formData.residentialAddress,
                city: formData.city,
                state: formData.state,
                pin_code: formData.pincode
            };

            // Add optional field
            if (formData.alternateContact && formData.alternateContact.trim() !== '') {
                payload.alternate_contact_number = formData.alternateContact;
            }

            console.log('Sending payload:', JSON.stringify(payload, null, 2));
            console.log('Data exists?', dataExists);

            // This endpoint handles both GET and UPDATE with same URL
            const url = 'http://offertub-backend.caterhealth.in/api/investor-basic-profile-ind/get-and-update/';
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
            console.log('Response body:', responseText);

            /* 🔁 Fallback if backend says already exists */
            if (!response.ok && responseText.includes('already exists')) {
                console.log('⚠️ Got "already exists" error - switching to UPDATE...');
                setDataExists(true);

                const retryResponse = await fetch(url, {
                    method: 'PUT',
                    headers: {
                        'Authorization': `Bearer ${accessToken}`,
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(payload)
                });

                const retryText = await retryResponse.text();
                console.log('Retry response status:', retryResponse.status);
                console.log('Retry response body:', retryText);

                if (!retryResponse.ok) {
                    throw new Error(retryText || 'Failed to update basic profile');
                }

                const retryData = retryText ? JSON.parse(retryText) : null;
                console.log('✅ Retry success! Response:', retryData);

                // Mark as existing and proceed
                if (!dataExists) {
                    setDataExists(true);
                }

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
                    } else if (errorData?.error) {
                        throw new Error(errorData.error);
                    }
                } catch (parseErr) {
                    throw new Error(responseText || 'Failed to save basic profile');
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
            setError(err.message || 'Failed to save basic profile. Please try again.');
        } finally {
            setSaveLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="max-w-5xl mx-auto flex items-center justify-center h-64">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#D4A953] mx-auto"></div>
                    <p className="mt-4 text-[#656565]">Loading profile data...</p>
                </div>
            </div>
        );
    }

    // Check if entity type has been set from API (this disables the other option)
    const isEntityTypeLocked = formData.entityType !== '';

    return (
        <div className="max-w-5xl mx-auto">
            <div className="">
                <h2 className="text-3xl font-bold text-[#000A35] mb-2">Basic Profile Setup</h2>
                <p className="text-sm text-[#656565] mb-8">Let's start with your basic information</p>

                {/* Error Message */}
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm text-red-600">⚠️ {error}</p>
                    </div>
                )}

                <div className="bg-white rounded-[16px] border border-[#E5E5E5] p-8 mb-8">
                    <div className="mb-8">
                        <label className="block text-sm font-medium text-[#000A35] mb-4">
                            Entity Type <span className="text-[#000A35]">*</span>
                        </label>
                        <div className="grid grid-cols-2 gap-4">
                            {/* Individual Investor Card */}
                            <div
                                onClick={() => {
                                    if (!isEntityTypeLocked) {
                                        onInputChange('entityType', 'individual');
                                    }
                                }}
                                className={`p-6 rounded-lg border-2 transition-all ${
                                    formData.entityType === 'individual'
                                        ? 'bg-[#FFF9E6] border-[#D4A953]'
                                        : isEntityTypeLocked && formData.entityType === 'company'
                                        ? 'bg-gray-100 border-gray-200 opacity-50 cursor-not-allowed'
                                        : 'bg-[#F5F5F5] border-gray-200 cursor-pointer'
                                }`}
                            >
                                <div className="flex items-start gap-4">
                                    <User className="w-6 h-6 text-[#D4A953]" />
                                    <div>
                                        <h3 className="text-base font-semibold text-[#000A35]">Individual Investor</h3>
                                        <p className="text-sm text-gray-500 mt-1">Personal investment capacity</p>
                                    </div>
                                </div>
                            </div>

                            {/* Company/Corporate Card */}
                            <div
                                onClick={() => {
                                    if (!isEntityTypeLocked) {
                                        onInputChange('entityType', 'company');
                                    }
                                }}
                                className={`p-6 rounded-lg border-2 transition-all ${
                                    formData.entityType === 'company'
                                        ? 'bg-[#FFF9E6] border-[#D4A953]'
                                        : isEntityTypeLocked && formData.entityType === 'individual'
                                        ? 'bg-gray-100 border-gray-200 opacity-50 cursor-not-allowed'
                                        : 'bg-[#F5F5F5] border-gray-200 cursor-pointer'
                                }`}
                            >
                                <div className="flex items-start gap-4">
                                    <Building2 className="w-6 h-6 text-[#D4A953]" />
                                    <div>
                                        <h3 className="text-base font-semibold text-[#000A35]">Company/Corporate Entity</h3>
                                        <p className="text-sm text-gray-500 mt-1">Corporate investment</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Individual Form Fields */}
                    {formData.entityType === 'individual' && (
                        <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        Full Name (as per PAN) <span className="text-[#000A35]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Enter full name"
                                        value={formData.fullName}
                                        onChange={(e) => onInputChange('fullName', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                        disabled
                                    />
                                    <p className="text-xs text-gray-500 mt-1">From registration profile</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        Mobile Number <span className="text-[#000A35]">*</span>
                                    </label>
                                    <input
                                        type="tel"
                                        placeholder="10-digit mobile number"
                                        value={formData.mobileNumber}
                                        onChange={(e) => onInputChange('mobileNumber', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                        disabled
                                    />
                                    <p className="text-xs text-gray-500 mt-1">From registration profile</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        Email ID <span className="text-[#000A35]">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="Enter email address"
                                        value={formData.emailId}
                                        onChange={(e) => onInputChange('emailId', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                        disabled
                                    />
                                    <p className="text-xs text-gray-500 mt-1">From registration profile</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        Alternate Contact Number
                                    </label>
                                    <input
                                        type="tel"
                                        placeholder="Optional"
                                        value={formData.alternateContact}
                                        onChange={(e) => onInputChange('alternateContact', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                    />
                                </div>
                            </div>

                            <div className="mb-4">
                                <div className="flex items-center gap-2 mb-4">
                                    <MapPin className='w-4 h-4' color='#C69A31' /> 
                                    <h3 className="text-sm font-semibold text-[#000A35]">Location Information</h3>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">
                                    Residential Address <span className="text-[#000A35]">*</span>
                                </label>
                                <textarea
                                    placeholder="Enter complete address"
                                    value={formData.residentialAddress}
                                    onChange={(e) => onInputChange('residentialAddress', e.target.value)}
                                    rows={3}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                />
                            </div>

                            <div className="grid grid-cols-3 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        City <span className="text-[#000A35]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Enter city"
                                        value={formData.city}
                                        onChange={(e) => onInputChange('city', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        State <span className="text-[#000A35]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Enter state"
                                        value={formData.state}
                                        onChange={(e) => onInputChange('state', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        PIN Code <span className="text-[#000A35]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="6-digit PIN"
                                        value={formData.pincode}
                                        onChange={(e) => onInputChange('pincode', e.target.value)}
                                        maxLength={6}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Company Form Fields */}
                    {formData.entityType === 'company' && (
                        <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        Company Name <span className="text-[#000A35]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Enter company name"
                                        value={formData.companyName}
                                        onChange={(e) => onInputChange('companyName', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                        disabled
                                    />
                                    <p className="text-xs text-gray-500 mt-1">From registration profile</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        Entity Type <span className="text-[#000A35]">*</span>
                                    </label>
                                    <select
                                        value={formData.entityTypeCompany}
                                        onChange={(e) => onInputChange('entityTypeCompany', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg text-[#656565] focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                        disabled
                                    >
                                        <option value="">Select type</option>
                                        <option value="pvt">Private Limited</option>
                                        <option value="public">Public Limited</option>
                                    </select>
                                    <p className="text-xs text-gray-500 mt-1">From registration profile</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        PAN Number <span className="text-[#000A35]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="E.g., ABCDE1234F"
                                        value={formData.panNumber}
                                        onChange={(e) => onInputChange('panNumber', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                        disabled
                                    />
                                    <p className="text-xs text-gray-500 mt-1">From registration profile</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        CIN Number
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Corporate Identification Number"
                                        value={formData.cinNumber}
                                        onChange={(e) => onInputChange('cinNumber', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                        disabled
                                    />
                                    <p className="text-xs text-gray-500 mt-1">From registration profile</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        Contact Person Name <span className="text-[#000A35]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Enter contact person name"
                                        value={formData.contactPersonName}
                                        onChange={(e) => onInputChange('contactPersonName', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                        disabled
                                    />
                                    <p className="text-xs text-gray-500 mt-1">From registration profile</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        Designation <span className="text-[#000A35]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="e.g., Director, Partner"
                                        value={formData.designation}
                                        onChange={(e) => onInputChange('designation', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                        disabled
                                    />
                                    <p className="text-xs text-gray-500 mt-1">From registration profile</p>
                                </div>
                            </div>

                            <div className="mb-4">
                                <div className="flex items-center gap-2 mb-4 mt-6">
                                    <MapPin className='w-4 h-4' color='#C69A31' /> 
                                    <h3 className="text-sm font-semibold text-[#000A35]">Additional Contact Information</h3>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">
                                    Alternate Contact Number
                                </label>
                                <input
                                    type="tel"
                                    placeholder="Optional"
                                    value={formData.alternateContact}
                                    onChange={(e) => onInputChange('alternateContact', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">
                                    Residential Address <span className="text-[#000A35]">*</span>
                                </label>
                                <textarea
                                    placeholder="Enter complete address"
                                    value={formData.residentialAddress}
                                    onChange={(e) => onInputChange('residentialAddress', e.target.value)}
                                    rows={3}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                />
                            </div>

                            <div className="grid grid-cols-3 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        City <span className="text-[#000A35]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Enter city"
                                        value={formData.city}
                                        onChange={(e) => onInputChange('city', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        State <span className="text-[#000A35]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Enter state"
                                        value={formData.state}
                                        onChange={(e) => onInputChange('state', e.target.value)}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#000A35] mb-2">
                                        PIN Code <span className="text-[#000A35]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="6-digit PIN"
                                        value={formData.pincode}
                                        onChange={(e) => onInputChange('pincode', e.target.value)}
                                        maxLength={6}
                                        className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex items-center justify-between mt-8 pt-6 border-t">
                    <button className="px-6 py-2.5 text-sm font-medium text-gray-400 cursor-not-allowed bg-white rounded-lg">
                        ← Previous
                    </button>
                    <span className="text-sm text-gray-400">Last saved: Just now</span>
                    <button
                        onClick={handleSaveAndContinue}
                        disabled={saveLoading}
                        className="px-8 py-2.5 text-sm font-semibold text-white bg-[#D4A953] rounded-lg hover:bg-[#C69A31] disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                        {saveLoading ? (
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

export default Step1_BasicProfileSetup;