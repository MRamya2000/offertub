import axios from 'axios';

const API_BASE_URL = 'http://offertub-backend.caterhealth.in/api/project-owner';

// Define interfaces
interface ResidentialPropertyRequest {
    property_name: string;
    property_category: string;
    property_type: string;
    developer_name: string;
    rera_registration_number?: string;
    legal_status?: string;
    survey_number?: string;

    address_line_1?: string;
    address_line_2?: string;
    city: string;
    state: string;
    pincode: string;
    landmark?: string;
    google_maps_pin?: string;
    latitude?: string;
    longitude?: string;

    total_land_area?: string;
    total_super_built_up_area?: string;
    total_built_up_area?: string;
    total_carpet_area?: string;
    total_price: string;

    total_towers?: number;
    total_floors_per_tower?: number;
    type_of_apartment?: string;
    no_of_bedrooms?: number;
    no_of_bathrooms?: number;
    no_of_balconies?: number;
    total_units?: string;

    construction_status: string;
    launch_date?: string;
    possession_date?: string;

    main_image_filenames?: string;
    sqft_calc_type?: string;

    general_search?: boolean;
    ot_exclusive?: boolean;
    pre_launch?: boolean;
    syndicate_open_for_investment?: number;

    uds_yoy_in_percentage?: number;
    uds_percentage?: number;

    early_bird_offer_start_date?: string;
    early_bird_offer_end_date?: string;
    early_bird_description?: string;
    early_bird_price?: string;
    post_early_bird_price?: string;

    investment_lock_in_period_years?: number;
    guaranteed_return_percentage_per_annum?: number;
    return_structure?: string;
    terms_and_conditions?: string;
    guarantee_provider?: string;
    guarantee_certificate_key?: string;

    // Villa specific
    furnishing_status?: string;
    
    // Studio apartment specific
    lease_duration?: string;
    
    // Service apartment specific
    operator_name?: string;
    
    // Penthouse specific
    total_units_in_project?: string;
    terrace_area?: string;
    duplex_triplex?: string;
}

interface ResidentialPropertyResponse {
    message: string;
    property_id: number;
    price_per_sqft: number;
    early_bird_offer_percentage: number | null;
    gr_price_per_year: number | null;
    gr_profit_amount: number | null;
    uploads: {
        main_image_upload: {
            url: string;
            key: string;
            expires_in: number;
        } | null;
        guarantee_certificate_upload: {
            url: string;
            key: string;
            expires_in: number;
        } | null;
    };
}

// Helper function to format dates to YYYY-MM-DD
const formatDate = (dateString: string | undefined): string | undefined => {
    if (!dateString || dateString.trim() === '') {
        return undefined;
    }
    
    // If already in YYYY-MM-DD format, return as is
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
        return dateString;
    }
    
    // Handle DD-MM-YYYY format (e.g., "20-12-2025")
    if (/^\d{2}-\d{2}-\d{4}$/.test(dateString)) {
        const [day, month, year] = dateString.split('-');
        return `${year}-${month}-${day}`;
    }
    
    // Try parsing as Date object
    try {
        const date = new Date(dateString);
        if (!isNaN(date.getTime())) {
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            return `${year}-${month}-${day}`;
        }
    } catch (e) {
        console.warn('Could not parse date:', dateString);
    }
    
    return undefined;
};

// Get auth token from localStorage
const getAuthToken = (): string | null => {
    // Check multiple possible token locations
    // Check localStorage first, then sessionStorage (for "Remember Me" feature)
    const possibleKeys = [
        'access_token',      // ← Your login saves it here!
        'accessToken',
        'authToken',
        'token',
        'jwt',
        'auth_token',
        'bearer_token'
    ];
    
    console.log('🔑 Searching for auth token...');
    
    // Check localStorage
    for (const key of possibleKeys) {
        const token = localStorage.getItem(key);
        if (token) {
            console.log(`✅ Token found in localStorage["${key}"]`);
            console.log('Token preview:', token.substring(0, 20) + '...');
            return token;
        }
    }
    
    // Check sessionStorage (if "Remember Me" was not checked)
    for (const key of possibleKeys) {
        const token = sessionStorage.getItem(key);
        if (token) {
            console.log(`✅ Token found in sessionStorage["${key}"]`);
            console.log('Token preview:', token.substring(0, 20) + '...');
            return token;
        }
    }
    
    // Also check for nested JSON objects
    try {
        const userStr = localStorage.getItem('user') || sessionStorage.getItem('user');
        if (userStr) {
            const user = JSON.parse(userStr);
            if (user.token || user.accessToken || user.access_token) {
                const token = user.token || user.accessToken || user.access_token;
                console.log('✅ Token found in user object');
                return token;
            }
        }
    } catch (e) {
        // Ignore parse errors
    }
    
    console.log('❌ No token found in localStorage or sessionStorage');
    console.log('Available localStorage keys:', Object.keys(localStorage));
    console.log('Available sessionStorage keys:', Object.keys(sessionStorage));
    return null;
};

// Map form data to API request format
export const mapFormDataToResidentialApiRequest = (
    formData: any
): ResidentialPropertyRequest => {
    console.log('🔄 Mapping form data to API request...');
    console.log('Input form data:', formData);
    
    // Determine property type - could be in propertyType or propertyCategory
    let propertyType = formData.propertyType?.toLowerCase() || '';
    const propertyCategory = formData.propertyCategory?.toLowerCase() || '';
    
    // If propertyCategory looks like a type (e.g., "apartment/flat"), use it
    const residentialTypes = ['apartment/flat', 'villa', 'studio apartment', 'serviced apartment', 'penthouse', 'row house/town house'];
    if (residentialTypes.includes(propertyCategory)) {
        propertyType = propertyCategory;
    }
    
    const apiData: ResidentialPropertyRequest = {
        // Basic Info
        property_name: formData.propertyName || '',
        property_category: 'residential',
        property_type: propertyType,
        developer_name: formData.developerName || '',
        rera_registration_number: formData.reraNumber || '',
        legal_status: formData.legalStatus || '',
        survey_number: formData.surveyNumber || formData.specifications?.surveyNo || '',

        // Location
        address_line_1: formData.addressLine1 || '',
        address_line_2: formData.addressLine2 || '',
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
        landmark: formData.landmark || '',
        google_maps_pin: formData.googleMapsLink ? formData.googleMapsLink.substring(0, 200) : '',
        latitude: formData.latitude || '',
        longitude: formData.longitude || '',

        // Area & Price
        total_land_area: formData.totalLandArea || formData.specifications?.totalLandArea || '',
        total_super_built_up_area: formData.specifications?.totalSuperBuiltUpArea || formData.specifications?.superBuiltUpArea || '',
        total_built_up_area: formData.specifications?.totalBuiltUpArea || formData.specifications?.builtUpArea || '',
        total_carpet_area: formData.specifications?.totalCarpetArea || formData.specifications?.carpetArea || '',
        total_price: formData.specifications?.totalPrice || '',
        sqft_calc_type: formData.sqftCalcType || formData.specifications?.priceCalculation || 'total_super_built_up_area',

        // Property Specs
        total_towers: formData.totalTowers ? parseInt(formData.totalTowers) : (formData.specifications?.totalTowersBlocks ? parseInt(formData.specifications.totalTowersBlocks) : undefined),
        total_floors_per_tower: formData.totalFloors ? parseInt(formData.totalFloors) : (formData.specifications?.totalFloorsPerTower ? parseInt(formData.specifications.totalFloorsPerTower) : undefined),
        type_of_apartment: formData.specifications?.typeOfApartment || formData.specifications?.apartmentType || '',
        no_of_bedrooms: formData.specifications?.numberOfBedrooms ? parseInt(formData.specifications.numberOfBedrooms) : (formData.specifications?.bedrooms ? parseInt(formData.specifications.bedrooms) : undefined),
        no_of_bathrooms: formData.specifications?.numberOfBathrooms ? parseInt(formData.specifications.numberOfBathrooms) : (formData.specifications?.bathrooms ? parseInt(formData.specifications.bathrooms) : undefined),
        no_of_balconies: formData.specifications?.numberOfBalconies ? parseInt(formData.specifications.numberOfBalconies) : (formData.specifications?.balconies ? parseInt(formData.specifications.balconies) : undefined),
        total_units: formData.totalUnits || formData.specifications?.totalUnitsInProject || '',
        construction_status: formData.constructionStatus || formData.specifications?.constructionStatus || '',
        launch_date: formData.launchDate || formData.specifications?.launchDate || undefined,
        possession_date: formData.possessionDate || formData.specifications?.possessionDate || undefined,

        // Placement Options
        general_search: formData.generalSearch || false,
        ot_exclusive: formData.otExclusive || false,
        pre_launch: formData.preLaunch || false,
        syndicate_open_for_investment: formData.syndicateCoInvest ? 1 : 0,

        // UDS
        uds_yoy_in_percentage: formData.udsYoyPercentage ? parseFloat(formData.udsYoyPercentage) : undefined,
        uds_percentage: formData.udsPercentage ? parseFloat(formData.udsPercentage) : undefined,

        // Early Bird - convert date format if needed
        early_bird_offer_start_date: formatDate(formData.offerStartDate),
        early_bird_offer_end_date: formatDate(formData.offerEndDate),
        early_bird_description: formData.earlyBirdDescription || '',
        early_bird_price: formData.earlyBirdPrice || '',
        post_early_bird_price: formData.postEarlyBirdPrice || '',

        // Guaranteed Return
        investment_lock_in_period_years: formData.lockInPeriod ? parseInt(formData.lockInPeriod) : (formData.guaranteedReturnEnabled ? 1 : undefined),
        guaranteed_return_percentage_per_annum: formData.guaranteedReturnPercent ? parseFloat(formData.guaranteedReturnPercent) : undefined,
        return_structure: formData.returnStructure || '',
        terms_and_conditions: formData.termsConditions || '',
        guarantee_provider: formData.guaranteeProvider || '',

        // File uploads - just the filename for presign request
        main_image_filenames: formData.mainImageFile?.name || '',
        guarantee_certificate_key: formData.guaranteeCertificate?.name || '',
    };

    // Type-specific fields
    if (formData.propertyType?.toLowerCase() === 'villa') {
        // Villa fields are already in base
    }

    if (formData.propertyType?.toLowerCase() === 'studio apartment') {
        apiData.furnishing_status = formData.specifications?.furnishingStatus || '';
    }

    if (formData.propertyType?.toLowerCase() === 'serviced apartment') {
        apiData.furnishing_status = formData.specifications?.furnishingStatus || '';
        apiData.lease_duration = formData.specifications?.leaseDuration || '';
        apiData.operator_name = formData.specifications?.operatorName || '';
    }

    if (formData.propertyType?.toLowerCase() === 'penthouse') {
        apiData.total_units_in_project = formData.specifications?.totalUnitsInProject || '';
        apiData.terrace_area = formData.specifications?.terraceArea || '';
        apiData.duplex_triplex = formData.specifications?.duplexTriplex || '';
    }

    console.log('✅ Mapped API data:', apiData);
    console.log('Key fields check:');
    console.log('  - property_type:', apiData.property_type);
    console.log('  - property_category:', apiData.property_category);
    console.log('  - construction_status:', apiData.construction_status);
    console.log('  - total_price:', apiData.total_price);
    
    // Check for fields that might be too long (database limit is 200 chars for most fields)
    Object.entries(apiData).forEach(([key, value]) => {
        if (typeof value === 'string' && value.length > 200) {
            console.warn(`⚠️ WARNING: Field "${key}" is too long (${value.length} chars, max 200)`);
            console.warn(`   Value: ${value.substring(0, 100)}...`);
        }
    });
    
    // Clean up the data - remove empty strings and undefined values
    const cleanedData: any = {};
    Object.keys(apiData).forEach(key => {
        let value = apiData[key as keyof ResidentialPropertyRequest];
        
        // Truncate strings that are too long (max 200 chars for most fields)
        if (typeof value === 'string' && value.length > 200) {
            console.warn(`✂️ Truncating field "${key}" from ${value.length} to 200 chars`);
            value = value.substring(0, 200);
        }
        
        // Only include non-empty values
        if (value !== '' && value !== null && value !== undefined) {
            cleanedData[key] = value;
        }
    });
    
    console.log('🧹 Cleaned API data (removed empty strings, truncated long fields):', cleanedData);
    
    return cleanedData as ResidentialPropertyRequest;
};

// Create Residential Property
export const createResidentialProperty = async (
    data: ResidentialPropertyRequest
): Promise<ResidentialPropertyResponse> => {
    try {
        const token = getAuthToken();
        
        if (!token) {
            console.error('❌ No authentication token found!');
            console.log('📋 Available localStorage keys:', Object.keys(localStorage));
            throw new Error(
                'Authentication token not found. Please login first. ' +
                'If you are logged in, check the browser console for token location details.'
            );
        }
        
        // Get token type (default to Bearer if not found)
        const tokenType = localStorage.getItem('token_type') || 
                         sessionStorage.getItem('token_type') || 
                         'Bearer';

        console.log('📤 Sending POST request to:', `${API_BASE_URL}/residential/upload-property/`);
        console.log('📦 Request payload:', data);
        console.log('🔐 Authorization header:', `${tokenType} ${token.substring(0, 20)}...`);

        const response = await axios.post<ResidentialPropertyResponse>(
            `${API_BASE_URL}/residential/upload-property/`,
            data,
            {
                headers: {
                    'Authorization': `${tokenType} ${token}`,
                    'Content-Type': 'application/json',
                }
            }
        );

        console.log('✅ API Response:', response.data);
        return response.data;
    } catch (error: any) {
        console.error('❌ Error creating residential property:', error);
        
        if (error.response) {
            // Server responded with error
            console.error('Response status:', error.response.status);
            console.error('Response data:', error.response.data);
            console.error('Response headers:', error.response.headers);
            
            // Try to extract meaningful error message
            let errorMessage = 'Failed to create property';
            
            if (error.response.data) {
                // Check various error formats
                if (typeof error.response.data === 'string') {
                    errorMessage = error.response.data;
                } else if (error.response.data.error) {
                    errorMessage = error.response.data.error;
                } else if (error.response.data.message) {
                    errorMessage = error.response.data.message;
                } else if (error.response.data.detail) {
                    errorMessage = error.response.data.detail;
                } else {
                    // Show the whole error object
                    errorMessage = JSON.stringify(error.response.data);
                }
            }
            
            // Handle token expiration
            if (error.response.status === 401 || error.response.data?.code === 'token_not_valid') {
                // Clear expired tokens
                localStorage.removeItem('access_token');
                localStorage.removeItem('refresh_token');
                sessionStorage.removeItem('access_token');
                sessionStorage.removeItem('refresh_token');
                
                throw new Error(
                    'Your session has expired. Please login again. Redirecting to login page...'
                );
            }
            
            // Handle 500 errors with more detail
            if (error.response.status === 500) {
                console.error('🔥 SERVER ERROR - Check backend logs for details');
                console.error('Sent data:', error.config.data);
                throw new Error(`Server error: ${errorMessage}. Check console for details.`);
            }
            
            // Handle specific error cases
            if (error.response.data?.missing_fields) {
                throw new Error(`Missing required fields: ${error.response.data.missing_fields.join(', ')}`);
            }
            
            if (error.response.data?.invalid_fields) {
                throw new Error(`Invalid fields: ${error.response.data.invalid_fields.join(', ')}`);
            }
            
            if (error.response.data?.restricted_fields) {
                throw new Error(`Restricted fields: ${error.response.data.restricted_fields.join(', ')}`);
            }
            
            throw new Error(errorMessage);
        } else if (error.request) {
            // Request made but no response
            throw new Error('No response from server. Please check your connection.');
        } else {
            // Error in request setup
            throw new Error(error.message || 'Failed to create property');
        }
    }
};

// Upload file to S3 presigned URL
export const uploadFileToS3 = async (
    presignedUrl: string,
    file: File
): Promise<void> => {
    try {
        await axios.put(presignedUrl, file, {
            headers: {
                'Content-Type': file.type,
            }
        });
    } catch (error: any) {
        console.error('Error uploading file to S3:', error);
        throw new Error('Failed to upload file. Please try again.');
    }
};

// Complete flow: Create property and upload files
export const createPropertyWithFiles = async (
    formData: any
): Promise<{
    propertyData: ResidentialPropertyResponse;
    uploadSuccess: boolean;
}> => {
    // Step 1: Create property and get presigned URLs
    const apiData = mapFormDataToResidentialApiRequest(formData);
    const propertyResponse = await createResidentialProperty(apiData);

    let uploadSuccess = true;

    // Step 2: Upload files if presigned URLs are provided
    try {
        if (propertyResponse.uploads.main_image_upload && formData.mainImageFile) {
            await uploadFileToS3(
                propertyResponse.uploads.main_image_upload.url,
                formData.mainImageFile
            );
        }

        if (propertyResponse.uploads.guarantee_certificate_upload && formData.guaranteeCertificate) {
            await uploadFileToS3(
                propertyResponse.uploads.guarantee_certificate_upload.url,
                formData.guaranteeCertificate
            );
        }
    } catch (uploadError) {
        console.error('File upload error:', uploadError);
        uploadSuccess = false;
    }

    return {
        propertyData: propertyResponse,
        uploadSuccess
    };
};