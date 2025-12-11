import React from 'react';

interface Step15Props {
    applicationReference?: string;
}

const STEP15_ApplicationSubmitted: React.FC<Step15Props> = ({
    applicationReference = 'REF_2024_00123'
}) => {
    const timelineSteps = [
        {
            title: 'Application Submitted',
            date: 'Dec 11, 2024',
            status: 'completed',
            icon: '✓'
        },
        {
            title: 'Document Review',
            subtitle: 'In Progress',
            status: 'current',
            icon: '⏳'
        },
        {
            title: 'Compliance Check',
            subtitle: 'Pending',
            status: 'pending',
            icon: '○'
        },
        {
            title: 'Final Viability Assessment',
            subtitle: 'Pending',
            status: 'pending',
            icon: '○'
        },
        {
            title: 'Final Approval',
            subtitle: 'Pending',
            status: 'pending',
            icon: '○'
        },
        {
            title: 'Project Listed',
            subtitle: 'Pending',
            status: 'pending',
            icon: '○'
        },
    ];

    const nextSteps = [
        'Our team will review your application within 3-5 business days',
        'You\'ll receive an email confirmation with your application reference number',
        'Upon approval, your project goes live to matched investors',
        'Our partnership team may contact you for additional clarification if needed',
    ];

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-4xl mx-auto px-6">
                {/* Success Card */}
                <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
                            <span className="text-4xl text-green-600">✓</span>
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">
                            Application Submitted Successfully!
                        </h1>
                        <p className="text-gray-600">
                            Your project listing application is under review
                        </p>
                    </div>

                    {/* Reference Number Banner */}
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8 text-center">
                        <div className="text-sm text-gray-600 mb-1">Reference Number</div>
                        <div className="text-xl font-bold text-gray-900">{applicationReference}</div>
                        <div className="mt-2 inline-flex items-center gap-2 px-3 py-1.5 bg-yellow-100 rounded-full">
                            <span className="text-xs text-yellow-800">⏱️</span>
                            <span className="text-xs font-medium text-yellow-800">
                                Review typically completes in 3-5 business days
                            </span>
                        </div>
                    </div>

                    {/* Application Timeline */}
                    <div className="mb-8">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">Application Timeline</h2>
                        <div className="space-y-4">
                            {timelineSteps.map((step, index) => (
                                <div key={index} className="flex items-start gap-4">
                                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                                        step.status === 'completed'
                                            ? 'bg-green-100 text-green-600'
                                            : step.status === 'current'
                                            ? 'bg-yellow-100 text-yellow-600'
                                            : 'bg-gray-100 text-gray-400'
                                    }`}>
                                        {step.icon}
                                    </div>
                                    <div className="flex-1">
                                        <div className={`font-medium ${
                                            step.status === 'completed'
                                                ? 'text-green-700'
                                                : step.status === 'current'
                                                ? 'text-yellow-700'
                                                : 'text-gray-500'
                                        }`}>
                                            {step.title}
                                        </div>
                                        {step.subtitle && (
                                            <div className="text-sm text-gray-500">{step.subtitle}</div>
                                        )}
                                        {step.date && (
                                            <div className="text-xs text-gray-400 mt-1">{step.date}</div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* What Happens Next */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                        <h3 className="text-base font-semibold text-gray-900 mb-3">What happens next?</h3>
                        <ul className="space-y-2">
                            {nextSteps.map((step, index) => (
                                <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                                    <span className="text-blue-600 mt-0.5">•</span>
                                    <span>{step}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-center gap-4">
                    <button className="px-6 py-3 bg-[#C69A31] text-white rounded-lg font-medium hover:bg-[#B8922E] transition">
                        Back to Dashboard
                    </button>
                    <button className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition">
                        Contact Support
                    </button>
                </div>
            </div>
        </div>
    );
};

export default STEP15_ApplicationSubmitted;