import React from 'react';
import { Edit, Building2, Shield, Award, TrendingUp, FileText, Shell, DollarSign, CircleAlert, CircleCheckBigIcon, User, Users, MapPin, CircleCheckBig } from 'lucide-react';

interface Step14Props {
    formData: any;
    onInputChange: (field: string, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
    onEditStep: (stepNumber: number) => void;
}

const STEP14_ReviewSubmit: React.FC<Step14Props> = ({
    formData,
    // onInputChange,
    onNext,
    // onPrevious,
    onEditStep,
}) => {
    const sections = [
        {
            title: 'Entity Information',
            icon: <User className='w-5 h-5 text-white' />,
            color: 'orange',
            status: 'Needs attention',
            step: 1,
        },
        {
            title: 'Project Basics',
            icon: <Building2 className='w-5 h-5 text-white' />,
            color: 'orange',
            status: 'Needs attention',
            step: 2,
        },
        {
            title: 'Land Ownership',
            icon: <MapPin className='w-5 h-5 text-white' />,
            color: 'green',
            status: 'Complete',
            step: 3,
        },
        {
            title: 'Approvals',
            icon: <Shield className='w-5 h-5 text-white' />,
            color: 'green',
            status: 'Complete',
            step: 4,
        },
        {
            title: 'Project Costing',
            icon: <DollarSign className='w-5 h-5 text-white' />,
            color: 'orange',
            status: 'Needs attention',
            step: 5,
        },
        {
            title: 'Funding Requirement',
            icon: <Shell className='w-5 h-5 text-white' />,
            color: 'orange',
            status: 'Needs attention',
            step: 6,
        },
        {
            title: 'Phase Funding',
            icon: <TrendingUp className='w-5 h-5 text-white' />,
            color: 'green',
            status: 'Complete',
            step: 7,
        },
        {
            title: 'Security Offered',
            icon: <Shield className='w-5 h-5 text-white' />,
            color: 'green',
            status: 'Complete',
            step: 8,
        },
        {
            title: 'Revenue Projections',
            icon: <TrendingUp className='w-5 h-5 text-white' />,
            color: 'orange',
            status: 'Needs attention',
            step: 9,
        },
        {
            title: 'Track Record',
            icon: <Award className='w-5 h-5 text-white' />,
            color: 'green',
            status: 'Complete',
            step: 10,
        },
        {
            title: 'Partnership Terms',
            icon: <Users className='w-5 h-5 text-white' />,
            color: 'orange',
            status: 'Needs attention',
            step: 11,
        },
        {
            title: 'Declarations',
            icon: <FileText className='w-5 h-5 text-white' />,
            color: 'orange',
            status: 'Needs attention',
            step: 12,
        },
    ];

    const checklistItems = [
        { id: 1, text: 'All mandatory fields completed', checked: true },
        { id: 2, text: 'All declarations accepted', checked: false },
        { id: 3, text: 'Minimum required documents uploaded', checked: false },
        { id: 4, text: 'Financial projections provided', checked: false },
        { id: 5, text: 'Partnership terms defined', checked: false },
    ];

    const allComplete = checklistItems.every(item => item.checked);

    return (
        <div className="space-y-8">
            {/* Header */}
            {/* <div>
                <h2 className="text-xl font-bold text-[#000A35]">Review & Submit Application</h2>
                <p className="text-sm text-gray-500 mt-1">
                    Review your information before final submission
                </p>
            </div> */}

            {/* Application Summary */}
            <div className="bg-[linear-gradient(180deg,#FFF9E6_0%,#FFFEF9_100%)] border border-[#E8C46866] rounded-lg p-6">
                <h3 className="text-base font-semibold text-[#000A35] mb-4">Application Summary</h3>

                <div className="grid grid-cols-3 gap-6 text-sm">
                    <div>
                        <div className="text-gray-600 mb-1">Entity Name</div>
                        <div className="font-semibold text-[#000A35]">
                            {formData.fullLegalName || 'Not provided'}
                        </div>
                    </div>
                    <div>
                        <div className="text-gray-600 mb-1">Project Name</div>
                        <div className="font-semibold text-[#000A35]">
                            {formData.projectName || 'Not provided'}
                        </div>
                    </div>
                    <div>
                        <div className="text-gray-600 mb-1">Location</div>
                        <div className="font-semibold text-[#000A35]">
                            {formData.city || '*'}
                        </div>
                    </div>
                    <div>
                        <div className="text-gray-600 mb-1">Funding Required</div>
                        <div className="font-semibold text-[#C69A31]">
                            {formData.totalFundingRequired ? `₹${formData.totalFundingRequired}` : '₹0'}
                        </div>
                    </div>
                    <div>
                        <div className="text-gray-600 mb-1">Expected ROI</div>
                        <div className="font-semibold text-[#2E7D32]">
                            {formData.expectedROI ? `${formData.expectedROI}% p.a.` : '% p.a.'}
                        </div>
                    </div>
                    <div>
                        <div className="text-gray-600 mb-1">Documents Uploaded</div>
                        <div className="font-semibold text-[#000A35]">0/25</div>
                    </div>
                </div>
            </div>

            {/* Section Cards */}
            <div className="grid grid-cols-2 gap-4">
                {sections.map((section) => {
                    const bgColor = section.color === 'green' ? 'bg-green-50 border-green-200' : 'bg-[#FFF3E0] border-[#FF9800] ';
                    const textColor = section.color === 'green' ? 'text-[#2E7D32]' : 'text-[#FF9800]';

                    return (
                        <div
                            key={section.title}
                            className={`${bgColor} border rounded-lg p-5 flex items-center justify-between border-2`}
                        >
                            <div className="flex items-center gap-3">
                                <div
                                    className={`w-10 h-10 rounded-full flex items-center justify-center ${section.color === "green" ? "bg-[#2E7D32]" : "bg-[#FF9800]"
                                        }`}
                                >

                                    {section.icon}
                                </div>
                                <div>
                                    <div className="text-sm font-semibold text-[#000A35]">{section.title}</div>
                                    <div className={`text-xs ${textColor}`}>{section.status}</div>
                                </div>
                            </div>
                            <button
                                onClick={() => onEditStep(section.step)}
                                className="text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1"
                            >
                                <Edit width={14} height={14} />
                                Edit
                            </button>
                        </div>
                    );
                })}
            </div>

            {/* Pre-Submission Checklist */}
            <div className="border border-[#E5E5E5] rounded-lg p-6 bg-white">
                <h3 className="text-base font-semibold text-[#000A35] mb-4">Pre-Submission Checklist</h3>

                <div className="space-y-3">
                    {checklistItems.map((item) => (
                        <div key={item.id} className="flex items-center gap-3">

                            {/* Conditional Icons */}
                            {item.checked ? (
                                <CircleCheckBig className="w-5 h-5 text-green-600" />
                            ) : (
                                <CircleAlert className="w-5 h-5 text-orange-500" />
                            )}

                            <span
                                className={`text-sm ${item.checked ? "text-green-700 font-medium" : "text-orange-600"
                                    }`}
                            >
                                {item.text}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Ready to Submit */}
            <div className="bg-[#E3F2FD] border border-[#1976D2] border-l-4 rounded-lg p-6">
                <h3 className="text-base font-semibold text-[#000A35] mb-2">Ready to submit?</h3>
                <p className="text-sm text-gray-600 mb-4">
                    Once submitted, our team will review your application within 3-5 business days. You'll receive email updates on the review status.
                </p>

                <button
                    onClick={onNext}
                    disabled={!allComplete}
                    className="px-6 py-3 bg-gray-300 text-gray-500 rounded-lg text-sm font-medium cursor-not-allowed flex items-center gap-2"
                >
                    <CircleCheckBigIcon className="w-5 h-5" />
                    Submit Application for Review
                </button>
            </div>
        </div>
    );
};

export default STEP14_ReviewSubmit;