import axios from 'axios';

const API_BASE_URL = 'http://offertub-backend.caterhealth.in/api/project-owner';

// ============================================
// COMMERCIAL PROPERTY INTERFACE
// ============================================
interface CommercialPropertyResponse {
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

// ============================================
// HELPER FUNCTIONS
// ============================================
const formatDate = (dateString: string | undefined): string | undefined => {
    if (!dateString || dateString.trim() === '') return undefined;
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) return dateString;
    
    if (/^\d{2}-\d{2}-\d{4}$/.test(dateString)) {
        const [day, month, year] = dateString.split('-');
        return `${year}-${month}-${day}`;
    }
    
    try {
        const date = new Date(dateString);
        if (!isNaN(date.getTime())) {
            return date.toISOString().split('T')[0];
        }
    } catch (e) {}
    
    return undefined;
};

const getAuthToken = (): string | null => {
    const keys = ['access_token', 'accessToken', 'authToken', 'token', 'jwt'];
    
    for (const key of keys) {
        const token = localStorage.getItem(key) || sessionStorage.getItem(key);
        if (token) {
            console.log(`✅ Token found: ${key}`);
            return token;
        }
    }
    
    try {
        const userStr = localStorage.getItem('user') || sessionStorage.getItem('user');
        if (userStr) {
            const user = JSON.parse(userStr);
            if (user.token || user.accessToken || user.access_token) {
                console.log('✅ Token found in user object');
                return user.token || user.accessToken || user.access_token;
            }
        }
    } catch (e) {}
    
    console.log('❌ No token found');
    return null;
};

// ============================================
// COMMERCIAL PROPERTY MAPPING
// ============================================
export const mapFormDataToCommercialApiRequest = (formData: any): any => {
    console.log('🔄 Mapping Commercial Property Data...');
    console.log('Input:', {
        propertyType: formData.propertyType,
        propertyCategory: formData.propertyCategory,
        typeOfOffice: formData.specifications?.typeOfOffice
    });
    
    const spec = formData.specifications || {};
    
    // ============================================
    // STEP 1: DETERMINE PROPERTY TYPE
    // ============================================
    let propertyType = formData.propertyType?.toLowerCase().trim() || '';
    const propertyCategory = formData.propertyCategory?.toLowerCase().trim() || '';
    
    const isOffice = ['office space', 'office_space', 'office'].includes(propertyType) || 
                     ['office space', 'office_space', 'office'].includes(propertyCategory);
    
    let backendPropertyType: string;
    
    if (isOffice && spec.typeOfOffice) {
        // For office properties, use the type_of_office as property_type
        const officeTypeMap: { [key: string]: string } = {
            'ready to move': 'ready_to_move',
            'ready-to-move': 'ready_to_move',
            'ready_to_move': 'ready_to_move',
            'bare shell': 'bareshell',
            'bare-shell': 'bareshell',
            'bareshell': 'bareshell',
            'warm shell': 'warm_shell',
            'warm-shell': 'warm_shell',
            'coworking': 'coworking_space',
            'co-working': 'coworking_space',
            'coworking space': 'coworking_space',
            'coworking_space': 'coworking_space',
            'managed office': 'managed_office',
            'managed-office': 'managed_office',
        };
        backendPropertyType = officeTypeMap[spec.typeOfOffice.toLowerCase().trim()] || spec.typeOfOffice;
        console.log('🏢 Office type detected:', spec.typeOfOffice, '→', backendPropertyType);
    } else {
        // For retail/shop/showroom
        const retailMap: { [key: string]: string } = {
            'retail space': 'retail',
            'retail_space': 'retail',
            'retail': 'retail',
            'shop': 'shop',
            'showroom': 'showroom',
        };
        backendPropertyType = retailMap[propertyType] || retailMap[propertyCategory] || propertyType;
        console.log('🏪 Retail type detected:', backendPropertyType);
    }
    
    console.log('✅ Final property_type:', backendPropertyType);
    
    // ============================================
    // STEP 2: BUILD BASE API PAYLOAD
    // ============================================
    const apiData: any = {
        // Basic Info
        property_name: formData.propertyName || '',
        property_category: 'commercial',
        property_type: backendPropertyType,
        developer_name: formData.developerName || '',
        rera_registration_number: formData.reraNumber || '',
        legal_status: formData.legalStatus || '',
        survey_number: formData.surveyNumber || '',

        // Location
        address_line_1: formData.addressLine1 || '',
        address_line_2: formData.addressLine2 || '',
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
        landmark: formData.landmark || '',
        google_maps_pin: formData.googleMapsLink?.substring(0, 200) || '',
        latitude: formData.latitude ? parseFloat(formData.latitude) : undefined,
        longitude: formData.longitude ? parseFloat(formData.longitude) : undefined,

        // Area & Price (based on Postman payloads)
        total_land_area: spec.totalLandArea || formData.totalLandArea ? parseFloat(spec.totalLandArea || formData.totalLandArea) : undefined,
        total_super_built_up_area: spec.superBuiltUpArea || spec.totalSuperBuiltUpArea ? parseFloat(spec.superBuiltUpArea || spec.totalSuperBuiltUpArea) : undefined,
        total_built_up_area: spec.builtUpArea || spec.totalBuiltUpArea ? parseFloat(spec.builtUpArea || spec.totalBuiltUpArea) : undefined,
        total_carpet_area: spec.carpetArea || spec.totalCarpetArea ? parseFloat(spec.carpetArea || spec.totalCarpetArea) : undefined,
        total_price: parseInt(spec.totalPrice || formData.totalPrice || '0'),
        sqft_calc_type: formData.sqftCalcType || 'total_super_built_up_area',

        // Construction
        construction_status: formData.constructionStatus || spec.constructionStatus || '',
        launch_date: formatDate(formData.launchDate),

        // Placement
        general_search: formData.generalSearch !== undefined ? formData.generalSearch : true,
        ot_exclusive: formData.otExclusive || false,
        pre_launch: formData.preLaunch || false,

        // Syndicate & UDS
        syndicate_open_for_investment: formData.syndicateCoInvest ? 1 : 0,
        uds_yoy_in_percentage: formData.udsYoyPercentage ? parseFloat(formData.udsYoyPercentage) : undefined,
        uds_percentage: formData.udsPercentage ? parseFloat(formData.udsPercentage) : undefined,

        // Early Bird
        early_bird_offer_start_date: formatDate(formData.offerStartDate),
        early_bird_offer_end_date: formatDate(formData.offerEndDate),
        early_bird_description: formData.earlyBirdDescription || '',
        early_bird_price: formData.earlyBirdPrice ? parseFloat(formData.earlyBirdPrice) : undefined,
        post_early_bird_price: formData.postEarlyBirdPrice ? parseFloat(formData.postEarlyBirdPrice) : undefined,

        // Guaranteed Return
        investment_lock_in_period_years: formData.lockInPeriod ? parseInt(formData.lockInPeriod) : undefined,
        guaranteed_return_percentage_per_annum: formData.guaranteedReturnPercent ? parseFloat(formData.guaranteedReturnPercent) : undefined,
        return_structure: formData.returnStructure || '',
        terms_and_conditions: formData.termsConditions || '',
        guarantee_provider: formData.guaranteeProvider || '',

        // Files
        main_image_filenames: formData.mainImageFile?.name || '',
        guarantee_certificate_key: formData.guaranteeCertificate?.name || '',
    };
    
    // ============================================
    // STEP 3: ADD TYPE-SPECIFIC FIELDS
    // ============================================
    const officeTypes = ['ready_to_move', 'bareshell', 'warm_shell', 'coworking_space', 'managed_office'];
    const retailTypes = ['retail', 'shop', 'showroom'];
    
    if (officeTypes.includes(backendPropertyType)) {
        console.log('📋 Adding OFFICE-specific fields');
        
        // Office-specific fields (from Postman payloads)
        apiData.type_of_office = spec.typeOfOffice || backendPropertyType;
        apiData.total_office_units = spec.totalOfficeUnits || formData.totalUnits ? parseInt(spec.totalOfficeUnits || formData.totalUnits) : undefined;
        apiData.total_floors = spec.totalFloors || formData.totalFloors ? parseInt(spec.totalFloors || formData.totalFloors) : undefined;
        
        apiData.minimum_no_of_seats = spec.minimumNoOfSeats || spec.minSeats ? parseInt(spec.minimumNoOfSeats || spec.minSeats) : undefined;
        apiData.maximum_no_of_seats = spec.maximumNoOfSeats || spec.maxSeats ? parseInt(spec.maximumNoOfSeats || spec.maxSeats) : undefined;
        apiData.no_of_cabins = spec.noCabins || spec.cabinRooms ? parseInt(spec.noCabins || spec.cabinRooms) : undefined;
        apiData.no_of_meeting_rooms = spec.noMeetingRooms || spec.meetingRooms ? parseInt(spec.noMeetingRooms || spec.meetingRooms) : undefined;
        apiData.washrooms = spec.washrooms ? parseInt(spec.washrooms) : undefined;
        apiData.conference_rooms = spec.conferenceRooms ? parseInt(spec.conferenceRooms) : undefined;
        apiData.reception_area = spec.receptionArea ? parseInt(spec.receptionArea) : undefined;
        
        apiData.pantry_type = spec.pantryType || '';
        apiData.furnishing = spec.furnishing || spec.furnishingStatus || '';
        apiData.central_air_conditioning = spec.centralAirConditioning || spec.acType || '';
        apiData.oxygen_duct = spec.oxygenDuct || '';
        apiData.ups = spec.ups || spec.powerBackup || '';
        
        apiData.no_of_stair_cases = spec.noOfStairCases ? parseInt(spec.noOfStairCases) : undefined;
        apiData.lifts = spec.lifts || spec.liftCount ? parseInt(spec.lifts || spec.liftCount) : undefined;
        apiData.parking = spec.parking || spec.parkingAvailable || '';
        
        apiData.operational_start_date = formatDate(spec.operationalStartDate || formData.launchDate);
        
        // Additional fields (from ready_to_move Postman payload)
        apiData.type_of_flooring = spec.typeOfFlooring || spec.flooringType || '';
        apiData.your_floor = spec.yourFloor || spec.floorNumber ? parseInt(spec.yourFloor || spec.floorNumber) : undefined;
        
        // These appear in office payloads too
        apiData.shop_located_inside = spec.shopLocatedInside || '';
        apiData.entrance_width_ft = spec.entranceWidthFt || spec.frontageWidth || '';
        apiData.sealing_height_ft = spec.sealingHeightFt || spec.ceilingHeight ? parseFloat(spec.sealingHeightFt || spec.ceilingHeight) : undefined;
        apiData.property_on_floor = spec.propertyOnFloor || spec.floorNumber || '';
        apiData.located = spec.located || '';
        apiData.parking_type = spec.parkingType || '';
        apiData.suitable_for_business_types = spec.suitableForBusinessTypes || spec.suitableForBusiness || '';
        
        // Bareshell-specific
        if (backendPropertyType === 'bareshell') {
            apiData.construction_status_of_walls = spec.constructionStatusOfWalls || spec.wallConstructionStatus || '';
            apiData.doors_constructed = spec.doorsConstructed !== undefined ? spec.doorsConstructed : undefined;
        }
    }
    
    if (retailTypes.includes(backendPropertyType)) {
        console.log('📋 Adding RETAIL-specific fields');
        
        // Retail fields (from retail Postman payload)
        apiData.total_floors = spec.totalFloors || formData.totalFloors ? parseInt(spec.totalFloors || formData.totalFloors) : undefined;
        apiData.washrooms = spec.washrooms ? parseInt(spec.washrooms) : undefined;
        apiData.parking = spec.parking || '';
        
        apiData.shop_located_inside = spec.shopLocatedInside || '';
        apiData.entrance_width_ft = spec.entranceWidthFt || spec.frontageWidth || '';
        apiData.sealing_height_ft = spec.sealingHeightFt || spec.ceilingHeight ? parseFloat(spec.sealingHeightFt || spec.ceilingHeight) : undefined;
        apiData.property_on_floor = spec.propertyOnFloor || spec.shopFloorNumber || '';
        apiData.located = spec.located || '';
        apiData.parking_type = spec.parkingType || '';
        apiData.suitable_for_business_types = spec.suitableForBusinessTypes || spec.suitableForBusiness || '';
    }
    
    // ============================================
    // STEP 4: CLEAN EMPTY VALUES
    // ============================================
    const cleaned: any = {};
    Object.keys(apiData).forEach(key => {
        const value = apiData[key];
        if (value !== '' && value !== null && value !== undefined) {
            cleaned[key] = value;
        }
    });
    
    console.log('✅ Final commercial payload:', cleaned);
    return cleaned;
};

// ============================================
// API CALL
// ============================================
export const createCommercialProperty = async (data: any): Promise<CommercialPropertyResponse> => {
    try {
        const token = getAuthToken();
        if (!token) {
            throw new Error('Authentication token not found. Please login first.');
        }
        
        const tokenType = localStorage.getItem('token_type') || sessionStorage.getItem('token_type') || 'Bearer';

        console.log('📤 POST to:', `${API_BASE_URL}/commercial/upload-property/`);
        console.log('📦 Payload:', data);

        const response = await axios.post<CommercialPropertyResponse>(
            `${API_BASE_URL}/commercial/upload-property/`,
            data,
            {
                headers: {
                    'Authorization': `${tokenType} ${token}`,
                    'Content-Type': 'application/json',
                }
            }
        );

        console.log('✅ Success:', response.data);
        return response.data;
    } catch (error: any) {
        console.error('❌ Error creating commercial property:', error);
        
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', error.response.data);
            
            let errorMessage = 'Failed to create commercial property';
            
            if (error.response.data) {
                if (typeof error.response.data === 'string') {
                    errorMessage = error.response.data;
                } else if (error.response.data.error) {
                    errorMessage = error.response.data.error;
                } else if (error.response.data.message) {
                    errorMessage = error.response.data.message;
                } else {
                    errorMessage = JSON.stringify(error.response.data);
                }
            }
            
            if (error.response.status === 401) {
                localStorage.removeItem('access_token');
                sessionStorage.removeItem('access_token');
                throw new Error('Your session has expired. Please login again.');
            }
            
            if (error.response.data?.missing_fields) {
                throw new Error(`Missing required fields: ${error.response.data.missing_fields.join(', ')}`);
            }
            
            if (error.response.data?.invalid_fields) {
                throw new Error(`Invalid fields: ${error.response.data.invalid_fields.join(', ')}`);
            }
            
            throw new Error(errorMessage);
        } else if (error.request) {
            throw new Error('No response from server. Please check your connection.');
        } else {
            throw new Error(error.message || 'Failed to create commercial property');
        }
    }
};

// ============================================
// FILE UPLOAD TO S3
// ============================================
export const uploadFileToS3 = async (presignedUrl: string, file: File): Promise<void> => {
    try {
        console.log('📤 Uploading to S3:', file.name);
        await axios.put(presignedUrl, file, {
            headers: { 'Content-Type': file.type }
        });
        console.log('✅ Upload success:', file.name);
    } catch (error: any) {
        console.error('❌ Upload error:', error);
        throw new Error(`Failed to upload ${file.name}`);
    }
};

// ============================================
// COMPLETE FLOW WITH FILE UPLOADS
// ============================================
export const createCommercialPropertyWithFiles = async (formData: any): Promise<{
    propertyData: CommercialPropertyResponse;
    uploadSuccess: boolean;
}> => {
    console.log('🏢 Creating COMMERCIAL property with files...');
    
    // Step 1: Create property
    const apiData = mapFormDataToCommercialApiRequest(formData);
    const propertyResponse = await createCommercialProperty(apiData);

    let uploadSuccess = true;

    // Step 2: Upload files to S3 if provided
    try {
        if (propertyResponse.uploads.main_image_upload && formData.mainImageFile) {
            console.log('📸 Uploading main image...');
            await uploadFileToS3(propertyResponse.uploads.main_image_upload.url, formData.mainImageFile);
        }

        if (propertyResponse.uploads.guarantee_certificate_upload && formData.guaranteeCertificate) {
            console.log('📄 Uploading guarantee certificate...');
            await uploadFileToS3(propertyResponse.uploads.guarantee_certificate_upload.url, formData.guaranteeCertificate);
        }
    } catch (uploadError) {
        console.error('❌ File upload error:', uploadError);
        uploadSuccess = false;
    }

    return {
        propertyData: propertyResponse,
        uploadSuccess
    };
};