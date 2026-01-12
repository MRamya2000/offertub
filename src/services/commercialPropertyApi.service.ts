import axios from 'axios';

const API_BASE_URL = 'http://offertub-backend.caterhealth.in/api';

// Define interfaces
interface CommercialPropertyRequest {
    builder_company: string;
    building_name: string;
    property_type: 'commercial';
    location: string;
    project_status: string;
    launch_date?: string;
    rera_registration?: string;

    // Office Space specific
    office_spaces?: number;
    retail_units?: number;
    sq_feet?: number;
    price_per_sqft?: number;
    quoted_price?: number;

    // General property details
    total_land_area?: string;
    towers?: number;
    total_units?: number;
    open_space_percent?: string;
    total_floors?: string;
    parking_spaces?: number;

    // Type specific fields - Office Space
    type_of_office?: 'ready_to_move' | 'bare_shell' | 'warm_shell' | 'coworking' | 'managed_office';
    floor_number?: string;
    carpet_area?: number;
    built_up_area?: number;
    super_built_up_area?: number;
    washrooms?: number;
    cabins?: number;
    meeting_rooms?: number;
    conference_room?: boolean;
    reception_area?: boolean;
    pantry_type?: 'none' | 'dry' | 'wet' | 'cafeteria' | 'shared';
    server_room?: boolean;
    ups_backup?: boolean;
    power_backup_hours?: number;
    ac_provision?: 'yes' | 'no' | 'partial';
    furnishing_status?: 'bare_shell' | 'warm_shell' | 'semi_furnished' | 'fully_furnished';
    parking_type?: 'open' | 'covered' | 'basement' | 'podium' | 'mechanical' | 'visitor' | 'none';
    parking_ratio?: string;
    lift_count?: number;
    cargo_lift?: boolean;
    flooring_type?: 'tiles' | 'vitrified' | 'marble' | 'granite' | 'wooden' | 'concrete';
    ceiling_height?: number;
    electrical_load?: number;
    fire_safety?: boolean;
    security_systems?: boolean;
    cctv?: boolean;
    biometric_access?: boolean;

    // Shop/Showroom/Retail specific
    commercial_type?: 'ready_to_move' | 'bareshell' | 'coworking_space' | 'retail' | 'showroom';
    shop_located_inside?: 'mall' | 'commercial_project' | 'residential_project' | 'retail_complex/building' | 'market/highstreet' | 'others';
    floor_location?: string;
    visibility_type?: 'anchor' | 'inline';
    frontage_width?: number;
    ceiling_height_shop?: number;
    mezzanine_floor?: boolean;
    mezzanine_area?: number;
    loading_dock?: boolean;
    shutter_type?: string;
    water_connection?: boolean;
    drainage_system?: boolean;
    three_phase_electricity?: boolean;
    hvac_provision?: boolean;
    false_ceiling?: boolean;
    glass_facade?: boolean;
    signage_rights?: boolean;
    wall_construction?: 'not_started' | 'partial' | 'completed';
    flooring_done?: boolean;
    entrance_width?: number;
    maintenance_charges?: number;
    located?: 'main_road' | 'corner' | 'inside_complex' | 'market_area';
    suitable_for_business?: ('restaurant' | 'retail_store' | 'supermarket' | 'showroom' | 'bank' | 'clinic' | 'pharmacy' | 'salon' | 'office' | 'electronics')[];
    food_license_applicable?: boolean;
    alcohol_license?: boolean;
    basement_availability?: boolean;
    basement_area?: number;

    // File uploads
    main_image_filename?: string;
    main_image_content_type?: string;
    guarantee_certificate_filename?: string;
    guarantee_certificate_content_type?: string;

    // Placement options
    general_search?: boolean;
    ot_exclusive?: boolean;
    pre_launch?: boolean;
    syndicate_open_for_investment?: number;

    // Early Bird Offer
    early_bird_offer_start_date?: string;
    early_bird_offer_end_date?: string;
    early_bird_description?: string;
    early_bird_price?: string;
    post_early_bird_price?: string;

    // Guaranteed Return Plan
    investment_lock_in_period_years?: number;
    guaranteed_return_percentage_per_annum?: number;
    return_structure?: string;
    terms_and_conditions?: string;
    guarantee_provider?: string;
}

interface CommercialPropertyResponse {
    message: string;
    property_id: number;
    price_per_sqft?: number;
    early_bird_offer_percentage?: number | null;
    gr_price_per_year?: number | null;
    gr_profit_amount?: number | null;
    uploads?: {
        main_image_upload?: {
            url: string;
            key: string;
            expires_in: number;
        } | null;
        guarantee_certificate_upload?: {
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
    
    // Handle DD-MM-YYYY format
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
    const possibleKeys = [
        'access_token',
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
            return token;
        }
    }
    
    // Check sessionStorage
    for (const key of possibleKeys) {
        const token = sessionStorage.getItem(key);
        if (token) {
            console.log(`✅ Token found in sessionStorage["${key}"]`);
            return token;
        }
    }
    
    // Check for nested JSON objects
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
    
    console.log('❌ No token found');
    return null;
};

// Map form data to commercial API request format
export const mapFormDataToCommercialApiRequest = (
    formData: any
): CommercialPropertyRequest => {
    console.log('🔄 Mapping form data to commercial API request...');
    console.log('Input form data:', formData);
    
    // Determine the specific commercial subtype
    const propertyType = formData.propertyType?.toLowerCase() || '';
    const propertyCategory = formData.propertyCategory?.toLowerCase() || '';
    
    const apiData: CommercialPropertyRequest = {
        // Basic Info - REQUIRED FIELDS
        builder_company: formData.developerName || formData.builderCompany || '',
        building_name: formData.propertyName || formData.buildingName || '',
        property_type: 'commercial',
        location: `${formData.addressLine1 || ''}${formData.addressLine2 ? ', ' + formData.addressLine2 : ''}, ${formData.city || ''}, ${formData.state || ''}`.trim(),
        project_status: formData.constructionStatus || formData.projectStatus || formData.specifications?.constructionStatus || '',
        launch_date: formatDate(formData.launchDate),
        rera_registration: formData.reraNumber || formData.reraRegistration || '',

        // General Property Details
        total_land_area: formData.totalLandArea || formData.specifications?.totalLandArea || '',
        towers: formData.totalTowers ? parseInt(formData.totalTowers) : (formData.towers ? parseInt(formData.towers) : undefined),
        total_units: formData.totalUnits ? parseInt(formData.totalUnits) : undefined,
        open_space_percent: formData.openSpacePercent || formData.specifications?.openSpacePercent || '',
        total_floors: formData.totalFloors || formData.specifications?.totalFloors || '',
        parking_spaces: formData.parkingSpaces ? parseInt(formData.parkingSpaces) : (formData.specifications?.parkingSpaces ? parseInt(formData.specifications.parkingSpaces) : undefined),

        // Placement Options
        general_search: formData.generalSearch !== false,
        ot_exclusive: formData.otExclusive || false,
        pre_launch: formData.preLaunch || false,
        syndicate_open_for_investment: formData.syndicateCoInvest ? 1 : 0,

        // Early Bird Offer
        early_bird_offer_start_date: formatDate(formData.offerStartDate),
        early_bird_offer_end_date: formatDate(formData.offerEndDate),
        early_bird_description: formData.earlyBirdDescription || '',
        early_bird_price: formData.earlyBirdPrice || '',
        post_early_bird_price: formData.postEarlyBirdPrice || '',

        // Guaranteed Return Plan
        investment_lock_in_period_years: formData.lockInPeriod ? parseInt(formData.lockInPeriod) : undefined,
        guaranteed_return_percentage_per_annum: formData.guaranteedReturnPercent ? parseFloat(formData.guaranteedReturnPercent) : undefined,
        return_structure: formData.returnStructure || '',
        terms_and_conditions: formData.termsConditions || '',
        guarantee_provider: formData.guaranteeProvider || '',

        // File uploads
        main_image_filename: formData.mainImageFile?.name || '',
        main_image_content_type: formData.mainImageFile?.type || 'image/jpeg',
        guarantee_certificate_filename: formData.guaranteeCertificate?.name || '',
        guarantee_certificate_content_type: formData.guaranteeCertificate?.type || 'application/pdf',
    };

    // Office Space specific fields
    if (propertyType.includes('office') || formData.specifications?.officeSpaces) {
        apiData.office_spaces = formData.specifications?.officeSpaces ? parseInt(formData.specifications.officeSpaces) : undefined;
        apiData.retail_units = formData.specifications?.retailUnits ? parseInt(formData.specifications.retailUnits) : undefined;
        apiData.sq_feet = formData.specifications?.sqFeet ? parseInt(formData.specifications.sqFeet) : (formData.specifications?.superBuiltUpArea ? parseInt(formData.specifications.superBuiltUpArea) : undefined);
        apiData.price_per_sqft = formData.specifications?.pricePerSqft ? parseFloat(formData.specifications.pricePerSqft) : undefined;
        apiData.quoted_price = formData.specifications?.quotedPrice ? parseFloat(formData.specifications.quotedPrice) : (formData.specifications?.totalPrice ? parseFloat(formData.specifications.totalPrice) : undefined);
        
        apiData.type_of_office = formData.specifications?.typeOfOffice;
        apiData.floor_number = formData.specifications?.floorNumber || '';
        apiData.carpet_area = formData.specifications?.carpetArea ? parseFloat(formData.specifications.carpetArea) : undefined;
        apiData.built_up_area = formData.specifications?.builtUpArea ? parseFloat(formData.specifications.builtUpArea) : undefined;
        apiData.super_built_up_area = formData.specifications?.superBuiltUpArea ? parseFloat(formData.specifications.superBuiltUpArea) : undefined;
        apiData.washrooms = formData.specifications?.washrooms ? parseInt(formData.specifications.washrooms) : undefined;
        apiData.cabins = formData.specifications?.cabins ? parseInt(formData.specifications.cabins) : undefined;
        apiData.meeting_rooms = formData.specifications?.meetingRooms ? parseInt(formData.specifications.meetingRooms) : undefined;
        apiData.conference_room = formData.specifications?.conferenceRoom || false;
        apiData.reception_area = formData.specifications?.receptionArea || false;
        apiData.pantry_type = formData.specifications?.pantryType;
        apiData.server_room = formData.specifications?.serverRoom || false;
        apiData.ups_backup = formData.specifications?.upsBackup || false;
        apiData.power_backup_hours = formData.specifications?.powerBackupHours ? parseInt(formData.specifications.powerBackupHours) : undefined;
        apiData.ac_provision = formData.specifications?.acProvision;
        apiData.furnishing_status = formData.specifications?.furnishingStatus;
        apiData.parking_type = formData.specifications?.parkingType;
        apiData.parking_ratio = formData.specifications?.parkingRatio || '';
        apiData.lift_count = formData.specifications?.liftCount ? parseInt(formData.specifications.liftCount) : undefined;
        apiData.cargo_lift = formData.specifications?.cargoLift || false;
        apiData.flooring_type = formData.specifications?.flooringType;
        apiData.ceiling_height = formData.specifications?.ceilingHeight ? parseFloat(formData.specifications.ceilingHeight) : undefined;
        apiData.electrical_load = formData.specifications?.electricalLoad ? parseFloat(formData.specifications.electricalLoad) : undefined;
        apiData.fire_safety = formData.specifications?.fireSafety || false;
        apiData.security_systems = formData.specifications?.securitySystems || false;
        apiData.cctv = formData.specifications?.cctv || false;
        apiData.biometric_access = formData.specifications?.biometricAccess || false;
    }

    // Shop/Showroom/Retail specific fields
    if (propertyType.includes('shop') || propertyType.includes('showroom') || propertyType.includes('retail') || formData.specifications?.commercialType) {
        apiData.commercial_type = formData.specifications?.commercialType;
        apiData.shop_located_inside = formData.specifications?.shopLocatedInside;
        apiData.floor_location = formData.specifications?.floorLocation || '';
        apiData.visibility_type = formData.specifications?.visibilityType;
        apiData.carpet_area = formData.specifications?.carpetArea ? parseFloat(formData.specifications.carpetArea) : undefined;
        apiData.built_up_area = formData.specifications?.builtUpArea ? parseFloat(formData.specifications.builtUpArea) : undefined;
        apiData.super_built_up_area = formData.specifications?.superBuiltUpArea ? parseFloat(formData.specifications.superBuiltUpArea) : undefined;
        apiData.frontage_width = formData.specifications?.frontageWidth ? parseFloat(formData.specifications.frontageWidth) : undefined;
        apiData.ceiling_height_shop = formData.specifications?.ceilingHeightShop ? parseFloat(formData.specifications.ceilingHeightShop) : undefined;
        apiData.mezzanine_floor = formData.specifications?.mezzanineFloor || false;
        apiData.mezzanine_area = formData.specifications?.mezzanineArea ? parseFloat(formData.specifications.mezzanineArea) : undefined;
        apiData.loading_dock = formData.specifications?.loadingDock || false;
        apiData.shutter_type = formData.specifications?.shutterType || '';
        apiData.water_connection = formData.specifications?.waterConnection || false;
        apiData.drainage_system = formData.specifications?.drainageSystem || false;
        apiData.three_phase_electricity = formData.specifications?.threePhaseElectricity || false;
        apiData.hvac_provision = formData.specifications?.hvacProvision || false;
        apiData.false_ceiling = formData.specifications?.falseCeiling || false;
        apiData.glass_facade = formData.specifications?.glassFacade || false;
        apiData.signage_rights = formData.specifications?.signageRights || false;
        apiData.wall_construction = formData.specifications?.wallConstruction;
        apiData.flooring_done = formData.specifications?.flooringDone || false;
        apiData.flooring_type = formData.specifications?.flooringType;
        apiData.entrance_width = formData.specifications?.entranceWidth ? parseFloat(formData.specifications.entranceWidth) : undefined;
        apiData.maintenance_charges = formData.specifications?.maintenanceCharges ? parseFloat(formData.specifications.maintenanceCharges) : undefined;
        apiData.located = formData.specifications?.located;
        apiData.suitable_for_business = formData.specifications?.suitableForBusiness || [];
        apiData.food_license_applicable = formData.specifications?.foodLicenseApplicable || false;
        apiData.alcohol_license = formData.specifications?.alcoholLicense || false;
        apiData.basement_availability = formData.specifications?.basementAvailability || false;
        apiData.basement_area = formData.specifications?.basementArea ? parseFloat(formData.specifications.basementArea) : undefined;
        apiData.sq_feet = formData.specifications?.sqFeet ? parseInt(formData.specifications.sqFeet) : (formData.specifications?.superBuiltUpArea ? parseInt(formData.specifications.superBuiltUpArea) : undefined);
        apiData.price_per_sqft = formData.specifications?.pricePerSqft ? parseFloat(formData.specifications.pricePerSqft) : undefined;
        apiData.quoted_price = formData.specifications?.quotedPrice ? parseFloat(formData.specifications.quotedPrice) : (formData.specifications?.totalPrice ? parseFloat(formData.specifications.totalPrice) : undefined);
    }

    console.log('✅ Mapped commercial API data:', apiData);
    
    // Clean up - remove empty/undefined values and truncate long strings
    const cleanedData: any = {};
    Object.keys(apiData).forEach(key => {
        let value = apiData[key as keyof CommercialPropertyRequest];
        
        // Truncate strings > 200 chars
        if (typeof value === 'string' && value.length > 200) {
            console.warn(`✂️ Truncating field "${key}" from ${value.length} to 200 chars`);
            value = value.substring(0, 200);
        }
        
        // Only include non-empty values
        if (value !== '' && value !== null && value !== undefined) {
            cleanedData[key] = value;
        }
    });
    
    console.log('🧹 Cleaned commercial API data:', cleanedData);
    return cleanedData as CommercialPropertyRequest;
};

// Create Commercial Property
export const createCommercialProperty = async (
    data: CommercialPropertyRequest
): Promise<CommercialPropertyResponse> => {
    try {
        const token = getAuthToken();
        
        if (!token) {
            console.error('❌ No authentication token found!');
            throw new Error('Authentication token not found. Please login first.');
        }
        
        const tokenType = localStorage.getItem('token_type') || 
                         sessionStorage.getItem('token_type') || 
                         'Bearer';

        console.log('📤 Sending POST request to:', `${API_BASE_URL}/commercial/upload-property/`);
        console.log('📦 Request payload:', data);
        console.log('🔐 Authorization header:', `${tokenType} ${token.substring(0, 20)}...`);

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

        console.log('✅ API Response:', response.data);
        return response.data;
    } catch (error: any) {
        console.error('❌ Error creating commercial property:', error);
        
        if (error.response) {
            console.error('Response status:', error.response.status);
            console.error('Response data:', error.response.data);
            
            let errorMessage = 'Failed to create commercial property';
            
            if (error.response.data) {
                if (typeof error.response.data === 'string') {
                    errorMessage = error.response.data;
                } else if (error.response.data.error) {
                    errorMessage = error.response.data.error;
                } else if (error.response.data.message) {
                    errorMessage = error.response.data.message;
                } else if (error.response.data.detail) {
                    errorMessage = error.response.data.detail;
                } else {
                    errorMessage = JSON.stringify(error.response.data);
                }
            }
            
            // Handle token expiration
            if (error.response.status === 401) {
                localStorage.removeItem('access_token');
                localStorage.removeItem('refresh_token');
                sessionStorage.removeItem('access_token');
                sessionStorage.removeItem('refresh_token');
                
                throw new Error('Your session has expired. Please login again.');
            }
            
            // Handle server errors
            if (error.response.status === 500) {
                console.error('🔥 SERVER ERROR - Check backend logs');
                console.error('Sent data:', error.config.data);
                throw new Error(`Server error: ${errorMessage}. Check console for details.`);
            }
            
            throw new Error(errorMessage);
        } else if (error.request) {
            throw new Error('No response from server. Please check your connection.');
        } else {
            throw new Error(error.message || 'Failed to create commercial property');
        }
    }
};

// Upload file to S3 presigned URL
export const uploadFileToS3 = async (
    presignedUrl: string,
    file: File
): Promise<void> => {
    try {
        console.log('📤 Uploading file to S3:', file.name);
        await axios.put(presignedUrl, file, {
            headers: {
                'Content-Type': file.type,
            }
        });
        console.log('✅ File uploaded successfully');
    } catch (error: any) {
        console.error('❌ Error uploading file to S3:', error);
        throw new Error('Failed to upload file. Please try again.');
    }
};

// Complete flow: Create commercial property and upload files
export const createCommercialPropertyWithFiles = async (
    formData: any
): Promise<{
    propertyData: CommercialPropertyResponse;
    uploadSuccess: boolean;
}> => {
    console.log('🚀 Starting commercial property creation with files...');
    
    // Step 1: Create property and get presigned URLs
    const apiData = mapFormDataToCommercialApiRequest(formData);
    const propertyResponse = await createCommercialProperty(apiData);

    let uploadSuccess = true;

    // Step 2: Upload files if presigned URLs are provided
    try {
        if (propertyResponse.uploads?.main_image_upload && formData.mainImageFile) {
            console.log('📸 Uploading main image...');
            await uploadFileToS3(
                propertyResponse.uploads.main_image_upload.url,
                formData.mainImageFile
            );
        }

        if (propertyResponse.uploads?.guarantee_certificate_upload && formData.guaranteeCertificate) {
            console.log('📄 Uploading guarantee certificate...');
            await uploadFileToS3(
                propertyResponse.uploads.guarantee_certificate_upload.url,
                formData.guaranteeCertificate
            );
        }
    } catch (uploadError) {
        console.error('❌ File upload error:', uploadError);
        uploadSuccess = false;
    }

    console.log('✅ Commercial property creation complete');
    return {
        propertyData: propertyResponse,
        uploadSuccess
    };
};