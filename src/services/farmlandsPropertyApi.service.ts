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

interface FarmlandsPropertyRequest {
    // Basic Info
    property_name: string;
    property_category: string;
    property_type: string;
    developer_name: string;
    rera_registration_number?: string;
    legal_status?: string;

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

    // Plot/Farmland Base Fields
    total_land_area?: number;
    length_of_plot?: number;
    breadth_of_plot?: number;
    width_of_facing_road?: number;
    plot_size_range?: string;
    no_of_open_sides?: number;
    boundary_wall?: string;
    any_construction_done?: string;
    total_price: number;
    sqft_calc_type?: string;

    // Conditional Construction Fields (when any_construction_done = "yes")
    construction_details?: string;
    property_facing?: string;

    // Zoning Fields (property type specific)
    zoning_approved_for_res?: string;
    zoning_approved_for_comm?: string;
    zoning_approved_for_ind?: string;
    zoning_approved_for_plots?: string;

    // Agricultural Land Specific Fields
    soil_type?: string;
    water_source?: string;
    current_crop?: string;
    irrigation_facility?: string;
    irrigation_type?: string;

    // Dates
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
    guarantee_certificate_key?: string;
}

interface FarmlandsPropertyResponse {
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

// ==================== PROPERTY TYPE MAPPING ====================

const normalizeFarmlandsPropertyType = (category: string, type: string): { propertyType: string; isSupported: boolean } => {
    const cat = category?.toLowerCase()?.trim() || '';
    const typ = type?.toLowerCase()?.trim() || '';

    // Property type mapping - maps frontend values to backend expected values
    // Order matters! Check most specific first
    const typeMap: { [key: string]: string } = {
        // Residential Plot - check first
        'residential plot': 'residential_plot',
        'residential_plot': 'residential_plot',
        'residential plot/farmlands': 'residential_plot',

        // Commercial Plot - check second
        'commercial plot': 'commercial_plot',
        'commercial_plot': 'commercial_plot',
        'commercial plot/farmlands': 'commercial_plot',

        // Industrial Plot - check third
        'industrial plot': 'industrial_plot',
        'industrial_plot': 'industrial_plot',
        'industrial plot/farmlands': 'industrial_plot',

        // Agricultural Land/Plot - check last
        'agricultural plot': 'agricultural_plot',
        'agricultural_plot': 'agricultural_plot',
        'agricultural land': 'agricultural_plot',
        'agricultural plot/farmlands': 'agricultural_plot',
        'farmland': 'agricultural_plot',
        'farmlands': 'agricultural_plot'
    };

    // Priority: exact match on type, then exact match on category
    let mappedType = typeMap[typ] || typeMap[cat];
    
    // If no exact match, try partial matching (but be careful!)
    if (!mappedType) {
        // Check for specific keywords in order of priority
        if (typ.includes('residential') || cat.includes('residential')) {
            mappedType = 'residential_plot';
        } else if (typ.includes('commercial') || cat.includes('commercial')) {
            mappedType = 'commercial_plot';
        } else if (typ.includes('industrial') || cat.includes('industrial')) {
            mappedType = 'industrial_plot';
        } else if (typ.includes('agricultural') || cat.includes('agricultural') || 
                   typ.includes('farmland') || cat.includes('farmland')) {
            mappedType = 'agricultural_plot';
        } else {
            // Fallback to the original value
            mappedType = typ || cat;
        }
    }

    // Backend supported types
    const backendSupportedTypes = [
        'residential_plot',
        'commercial_plot',
        'industrial_plot',
        'agricultural_plot'
    ];

    const isSupported = backendSupportedTypes.includes(mappedType);

    if (!isSupported) {
        console.warn('⚠️ Unsupported farmlands property type:', {
            category: cat,
            type: typ,
            mappedType,
            backendExpects: backendSupportedTypes
        });
        return {
            propertyType: mappedType,
            isSupported: false
        };
    }

    console.log('✅ Farmlands property type mapped:', {
        input_category: cat,
        input_type: typ,
        mapped_to: mappedType
    });

    return {
        propertyType: mappedType,
        isSupported: true
    };
};

// ==================== MAPPING FUNCTION ====================

export const mapFormDataToFarmlandsApiRequest = (
    formData: any
): FarmlandsPropertyRequest => {
    // Log the raw input first
    console.log('🔍 RAW FORM DATA:', {
        propertyCategory: formData.propertyCategory,
        propertyType: formData.propertyType,
        rawCategory: formData.propertyCategory,
        rawType: formData.propertyType
    });

    // Normalize property type
    const { propertyType, isSupported } = normalizeFarmlandsPropertyType(
        formData.propertyCategory,
        formData.propertyType
    );

    console.log('🌾 Farmlands Property Type Mapping:', {
        input_category: formData.propertyCategory,
        input_type: formData.propertyType,
        normalized_type: propertyType,
        is_supported: isSupported
    });

    // Extract filenames from File objects
    const image_filenames = formData.images?.map((file: File) => file.name) || [];
    const video_filenames = formData.videos?.map((file: File) => file.name) || [];
    const floor_plan_filenames = formData.floorPlans?.map((file: File) => file.name) || [];
    const legal_document_filenames = formData.legalDocuments?.map((file: File) => file.name) || [];
    const guarantee_certificate_key = formData.guaranteeCertificate?.name;

    // Check if construction is done
    const anyConstructionDone = formData.specifications?.anyConstructionDone?.toLowerCase() ||
        formData.anyConstructionDone?.toLowerCase() ||
        'no';

    // Check if irrigation facility is available (for agricultural land)
    const irrigationFacility = formData.specifications?.irrigationFacility?.toLowerCase() ||
        formData.irrigationFacility?.toLowerCase() ||
        'no';

    // Build the API request object
    const apiData: FarmlandsPropertyRequest = {
        // ==================== BASIC INFO ====================
        property_name: formData.propertyName || '',
        property_category: 'plot/farmlands',
        property_type: propertyType,
        developer_name: formData.developerName || '',
        rera_registration_number: formData.reraNumber || undefined,
        legal_status: formData.legalStatus || undefined,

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

        // ==================== PLOT/FARMLAND BASE FIELDS ====================
        total_land_area: toNumber(
            formData.totalLandArea ||
            formData.specifications?.totalLandArea
        ),
        length_of_plot: toNumber(
            formData.specifications?.lengthOfPlot ||
            formData.lengthOfPlot
        ),
        breadth_of_plot: toNumber(
            formData.specifications?.breadthOfPlot ||
            formData.breadthOfPlot
        ),
        width_of_facing_road: toNumber(
            formData.specifications?.widthOfFacingRoad ||
            formData.widthOfFacingRoad
        ),
        plot_size_range: formData.specifications?.plotSizeRange ||
            formData.plotSizeRange ||
            undefined,
        no_of_open_sides: toInteger(
            formData.specifications?.numberOfOpenSides ||
            formData.numberOfOpenSides
        ),
        boundary_wall: formData.specifications?.boundaryWall?.toLowerCase() ||
            formData.boundaryWall?.toLowerCase() ||
            undefined,
        any_construction_done: anyConstructionDone,
        total_price: toNumber(formData.specifications?.totalPrice || formData.totalPrice) || 0,
        
        // ==================== FARMLAND PRICE CALCULATION LOGIC ====================
        ...((() => {
            const totalPrice = toNumber(formData.specifications?.totalPrice || formData.totalPrice);
            const length = toNumber(formData.specifications?.lengthOfPlot || formData.lengthOfPlot);
            const breadth = toNumber(formData.specifications?.breadthOfPlot || formData.breadthOfPlot);
            const totalLandAreaInput = toNumber(formData.totalLandArea || formData.specifications?.totalLandArea);
            
            let sqftCalcType = 'total_land_area';
            let calculatedArea = totalLandAreaInput;
            
            // Get user's price calculation preference
            const priceCalcPreference = formData.specifications?.farmlandPricecalculation || 
                formData.farmlandPricecalculation ||
                formData.specifications?.priceCalculation ||
                formData.sqftCalcType;
            
            console.log('🌾 Farmland Price Calculation:', {
                preference: priceCalcPreference,
                length,
                breadth,
                totalLandAreaInput,
                totalPrice
            });
            
            // Map frontend dropdown values to backend values
            const calcTypeMap: { [key: string]: string } = {
                'plot-dimensions': 'plot_dimensions',
                'total-price-total-area': 'total_land_area',
                'plot_dimensions': 'plot_dimensions',
                'total_land_area': 'total_land_area'
            };
            
            const mappedPreference = calcTypeMap[priceCalcPreference] || 'total_land_area';
            
            // 1️⃣ If user chose plot_dimensions AND has length & breadth
            if (mappedPreference === 'plot_dimensions' && length && breadth) {
                calculatedArea = length * breadth;
                sqftCalcType = 'plot_dimensions';
                
                console.log('📐 Using plot dimensions:', {
                    length,
                    breadth,
                    calculatedArea,
                    sqftCalcType
                });
                
            // 2️⃣ If length & breadth are available (prefer dimensions)
            } else if (length && breadth) {
                calculatedArea = length * breadth;
                sqftCalcType = 'plot_dimensions';
                
                console.log('📐 Auto-using plot dimensions (available):', {
                    length,
                    breadth,
                    calculatedArea
                });
                
            // 3️⃣ Fallback to total_land_area
            } else if (totalLandAreaInput) {
                calculatedArea = totalLandAreaInput;
                sqftCalcType = 'total_land_area';
                
                console.log('📏 Using total land area:', {
                    totalLandAreaInput,
                    calculatedArea
                });
            }
            
            console.log('💰 Final Calculation:', {
                sqftCalcType,
                calculatedArea,
                totalPrice,
                willCalculatePricePerSqft: !!(totalPrice && calculatedArea)
            });
            
            return {
                sqft_calc_type: sqftCalcType,
                // Backend will calculate price_per_sqft based on sqft_calc_type
            };
        })()),

        // ==================== CONDITIONAL CONSTRUCTION FIELDS ====================
        // Only include these if any_construction_done = "yes"
        ...(anyConstructionDone === 'yes' && {
            construction_details: formData.specifications?.constructionDetails ||
                formData.constructionDetails ||
                undefined,
            property_facing: formData.specifications?.propertyFacing?.toLowerCase() ||
                formData.propertyFacing?.toLowerCase() ||
                undefined
        }),

        // ==================== ZONING FIELDS (Property Type Specific) ====================
        // Get zoning value from multiple possible sources
        ...((() => {
            const zoningValue = formData.specifications?.zoningApprovedFor ||
                formData.zoningApprovedFor ||
                formData.specifications?.zoningApprovedForRes ||
                formData.specifications?.zoningApprovedForComm ||
                formData.specifications?.zoningApprovedForInd ||
                formData.specifications?.zoningApprovedForPlots;

            console.log('🔍 Zoning value check:', {
                propertyType,
                zoningValue,
                hasZoning: !!zoningValue,
                specsZoning: formData.specifications?.zoningApprovedFor,
                directZoning: formData.zoningApprovedFor
            });

            // Residential Plot
            if (propertyType === 'residential_plot') {
                return {
                    zoning_approved_for_res: zoningValue?.toLowerCase() || undefined
                };
            }

            // Commercial Plot
            if (propertyType === 'commercial_plot') {
                return {
                    zoning_approved_for_comm: zoningValue?.toLowerCase() || undefined
                };
            }

            // Industrial Plot
            if (propertyType === 'industrial_plot') {
                return {
                    zoning_approved_for_ind: zoningValue?.toLowerCase() || undefined
                };
            }

            // Agricultural Land - REQUIRED field
            if (propertyType === 'agricultural_plot') {
                // Default to 'agriculture' if not provided (since it's required)
                const agriculturalZoning = zoningValue?.toLowerCase() || 'agriculture';
                console.log('🌱 Agricultural zoning:', agriculturalZoning);
                return {
                    zoning_approved_for_plots: agriculturalZoning
                };
            }

            return {};
        })()),

        // ==================== AGRICULTURAL LAND SPECIFIC FIELDS ====================
        ...(propertyType === 'agricultural_plot' && {
            soil_type: formData.specifications?.soilType?.toLowerCase() ||
                formData.soilType?.toLowerCase() ||
                undefined,
            water_source: formData.specifications?.waterSource?.toLowerCase() ||
                formData.waterSource?.toLowerCase() ||
                undefined,
            current_crop: formData.specifications?.currentCrop ||
                formData.currentCrop ||
                undefined,
            irrigation_facility: irrigationFacility,
            // Only include irrigation_type if irrigation_facility = "yes"
            ...(irrigationFacility === 'yes' && {
                irrigation_type: formData.specifications?.irrigationType?.toLowerCase() ||
                    formData.irrigationType?.toLowerCase() ||
                    undefined
            })
        }),

        // ==================== DATES ====================
        launch_date: formatDate(formData.launchDate || formData.specifications?.launchDate),
        possession_date: formatDate(
            formData.possessionDate ||
            formData.specifications?.possessionDate
        ),

        // ==================== PLACEMENT OPTIONS ====================
        general_search: formData.generalSearch !== undefined ? formData.generalSearch : true,
        ot_exclusive: formData.otExclusive || false,
        pre_launch: formData.preLaunch || false,

        // ==================== SYNDICATE CO-INVEST ====================
        total_investment_amount: toNumber(formData.totalInvestmentAmount) ||
            toNumber(formData.syndicateTotalAmount),
        min_investement_per_investor:
            toNumber(formData.minInvestmentPerInvestor) ||
            toNumber(formData.syndicateMinInvestment),
        max_no_of_investors:
            toInteger(formData.maxNoOfInvestors) ||
            toInteger(formData.syndicateMaxInvestors),
        lock_in_period: formData.lockInPeriod ? parseInt(formData.lockInPeriod) : undefined,
        investment_terms:
            formData.investmentTerms ||
            formData.syndicateInvestmentTerms ||
            undefined,

        // ==================== EARLY BIRD ====================
        early_bird_offer_start_date: formatDate(formData.offerStartDate),
        early_bird_offer_end_date: formatDate(formData.offerEndDate),
        early_bird_description: formData.earlyBirdDescription || undefined,
        early_bird_price: toNumber(formData.earlyBirdPrice),
        post_early_bird_price: toNumber(formData.postEarlyBirdPrice),

        // ==================== GUARANTEED RETURN ====================
        investment_lock_in_period_years: formData.lockInPeriod ? parseInt(formData.lockInPeriod) : undefined,
        guaranteed_return_percentage_per_annum: toNumber(formData.guaranteedReturnPercent),
        return_structure: formData.returnStructure || undefined,
        terms_and_conditions: formData.termsConditions || undefined,
        guarantee_provider: formData.guaranteeProvider || undefined,

        // ==================== FILE UPLOADS ====================
        image_filenames,
        floor_plan_filenames,
        legal_document_filenames,
        video_filenames,
        guarantee_certificate_key,
    };

    // Remove undefined values
    const cleanedData: any = {};
    Object.keys(apiData).forEach(key => {
        const value = apiData[key as keyof FarmlandsPropertyRequest];
        if (value !== undefined && value !== null && value !== '') {
            cleanedData[key] = value;
        }
    });

    // Ensure required defaults
    if (!cleanedData.sqft_calc_type) {
        cleanedData.sqft_calc_type = 'total_land_area';
    }

    return cleanedData as FarmlandsPropertyRequest;
};

// ==================== API FUNCTIONS ====================

export const createFarmlandsProperty = async (
    data: FarmlandsPropertyRequest
): Promise<FarmlandsPropertyResponse> => {
    try {
        const token = getAuthToken();

        if (!token) {
            throw new Error('Authentication token not found. Please login first.');
        }

        const tokenType = localStorage.getItem('token_type') ||
            sessionStorage.getItem('token_type') ||
            'Bearer';

        const response = await axios.post<FarmlandsPropertyResponse>(
            `${API_BASE_URL}/farmland/upload-property/`,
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
            let errorMessage = 'Failed to create farmlands property';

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
                    if (error.response.data.fields) {
                        errorMessage += `\nFields: ${error.response.data.fields.join(', ')}`;
                    }
                    if (error.response.data.property_type) {
                        errorMessage += `\nProperty Type: ${error.response.data.property_type}`;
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
            throw new Error(error.message || 'Failed to create farmlands property');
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

export const createFarmlandsPropertyWithFiles = async (
    formData: any,
    onProgress?: (current: number, total: number, fileName: string) => void
): Promise<{
    propertyData: FarmlandsPropertyResponse;
    uploadSuccess: boolean;
    uploadErrors: string[];
}> => {
    // Step 1: Create property and get presigned URLs
    const apiData = mapFormDataToFarmlandsApiRequest(formData);

    // ==================== DEBUG LOGGING ====================
    console.log('='.repeat(80));
    console.log('🌾 FARMLANDS PROPERTY API REQUEST');
    console.log('='.repeat(80));
    console.log('📋 Property Details:');
    console.log('   - Type:', apiData.property_type);
    console.log('   - Category:', apiData.property_category);
    console.log('   - Name:', apiData.property_name);
    console.log('   - Developer:', apiData.developer_name);
    console.log('   - City:', apiData.city);
    console.log('');
    console.log('🏗️ Plot Details:');
    console.log('   - Total Land Area:', apiData.total_land_area);
    console.log('   - Length:', apiData.length_of_plot);
    console.log('   - Breadth:', apiData.breadth_of_plot);
    console.log('   - Plot Size Range:', apiData.plot_size_range);
    console.log('   - Construction Done:', apiData.any_construction_done);
    console.log('');
    console.log('💰 Pricing:');
    console.log('   - Total Price:', apiData.total_price);
    console.log('   - Calculation Type:', apiData.sqft_calc_type);
    console.log('');
    
    if (apiData.property_type === 'agricultural_plot') {
        console.log('🌱 Agricultural Details:');
        console.log('   - Soil Type:', apiData.soil_type);
        console.log('   - Water Source:', apiData.water_source);
        console.log('   - Current Crop:', apiData.current_crop);
        console.log('   - Irrigation Facility:', apiData.irrigation_facility);
        console.log('   - Irrigation Type:', apiData.irrigation_type);
        console.log('');
    }
    
    console.log('📦 Complete API Payload:');
    console.log(JSON.stringify(apiData, null, 2));
    console.log('='.repeat(80));

    const propertyResponse = await createFarmlandsProperty(apiData);

    const uploadErrors: string[] = [];
    let uploadSuccess = true;
    let totalFiles = 0;
    let uploadedFiles = 0;

    // Count total files to upload
    totalFiles = (formData.images?.length || 0) +
        (formData.videos?.length || 0) +
        (formData.floorPlans?.length || 0) +
        (formData.legalDocuments?.length || 0) +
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