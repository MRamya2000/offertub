import { useState, useEffect } from "react";
import {
    CheckCircle,
    Award,
    Check,
    AlertCircle,
    CreditCard,
    Wallet,
    Building,
    FileText,
    Shield,
    ChevronLeft,
    ArrowRight,
    Loader2,
} from "lucide-react";
// import axios from "axios";

interface CircleAllocationData {
    annual_income_range: string;
    circle_membership_fee: string;
    gst_percentage: string;
    gst_amount: string;
    total_amount: string;
    created_at: string;
    updated_at: string;
}

export default function CircleAllocationForm() {
    const [allocationData, setAllocationData] = useState<CircleAllocationData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchCircleAllocation();
    }, []);

    const fetchCircleAllocation = async () => {
    try {
        setLoading(true);
        setError(null);

        const token = localStorage.getItem('access_token');

        if (!token) {
            setError("You are not logged in. Please login to continue.");
            setLoading(false);
            return;
        }
        const cleanToken = token.startsWith('Bearer ') ? token.substring(7) : token;
        console.log("Using token:", cleanToken);

        const response = await fetch(
            "http://offertub-backend.caterhealth.in/api/investor/circle-allocation/get/",
            {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${cleanToken}`,
                },
            }
        );

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.detail || "Failed to fetch circle allocation data.");
        }

        const data: CircleAllocationData = await response.json();
        setAllocationData(data);
    } catch (err: any) {
        console.error("Error fetching circle allocation:", err);
        setError(err.message || "Failed to load circle allocation data. Please try again.");
    } finally {
        setLoading(false);
    }
};


    const formatCurrency = (amount: string) => {
        return `₹${parseFloat(amount).toLocaleString("en-IN")}`;
    };

    const handleProceedToPayment = () => {
        // TODO: Implement Razorpay integration
        console.log("Proceeding to payment...", allocationData);
    };

    const handleBack = () => {
        // TODO: Navigate back to previous page
        window.history.back();
    };

    if (loading) {
        return (
            <div className="w-full flex justify-center items-center min-h-screen">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-12 h-12 text-[#C8A042] animate-spin" />
                    <p className="text-gray-600">Loading your circle allocation...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="w-full flex justify-center items-center min-h-screen p-4">
                <div className="bg-red-50 border border-red-200 rounded-xl p-6 max-w-md">
                    <div className="flex items-start gap-3">
                        <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
                        <div>
                            <h3 className="font-semibold text-red-900 mb-2">Error Loading Data</h3>
                            <p className="text-red-700 text-sm mb-4">{error}</p>
                            <button
                                onClick={fetchCircleAllocation}
                                className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
                            >
                                Try Again
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!allocationData) {
        return null;
    }

    return (
        <div className="w-full flex flex-col items-center">
            <div className="w-full max-w-6xl mx-auto">
                <div className="bg-white border border-gray-300 shadow-lg rounded-2xl mt-8 p-6 md:p-8 lg:p-10 w-full max-w-6xl">
                    {/* Success Banner */}
                    <div className="bg-green-600 rounded-xl p-4 md:p-6 flex flex-col sm:flex-row items-start gap-4 mb-8">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                            <CheckCircle className="w-7 h-7 text-green-600" />
                        </div>
                        <div className="text-white">
                            <h3 className="text-xl md:text-2xl lg-xl:text-2xl font-semibold mb-1">
                                Profile Approved!
                            </h3>
                            <p className="text-green-50 text-sm md:text-base">
                                Congratulations! Your investor profile has been approved and verified.
                            </p>
                        </div>
                    </div>

                    {/* Circle Allocation Section */}
                    <div className="mb-8">
                        <h2 className="text-2xl md:text-3xl lg-xl:text-2xl font-semibold mb-2 text-[#000A35]">
                            Your Circle Allocation
                        </h2>
                        <p className="text-gray-500 text-sm mb-8">
                            Based on your profile, you've been assigned to our exclusive investor circle
                        </p>

                        {/* Aspire Circle Card */}
                        <div className="border-2 border-blue-300 bg-blue-50 rounded-xl p-6 md:p-8 mb-6">
                            <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-14 h-14 md:w-16 md:h-16 bg-blue-200 rounded-full flex items-center justify-center flex-shrink-0">
                                        <Award className="w-8 h-8 text-blue-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl md:text-2xl font-bold mb-2 text-[#000A35]">
                                            Aspire Circle
                                        </h3>
                                        <p className="text-gray-700 font-medium text-sm md:text-base">
                                            Income Range: {allocationData.annual_income_range}
                                        </p>
                                    </div>
                                </div>
                                <div className="bg-blue-500 text-white px-4 md:px-5 py-2 rounded-full font-semibold text-xs md:text-sm">
                                    VERIFIED
                                </div>
                            </div>

                            <div className="mb-4">
                                <h4 className="font-semibold text-lg mb-4 text-[#000A35]">
                                    Circle Benefits:
                                </h4>
                                <div className="space-y-3">
                                    {[
                                        "Access to pre-vetted investment opportunities",
                                        "Quarterly market insights and reports",
                                        "Priority customer support",
                                        "Early bird offers on select properties",
                                    ].map((benefit, index) => (
                                        <div key={index} className="flex items-start gap-3">
                                            <Check className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                                            <span className="text-[#000A35] text-sm md:text-base">
                                                {benefit}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Upgrade Info Banner */}
                        <div className="bg-[#FFF9E8] border border-[#F7E7C1] rounded-xl p-4 flex items-start gap-3 mb-8 text-sm md:text-base">
                            <AlertCircle className="w-5 h-5 text-[#B8922E] flex-shrink-0 mt-0.5" />
                            <div>
                                <span className="font-semibold text-[#000A35]">
                                    Want to upgrade your circle?
                                </span>{" "}
                                <span className="text-gray-600">
                                    Submit an Investment Intent Form to move to a higher tier and
                                    unlock premium benefits.
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Subscription Section */}
                <div className="bg-white border border-gray-300 shadow-lg rounded-2xl mt-8 p-6 md:p-8 lg:p-10 w-full max-w-6xl">
                    <div className="border-t border-gray-200 pt-8">
                        <h3 className="text-2xl font-semibold mb-2 text-[#000A35]">
                            Subscription Fee
                        </h3>
                        <p className="text-gray-500 text-sm mb-8">
                            Annual membership to access exclusive investment opportunities
                        </p>

                        {/* Fee Breakdown */}
                        <div className="space-y-4 mb-6">
                            <div className="bg-gray-100 rounded-lg p-4 md:p-5 flex items-center justify-between">
                                <span className="text-gray-700 font-medium text-sm md:text-base">
                                    Circle Membership Fee
                                </span>
                                <span className="text-xl font-semibold text-[#000A35]">
                                    {formatCurrency(allocationData.circle_membership_fee)}
                                </span>
                            </div>

                            <div className="bg-gray-100 rounded-lg p-4 md:p-5 flex items-center justify-between">
                                <span className="text-gray-700 font-medium text-sm md:text-base">
                                    GST ({allocationData.gst_percentage}%)
                                </span>
                                <span className="text-xl font-semibold text-[#000A35]">
                                    {formatCurrency(allocationData.gst_amount)}
                                </span>
                            </div>

                            <div className="border-2 border-[#C8A042] bg-[#FFF9E8] rounded-lg p-4 md:p-5 flex items-center justify-between">
                                <span className="text-[#000A35] font-semibold text-lg">
                                    Total Amount
                                </span>
                                <span className="text-3xl lg-xl:text-2xl font-bold text-[#C8A042]">
                                    {formatCurrency(allocationData.total_amount)}
                                </span>
                            </div>
                        </div>

                        {/* Payment Methods */}
                        <div className="mb-8">
                            <h4 className="font-semibold text-lg mb-4 text-[#000A35]">
                                Accepted Payment Methods
                            </h4>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                                {[
                                    <CreditCard key="card" />,
                                    <Wallet key="wallet" />,
                                    <Building key="bank" />,
                                    <FileText key="upi" />,
                                ].map((icon, index) => (
                                    <div
                                        key={index}
                                        className="bg-gray-100 border border-gray-200 rounded-lg p-3 flex flex-col items-center justify-center hover:border-[#5B67CA] hover:bg-blue-50 transition-colors cursor-pointer"
                                    >
                                        <div className="w-8 h-8 text-gray-500">{icon}</div>
                                    </div>
                                ))}
                            </div>

                            <div className="flex items-center gap-2 text-sm text-gray-600 mb-8">
                                <Shield className="w-4 h-4 text-green-600" />
                                <span>
                                    Secure payment powered by Razorpay • 256-bit SSL encryption
                                </span>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-4">
                            <button
                                onClick={handleBack}
                                className="px-8 py-3 bg-white border border-gray-300 text-[#000A35] rounded-xl text-md font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                            >
                                <ChevronLeft className="w-5 h-5" />
                                Back
                            </button>

                            <button
                                onClick={handleProceedToPayment}
                                className="flex-1 bg-[#C8A042] hover:bg-[#B8922E] text-white py-3 rounded-xl text-md font-semibold transition-colors flex items-center justify-center gap-2"
                            >
                                Proceed to Payment
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </div>

                        <p className="text-center text-xs text-gray-500">
                            By proceeding, you agree to the subscription terms and refund policy
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}