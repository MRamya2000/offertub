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

/**
 * BACKEND FIELD REFERENCE (from Django model)
 * ===========================================
 * 
 * BASIC INFO:
 * - property_name, property_category, property_type, developer_name
 * - rera_registration_number, legal_status, survey_number
 * 
 * LOCATION:
 * - address_line_1, address_line_2, city, state, pincode, landmark
 * - google_maps_pin, latitude, longitude
 * 
 * AREA & PRICING:
 * - total_carpet_area, total_super_built_up_area, total_land_area, total_built_up_area
 * - total_price, price_per_sqft (calculated), sqft_calc_type
 * 
 * OFFICE COMMON:
 * - type_of_office, total_office_units, total_floors
 * - minimum_no_of_seats, maximum_no_of_seats, no_of_cabins, no_of_meeting_rooms
 * - washrooms, conference_rooms, reception_area
 * - pantry_type, furnishing, central_air_conditioning, oxygen_duct, ups
 * - no_of_stair_cases, lifts, parking
 * - operational_start_date, construction_status, launch_date
 * 
 * BARESHELL SPECIFIC:
 * - construction_status_of_walls, doors_constructed
 * 
 * COWORKING SPECIFIC:
 * - type_of_flooring, your_floor
 * 
 * RETAIL/SHOP/SHOWROOM:
 * - shop_located_inside, entrance_width_ft, sealing_height_ft
 * - property_on_floor, located, parking_type, suitable_for_business_types
 * 
 * PLACEMENT:
 * - general_search, ot_exclusive, pre_launch
 * 
 * SYNDICATE/UDS:
 * - syndicate_open_for_investment, uds_yoy_in_percentage, uds_percentage
 * 
 * EARLY BIRD:
 * - early_bird_offer_start_date, early_bird_offer_end_date, early_bird_description
 * - early_bird_price, post_early_bird_price, early_bird_offer_percentage (calculated)
 * 
 * GUARANTEED RETURN:
 * - investment_lock_in_period_years, guaranteed_return_percentage_per_annum
 * - guarantee_certificate_key, return_structure, terms_and_conditions, guarantee_provider
 * - gr_price_per_year (calculated), gr_profit_amount (calculated)
 * 
 * FILES:
 * - main_image_filenames, guarantee_certificate_key
 */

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

const parseBoolean = (value: any): boolean | undefined => {
    if (value === undefined || value === null || value === '') return undefined;
    if (typeof value === 'boolean') return value;
    if (typeof value === 'string') {
        const lower = value.toLowerCase().trim();
        if (lower === 'yes' || lower === 'true' || lower === '1') return true;
        if (lower === 'no' || lower === 'false' || lower === '0') return false;
    }
    if (typeof value === 'number') return value !== 0;
    return undefined;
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
    
    // Check if this is an office property
    const isOffice = ['office space', 'office_space', 'office'].includes(propertyType) || 
                     ['office space', 'office_space', 'office'].includes(propertyCategory);
    
    let backendPropertyType: string;
    
    if (isOffice) {
        // For office properties, backend expects: ready_to_move, bareshell, warm_shell, coworking_space, managed_office
        const typeOfOffice = spec.typeOfOffice || spec.officeType || '';
        
        if (!typeOfOffice) {
            console.warn('⚠️ Office property detected but no typeOfOffice specified, defaulting to ready_to_move');
            backendPropertyType = 'ready_to_move';
        } else {
            const officeTypeMap: { [key: string]: string } = {
                'ready to move': 'ready_to_move',
                'ready-to-move': 'ready_to_move',
                'ready_to_move': 'ready_to_move',
                'bare shell': 'bareshell',
                'bare-shell': 'bareshell',
                'bareshell': 'bareshell',
                'warm shell': 'warm_shell',
                'warm-shell': 'warm_shell',
                'warm_shell': 'warm_shell',
                'coworking': 'coworking_space',
                'co-working': 'coworking_space',
                'coworking space': 'coworking_space',
                'coworking_space': 'coworking_space',
                'managed office': 'managed_office',
                'managed-office': 'managed_office',
                'managed_office': 'managed_office',
            };
            backendPropertyType = officeTypeMap[typeOfOffice.toLowerCase().trim()] || typeOfOffice;
            console.log('🏢 Office type detected:', typeOfOffice, '→', backendPropertyType);
        }
    } else {
        // For retail/shop/showroom - backend expects: retail, shop, showroom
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
    
    // Validate property_type is one of the backend accepted values
    const validPropertyTypes = [
        'ready_to_move', 'bareshell', 'warm_shell', 'coworking_space', 'managed_office',
        'retail', 'shop', 'showroom'
    ];
    
    if (!validPropertyTypes.includes(backendPropertyType)) {
        console.error('❌ Invalid property_type:', backendPropertyType);
        throw new Error(`Invalid property type: ${backendPropertyType}. Must be one of: ${validPropertyTypes.join(', ')}`);
    }
    
    // ============================================
    // STEP 2: BUILD BASE API PAYLOAD
    // ============================================
    const apiData: any = {
        // ================= BASIC INFO (Most fields required) =================
        property_name: formData.propertyName || '',
        property_category: 'commercial', // Always 'commercial' for this API
        property_type: backendPropertyType, // REQUIRED - validated above
        developer_name: formData.developerName || '',
        rera_registration_number: formData.reraNumber || '',
        legal_status: formData.legalStatus || '',
        survey_number: formData.surveyNumber || '',

        // ================= LOCATION (city, state, pincode required) =================
        address_line_1: formData.addressLine1 || '',
        address_line_2: formData.addressLine2 || '',
        city: formData.city, // REQUIRED
        state: formData.state, // REQUIRED
        pincode: formData.pincode, // REQUIRED
        landmark: formData.landmark || '',
        google_maps_pin: formData.googleMapsLink?.substring(0, 200) || '',
        latitude: formData.latitude ? parseFloat(formData.latitude) : undefined,
        longitude: formData.longitude ? parseFloat(formData.longitude) : undefined,

        // ================= AREA & PRICE =================
        // Area fields - at least one should be provided based on sqft_calc_type
        total_land_area: spec.totalLandArea || formData.totalLandArea ? 
            parseFloat(spec.totalLandArea || formData.totalLandArea) : undefined,
        total_super_built_up_area: spec.superBuiltUpArea || spec.totalSuperBuiltUpArea ? 
            parseFloat(spec.superBuiltUpArea || spec.totalSuperBuiltUpArea) : undefined,
        total_built_up_area: spec.builtUpArea || spec.totalBuiltUpArea ? 
            parseFloat(spec.builtUpArea || spec.totalBuiltUpArea) : undefined,
        total_carpet_area: spec.carpetArea || spec.totalCarpetArea ? 
            parseFloat(spec.carpetArea || spec.totalCarpetArea) : undefined,
        
        // Price fields - total_price is typically required
        total_price: parseInt(spec.totalPrice || formData.totalPrice || '0'),
        sqft_calc_type: formData.sqftCalcType || 'total_super_built_up_area', // Used for price_per_sqft calculation

        // ================= CONSTRUCTION STATUS =================
        construction_status: formData.constructionStatus || spec.constructionStatus || '', // Often required
        launch_date: formatDate(formData.launchDate),

        // ================= PROPERTY PLACEMENT =================
        general_search: formData.generalSearch !== undefined ? formData.generalSearch : true,
        ot_exclusive: formData.otExclusive || false,
        pre_launch: formData.preLaunch || false,

        // ================= SYNDICATE & UDS =================
        syndicate_open_for_investment: formData.syndicateCoInvest ? 1 : 0,
        uds_yoy_in_percentage: formData.udsYoyPercentage ? parseFloat(formData.udsYoyPercentage) : undefined,
        uds_percentage: formData.udsPercentage ? parseFloat(formData.udsPercentage) : undefined,

        // ================= EARLY BIRD OFFER =================
        early_bird_offer_start_date: formatDate(formData.offerStartDate),
        early_bird_offer_end_date: formatDate(formData.offerEndDate),
        early_bird_description: formData.earlyBirdDescription || '',
        early_bird_price: formData.earlyBirdPrice ? parseFloat(formData.earlyBirdPrice) : undefined,
        post_early_bird_price: formData.postEarlyBirdPrice ? parseFloat(formData.postEarlyBirdPrice) : undefined,

        // ================= GUARANTEED RETURN =================
        investment_lock_in_period_years: formData.lockInPeriod ? parseInt(formData.lockInPeriod) : undefined,
        guaranteed_return_percentage_per_annum: formData.guaranteedReturnPercent ? 
            parseFloat(formData.guaranteedReturnPercent) : undefined,
        return_structure: formData.returnStructure || '',
        terms_and_conditions: formData.termsConditions || '',
        guarantee_provider: formData.guaranteeProvider || '',

        // ================= FILES =================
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
        
        // COMMON office fields (all office types)
        // Note: type_of_office should match the backend choices, same as property_type
        apiData.type_of_office = backendPropertyType; // Use the mapped property type value
        apiData.total_office_units = spec.totalOfficeUnits || formData.totalUnits ? parseInt(spec.totalOfficeUnits || formData.totalUnits) : undefined;
        apiData.total_floors = spec.totalFloors || formData.totalFloors ? parseInt(spec.totalFloors || formData.totalFloors) : undefined;
        
        apiData.minimum_no_of_seats = spec.minimumNoOfSeats || spec.minSeats || spec.totalWorkstations ? parseInt(spec.minimumNoOfSeats || spec.minSeats || spec.totalWorkstations) : undefined;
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
        
        // TYPE-SPECIFIC FIELDS - Only add for specific property types
        
        // BARESHELL-SPECIFIC
        if (backendPropertyType === 'bareshell') {
            console.log('  → Adding BARESHELL-specific fields');
            apiData.construction_status_of_walls = spec.constructionStatusOfWalls || spec.wallConstructionStatus || '';
            apiData.doors_constructed = parseBoolean(spec.doorsConstructed);
        }
        
        // COWORKING-SPECIFIC
        if (backendPropertyType === 'coworking_space') {
            console.log('  → Adding COWORKING-specific fields');
            apiData.type_of_flooring = spec.typeOfFlooring || spec.flooringType || '';
            apiData.your_floor = spec.yourFloor || spec.floorNumber ? parseInt(spec.yourFloor || spec.floorNumber) : undefined;
        }
        
        // READY_TO_MOVE-SPECIFIC (if any additional fields needed)
        if (backendPropertyType === 'ready_to_move') {
            console.log('  → Adding READY_TO_MOVE-specific fields');
            // Add ready_to_move specific fields here if needed
        }
    }
    
    if (retailTypes.includes(backendPropertyType)) {
        console.log('📋 Adding RETAIL-specific fields');
        
        // Retail fields (from retail Postman payload)
        apiData.total_floors = spec.totalFloors || formData.totalFloors ? parseInt(spec.totalFloors || formData.totalFloors) : undefined;
        apiData.washrooms = spec.washrooms ? parseInt(spec.washrooms) : undefined;
        apiData.parking = spec.parking || spec.parkingAvailable || '';
        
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