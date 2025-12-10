import React, { useState } from 'react';
import { Save } from 'lucide-react';
import STEP4_PhaseWiseInvestmentCapacity from '../components/ProjectPartnershipInvestorTabs/InvestorPhasewiseinvestmentcapacity';
import STEP1_BasicProfileSetup from '../components/ProjectPartnershipInvestorTabs/Basicprofilesetup'; 
import STEP2_InvestmentStylePreferences from '../components/ProjectPartnershipInvestorTabs/InvestmentStylePreferences';
import STEP3_InvestmentCapacityDeclaration from '../components/ProjectPartnershipInvestorTabs/InvestmentCapacityDeclaration';
import STEP5_FinancialStrengthSources from '../components/ProjectPartnershipInvestorTabs/InvestorFinancialstrengthSource';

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
        existingObligations: ''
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
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-4">
                            <button className="text-gray-600 hover:text-gray-900 flex items-center gap-2 text-sm">
                                ← Back
                            </button>
                            <span className="text-sm text-gray-400">Partnership › Enrollment</span>
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50">
                            <Save className="w-4 h-4" />
                            Save as Draft
                        </button>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="flex items-center gap-4">
                        <span className="text-sm font-medium text-gray-900">Step {currentStep} of 9</span>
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
            <div className="py-8 px-6">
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

                {/* Placeholder for Steps 6-9 */}
                {currentStep >= 6 && currentStep <= 9 && (
                    <div className="max-w-5xl mx-auto bg-white rounded-lg p-8">
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">
                            {currentStep === 6 && 'Experience & Background'}
                            {currentStep === 7 && 'Matchmaking Preferences'}
                            {currentStep === 8 && 'Legal & Compliance Declarations'}
                            {currentStep === 9 && 'Review & Submit Application'}
                        </h2>
                        <p className="text-sm text-gray-500 mb-8">
                            {currentStep === 6 && 'Tell us about your investment experience'}
                            {currentStep === 7 && 'Set your project preferences and filters'}
                            {currentStep === 8 && 'Important legal declarations and consents'}
                            {currentStep === 9 && 'Please verify all information before submission'}
                        </p>

                        {/* Placeholder content */}
                        <div className="bg-gray-50 rounded-lg p-8 text-center">
                            <p className="text-gray-600">Step {currentStep} content will be implemented here</p>
                        </div>

                        <div className="flex items-center justify-between mt-8 pt-6 border-t">
                            <button onClick={handlePrevious} className="px-6 py-2.5 text-sm font-medium text-gray-700">
                                ← Previous
                            </button>
                            <span className="text-sm text-gray-400">Last saved: Just now</span>
                            <button onClick={handleNext} className="px-8 py-2.5 text-sm font-semibold text-white bg-[#D4A953] rounded-lg">
                                {currentStep === 9 ? 'Submit Application' : 'Save & Continue'}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default InvestorEnrollment;