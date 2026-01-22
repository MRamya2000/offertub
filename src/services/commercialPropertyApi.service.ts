import axios from 'axios';

const API_BASE_URL = 'http://offertub-backend.caterhealth.in/api/project-owner';

interface CommercialPropertyResponse {
    message: string;
    property_id: number;
    price_per_sqft: number | null;
    sqft_calc_type: string;
    gr_price_per_year: number | null;
    gr_profit_amount: number | null;
    uploads: {
        images: Array<{ url: string; key: string; expires_in: number }>;
        videos: Array<{ url: string; key: string; expires_in: number }>;
        floor_plans: Array<{ url: string; key: string; expires_in: number }>;
        legal_documents: Array<{ url: string; key: string; expires_in: number }>;
        uds_documents: Array<{ url: string; key: string; expires_in: number }>;
        guarantee_certificate_upload: string | null;
    };
}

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
    } catch (e) { }

    return undefined;
};

const getAuthToken = (): string | null => {
    const keys = ['access_token', 'accessToken', 'authToken', 'token', 'jwt'];

    for (const key of keys) {
        const token = localStorage.getItem(key) || sessionStorage.getItem(key);
        if (token) return token;
    }

    try {
        const userStr = localStorage.getItem('user') || sessionStorage.getItem('user');
        if (userStr) {
            const user = JSON.parse(userStr);
            if (user.token || user.accessToken || user.access_token) {
                return user.token || user.accessToken || user.access_token;
            }
        }
    } catch (e) { }

    return null;
};

const parseYesNoPartial = (value: any): string | undefined => {
    if (value === undefined || value === null || value === '') return undefined;
    if (typeof value === 'boolean') return value ? 'yes' : 'no';
    if (typeof value === 'number') return String(value);
    if (typeof value === 'string') {
        const lower = value.toLowerCase().trim();
        if (['yes', 'no', 'partial'].includes(lower)) return lower;
        if (lower === 'true' || lower === '1') return 'yes';
        if (lower === 'false' || lower === '0') return 'no';
        if (!isNaN(Number(value))) return value;
    }
    return undefined;
};

export const mapFormDataToCommercialApiRequest = (formData: any): any => {
    console.log('🔄 Mapping Commercial Property Data...');

    const spec = formData.specifications || {};

    // =========================================
    // PROPERTY TYPE MAPPING (SIMPLIFIED & FIXED)
    // =========================================

    const normalize = (v?: string) =>
        v ? v.replace(/_/g, ' ').replace(/-/g, ' ').toLowerCase().trim() : '';

    // 👉 TAKE ONLY propertyCategory
    const rawPropertyType = normalize(formData.propertyCategory);

    // ❌ DO NOT ALLOW commercial as property_type
    if (!rawPropertyType || rawPropertyType === 'commercial') {
        throw new Error(
            'Invalid property_type: Please select Office Space, Retail Shop, or Showroom'
        );
    }

    // Backend accepted values
    let backendPropertyType: string;

    if (rawPropertyType === 'office space' || rawPropertyType === 'office') {
        backendPropertyType = 'office space';
    }
    else if (rawPropertyType === 'retail shop' || rawPropertyType === 'shop') {
        backendPropertyType = 'retail';
    }
    else if (rawPropertyType === 'showroom') {
        backendPropertyType = 'showroom';
    }
    else {
        throw new Error(`Invalid property_type: ${rawPropertyType}`);
    }

    console.log('✅ property_type:', backendPropertyType);


    // =========================================
    // FITOUT_STATUS (ONLY for office space)
    // =========================================
    let fitoutStatus: string | undefined;

    if (backendPropertyType === 'office space') {
        const inputFitout =
            formData.fitoutStatus ||
            spec.fitoutStatus ||
            spec.officeType ||
            '';

        const fitoutMap: { [key: string]: string } = {
            'bare-shell': 'bareshell',
            'bare shell': 'bareshell',
            'bareshell': 'bareshell',
            'bare_shell': 'bareshell',

            'fully-fitted': 'fully fitted',
            'fully fitted': 'fully fitted',
            'fully_fitted': 'fully fitted',
            'fitted': 'fully fitted',
            'fullyfitted': 'fully fitted',

            'co-working-space': 'coworking space',
            'co-working space': 'coworking space',
            'coworking-space': 'coworking space',
            'coworking space': 'coworking space',
            'coworking_space': 'coworking space',
            'coworking': 'coworking space',
            'co-working': 'coworking space',
        };

        fitoutStatus = fitoutMap[inputFitout.toLowerCase().trim()] || inputFitout;
        console.log('🏢 fitout_status:', fitoutStatus);

        if (!fitoutStatus) {
            throw new Error('Office space requires fitout_status');
        }
    }

    // =========================================
    // BUILD PAYLOAD
    // =========================================
    const apiData: any = {
        property_name: formData.propertyName || '',
        property_category: 'commercial',
        property_type: backendPropertyType,
        developer_name: formData.developerName || '',
        rera_registration_number: formData.reraNumber || '',
        legal_status: formData.legalStatus || '',
        ownership_type: formData.ownershipType || 'freehold',

        address_line_1: formData.addressLine1 || '',
        address_line_2: formData.addressLine2 || '',
        city: formData.city || '',
        state: formData.state || '',
        pincode: formData.pincode || '',
        landmark: formData.landmark || '',
        google_maps_pin: formData.googleMapsLink || '',
        latitude: formData.latitude ? parseFloat(formData.latitude) : undefined,
        longitude: formData.longitude ? parseFloat(formData.longitude) : undefined,

        total_land_area: spec.totalLandArea || formData.totalLandArea ?
            parseFloat(spec.totalLandArea || formData.totalLandArea) : undefined,
        total_super_built_up_area: spec.superBuiltUpArea || spec.totalSuperBuiltUpArea ?
            parseFloat(spec.superBuiltUpArea || spec.totalSuperBuiltUpArea) : undefined,
        total_built_up_area: spec.builtUpArea || spec.totalBuiltUpArea ?
            parseFloat(spec.builtUpArea || spec.totalBuiltUpArea) : undefined,
        total_carpet_area: spec.carpetArea || spec.totalCarpetArea ?
            parseFloat(spec.carpetArea || spec.totalCarpetArea) : undefined,

        total_price: spec.totalPrice || formData.totalPrice ?
            parseFloat(spec.totalPrice || formData.totalPrice) : undefined,
        sqft_calc_type: formData.sqftCalcType || spec.sqftCalcType || 'total_super_built_up_area',

        construction_status: formData.constructionStatus || spec.constructionStatus || '',
        launch_date: formatDate(formData.launchDate || spec.launchDate),
        possession_date: formatDate(formData.possessionDate || spec.possessionDate),
        operational_start_date: formatDate(spec.operationalStartDate),

        total_floors_in_building: spec.totalFloorsInBuilding || spec.totalFloors || formData.totalFloors ?
            parseInt(spec.totalFloorsInBuilding || spec.totalFloors || formData.totalFloors) : undefined,
        unit_on_floor: spec.unitOnFloor || spec.unitsPerFloor ?
            parseInt(spec.unitOnFloor || spec.unitsPerFloor) : undefined,
        washrooms: spec.washrooms ? parseInt(spec.washrooms) : undefined,
        parking_spaces: spec.parkingSpaces || spec.parking ?
            parseInt(spec.parkingSpaces || spec.parking) : undefined,
        parking_type: spec.parkingType || '',

        no_of_lifts:
            backendPropertyType === 'office space'
                ? spec.numberOfLifts ?? spec.noOfLifts ?? spec.lifts
                    ? parseInt(spec.numberOfLifts || spec.noOfLifts || spec.lifts)
                    : undefined
                : undefined,

        pantry_type: spec.pantryType || '',
        central_air_conditioning: parseYesNoPartial(spec.centralAirConditioning || spec.acType) || 'no',
        power_load_kva: spec.powerLoad || spec.powerLoadKva || '0',
        oxygen_duct:
            backendPropertyType === 'office space'
                ? parseYesNoPartial(spec.oxygenDuct)
                : undefined,
        fire_safety_system: parseYesNoPartial(spec.fireSafetySystem || spec.fireSafety) || 'no',
        security_system: parseYesNoPartial(spec.securitySystem || spec.security) || 'no',
        walls_constructed: parseYesNoPartial(spec.wallsConstructed || formData.wallsConstructed),
        doors_installed: parseYesNoPartial(spec.doorsInstalled || formData.doorsInstalled),
        type_of_flooring: spec.typeOfFlooring || spec.flooringType || '',
        ups_available: parseYesNoPartial(spec.upsAvailable || spec.ups),
        // exclusive_amenities: spec.exclusiveAmenities || spec.exclusiveamenities || formData.exclusiveAmenities || '',

        general_search: formData.generalSearch !== undefined ? formData.generalSearch : true,
        ot_exclusive: formData.otExclusive || false,
        pre_launch: formData.preLaunch || false,

        total_investment_amount: formData.totalInvestmentAmount ?
            parseFloat(formData.totalInvestmentAmount) : undefined,
        min_investement_per_investor: formData.minInvestmentPerInvestor ?
            parseFloat(formData.minInvestmentPerInvestor) : undefined,
        max_no_of_investors: formData.maxNoOfInvestors ? parseInt(formData.maxNoOfInvestors) : undefined,
        lock_in_period: formData.lockInPeriod ? parseInt(formData.lockInPeriod) : undefined,
        investment_terms: formData.investmentTerms || '',

        uds_area: formData.udsArea ? parseFloat(formData.udsArea) : undefined,
        uds_percentage: formData.udsPercentage ? parseFloat(formData.udsPercentage) : undefined,

        early_bird_offer_start_date: formatDate(formData.offerStartDate),
        early_bird_offer_end_date: formatDate(formData.offerEndDate),
        early_bird_description: formData.earlyBirdDescription || '',
        early_bird_price: formData.earlyBirdPrice ? parseFloat(formData.earlyBirdPrice) : undefined,
        post_early_bird_price: formData.postEarlyBirdPrice ? parseFloat(formData.postEarlyBirdPrice) : undefined,

        investment_lock_in_period_years: formData.lockInPeriod ? parseInt(formData.lockInPeriod) : undefined,
        guaranteed_return_percentage_per_annum: formData.guaranteedReturnPercent ?
            parseFloat(formData.guaranteedReturnPercent) : undefined,
        return_structure: formData.returnStructure || '',
        terms_and_conditions: formData.termsConditions || '',
        guarantee_provider: formData.guaranteeProvider || '',

        image_filenames: formData.images?.map((f: File) => f.name) || [],
        video_filenames: formData.videos?.map((f: File) => f.name) || [],
        floor_plan_filenames: formData.floorPlans?.map((f: File) => f.name) || [],
        legal_document_filenames: formData.legalDocuments?.map((f: File) => f.name) || [],
        uds_document_filenames: formData.udsDocuments?.map((f: File) => f.name) || [],
        guarantee_certificate_key: formData.guaranteeCertificate?.name || '',
    };

    // OFFICE SPACE SPECIFIC FIELDS
    if (backendPropertyType === 'office space') {
        apiData.fitout_status = fitoutStatus;

        if (fitoutStatus === 'fully fitted') {
            apiData.no_of_cabins = spec.numberOfCabins || spec.noOfCabins || spec.cabins ?
                parseInt(spec.numberOfCabins || spec.noOfCabins || spec.cabins) : undefined;
            apiData.reception_area = parseYesNoPartial(spec.receptionArea);
            apiData.no_of_conference_rooms = spec.numberOfConferenceRooms || spec.noOfConferenceRooms || spec.conferenceRooms ?
                parseInt(spec.numberOfConferenceRooms || spec.noOfConferenceRooms || spec.conferenceRooms) : undefined;
            apiData.minimum_seats = spec.minimumSeats || spec.minSeats ?
                parseInt(spec.minimumSeats || spec.minSeats) : undefined;
            apiData.no_of_meeting_rooms = spec.numberOfMeetingRooms || spec.noOfMeetingRooms || spec.meetingRooms ?
                parseInt(spec.numberOfMeetingRooms || spec.noOfMeetingRooms || spec.meetingRooms) : undefined;
            apiData.maximum_seats = spec.maximumSeats || spec.maxSeats ?
                parseInt(spec.maximumSeats || spec.maxSeats) : undefined;
            apiData.exclusive_amenities = spec.exclusiveAmenities || spec.exclusiveamenities || formData.exclusiveAmenities || '';
        }

        if (fitoutStatus === 'coworking space') {
            apiData.co_working_operator_name = spec.coWorkingOperatorName || spec.operatorName || '';
            apiData.membership_plans_available = spec.membershipPlansAvailable || spec.membershipPlans || '';
        }

        if (fitoutStatus === 'bareshell') {
            apiData.doors_installed = parseYesNoPartial(spec.doorsInstalled || formData.doorsInstalled);
            apiData.walls_constructed = parseYesNoPartial(spec.wallsConstructed || formData.wallsConstructed);
            apiData.exclusive_amenities = spec.exclusiveAmenities || spec.exclusiveamenities || formData.exclusiveAmenities || '';
        }
    }

    if (backendPropertyType === 'retail') {
        apiData.shop_located_inside = spec.shopLocatedInside || formData.shopLocatedInside || '';
        apiData.suitable_for_business_types = spec.suitableForBusinessTypes || formData.suitableForBusinessTypes || '';
        apiData.entrance_width_ft = parseFloat(spec.entranceWidth || '');
        apiData.ceiling_height_ft = parseFloat(spec.ceilingHeight || '');
        apiData.property_on_floor = spec.propertyOnFloor || '';
    }

    if (backendPropertyType === 'showroom') {
        apiData.display_Window_available = parseYesNoPartial(spec.displayWindowAvailable);
        apiData.fontage_width_ft = parseFloat(spec.frontageWidth || '');
        apiData.loading_dock = parseYesNoPartial(spec.loadingDock);
        apiData.street_visibility = parseYesNoPartial(spec.streetVisibility);
    }


    // CLEAN UNDEFINED/NULL/EMPTY
    const cleaned: any = {};
    Object.keys(apiData).forEach(key => {
        const value = apiData[key];
        if (value !== null && value !== undefined && value !== '') {
            if (Array.isArray(value)) {
                if (value.length > 0) cleaned[key] = value;
            } else {
                cleaned[key] = value;
            }
        }
    });

    if (backendPropertyType === 'office space') {
        cleaned.no_of_lifts = apiData.no_of_lifts;
        cleaned.oxygen_duct = apiData.oxygen_duct;
        cleaned.central_air_conditioning = apiData.central_air_conditioning;
        cleaned.fire_safety_system = apiData.fire_safety_system;
        cleaned.security_system = apiData.security_system;
        cleaned.power_load_kva = apiData.power_load_kva;
    }


    console.log('✅ Final payload:', cleaned);
    return cleaned;
};

export const createCommercialProperty = async (data: any): Promise<CommercialPropertyResponse> => {
    try {
        const token = getAuthToken();
        if (!token) throw new Error('Authentication token not found');

        const tokenType = localStorage.getItem('token_type') || 'Bearer';

        console.log('📤 POST:', `${API_BASE_URL}/commercial/upload-property/`);
        console.log('📦 Payload:', JSON.stringify(data, null, 2));

        const response = await axios.post<CommercialPropertyResponse>(
            `${API_BASE_URL}/commercial/upload-property/`,
            data,
            { headers: { 'Authorization': `${tokenType} ${token}`, 'Content-Type': 'application/json' } }
        );

        console.log('✅ Success:', response.data);
        return response.data;
    } catch (error: any) {
        console.error('❌ Error:', error);

        if (error.response?.data) {
            const d = error.response.data;
            let msg = d.error || 'Failed to create commercial property';

            if (d.field) msg += `\n\nField: ${d.field}`;
            if (d.property_type) msg += `\nProperty Type: ${d.property_type}`;
            if (d.fitout_status) msg += `\nFitout Status: ${d.fitout_status}`;
            if (d.missing_fields) msg += `\n\nMissing:\n- ${d.missing_fields.join('\n- ')}`;
            if (d.invalid_fields) msg += `\n\nInvalid:\n- ${d.invalid_fields.join('\n- ')}`;

            if (error.response.status === 401) {
                localStorage.removeItem('access_token');
                throw new Error('Session expired. Please login.');
            }

            throw new Error(msg);
        }
        throw new Error(error.message || 'Failed to create property');
    }
};

export const uploadFileToS3 = async (url: string, file: File): Promise<void> => {
    await axios.put(url, file, { headers: { 'Content-Type': file.type } });
};

export const createCommercialPropertyWithFiles = async (formData: any): Promise<{
    propertyData: CommercialPropertyResponse;
    uploadSuccess: boolean;
    uploadErrors: string[];
}> => {
    const apiData = mapFormDataToCommercialApiRequest(formData);
    const response = await createCommercialProperty(apiData);

    let uploadSuccess = true;
    const uploadErrors: string[] = [];

    try {
        const tasks = [
            { files: formData.images, presigns: response.uploads.images, name: 'Image' },
            { files: formData.videos, presigns: response.uploads.videos, name: 'Video' },
            { files: formData.floorPlans, presigns: response.uploads.floor_plans, name: 'Floor plan' },
            { files: formData.legalDocuments, presigns: response.uploads.legal_documents, name: 'Legal doc' },
            { files: formData.udsDocuments, presigns: response.uploads.uds_documents, name: 'UDS doc' },
        ];

        for (const task of tasks) {
            if (task.files && task.presigns) {
                for (let i = 0; i < task.files.length; i++) {
                    if (task.presigns[i]) {
                        try {
                            await uploadFileToS3(task.presigns[i].url, task.files[i]);
                        } catch (err) {
                            uploadErrors.push(`${task.name} ${i + 1}: ${task.files[i].name}`);
                            uploadSuccess = false;
                        }
                    }
                }
            }
        }

        if (response.uploads.guarantee_certificate_upload && formData.guaranteeCertificate) {
            try {
                await uploadFileToS3(response.uploads.guarantee_certificate_upload, formData.guaranteeCertificate);
            } catch (err) {
                uploadErrors.push(`Certificate: ${formData.guaranteeCertificate.name}`);
                uploadSuccess = false;
            }
        }
    } catch (err) {
        uploadSuccess = false;
    }

    return { propertyData: response, uploadSuccess, uploadErrors };
};
