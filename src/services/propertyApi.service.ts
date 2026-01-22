import axios from 'axios';

const API_BASE_URL = 'http://offertub-backend.caterhealth.in/api/project-owner';

// ==================== INTERFACES ====================
interface PresignedUpload {
    key: string;
    upload_url: string;
}

interface GuaranteeUpload {
    url: string;
    key: string;
    expires_in: number;
}

interface ResidentialPropertyRequest {
    // Basic Info
    property_name: string;
    property_category: string;
    property_type: string;
    developer_name: string;
    rera_registration_number?: string;
    legal_status?: string;
    ownership_type?: string;
    survey_number?: string;

    // Location
    address_line_1?: string;
    address_line_2?: string;
    city: string;
    state: string;
    pincode: string;
    landmark?: string;
    google_maps_pin?: string;
    latitude?: number;
    longitude?: number;

    // Area & Price
    total_land_area?: number;
    total_super_built_up_area?: number;
    total_built_up_area?: number;
    total_carpet_area?: number;
    total_price: number;
    sqft_calc_type?: string;

    // Property Configuration
    configuration_type?: string;
    no_of_bedrooms?: number;
    no_of_bathrooms?: number;
    no_of_balconies?: number;
    furnishing_status: string;
    
    // Building Details
    total_floors_in_building?: number;
    unit_on_floor?: number;
    total_units_in_project?: number;
    total_towers_or_blocks?: number;
    total_floors_in_unit?: number;
    exclusive_amenities: string;
    
    // Row House/Town House specific
    total_units_in_town_row_house?: number;
    
    // Penthouse specific
    terrace_area?: number;
    private_terrace_area?: number;
    duplex_triplex?: string;
    
    // Serviced Apartment specific
    lease_duration?: string;
    operator_name?: string;

    // Construction Status
    construction_status: string;
    launch_date?: string;
    possession_date?: string;

    // Placement Options
    general_search?: boolean;
    ot_exclusive?: boolean;
    pre_launch?: boolean;

    // Syndicate Co-Invest
    total_investment_amount?: number;
    min_investement_per_investor?: number;
    max_no_of_investors?: number;
    lock_in_period?: number;
    investment_terms?: string;

    // UDS Details
    uds_area?: number;
    uds_percentage?: number;

    // Early Bird
    early_bird_offer_start_date?: string;
    early_bird_offer_end_date?: string;
    early_bird_description?: string;
    early_bird_price?: number;
    post_early_bird_price?: number;

    // Guaranteed Return
    investment_lock_in_period_years?: number;
    guaranteed_return_percentage_per_annum?: number;
    return_structure?: string;
    terms_and_conditions?: string;
    guarantee_provider?: string;

    // File uploads - Arrays of filenames
    image_filenames?: string[];
    floor_plan_filenames?: string[];
    legal_document_filenames?: string[];
    video_filenames?: string[];
    uds_document_filenames?: string[];
    guarantee_certificate_key?: string;
}

interface ResidentialPropertyResponse {
    message: string;
    property_id: number;
    price_per_sqft: number | null;
    sqft_calc_type: string;
    gr_price_per_year: number | null;
    gr_profit_amount: number | null;
    uploads: {
        images: PresignedUpload[];
        videos: PresignedUpload[];
        floor_plans: PresignedUpload[];
        legal_documents: PresignedUpload[];
        uds_documents: PresignedUpload[];
        guarantee_certificate_upload: GuaranteeUpload | null;
    };
}

// ==================== HELPER FUNCTIONS ====================

const formatDate = (dateString: string | undefined): string | undefined => {
    if (!dateString || dateString.trim() === '') {
        return undefined;
    }
    
    // Already in YYYY-MM-DD format
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
        return dateString;
    }
    
    // DD-MM-YYYY format
    if (/^\d{2}-\d{2}-\d{4}$/.test(dateString)) {
        const [day, month, year] = dateString.split('-');
        return `${year}-${month}-${day}`;
    }
    
    // Try parsing as date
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

const getAuthToken = (): string | null => {
    const possibleKeys = [
        'access_token',
        'accessToken',
        'authToken',
        'token',
        'jwt',
        'auth_token',
        'bearer_token'
    ];
    
    // Check localStorage
    for (const key of possibleKeys) {
        const token = localStorage.getItem(key);
        if (token) return token;
    }
    
    // Check sessionStorage
    for (const key of possibleKeys) {
        const token = sessionStorage.getItem(key);
        if (token) return token;
    }
    
    // Check user object
    try {
        const userStr = localStorage.getItem('user') || sessionStorage.getItem('user');
        if (userStr) {
            const user = JSON.parse(userStr);
            if (user.token || user.accessToken || user.access_token) {
                return user.token || user.accessToken || user.access_token;
            }
        }
    } catch (e) {
        // Ignore parsing errors
    }
    
    return null;
};

const toNumber = (value: any): number | undefined => {
    if (value === null || value === undefined || value === '') {
        return undefined;
    }
    const num = parseFloat(value);
    return isNaN(num) ? undefined : num;
};

const toInteger = (value: any): number | undefined => {
    if (value === null || value === undefined || value === '') {
        return undefined;
    }
    const num = parseInt(value);
    return isNaN(num) ? undefined : num;
};

// ==================== MAPPING FUNCTION ====================

export const mapFormDataToResidentialApiRequest = (
    formData: any
): ResidentialPropertyRequest => {
    // Determine property type
    let propertyType = formData.propertyType?.toLowerCase() || '';
    const propertyCategory = formData.propertyCategory?.toLowerCase() || '';
    
    // Map frontend property categories to backend property_type values
    const propertyTypeMapping: { [key: string]: string } = {
        'apartment/flat': 'apartment/flat',
        'apartment': 'apartment/flat',
        'flat': 'apartment/flat',
        'villa': 'villa',
        'studio apartment': 'studio apartment',
        'serviced apartment': 'serviced apartment',
        'penthouse': 'penthouse',
        'penthouse/studio apartment': 'penthouse',
        'row house/town house': 'row house/town house',
        'row house': 'row house/town house',
        'town house': 'row house/town house',
        'townhouse': 'row house/town house',
        'independent house': 'independent house'
    };
    
    // Check if property category is a valid residential type
    if (propertyTypeMapping[propertyCategory]) {
        propertyType = propertyTypeMapping[propertyCategory];
    } else if (propertyTypeMapping[propertyType]) {
        propertyType = propertyTypeMapping[propertyType];
    }
    
    // Extract filenames from File objects
    const image_filenames = formData.images?.map((file: File) => file.name) || [];
    const video_filenames = formData.videos?.map((file: File) => file.name) || [];
    const floor_plan_filenames = formData.floorPlans?.map((file: File) => file.name) || [];
    const legal_document_filenames = formData.legalDocuments?.map((file: File) => file.name) || [];
    const uds_document_filenames = formData.udsDocuments?.map((file: File) => file.name) || [];
    const guarantee_certificate_key = formData.guaranteeCertificate?.name;
    
    // Get critical fields - use user's value if provided, otherwise use defaults
    const furnishingStatus = formData.specifications?.furnishingStatus?.trim() 
        ? formData.specifications.furnishingStatus 
        : 'unfurnished';
    
    const exclusiveAmenities = formData.specifications?.exclusiveAmenities?.trim() 
        ? formData.specifications.exclusiveAmenities 
        : 'None';
    
    // Build the API request object
    const apiData: ResidentialPropertyRequest = {
        // ==================== BASIC INFO ====================
        property_name: formData.propertyName || '',
        property_category: 'residential',
        property_type: propertyType,
        developer_name: formData.developerName || '',
        rera_registration_number: formData.reraNumber || undefined,
        legal_status: formData.legalStatus || undefined,
        ownership_type: formData.ownershipType || undefined,
        survey_number: formData.surveyNumber || formData.specifications?.surveyNo || undefined,

        // ==================== LOCATION ====================
        address_line_1: formData.addressLine1 || undefined,
        address_line_2: formData.addressLine2 || undefined,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
        landmark: formData.landmark || undefined,
        google_maps_pin: formData.googleMapsLink?.substring(0, 200) || undefined,
        latitude: toNumber(formData.latitude),
        longitude: toNumber(formData.longitude),

        // ==================== AREA & PRICE ====================
        total_land_area: toNumber(
            formData.totalLandArea || 
            formData.specifications?.totalLandArea
        ),
        total_super_built_up_area: toNumber(
            formData.specifications?.totalSuperBuiltUpArea || 
            formData.specifications?.superBuiltUpArea
        ),
        total_built_up_area: toNumber(
            formData.specifications?.totalBuiltUpArea || 
            formData.specifications?.builtUpArea
        ),
        total_carpet_area: toNumber(
            formData.specifications?.totalCarpetArea || 
            formData.specifications?.carpetArea
        ),
        total_price: toNumber(formData.specifications?.totalPrice || formData.totalPrice) || 0,
        sqft_calc_type: formData.sqftCalcType || 
                        formData.specifications?.priceCalculation || 
                        'total_super_built_up_area',

        // ==================== PROPERTY CONFIGURATION ====================
        configuration_type: formData.specifications?.configurationType || 
                           formData.specifications?.typeOfApartment || 
                           formData.specifications?.apartmentType || 
                           undefined,
        no_of_bedrooms: toInteger(
            formData.specifications?.numberOfBedrooms || 
            formData.specifications?.bedrooms
        ),
        no_of_bathrooms: toInteger(
            formData.specifications?.numberOfBathrooms || 
            formData.specifications?.bathrooms
        ),
        no_of_balconies: toInteger(
            formData.specifications?.numberOfBalconies || 
            formData.specifications?.balconies
        ),
        furnishing_status: furnishingStatus,
        
        // ==================== BUILDING DETAILS ====================
        total_floors_in_building: toInteger(
            formData.totalFloors || 
            formData.specifications?.totalFloorsPerTower ||
            formData.specifications?.totalFloorsInBuilding ||
            formData.specifications?.totalFloors
        ),
        unit_on_floor: toInteger(
            formData.specifications?.unitOnFloor ||
            formData.specifications?.unitsOnFloor
        ),
        total_units_in_project: toInteger(
            formData.totalUnits || 
            formData.specifications?.totalUnitsInProject ||
            formData.specifications?.totalUnits ||
            formData.specifications?.numberOfUnits ||
            formData.specifications?.totalUnitsVillasHouses  // For Villa/Row House backward compatibility
        ),
        total_towers_or_blocks: toInteger(
            formData.totalTowers || 
            formData.specifications?.totalTowersBlocks ||
            formData.specifications?.totalTowersOrBlocks ||
            formData.specifications?.totalTowers ||
            formData.specifications?.numberOfTowers
        ),
        total_floors_in_unit: toInteger(
            formData.specifications?.totalFloorsInUnit ||
            formData.specifications?.floorsInUnit ||
            formData.specifications?.numberOfFloorsInUnit ||
            formData.specifications?.totalFloors  // For Villa backward compatibility
        ),
        exclusive_amenities: exclusiveAmenities,
        
        // ==================== ROW HOUSE/TOWN HOUSE ====================
        ...(propertyType === 'row house/town house' && {
    total_units_in_town_row_house: toInteger(
        formData.specifications?.totalUnitsInTownRowHouse ||
        formData.specifications?.totalUnitsInProject
    )
}),
        
        // ==================== PENTHOUSE ====================
        ...(propertyType === 'penthouse' && {
    terrace_area: toNumber(formData.specifications?.terraceArea),
    private_terrace_area: toNumber(formData.specifications?.privateTerraceArea),
    duplex_triplex: formData.specifications?.duplexTriplex || undefined
}),
        
        // ==================== SERVICED APARTMENT ====================
        ...(propertyType === 'serviced apartment' && {
    lease_duration: formData.specifications?.leaseDuration || undefined,
    operator_name: formData.specifications?.operatorName || undefined
}),

        // ==================== CONSTRUCTION STATUS ====================
        construction_status: formData.constructionStatus || 
                            formData.specifications?.constructionStatus || 
                            '',
        launch_date: formatDate(formData.launchDate || formData.specifications?.launchDate),
        possession_date: formatDate(
            formData.possessionDate || 
            formData.specifications?.possessionDate
        ),

        // ==================== PLACEMENT OPTIONS ====================
        general_search: formData.generalSearch || false,
        ot_exclusive: formData.otExclusive || false,
        pre_launch: formData.preLaunch || false,

        // ==================== SYNDICATE CO-INVEST ====================
        total_investment_amount: toNumber(formData.totalInvestmentAmount),
        min_investement_per_investor: toNumber(formData.minInvestmentPerInvestor),
        max_no_of_investors: toInteger(formData.maxNoOfInvestors),
        lock_in_period: toInteger(formData.lockInPeriod),
        investment_terms: formData.investmentTerms || undefined,

        // ==================== UDS DETAILS ====================
        uds_area: toNumber(formData.udsArea),
        uds_percentage: toNumber(formData.udsPercentage),

        // ==================== EARLY BIRD ====================
        early_bird_offer_start_date: formatDate(formData.offerStartDate),
        early_bird_offer_end_date: formatDate(formData.offerEndDate),
        early_bird_description: formData.earlyBirdDescription || undefined,
        early_bird_price: toNumber(formData.earlyBirdPrice),
        post_early_bird_price: toNumber(formData.postEarlyBirdPrice),

        // ==================== GUARANTEED RETURN ====================
        investment_lock_in_period_years: toInteger(formData.guaranteedReturnLockIn),
        guaranteed_return_percentage_per_annum: toNumber(formData.guaranteedReturnPercent),
        return_structure: formData.returnStructure || undefined,
        terms_and_conditions: formData.termsConditions || undefined,
        guarantee_provider: formData.guaranteeProvider || undefined,

        // ==================== FILE UPLOADS ====================
        image_filenames,
        floor_plan_filenames,
        legal_document_filenames,
        video_filenames,
        uds_document_filenames,
        guarantee_certificate_key,
    };

    // Remove undefined values but keep required fields
    const cleanedData: any = {};
    Object.keys(apiData).forEach(key => {
        const value = apiData[key as keyof ResidentialPropertyRequest];
        
        if (value !== undefined && value !== null && value !== '') {
            cleanedData[key] = value;
        }
    });
    
    // Ensure required defaults are present
    if (!cleanedData.furnishing_status) {
        cleanedData.furnishing_status = 'unfurnished';
    }
    if (!cleanedData.exclusive_amenities) {
        cleanedData.exclusive_amenities = 'None';
    }
    
    // Property-type specific defaults
    const propType = cleanedData.property_type?.toLowerCase() || '';
    
    // Villa-specific: Ensure required fields have values
    if (propType === 'villa') {
        if (!cleanedData.total_units_in_project) {
            cleanedData.total_units_in_project = 1;
        }
        if (!cleanedData.total_floors_in_unit) {
            cleanedData.total_floors_in_unit = 1;
        }
    }
    
    return cleanedData as ResidentialPropertyRequest;
};

// ==================== API FUNCTIONS ====================

export const createResidentialProperty = async (
    data: ResidentialPropertyRequest
): Promise<ResidentialPropertyResponse> => {
    try {
        const token = getAuthToken();
        
        if (!token) {
            throw new Error('Authentication token not found. Please login first.');
        }
        
        const tokenType = localStorage.getItem('token_type') || 
                         sessionStorage.getItem('token_type') || 
                         'Bearer';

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
        
        return response.data;
    } catch (error: any) {
        if (error.response) {
            let errorMessage = 'Failed to create property';
            
            if (error.response.data) {
                if (typeof error.response.data === 'string') {
                    errorMessage = error.response.data;
                } else if (error.response.data.error) {
                    errorMessage = error.response.data.error;
                    
                    if (error.response.data.missing_fields) {
                        errorMessage += `\nMissing fields: ${error.response.data.missing_fields.join(', ')}`;
                    }
                    if (error.response.data.invalid_fields) {
                        errorMessage += `\nInvalid fields: ${error.response.data.invalid_fields.join(', ')}`;
                    }
                    if (error.response.data.restricted_fields) {
                        errorMessage += `\nRestricted fields: ${error.response.data.restricted_fields.join(', ')}`;
                    }
                } else if (error.response.data.message) {
                    errorMessage = error.response.data.message;
                } else if (error.response.data.detail) {
                    errorMessage = error.response.data.detail;
                } else {
                    errorMessage = JSON.stringify(error.response.data);
                }
            }
            
            if (error.response.status === 401 || error.response.data?.code === 'token_not_valid') {
                localStorage.removeItem('access_token');
                localStorage.removeItem('refresh_token');
                sessionStorage.removeItem('access_token');
                sessionStorage.removeItem('refresh_token');
                
                throw new Error('Your session has expired. Please login again.');
            }
            
            throw new Error(errorMessage);
        } else if (error.request) {
            throw new Error('No response from server. Please check your connection.');
        } else {
            throw new Error(error.message || 'Failed to create property');
        }
    }
};

export const uploadFileToS3 = async (
    presignedUrl: string,
    file: File,
    onProgress?: (progress: number) => void
): Promise<void> => {
    try {
        await axios.put(presignedUrl, file, {
            headers: {
                'Content-Type': file.type,
            },
            onUploadProgress: (progressEvent) => {
                if (progressEvent.total && onProgress) {
                    const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                    onProgress(percentCompleted);
                }
            }
        });
    } catch (error: any) {
        throw new Error(`Failed to upload ${file.name}: ${error.message}`);
    }
};

export const createPropertyWithFiles = async (
    formData: any,
    onProgress?: (current: number, total: number, fileName: string) => void
): Promise<{
    propertyData: ResidentialPropertyResponse;
    uploadSuccess: boolean;
    uploadErrors: string[];
}> => {
    // Step 1: Create property and get presigned URLs
    const apiData = mapFormDataToResidentialApiRequest(formData);
    
    // ==================== DEBUG LOGGING ====================
    console.log('='.repeat(60));
    console.log('RESIDENTIAL PROPERTY API REQUEST');
    console.log('='.repeat(60));
    console.log('Property Type:', apiData.property_type);
    console.log('Property Category:', apiData.property_category);
    console.log('Property Name:', apiData.property_name);
    console.log('Developer:', apiData.developer_name);
    console.log('City:', apiData.city);
    console.log('Construction Status:', apiData.construction_status);
    console.log('Total Price:', apiData.total_price);
    console.log('Furnishing Status:', apiData.furnishing_status);
    console.log('Total Units in Project:', apiData.total_units_in_project);
    console.log('Total Floors in Unit:', apiData.total_floors_in_unit);
    console.log('='.repeat(60));
    console.log('Full API Data:', JSON.stringify(apiData, null, 2));
    console.log('='.repeat(60));
    
    const propertyResponse = await createResidentialProperty(apiData);

    const uploadErrors: string[] = [];
    let uploadSuccess = true;
    let totalFiles = 0;
    let uploadedFiles = 0;

    // Count total files to upload
    totalFiles = (formData.images?.length || 0) +
                 (formData.videos?.length || 0) +
                 (formData.floorPlans?.length || 0) +
                 (formData.legalDocuments?.length || 0) +
                 (formData.udsDocuments?.length || 0) +
                 (formData.guaranteeCertificate ? 1 : 0);

    // Step 2: Upload files to their respective presigned URLs
    try {
        // Upload images
        if (propertyResponse.uploads.images?.length && formData.images?.length) {
            for (let i = 0; i < Math.min(formData.images.length, propertyResponse.uploads.images.length); i++) {
                try {
                    uploadedFiles++;
                    if (onProgress) {
                        onProgress(uploadedFiles, totalFiles, formData.images[i].name);
                    }
                    await uploadFileToS3(
                        propertyResponse.uploads.images[i].upload_url,
                        formData.images[i]
                    );
                } catch (error) {
                    const errorMsg = `Failed to upload image: ${formData.images[i].name}`;
                    uploadErrors.push(errorMsg);
                    uploadSuccess = false;
                }
            }
        }

        // Upload videos
        if (propertyResponse.uploads.videos?.length && formData.videos?.length) {
            for (let i = 0; i < Math.min(formData.videos.length, propertyResponse.uploads.videos.length); i++) {
                try {
                    uploadedFiles++;
                    if (onProgress) {
                        onProgress(uploadedFiles, totalFiles, formData.videos[i].name);
                    }
                    await uploadFileToS3(
                        propertyResponse.uploads.videos[i].upload_url,
                        formData.videos[i]
                    );
                } catch (error) {
                    const errorMsg = `Failed to upload video: ${formData.videos[i].name}`;
                    uploadErrors.push(errorMsg);
                    uploadSuccess = false;
                }
            }
        }

        // Upload floor plans
        if (propertyResponse.uploads.floor_plans?.length && formData.floorPlans?.length) {
            for (let i = 0; i < Math.min(formData.floorPlans.length, propertyResponse.uploads.floor_plans.length); i++) {
                try {
                    uploadedFiles++;
                    if (onProgress) {
                        onProgress(uploadedFiles, totalFiles, formData.floorPlans[i].name);
                    }
                    await uploadFileToS3(
                        propertyResponse.uploads.floor_plans[i].upload_url,
                        formData.floorPlans[i]
                    );
                } catch (error) {
                    const errorMsg = `Failed to upload floor plan: ${formData.floorPlans[i].name}`;
                    uploadErrors.push(errorMsg);
                    uploadSuccess = false;
                }
            }
        }

        // Upload legal documents
        if (propertyResponse.uploads.legal_documents?.length && formData.legalDocuments?.length) {
            for (let i = 0; i < Math.min(formData.legalDocuments.length, propertyResponse.uploads.legal_documents.length); i++) {
                try {
                    uploadedFiles++;
                    if (onProgress) {
                        onProgress(uploadedFiles, totalFiles, formData.legalDocuments[i].name);
                    }
                    await uploadFileToS3(
                        propertyResponse.uploads.legal_documents[i].upload_url,
                        formData.legalDocuments[i]
                    );
                } catch (error) {
                    const errorMsg = `Failed to upload legal document: ${formData.legalDocuments[i].name}`;
                    uploadErrors.push(errorMsg);
                    uploadSuccess = false;
                }
            }
        }

        // Upload UDS documents
        if (propertyResponse.uploads.uds_documents?.length && formData.udsDocuments?.length) {
            for (let i = 0; i < Math.min(formData.udsDocuments.length, propertyResponse.uploads.uds_documents.length); i++) {
                try {
                    uploadedFiles++;
                    if (onProgress) {
                        onProgress(uploadedFiles, totalFiles, formData.udsDocuments[i].name);
                    }
                    await uploadFileToS3(
                        propertyResponse.uploads.uds_documents[i].upload_url,
                        formData.udsDocuments[i]
                    );
                } catch (error) {
                    const errorMsg = `Failed to upload UDS document: ${formData.udsDocuments[i].name}`;
                    uploadErrors.push(errorMsg);
                    uploadSuccess = false;
                }
            }
        }

        // Upload guarantee certificate
        if (propertyResponse.uploads.guarantee_certificate_upload && formData.guaranteeCertificate) {
            try {
                uploadedFiles++;
                if (onProgress) {
                    onProgress(uploadedFiles, totalFiles, formData.guaranteeCertificate.name);
                }
                await uploadFileToS3(
                    propertyResponse.uploads.guarantee_certificate_upload.url,
                    formData.guaranteeCertificate
                );
            } catch (error) {
                const errorMsg = 'Failed to upload guarantee certificate';
                uploadErrors.push(errorMsg);
                uploadSuccess = false;
            }
        }
    } catch (uploadError) {
        uploadSuccess = false;
    }

    return {
        propertyData: propertyResponse,
        uploadSuccess,
        uploadErrors
    };
};