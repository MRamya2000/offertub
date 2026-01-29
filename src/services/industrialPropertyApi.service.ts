import axios from 'axios';

const API_BASE_URL = 'http://offertub-backend.caterhealth.in/api/project-owner';

type PresignItem = {
  upload_url?: string;  // ← Add this
  url?: string;
  key: string;
  expires_in: number;
};

interface IndustrialPropertyResponse {
    message: string;
    property_id: number;
    price_per_sqft: number | null;
    uploads: {
        image: PresignItem[];        // ← Changed from Array<{ url, key, expires_in }>
        video: PresignItem[];        // ← Changed
        floor_plan: PresignItem[];   // ← Changed
        legal_document: PresignItem[];  // ← Changed
        uds_document: PresignItem[];    // ← Changed
        guarantee_certificate_upload?: PresignItem;  // ← Changed
    };
}

// =========================================
// HELPER FUNCTIONS
// =========================================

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

/**
 * Converts various values to yes/no/partial format
 * Handles: boolean, string ("yes"/"no"/"partial"), "Fiberglass"/"PUF" (from UI dropdowns)
 */
const parseYesNoPartial = (value: any): string | undefined => {
    if (value === undefined || value === null || value === '') return undefined;
    if (typeof value === 'boolean') return value ? 'yes' : 'no';
    if (typeof value === 'number') return String(value);
    if (typeof value === 'string') {
        const lower = value.toLowerCase().trim();
        if (['yes', 'no', 'partial'].includes(lower)) return lower;
        if (lower === 'true' || lower === '1') return 'yes';
        if (lower === 'false' || lower === '0') return 'no';
        // Handle UI dropdown values like "Fiberglass" or "PUF" -> convert to "yes"
        if (lower === 'fiberglass' || lower === 'puf') return 'yes';
        if (!isNaN(Number(value))) return value;
    }
    return undefined;
};

/**
 * Simplified yes/no converter (no "partial" option)
 * Used for fields that only accept yes/no
 */
const yesNo = (v: any): string | undefined => {
    if (!v) return undefined;
    const s = String(v).toLowerCase().trim();
    if (['yes', 'true', '1'].includes(s)) return 'yes';
    if (['no', 'false', '0'].includes(s)) return 'no';
    // Handle UI dropdown values like "Fiberglass" or "PUF" -> convert to "yes"
    if (s === 'fiberglass' || s === 'puf') return 'yes';
    return 'yes'; // Default any other value to yes
};

/**
 * Shorten Google Maps URL by removing query parameters
 * Backend only accepts 200 characters max
 */
const shortenGoogleMapsUrl = (url: string | undefined): string | undefined => {
    if (!url) return undefined;
    
    try {
        // Remove query parameters and hash
        const cleanUrl = url.split('?')[0].split('#')[0];
        
        // If still too long (>200 chars), truncate
        if (cleanUrl.length > 200) {
            console.warn('⚠️ Google Maps URL too long, truncating to 200 chars');
            return cleanUrl.substring(0, 200);
        }
        
        return cleanUrl;
    } catch (e) {
        console.error('Error shortening URL:', e);
        return url?.substring(0, 200);
    }
};

/**
 * Ensure string doesn't exceed max length
 */
const limitStringLength = (value: any, maxLength: number = 200): string | undefined => {
    if (!value) return undefined;
    const str = String(value);
    if (str.length > maxLength) {
        console.warn(`⚠️ String truncated from ${str.length} to ${maxLength} chars`);
        return str.substring(0, maxLength);
    }
    return str;
};

const parseNumericValue = (value: any): number | undefined => {
    if (value === undefined || value === null || value === '') return undefined;
    const parsed = parseFloat(value);
    return isNaN(parsed) ? undefined : parsed;
};

/**
 * Extract upload URL from presigned response
 * Handles both 'upload_url' and 'url' field names
 */
const getUploadUrl = (item: any): string | undefined => {
    if (!item) return undefined;
    // Backend might return 'upload_url' OR 'url' or both
    return item.upload_url || item.url;
};

// =========================================
// MAIN MAPPING FUNCTION
// =========================================

export const mapFormDataToIndustrialApiRequest = (formData: any): any => {
    console.log('🔄 Mapping Industrial Property Data...');
    console.log('📥 Input formData:', formData);

    const spec = formData.specifications || {};

    // =========================================
    // PROPERTY TYPE MAPPING
    // =========================================
    const normalize = (v?: string) =>
        v ? v.replace(/_/g, ' ').replace(/-/g, ' ').toLowerCase().trim() : '';

    let rawPropertyType = normalize(formData.propertyType);
    
    if (!rawPropertyType || rawPropertyType === 'industrial') {
        rawPropertyType = normalize(formData.propertyCategory);
    }
    
    if (!rawPropertyType || rawPropertyType === 'industrial') {
        throw new Error('Invalid property_type: Please select a specific industrial property type');
    }

    // Map to EXACT backend keys
    let backendPropertyType: string;

    if (rawPropertyType.includes('warehouse')) {
        backendPropertyType = 'warehouses';  // PLURAL!
    }
    else if (rawPropertyType.includes('factory') || rawPropertyType.includes('manufacturing')) {
        backendPropertyType = 'factory_manufacturing_unit';
    }
    else if (rawPropertyType.includes('shed')) {
        backendPropertyType = 'industrial_shed';
    }
    else if (rawPropertyType.includes('logistics')) {
        backendPropertyType = 'logistics_park';
    }
    else if (rawPropertyType.includes('cold') || rawPropertyType.includes('storage')) {
        backendPropertyType = 'cold_storage';
    }
    else {
        throw new Error(`Unknown property type: "${rawPropertyType}"`);
    }

    console.log('✅ Mapped property_type:', backendPropertyType);

    // =========================================
    // BUILD BASE PAYLOAD (COMMON FIELDS)
    // =========================================
    const apiData: any = {
        property_name: formData.propertyName || '',
        property_category: 'industrial',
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
        google_maps_pin: shortenGoogleMapsUrl(formData.googleMapsLink),
        latitude: formData.latitude ? parseFloat(formData.latitude) : undefined,
        longitude: formData.longitude ? parseFloat(formData.longitude) : undefined,

        total_land_area: parseNumericValue(spec.totalLandArea || formData.totalLandArea),
        total_super_built_up_area: parseNumericValue(spec.totalsuperBuiltUpArea || spec.totalSuperBuiltUpArea),
        total_built_up_area: parseNumericValue(spec.totalBuiltUpArea),
        total_carpet_area: parseNumericValue(spec.totalCarpetArea),

        construction_status: formData.constructionStatus || spec.constructionStatus || '',
        launch_date: formatDate(formData.launchDate || spec.launchDate),
        possession_date: formatDate(formData.possessionDate || spec.possessionDate),

        total_price: parseNumericValue(spec.totalPrice || formData.totalPrice),
        sqft_calc_type: formData.sqftCalcType || spec.sqftCalcType || spec.priceCalculation || 'total_super_built_up_area',

        washrooms: spec.washrooms ? parseInt(spec.washrooms) : undefined,
        office_space_included: parseYesNoPartial(spec.officeSpaceincluded || spec.officeSpaceIncluded || spec.office_space_included),

        clear_height_ft: parseNumericValue(spec.clearheight || spec.clearHeight || spec.clear_height_ft),
        loading_capacity_tons: parseNumericValue(spec.loadingcapacity || spec.loadingCapacity || spec.loading_capacity_tons),
        power_supply: spec.powersupply || spec.powerSupply || spec.power_supply || '',

        general_search: formData.generalSearch !== undefined ? formData.generalSearch : true,
        ot_exclusive: formData.otExclusive || false,
        pre_launch: formData.preLaunch || false,

        total_investment_amount: parseNumericValue(formData.totalInvestmentAmount) || 0,
        min_investement_per_investor: parseNumericValue(formData.minInvestmentPerInvestor) || 0,
        max_no_of_investors: formData.maxNoOfInvestors ? parseInt(formData.maxNoOfInvestors) : 0,
        lock_in_period: formData.lockInPeriod ? parseInt(formData.lockInPeriod) : undefined,
        investment_terms: formData.investmentTerms || 'N/A',

        uds_area: parseNumericValue(formData.udsArea),
        uds_percentage: parseNumericValue(formData.udsPercentage),

        early_bird_offer_start_date: formatDate(formData.offerStartDate),
        early_bird_offer_end_date: formatDate(formData.offerEndDate),
        early_bird_description: limitStringLength(formData.earlyBirdDescription, 500),
        early_bird_price: parseNumericValue(formData.earlyBirdPrice),
        post_early_bird_price: parseNumericValue(formData.postEarlyBirdPrice),

        investment_lock_in_period_years: formData.lockInPeriod ? parseInt(formData.lockInPeriod) : undefined,
        guaranteed_return_percentage_per_annum: parseNumericValue(formData.guaranteedReturnPercent),
        return_structure: formData.returnStructure || '',
        terms_and_conditions: limitStringLength(formData.termsConditions, 1000),
        guarantee_provider: limitStringLength(formData.guaranteeProvider, 200),

        image_filenames: formData.images?.map((f: File) => f.name) || [],
        video_filenames: formData.videos?.map((f: File) => f.name) || [],
        floor_plan_filenames: formData.floorPlans?.map((f: File) => f.name) || [],
        legal_document_filenames: formData.legalDocuments?.map((f: File) => f.name) || [],
        uds_document_filenames: formData.udsDocuments?.map((f: File) => f.name) || [],
        guarantee_certificate_key: formData.guaranteeCertificate?.name || '',
    };

    // =========================================
    // TYPE-SPECIFIC FIELDS
    // =========================================

    // 1️⃣ WAREHOUSES (WITH CONDITIONAL LOGIC)
    if (backendPropertyType === 'warehouses') {
        apiData.warehouse_type = spec.warehouseType || '';
        apiData.loading_docks = parseNumericValue(spec.loadingDocks);
        apiData.dock_type = spec.docktype || spec.dockType || '';
        apiData.floor_load_capacity_tons = parseNumericValue(spec.floorloadcapacity || spec.floorLoadCapacity);
        
        // REQUIRED FIELD - always send
        apiData.racking_sys_installed = parseYesNoPartial(spec.rackingSysteminstalled || spec.rackingSystemInstalled);
        
        // CONDITIONAL: If racking_sys_installed = "yes", send dependent fields
        const rackingInstalled = apiData.racking_sys_installed === 'yes';
        
        if (rackingInstalled) {
            apiData.racking_type = spec.rackingType || '';
            apiData.fire_supression_sys = spec.fireSuppressionSystem || '';
            apiData.ventilation_type = spec.ventilationType || '';
            apiData.access_24_7 = parseYesNoPartial(spec.access_24_7 || spec.access247);
            apiData.cctv_surveilance = parseYesNoPartial(spec.cctvSurveillance);
        }
        // If racking_sys_installed = "no", DO NOT send these fields
    }

    // 2️⃣ FACTORY/MANUFACTURING UNIT
    if (backendPropertyType === 'factory_manufacturing_unit') {
        apiData.manufacturing_type = spec.manufacturingType || '';
        apiData.production_area_sqft = parseNumericValue(spec.productionArea);
        apiData.raw_material_storage_area_sqft = parseNumericValue(spec.rawMaterialStorageArea);
        apiData.finished_goods_storage_area_sqft = parseNumericValue(spec.finishedGoodsStorageArea);
        apiData.crane_facility = parseYesNoPartial(spec.craneFacility);
        apiData.water_supply = spec.waterSupply || '';
        apiData.pollution_control_board_approval = parseYesNoPartial(spec.pollutionControlBoardApproval);
        apiData.quality_control_lab = parseYesNoPartial(spec.QualityControlLab || spec.qualityControlLab);
        apiData.worker_amenities = parseYesNoPartial(spec.workerAmenities);
        apiData.loading_bay_type = spec.loadingbayType || spec.loadingBayType || '';
        apiData.no_of_entry_exit_points = parseNumericValue(spec.numberofEntryExitPoints || spec.numberOfEntryExitPoints);
        apiData.fire_noc_available = parseYesNoPartial(spec.firePUFCavailable || spec.fireNOCAvailable);
    }

    // 3️⃣ INDUSTRIAL SHED (NO CONDITIONALS)
    if (backendPropertyType === 'industrial_shed') {
        apiData.shed_structure_type = spec.shedStructureType || '';
        apiData.shed_height_at_eve_ft = parseNumericValue(spec.ShedHeight || spec.shedHeight);
        
        // BAY SIZE - Split into length and width
        // If only baySize exists, use it for length
        apiData.bay_size_length_meters = parseNumericValue(spec.baySizeLength || spec.baySize);
        apiData.bay_size_width_meters = parseNumericValue(spec.baySizeWidth || spec.baySize);
        
        apiData.crane_provision = parseYesNoPartial(spec.craneProvision);
        apiData.roofing_material = spec.roofingMaterial || '';
        apiData.sidewall_height_unit = parseNumericValue(spec.sideWallHeight);
        apiData.ventillation_system = spec.ventilationSystem || '';
        apiData.flooring_type = spec.flooringType || '';
        apiData.gutter_system = parseYesNoPartial(spec.gutterSystem);
        apiData.insulation = spec.insulationType || '';
    }

    // 4️⃣ LOGISTICS PARK (WITH CONDITIONAL LOGIC)
    if (backendPropertyType === 'logistics_park') {
        apiData.no_of_warehouses_sheds = parseNumericValue(spec.numberofWarehouses || spec.numberOfWarehouses);
        apiData.container_parking_capacity = parseNumericValue(spec.containerparkingfacility || spec.containerParkingFacility);
        apiData.truck_parking_capacity = parseNumericValue(spec.truckparkingcapacity || spec.truckParkingCapacity);
        apiData.loading_unloading_bays = parseNumericValue(spec.loadingunloadingbays || spec.loadingUnloadingBays);
        apiData.dock_doors = parseNumericValue(spec.dockDoors);
        
        // REQUIRED FIELD - always send
        apiData.weighbridge_available = parseYesNoPartial(spec.Weighbridgeavailable || spec.weighbridgeAvailable);
        
        // CONDITIONAL: If weighbridge_available = "yes", send dependent fields
        const weighbridgeAvailable = apiData.weighbridge_available === 'yes';
        
        if (weighbridgeAvailable) {
            apiData.weighbridge_capacity = parseNumericValue(spec.weighbridgeCapacity);
            apiData.operations_24_7 = parseYesNoPartial(spec.operations_24_7 || spec.operations247);
            apiData.security_features = spec.securityFeatures || '';
            apiData.driver_amenities = spec.diverAmenities || spec.driverAmenities || '';
            apiData.material_handling_equip = spec.materialHandlingEquipment || '';
            apiData.customs_bonded_warehouses = parseYesNoPartial(spec.customerBondedWarehouse || spec.customsBondedWarehouse);
        }
        // If weighbridge_available = "no", DO NOT send these fields
    }

    // 5️⃣ COLD STORAGE (WITH CONDITIONAL LOGIC)
    if (backendPropertyType === 'cold_storage') {
        // ===== BASE REQUIRED FIELDS =====
        apiData.storage_type = spec.storageType || spec.storage_type || '';
        apiData.total_storage_capacity = parseNumericValue(spec.totalStorageCapacity || spec.total_storage_capacity);
        apiData.no_of_chambers = parseNumericValue(spec.numberOfChambers || spec.no_of_chambers);
        apiData.temp_zones = spec.temperatureZones || spec.temp_zones || '';
        apiData.temp_range_min = parseNumericValue(spec.temp_range_min);
        apiData.temp_range_max = parseNumericValue(spec.temp_range_max);
        apiData.refrigeration_system_type = spec.refrigerationSystemType || spec.refrigeration_system_type || '';
        apiData.compressor_capacity = parseNumericValue(spec.compressorCapacity || spec.compressor_capacity);
        apiData.backup_refrigiration = yesNo(spec.backupRefrigeration || spec.backup_refrigiration);
        apiData.insulation_type = spec.insulationType || spec.insulation_type || '';
        apiData.insulation_thickness = parseNumericValue(spec.insulationThickness || spec.insulation_thickness);
        apiData.loading_dock_type = spec.loadingDockType || spec.LoadingDockType || spec.loading_dock_type || '';
        apiData.no_of_docks = parseNumericValue(spec.numberOfDocks || spec.no_of_docks) || 0;
        apiData.pre_cooling_chamber = yesNo(spec.precoolingChamber || spec.pre_cooling_chamber);
        apiData.blast_freezing_facility = yesNo(spec.blastFreezingFacility || spec.blast_freezing_facility);

        // ===== CONDITIONAL: BLAST FREEZING DEPENDENT FIELDS =====
        const blastFreezingEnabled = apiData.blast_freezing_facility === 'yes';
        
        if (blastFreezingEnabled) {
            // If blast_freezing_facility = "yes", these fields are REQUIRED
            apiData.blast_freezer_capacity_tons = parseNumericValue(spec.blastFreezerCapacity || spec.blast_freezer_capacity_tons);
            apiData.humidity_control = yesNo(spec.humidityControl || spec.humidity_control);
            apiData.automated_storage_system = yesNo(spec.automatedStorageSystem || spec.automated_storage_system);
            apiData.racking_system = spec.rackingSystem || spec.racking_system || '';
            apiData.material_handling_equip = spec.materialHandlingEquipment || spec.material_handling_equip || '';
            apiData.power_backup = yesNo(spec.powerBackup || spec.power_backup);
        }
        // If blast_freezing_facility = "no", DO NOT send these fields
        // (they are omitted automatically by not setting them)

        // ===== CONDITIONAL: POWER BACKUP DEPENDENT FIELDS =====
        const powerBackupEnabled = apiData.power_backup === 'yes';
        
        if (powerBackupEnabled) {
            // If power_backup = "yes", these fields are REQUIRED
            apiData.generator_capacity_unit = parseNumericValue(
                spec.generatorCapacity || 
                spec.GeneratorCapacity || 
                spec.generator_capacity_unit
            );
            apiData.uninterrupted_power_time = parseNumericValue(
                spec.uninterruptedPowerTime || 
                spec.UninterruptedPowerTime || 
                spec.uninterrupted_power_time
            );
            apiData.temp_monitoring_sys = spec.temperatureMonitoringSystem || spec.temp_monitoring_sys || '';
            apiData.fire_supression_sys = spec.fireSuppressionSystem || spec.FireSuppressionSystem || spec.fire_supression_sys || '';
            apiData.fssai_approved = yesNo(spec.fssaiApproved || spec.FSSAIapproved || spec.fssai_approved);
            apiData.apeda_approved = yesNo(spec.apedaApproved || spec.APEDAapproved || spec.apeda_approved);
        }
        // If power_backup = "no", DO NOT send these fields
    }

    // =========================================
    // CLEAN UNDEFINED VALUES (BUT PRESERVE REQUIRED FIELDS)
    // =========================================
    const BACKEND_REQUIRED_FIELDS = [
        'property_name',
        'property_category', 
        'property_type',
        'developer_name',
        'city',
        'state',
        'pincode',
        'total_price',
        'construction_status',
        'ownership_type',
        // Syndicate Co-Invest fields (now required by backend)
        'total_investment_amount',
        'min_investement_per_investor',
        'max_no_of_investors',
        'investment_terms'
    ];

    const cleaned: any = {};
    Object.keys(apiData).forEach(key => {
        const value = apiData[key];
        
        // Always include backend required fields, even if 0 or empty string
        if (BACKEND_REQUIRED_FIELDS.includes(key)) {
            // For required fields, convert undefined/null to appropriate defaults
            if (value === undefined || value === null || value === '') {
                // For numeric fields, use 0
                if (['total_investment_amount', 'min_investement_per_investor', 'max_no_of_investors'].includes(key)) {
                    cleaned[key] = 0;
                }
                // For investment_terms, use 'N/A' instead of empty string
                else if (key === 'investment_terms') {
                    cleaned[key] = 'N/A';
                }
                // For other string fields, use empty string
                else {
                    cleaned[key] = '';
                }
            } else {
                cleaned[key] = value;
            }
        }
        // For non-required fields, only include if they have actual values
        else if (value !== null && value !== undefined && value !== '') {
            if (Array.isArray(value)) {
                if (value.length > 0) cleaned[key] = value;
            } else {
                cleaned[key] = value;
            }
        }
    });

    console.log('✅ Final Payload:', JSON.stringify(cleaned, null, 2));
    return cleaned;
};

// =========================================
// API CALL FUNCTIONS
// =========================================

export const createIndustrialProperty = async (data: any): Promise<IndustrialPropertyResponse> => {
    try {
        const token = getAuthToken();
        if (!token) throw new Error('Authentication token not found');

        const tokenType = localStorage.getItem('token_type') || 'Bearer';

        console.log('🔍 DEBUGGING INDUSTRIAL PROPERTY API CALL');
        console.log('📤 Endpoint:', `${API_BASE_URL}/industrial/upload-property/`);
        console.log('📦 Property Type:', data.property_type);
        console.log('📋 Full Payload:', JSON.stringify(data, null, 2));
        console.log('🔑 Auth Token Present:', !!token);

        const response = await axios.post<IndustrialPropertyResponse>(
            `${API_BASE_URL}/industrial/upload-property/`,
            data,
            { 
                headers: { 
                    'Authorization': `${tokenType} ${token}`, 
                    'Content-Type': 'application/json' 
                } 
            }
        );

        console.log('✅ Success:', response.data);
        return response.data;
    } catch (error: any) {
        console.error('❌ API Error Details:');
        console.error('Status Code:', error.response?.status);
        console.error('Status Text:', error.response?.statusText);
        console.error('Response Data:', JSON.stringify(error.response?.data, null, 2));
        console.error('Request Data:', JSON.stringify(data, null, 2));

        if (error.response?.data) {
            const d = error.response.data;
            let msg = d.error || d.message || 'Failed to create industrial property';

            // Enhanced error formatting
            if (d.detail) msg = d.detail;
            if (d.field) msg += `\n\nField: ${d.field}`;
            if (d.fields) {
                if (Array.isArray(d.fields)) {
                    msg += `\n\nMissing/Invalid fields:\n- ${d.fields.join('\n- ')}`;
                } else {
                    msg += `\n\nFields: ${JSON.stringify(d.fields, null, 2)}`;
                }
            }

            if (error.response.status === 401) {
                localStorage.removeItem('access_token');
                throw new Error('Session expired. Please login again.');
            }

            if (error.response.status === 500) {
                msg = 'Internal Server Error. Please check all required fields are filled correctly.\n\n' + msg;
            }

            throw new Error(msg);
        }
        throw new Error(error.message || 'Failed to create industrial property');
    }
};

export const uploadFileToS3 = async (url: string, file: File): Promise<void> => {
    await axios.put(url, file, { headers: { 'Content-Type': file.type } });
};

export const createIndustrialPropertyWithFiles = async (formData: any): Promise<{
    propertyData: IndustrialPropertyResponse;
    uploadSuccess: boolean;
    uploadErrors: string[];
}> => {
    const apiData = mapFormDataToIndustrialApiRequest(formData);
    const response = await createIndustrialProperty(apiData);

    let uploadSuccess = true;
    const uploadErrors: string[] = [];

    try {
        const tasks = [
            { files: formData.images, presigns: response.uploads.image, name: 'Image' },
            { files: formData.videos, presigns: response.uploads.video, name: 'Video' },
            { files: formData.floorPlans, presigns: response.uploads.floor_plan, name: 'Floor plan' },
            { files: formData.legalDocuments, presigns: response.uploads.legal_document, name: 'Legal doc' },
            { files: formData.udsDocuments, presigns: response.uploads.uds_document, name: 'UDS doc' },
        ];

        for (const task of tasks) {
            if (task.files && task.presigns) {
                for (let i = 0; i < task.files.length; i++) {
                    const presign = task.presigns[i];
                    const uploadUrl = presign ? getUploadUrl(presign) : undefined;  // ✅ Use helper

                    if (!uploadUrl) {  // ✅ Explicit check
                        console.warn(`⚠️ Missing presign URL for ${task.name} ${i + 1}`);
                        uploadErrors.push(`${task.name} ${i + 1}: Presign URL missing`);
                        uploadSuccess = false;
                        continue;  // ✅ Skip this file
                    }

                    try {
                        console.log(`📤 Uploading ${task.name} ${i + 1}:`, task.files[i].name);
                        await uploadFileToS3(uploadUrl, task.files[i]);
                        console.log(`✅ Uploaded ${task.name} ${i + 1} successfully`);
                    } catch (err) {
                        console.error(`❌ Failed to upload ${task.name} ${i + 1}:`, err);
                        uploadErrors.push(`${task.name} ${i + 1}: ${task.files[i].name}`);
                        uploadSuccess = false;
                    }
                }
            }
        }

        // Handle guarantee certificate
        if (formData.guaranteeCertificate && response.uploads.guarantee_certificate_upload) {
            const certUrl = getUploadUrl(response.uploads.guarantee_certificate_upload);  // ✅ Use helper

            if (certUrl) {
                try {
                    console.log('📤 Uploading guarantee certificate...');
                    await uploadFileToS3(certUrl, formData.guaranteeCertificate);
                    console.log('✅ Uploaded guarantee certificate successfully');
                } catch (err) {
                    console.error('❌ Failed to upload certificate:', err);
                    uploadErrors.push(`Certificate: ${formData.guaranteeCertificate.name}`);
                    uploadSuccess = false;
                }
            } else {
                console.warn('⚠️ Missing presign URL for guarantee certificate');
                uploadErrors.push('Certificate presign URL missing');
                uploadSuccess = false;
            }
        }
    } catch (err) {
        console.error('❌ Error during file uploads:', err);
        uploadSuccess = false;
    }

    return { propertyData: response, uploadSuccess, uploadErrors };
};