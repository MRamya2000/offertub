import React, { useState, useEffect, useRef } from 'react';
import { Save, ChevronRight } from 'lucide-react';
import STEP1_EntityInformation from '../components/ProjectOwnerPartnershiptabs/Entityinformationprojectowner';
import STEP2_ProjectBasics from '../components/ProjectOwnerPartnershiptabs/Basicprojectinformationprojectowner';
import STEP3_LandOwnership from '../components/ProjectOwnerPartnershiptabs/Landownershiptitleprojectowner';
import STEP4_Approvals from '../components/ProjectOwnerPartnershiptabs/ApprovalsProjectowner';
import STEP5_ProjectCosting from '../components/ProjectOwnerPartnershiptabs/projectcastingprojectowner';
import STEP6_FundingRequirement from '../components/ProjectOwnerPartnershiptabs/Fundingrequirementsummaryprojectowner';
import STEP7_PhaseFunding from '../components/ProjectOwnerPartnershiptabs/Phasewisefundingprojectowner';
import STEP8_SecurityGuarantees from '../components/ProjectOwnerPartnershiptabs/Securityguaranteesprojectowner';
import STEP9_RevenueProjections from '../components/ProjectOwnerPartnershiptabs/salesrevenueprojectowner';
import STEP10_TrackRecord from '../components/ProjectOwnerPartnershiptabs/Buildertrackrecordprojectowner';
import STEP11_PartnershipTerms from '../components/ProjectOwnerPartnershiptabs/partnershiptermsprojectowner';
import STEP12_Declarations from '../components/ProjectOwnerPartnershiptabs/Declarationcertificationprojectowner';
import STEP13_DocumentVault from '../components/ProjectOwnerPartnershiptabs/Documentvaultprojectpartnership';
import STEP14_ReviewSubmit from '../components/ProjectOwnerPartnershiptabs/ReviewsubmitProjectowner';
import STEP15_ApplicationSubmitted from '../components/ProjectOwnerPartnershiptabs/Applicationsubmitprojectowner';

interface FormData {
    // Step 1 - Entity Information
    entityType: string;
    fullLegalName: string;
    tradeName: string;
    panNumber: string;
    addressLine1: string;
    city: string;
    pinCode: string;
    contactPersonName: string;
    designation: string;
    mobileNumber: string;
    email: string;

    // Step 2 - Project Basics
    projectName: string;
    projectType: string;
    surveyPlotNumber: string;
    areaLocality: string;
    state: string;
    totalLandArea: string;
    landAreaUnit: string;
    permissibleFSI: string;
    totalBuiltUpArea: string;
    totalSaleableArea: string;
    totalNumberOfUnits: string;
    projectCategory: string;

    // Step 3 - Land Ownership
    ownershipStructure: string;
    titleClearanceStatus: string[];
    saleDeedRelinquishmentDeed: File | null;
    encumbranceCertificate: File | null;
    linkDocuments: File | null;
    pattadarPassbook: File | null;
    fmb: File | null;
    titleSearchReport: File | null;
    legalOpinion: File | null;

    // Step 4 - Approvals
    reraStatus: string;
    reraNumber: string;
    buildingApprovalAuthority: string;
    buildingApprovalNumber: string;
    landUseClassification: string;
    nocStatuses: string[];

    // Step 5 - Project Costing
    landCost: string;
    approvalLicensingCosts: string;
    constructionCosts: string;
    infrastructureUtilities: string;
    marketingSales: string;
    administrativeOverheads: string;
    contingencyReserve: string;
    ownFundsInvested: string;
    bankFinancialInstitution: string;
    existingInvestors: string;
    customerAdvances: string;

    // Step 6 - Funding Requirement
    totalFundingRequired: string;
    minimumTicketSize: string;
    maximumTicketSize: string;
    preferredNumberOfPartners: string;
    preferredFundingStructure: string[];

    // Step 7 - Phase Funding
    phases: Array<{ id: string; name: string; fundingRequired: string; duration: string }>;

    // Step 8 - Security & Guarantees
    primarySecurityOffered: string[];

    // Step 9 - Revenue Projections
    baseSellingPrice: string;
    totalProjectedRevenue: string;
    minimumPrice: string;
    maximumPrice: string;
    expectedSalesRate: string;
    preBookingsReceived: string;

    // Step 10 - Track Record
    yearsInRealEstate: string;
    totalCompletedProjects: string;
    ongoingProjects: string;
    pastProjects: Array<{ id: string; name: string; location: string; type: string; completionYear: string; value: string }>;

    // Step 11 - Partnership Terms
    expectedROI: string;
    profitSharingRatio: string;
    expectedExitTimeline: string;
    investorBuybackOption: boolean;
    investorDecisionRights: string[];

    // Step 12 - Declarations
    declarations: {
        informationAccuracy: boolean;
        noPendingLitigation: boolean;
        reraCompliance: boolean;
        financialTransparency: boolean;
        investorProtection: boolean;
        platformTerms: boolean;
    };

    // Step 13 - Document Vault
    documents: {
        [key: string]: File | null;
    };

    // Step 14-15 (Review and Submit - no additional fields needed)
    keyPersonnel: any[];
    preferredPartnerType: string;
    partnershipStructure: string;
    exitTimeline: string;
    exitMechanism: string;
    risksIdentified: string[];
    mitigationStrategies: string;
    complianceChecklist: boolean[];
}

const ProjectOwnerPartnership: React.FC = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const stepNavRef = useRef<HTMLDivElement>(null);
    const [formData, setFormData] = useState<FormData>({
        // Step 1 - Entity Information
        entityType: '',
        fullLegalName: '',
        tradeName: '',
        panNumber: '',
        addressLine1: '',
        city: '',
        pinCode: '',
        contactPersonName: '',
        designation: '',
        mobileNumber: '',
        email: '',
        
        // Step 2 - Project Basics
        projectName: '',
        projectType: '',
        surveyPlotNumber: '',
        areaLocality: '',
        state: '',
        totalLandArea: '',
        landAreaUnit: 'acres',
        permissibleFSI: '',
        totalBuiltUpArea: '',
        totalSaleableArea: '',
        totalNumberOfUnits: '',
        projectCategory: '',
        
        // Step 3 - Land Ownership
        ownershipStructure: '',
        titleClearanceStatus: [],
        saleDeedRelinquishmentDeed: null,
        encumbranceCertificate: null,
        linkDocuments: null,
        pattadarPassbook: null,
        fmb: null,
        titleSearchReport: null,
        legalOpinion: null,
        
        // Step 4 - Approvals
        reraStatus: '',
        reraNumber: '',
        buildingApprovalAuthority: '',
        buildingApprovalNumber: '',
        landUseClassification: '',
        nocStatuses: [],
        
        // Step 5 - Project Costing
        landCost: '',
        approvalLicensingCosts: '',
        constructionCosts: '',
        infrastructureUtilities: '',
        marketingSales: '',
        administrativeOverheads: '',
        contingencyReserve: '',
        ownFundsInvested: '',
        bankFinancialInstitution: '',
        existingInvestors: '',
        customerAdvances: '',
        
        // Step 6 - Funding Requirement
        totalFundingRequired: '',
        minimumTicketSize: '',
        maximumTicketSize: '',
        preferredNumberOfPartners: '',
        preferredFundingStructure: [],
        
        // Step 7 - Phase Funding
        phases: [],
        
        // Step 8 - Security & Guarantees
        primarySecurityOffered: [],
        
        // Step 9 - Revenue Projections
        baseSellingPrice: '',
        totalProjectedRevenue: '',
        minimumPrice: '',
        maximumPrice: '',
        expectedSalesRate: '',
        preBookingsReceived: '',
        
        // Step 10 - Track Record
        yearsInRealEstate: '',
        totalCompletedProjects: '',
        ongoingProjects: '',
        pastProjects: [],
        
        // Step 11 - Partnership Terms
        expectedROI: '',
        profitSharingRatio: '',
        expectedExitTimeline: '',
        investorBuybackOption: false,
        investorDecisionRights: [],
        
        // Step 12 - Declarations
        declarations: {
            informationAccuracy: false,
            noPendingLitigation: false,
            reraCompliance: false,
            financialTransparency: false,
            investorProtection: false,
            platformTerms: false,
        },
        
        // Step 13 - Document Vault
        documents: {},
        
        // Other fields
        keyPersonnel: [],
        preferredPartnerType: '',
        partnershipStructure: '',
        exitTimeline: '',
        exitMechanism: '',
        risksIdentified: [],
        mitigationStrategies: '',
        complianceChecklist: [],
    });

    const steps = [
        { number: 1, name: 'Entity Information', label: 'Basic details about your company or entity' },
        { number: 2, name: 'Project Basics', label: 'Core project information' },
        { number: 3, name: 'Land Ownership', label: 'Land ownership details' },
        { number: 4, name: 'Approvals', label: 'Regulatory approvals status' },
        { number: 5, name: 'Project Costing', label: 'Detailed cost breakdown' },
        { number: 6, name: 'Funding Requirement', label: 'Capital requirements' },
        { number: 7, name: 'Phase Funding', label: 'Stage-wise funding breakdown' },
        { number: 8, name: 'Security Offered', label: 'Collateral details' },
        { number: 9, name: 'Revenue Projections', label: 'Sales and revenue estimates' },
        { number: 10, name: 'Track Record', label: 'Past project history' },
        { number: 11, name: 'Partnership Terms', label: 'Investment terms and conditions' },
        { number: 12, name: 'Declarations', label: 'Legal declarations and certifications' },
        { number: 13, name: 'Team Details', label: 'Key personnel information' },
        { number: 14, name: 'Document Vault', label: 'Upload supporting documents' },
        { number: 15, name: 'Review & Submit', label: 'Final review and submission' },
    ];

    const handleInputChange = (field: keyof FormData, value: any) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleFileUpload = (field: string, file: File | null) => {
        setFormData((prev) => ({
            ...prev,
            [field]: file,
        }));
    };

    const handleNext = () => {
        if (currentStep < 15) {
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

    const handleSaveDraft = () => {
        console.log('Saving draft...', formData);
        alert('Draft saved successfully!');
    };

    const calculateProgress = () => {
        return Math.round((currentStep / 15) * 100);
    };

    const isStepCompleted = (stepNumber: number) => {
        return stepNumber < currentStep;
    };

    const isStepActive = (stepNumber: number) => {
        return stepNumber === currentStep;
    };

    // Auto-scroll active step into view
    useEffect(() => {
        if (stepNavRef.current) {
            const activeButton = stepNavRef.current.querySelector(`button:nth-child(${currentStep})`);
            if (activeButton) {
                activeButton.scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest',
                    inline: 'center'
                });
            }
        }
    }, [currentStep]);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-[#000A35] px-32 py-4">
                <div className="max-w-8xl mx-auto flex flex-col justify-between">
                    <div className="flex justify-between gap-4">
                        <button className="text-white hover:text-white flex items-center gap-2 text-sm">
                            <span>←</span> Back
                        </button>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={handleSaveDraft}
                                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:border-gray-500 transition"
                            >
                                <Save width={16} height={16} color='#C69A31' />
                                Auto-saved 1 minute ago
                            </button>
                        </div>
                    </div>
                    <div>
                        <div>
                            <div className="text-xs text-white">
                                Step {currentStep} of 15: {steps[currentStep - 1].name}
                            </div>
                            <div className="flex items-center gap-2 mt-1">
                                <div className="h-2 w-[90%] bg-[#FFFFFF1A] rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-[#C69A31] transition-all duration-300"
                                        style={{ width: `${calculateProgress()}%` }}
                                    />
                                </div>
                                <span className="text-xs text-[#D4A953] font-medium">
                                    {calculateProgress()}% Complete
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Step Navigation Bar */}
            <div className="bg-[#000A35] border-b border-gray-700">
                <div className="max-w-8xl mx-auto px-32">
                    <div
                        ref={stepNavRef}
                        className="flex items-center gap-2 overflow-x-auto py-3 scrollbar-hide scroll-smooth"
                    >
                        {steps.map((step) => (
                            <button
                                key={step.number}
                                onClick={() => setCurrentStep(step.number)}
                                className={`flex-shrink-0 px-4 py-2 rounded-lg text-xs font-medium transition ${
                                    isStepActive(step.number)
                                        ? 'bg-[#C69A31] text-white'
                                        : isStepCompleted(step.number)
                                        ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                                        : 'bg-[#FFFFFF1A] text-[#FFFFFF99] hover:text-gray-400'
                                }`}
                            >
                                {step.name}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-6xl mx-auto px-6 py-8">
                <div className="bg-white rounded-lg shadow-xl">
                    {/* Step Content Header */}
                    <div className="border-b border-gray-200 px-8 py-6">
                        <h2 className="text-2xl font-bold text-gray-900">
                            {steps[currentStep - 1].name}
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                            {steps[currentStep - 1].label}
                        </p>
                    </div>

                    {/* Step Content - Render specific step component */}
                    <div className="p-8">
                        {currentStep === 1 && (
                            <STEP1_EntityInformation
                                formData={formData}
                                onInputChange={(field: string, value: any) => handleInputChange(field as keyof FormData, value)}
                                onNext={handleNext}
                                onPrevious={handlePrevious}
                            />
                        )}

                        {currentStep === 2 && (
                            <STEP2_ProjectBasics
                                formData={formData}
                                onInputChange={(field: string, value: any) => handleInputChange(field as keyof FormData, value)}
                                onNext={handleNext}
                                onPrevious={handlePrevious}
                            />
                        )}

                        {currentStep === 3 && (
                            <STEP3_LandOwnership
                                formData={formData}
                                onInputChange={(field: string, value: any) => handleInputChange(field as keyof FormData, value)}
                                onFileUpload={handleFileUpload}
                                onNext={handleNext}
                                onPrevious={handlePrevious}
                            />
                        )}

                        {currentStep === 4 && (
                            <STEP4_Approvals
                                formData={formData}
                                onInputChange={(field: string, value: any) => handleInputChange(field as keyof FormData, value)}
                                onNext={handleNext}
                                onPrevious={handlePrevious}
                            />
                        )}

                        {currentStep === 5 && (
                            <STEP5_ProjectCosting
                                formData={formData}
                                onInputChange={(field: string, value: any) => handleInputChange(field as keyof FormData, value)}
                                onNext={handleNext}
                                onPrevious={handlePrevious}
                            />
                        )}

                        {currentStep === 6 && (
                            <STEP6_FundingRequirement
                                formData={formData}
                                onInputChange={(field: string, value: any) => handleInputChange(field as keyof FormData, value)}
                                onNext={handleNext}
                                onPrevious={handlePrevious}
                            />
                        )}

                        {currentStep === 7 && (
                            <STEP7_PhaseFunding
                                formData={formData}
                                onInputChange={(field: string, value: any) => handleInputChange(field as keyof FormData, value)}
                                onNext={handleNext}
                                onPrevious={handlePrevious}
                            />
                        )}

                        {currentStep === 8 && (
                            <STEP8_SecurityGuarantees
                                formData={formData}
                                onInputChange={(field: string, value: any) => handleInputChange(field as keyof FormData, value)}
                                onNext={handleNext}
                                onPrevious={handlePrevious}
                            />
                        )}

                        {currentStep === 9 && (
                            <STEP9_RevenueProjections
                                formData={formData}
                                onInputChange={(field: string, value: any) => handleInputChange(field as keyof FormData, value)}
                                onNext={handleNext}
                                onPrevious={handlePrevious}
                            />
                        )}

                        {currentStep === 10 && (
                            <STEP10_TrackRecord
                                formData={formData}
                                onInputChange={(field: string, value: any) => handleInputChange(field as keyof FormData, value)}
                                onNext={handleNext}
                                onPrevious={handlePrevious}
                            />
                        )}

                        {currentStep === 11 && (
                            <STEP11_PartnershipTerms
                                formData={formData}
                                onInputChange={(field: string, value: any) => handleInputChange(field as keyof FormData, value)}
                                onNext={handleNext}
                                onPrevious={handlePrevious}
                            />
                        )}

                        {currentStep === 12 && (
                            <STEP12_Declarations
                                formData={formData}
                                onInputChange={(field: string, value: any) => handleInputChange(field as keyof FormData, value)}
                                onNext={handleNext}
                                onPrevious={handlePrevious}
                            />
                        )}

                        {currentStep === 13 && (
                            <STEP13_DocumentVault
                                formData={formData}
                                onInputChange={(field: string, value: any) => handleInputChange(field as keyof FormData, value)}
                                onNext={handleNext}
                                onPrevious={handlePrevious}
                            />
                        )}

                        {currentStep === 14 && (
                            <STEP14_ReviewSubmit
                                formData={formData}
                                onInputChange={(field: string, value: any) => handleInputChange(field as keyof FormData, value)}
                                onNext={handleNext}
                                onPrevious={handlePrevious}
                                onEditStep={(stepNumber: number) => setCurrentStep(stepNumber)}
                            />
                        )}

                        {currentStep === 15 && (
                            <STEP15_ApplicationSubmitted />
                        )}
                    </div>

                    {/* Navigation Footer */}
                    <div className="border-t border-gray-200 px-8 py-6 flex items-center justify-between bg-gray-50">
                        <button
                            onClick={handlePrevious}
                            disabled={currentStep === 1}
                            className="px-6 py-2.5 text-sm font-medium text-gray-700 hover:text-gray-900 disabled:text-gray-400 disabled:cursor-not-allowed"
                        >
                            ← Previous
                        </button>

                        <span className="text-sm text-gray-400">Last saved: Just now</span>

                        {currentStep < 15 ? (
                            <button
                                onClick={handleNext}
                                className="px-8 py-2.5 text-sm font-semibold text-white bg-[#D4A953] rounded-lg hover:bg-[#C69A31] flex items-center gap-2"
                            >
                                Save & Continue
                                <ChevronRight width={16} height={16} />
                            </button>
                        ) : (
                            <button
                                onClick={() => alert('Submitting application...')}
                                className="px-8 py-2.5 text-sm font-semibold text-white bg-[#D4A953] rounded-lg hover:bg-[#C69A31]"
                            >
                                Submit Application
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectOwnerPartnership;