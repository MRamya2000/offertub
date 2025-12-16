import React from 'react';
import { CircleCheckBigIcon, Clock } from 'lucide-react';  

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
            icon: <CircleCheckBigIcon  className='w-4 h-4'/>
        },
        {
            title: 'Document Review',
            subtitle: 'In Progress',
            status: 'current',
            icon: <Clock className='w-4 h-4' />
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
        <div className="min-h-screen bg-gray-50">
            <div className="  ">
                {/* Success Card */}
                <div className=" p-8 mb-8">
                    <div className="text-center mb-8  bg-[linear-gradient(180deg,#FFF9E6_0%,#FFFEF9_100%)] border-[#E8C46866] p-6 rounded-xl shadow">
                        <div className=' '>
                            <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-4">
                                <CircleCheckBigIcon className="w-10 h-10 text-green-600" /> 
                            </div>
                            <h1 className="text-3xl font-bold text-[#000A35] mb-2">
                               Application Under Review
                            </h1>
                           
                        </div>

                        {/* Reference Number Banner */}
                        <div className=" text-center">
                            <div className='flex flex-row justify-center items-center gap-1 mb-4'>
                            <div className="text-sm text-[#656565] mb-1">Reference Number:</div>
                            <div className="text-xs font-bold text-[#C69A31]">{applicationReference}</div>
                            </div>
                            <div className="mt-2 inline-flex items-center gap-2 px-4 py-2.5 bg-[#FFE6AA] rounded-xl">
                                <Clock className="w-4 h-4 text-[#C69A31]" />
                                <span className="text-xs font-medium text-[#000A35]">
                                    Review typically completes in 3-5 business days
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Application Timeline */}
                    <div className="mb-8 bg-white p-6 rounded-lg shadow">
                        <h2 className="text-lg font-semibold text-[#000A35] mb-4">Application Timeline</h2>
                        <div className="space-y-4">
                            {timelineSteps.map((step, index) => (
                                <div key={index} className="flex items-start gap-4">
                                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${step.status === 'completed'
                                            ? 'bg-green-100 text-green-600'
                                            : step.status === 'current'
                                                ? 'bg-yellow-100 text-yellow-600'
                                                : 'bg-gray-100 text-gray-400'
                                        }`}>
                                        {step.icon}
                                    </div>
                                    <div className="flex-1">
                                        <div className={`font-medium ${step.status === 'completed'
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
                    <div className="bg-[#E3F2FD] border border-[#1976D2] border-l-4 rounded-lg p-6">
                        <h3 className="text-base font-semibold text-[#000A35] mb-3">What happens next?</h3>
                        <ul className="space-y-2">
                            {nextSteps.map((step, index) => (
                                <li key={index} className="flex items-start gap-2 text-sm text-[#000A35]">
                                    <span className="text-blue-600 mt-0.5">•</span>
                                    <span className='text-[#656565]'>{step}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-center gap-4">
                    <a href="/partnerships">
                    <button className="px-6 py-3 bg-[#C69A31] text-white rounded-lg font-medium hover:bg-[#B8922E] transition">
                        Back to Dashboard
                    </button>
                    </a>
                    <button className="px-6 py-3 bg-white border border-gray-300 text-[#000A35] rounded-lg font-medium hover:bg-gray-50 transition">
                        Contact Support
                    </button>
                </div>
            </div>
        </div>
    );
};

export default STEP15_ApplicationSubmitted;