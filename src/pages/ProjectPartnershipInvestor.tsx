import React, { useState } from 'react';
import { Save } from 'lucide-react';
import STEP4_PhaseWiseInvestmentCapacity from '../components/ProjectPartnershipInvestorTabs/InvestorPhasewiseinvestmentcapacity';
import STEP1_BasicProfileSetup from '../components/ProjectPartnershipInvestorTabs/Basicprofilesetup';
import STEP2_InvestmentStylePreferences from '../components/ProjectPartnershipInvestorTabs/InvestmentStylePreferences';
import STEP3_InvestmentCapacityDeclaration from '../components/ProjectPartnershipInvestorTabs/InvestmentCapacityDeclaration';
import STEP5_FinancialStrengthSources from '../components/ProjectPartnershipInvestorTabs/InvestorFinancialstrengthSource';
import STEP6_ExperienceBackground from '../components/ProjectPartnershipInvestorTabs/InvestorExperiencebackground';
import STEP7_MatchmakingPreferences from '../components/ProjectPartnershipInvestorTabs/InvestorMatchmakingpreferences';
import STEP8_LegalComplianceDeclarations from '../components/ProjectPartnershipInvestorTabs/InvestorLegalCompliancedeclaration';
import STEP9_ReviewSubmitApplication from '../components/ProjectPartnershipInvestorTabs/InvestorReviewSubmitApplication';

interface FormData {
    // Step 1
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

    // Step 2
    partnershipRole: 'silent' | 'active' | '';
    investmentStructures: string[];
    sectorPreferences: string[];

    // Step 3
    maxLumpSum: string;
    comfortableChequeMin: string;
    comfortableChequeMax: string;
    liquidity: string;
    maxExposureBuilder: string;
    maxExposureProject: string;
    maxExposureCity: string;

    // Step 4
    approvalCapacity: string;
    approvalPercent: string;
    constructionCapacity: string;
    constructionPercent: string;
    marketingCapacity: string;
    marketingPercent: string;

    // Step 5
    declaredNetWorth: string;
    verificationMethod: string;
    netWorthCertificate: File | null;
    annualIncomeBracket: string;
    businessIncome: string;
    salaryIncome: string;
    realEstateHoldings: string;
    equityStockMarket: string;
    inheritanceWealth: string;
    otherSources: string;
    creditFacilities: string;
    undrawnLimits: string;
    existingObligations: string;

    // Step 6
    pastProjectsBacked: string;
    totalRealEstateDeals: string;
    projectTypesExperience: string[];
    primaryOccupation: string;
    relevantIndustryExperience: string[];
    riskAppetite: string;

    // Step 7
    minimumInvestmentPerProject: string;
    maximumInvestmentPerProject: string;
    preferredTicketSizeRange: string[];
    tier1Cities: string[];
    tier2Cities: string[];
    otherLocations: string;
    projectTypePreferences: string[];
    exitTimelinePreference: string;
    specificDealBreakers: string;

    // Step 8
    amlCompliance: boolean;
    legalFunds: boolean;
    backgroundVerification: boolean;
    termsAcceptance: boolean;
}

const InvestorEnrollment: React.FC = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState<FormData>({
        entityType: '',
        fullName: '',
        mobileNumber: '',
        emailId: '',
        alternateContact: '',
        residentialAddress: '',
        city: '',
        state: '',
        pincode: '',
        companyName: '',
        entityTypeCompany: '',
        panNumber: '',
        cinNumber: '',
        contactPersonName: '',
        designation: '',
        partnershipRole: '',
        investmentStructures: [],
        sectorPreferences: [],
        maxLumpSum: '',
        comfortableChequeMin: '',
        comfortableChequeMax: '',
        liquidity: '',
        maxExposureBuilder: '',
        maxExposureProject: '',
        maxExposureCity: '',
        approvalCapacity: '',
        approvalPercent: '',
        constructionCapacity: '',
        constructionPercent: '',
        marketingCapacity: '',
        marketingPercent: '',
        declaredNetWorth: '',
        verificationMethod: '',
        netWorthCertificate: null,
        annualIncomeBracket: '',
        businessIncome: '',
        salaryIncome: '',
        realEstateHoldings: '',
        equityStockMarket: '',
        inheritanceWealth: '',
        otherSources: '',
        creditFacilities: '',
        undrawnLimits: '',
        existingObligations: '',
        pastProjectsBacked: '',
        totalRealEstateDeals: '',
        projectTypesExperience: [],
        primaryOccupation: '',
        relevantIndustryExperience: [],
        riskAppetite: '',
        minimumInvestmentPerProject: '',
        maximumInvestmentPerProject: '',
        preferredTicketSizeRange: [],
        tier1Cities: [],
        tier2Cities: [],
        otherLocations: '',
        projectTypePreferences: [],
        exitTimelinePreference: '',
        specificDealBreakers: '',
        amlCompliance: false,
        legalFunds: false,
        backgroundVerification: false,
        termsAcceptance: false
    });

    const handleInputChange = (field: keyof FormData, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleNext = () => {
        if (currentStep < 9) {
            setCurrentStep(currentStep + 1);
            window.scrollTo(0, 0);
        }
    };

    const handlePrevious = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
            window.scrollTo(0, 0);
        }
    };

    const calculateProgress = () => {
        return Math.round((currentStep / 9) * 100);
    };

    return (
        <div className="min-h-screen bg-gray-50 ">
            {/* Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-8xl mx-auto px-14 py-4 ">
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-4">
                            <a href="/project-partnerships">
                            <button className="text-gray-600 hover:text-[#000A35] flex items-center gap-2 text-sm">
                                ← Back
                            </button>
                            </a>
                            <span className="text-sm">
                                <span className="text-gray-400">Partnership › </span>
                                <span className="text-[#000A35] font-medium">Enrollment</span>
                            </span>

                        </div>
                        <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50">
                            <Save className="w-4 h-4" />
                            Save as Draft
                        </button>
                    </div>

                    {/* Progress Bar */}
                    <div className="flex items-center gap-4">
                        <span className="text-sm font-medium text-[#000A35]">Step {currentStep} of 9</span>
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-[#D4A953] transition-all duration-300"
                                style={{ width: `${calculateProgress()}%` }}
                            />
                        </div>
                        <span className="text-sm font-semibold text-[#D4A953]">{calculateProgress()}%</span>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="py-8 px-6 max-w-8xl mx-auto w-full">
                {currentStep === 1 && (
                    <STEP1_BasicProfileSetup
                        formData={formData}
                        onInputChange={handleInputChange}
                        onNext={handleNext}
                    />
                )}

                {currentStep === 2 && (
                    <STEP2_InvestmentStylePreferences
                        formData={formData}
                        onInputChange={handleInputChange}
                        onNext={handleNext}
                        onPrevious={handlePrevious}
                    />
                )}

                {currentStep === 3 && (
                    <STEP3_InvestmentCapacityDeclaration
                        formData={formData}
                        onInputChange={handleInputChange}
                        onNext={handleNext}
                        onPrevious={handlePrevious}
                    />
                )}

                {currentStep === 4 && (
                    <STEP4_PhaseWiseInvestmentCapacity
                        formData={formData}
                        onInputChange={handleInputChange}
                        onNext={handleNext}
                        onPrevious={handlePrevious}
                    />
                )}

                {currentStep === 5 && (
                    <STEP5_FinancialStrengthSources
                        formData={formData}
                        onInputChange={handleInputChange}
                        onNext={handleNext}
                        onPrevious={handlePrevious}
                    />
                )}

                {currentStep === 6 && (
                    <STEP6_ExperienceBackground
                        formData={formData}
                        onInputChange={handleInputChange}
                        onNext={handleNext}
                        onPrevious={handlePrevious}
                    />
                )}

                {currentStep === 7 && (
                    <STEP7_MatchmakingPreferences
                        formData={formData}
                        onInputChange={handleInputChange}
                        onNext={handleNext}
                        onPrevious={handlePrevious}
                    />
                )}

                {currentStep === 8 && (
                    <STEP8_LegalComplianceDeclarations
                        formData={formData}
                        onInputChange={handleInputChange}
                        onNext={handleNext}
                        onPrevious={handlePrevious}
                    />
                )}

                {currentStep === 9 && (
                    <STEP9_ReviewSubmitApplication
                        formData={formData}
                        onInputChange={handleInputChange}
                        onPrevious={handlePrevious}
                    />
                )}
            </div>
        </div>
    );
};

export default InvestorEnrollment;