import React from 'react';

interface Step9Props {
    formData: {
        baseSellingPrice: string;
        totalProjectedRevenue: string;
        minimumPrice: string;
        maximumPrice: string;
        expectedSalesRate: string;
        preBookingsReceived: string;
    };
    onInputChange: (field: string, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const STEP9_RevenueProjections: React.FC<Step9Props> = ({
    formData,
    onInputChange,
    // onNext,
    // onPrevious,
}) => {
    return (
        <div className="space-y-8">
            {/* <div>
                <h2 className="text-xl font-bold text-[#000A35]">Sales & Revenue Projections</h2>
                <p className="text-sm text-gray-500 mt-1">
                    Provide realistic revenue estimates based on market analysis
                </p>
            </div> */}

            {/* Pricing Strategy */}
            <div className="border border-[#E5E5E5] rounded-lg p-6 bg-white">
                <h3 className="text-base font-semibold text-[#000A35] mb-4">Pricing Strategy</h3>

                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Base Selling Price (₹ per sq.ft.) *
                        </label>
                        <input
                            type="number"
                            placeholder="Average price per sq.ft."
                            value={formData.baseSellingPrice}
                            onChange={(e) => onInputChange('baseSellingPrice', e.target.value)}
                            className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Total Projected Revenue (₹)
                        </label>
                        <input
                            type="number"
                            placeholder="Total expected sales"
                            value={formData.totalProjectedRevenue}
                            onChange={(e) => onInputChange('totalProjectedRevenue', e.target.value)}
                            className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Minimum Price (₹ per sq.ft.)
                        </label>
                        <input
                            type="number"
                            placeholder="Lowest unit price"
                            value={formData.minimumPrice}
                            onChange={(e) => onInputChange('minimumPrice', e.target.value)}
                            className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Maximum Price (₹ per sq.ft.)
                        </label>
                        <input
                            type="number"
                            placeholder="Highest unit price"
                            value={formData.maximumPrice}
                            onChange={(e) => onInputChange('maximumPrice', e.target.value)}
                            className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31]"
                        />
                    </div>
                </div>
            </div>

            {/* Sales Velocity & Timeline */}
            <div className="border border-[#E5E5E5] rounded-lg p-6 bg-white">
                <h3 className="text-base font-semibold text-[#000A35] mb-4">
                    Sales Velocity & Timeline
                </h3>

                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Expected Sales Rate (units/month)
                        </label>
                        <input
                            type="number"
                            placeholder="Average units sold per month"
                            value={formData.expectedSalesRate}
                            onChange={(e) => onInputChange('expectedSalesRate', e.target.value)}
                            className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Pre-bookings Received (units)
                        </label>
                        <input
                            type="number"
                            placeholder="Current bookings"
                            value={formData.preBookingsReceived}
                            onChange={(e) => onInputChange('preBookingsReceived', e.target.value)}
                            className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31]"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default STEP9_RevenueProjections;