import React from 'react';
import { Sparkles, Calendar, DollarSign, Eye } from 'lucide-react';

interface PropertyFormData {
    earlyBirdEnabled: boolean;
    offerStartDate: string;
    offerEndDate: string;
    earlyBirdDescription: string;
    earlyBirdPrice: string;
    postEarlyBirdPrice: string;
}

interface EarlyBirdOfferProps {
    formData: PropertyFormData;
    onInputChange: (field: keyof PropertyFormData, value: any) => void;
}

const EarlyBirdOffer: React.FC<EarlyBirdOfferProps> = ({
    formData,
    onInputChange
}) => {
    const STYLES = {
        input: "w-full px-4 py-2.5 text-sm border border-gray-300 bg-[#F5F5F5] rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all",
        label: "text-sm font-semibold text-[#000A35] mb-2.5",
        section: " mb-5 overflow-hidden ",
        iconContainer: "w-11 h-11 flex items-center justify-center bg-[#FFF9E6] rounded-xl text-2xl text-[#C69A3A]",
        toggle: "w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-yellow-400 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-yellow-600"
    };

    return (
        <div className={STYLES.section}>
            <div className="flex items-center justify-between px-7 py-5 bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center gap-4">
                    <div className={STYLES.iconContainer}>
                        <Sparkles />
                    </div>
                    <div>
                        <h3 className="text-base font-bold text-gray-900">Early Bird Offer</h3>
                        <p className="text-xs text-gray-500 mt-0.5">Enable special pricing for early bookings</p>
                    </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                    <input
                        type="checkbox"
                        checked={formData.earlyBirdEnabled}
                        onChange={(e) => onInputChange('earlyBirdEnabled', e.target.checked)}
                        className="sr-only peer"
                    />
                    <div className={STYLES.toggle}></div>
                </label>
            </div>

            {formData.earlyBirdEnabled && (
                <div className="px-7 py-7 bg-white rounded-xl shadow-sm border border-gray-200 mt-5">
                    <div className="grid grid-cols-2 gap-6 mb-6">
                        <div className="flex flex-col">
                            <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                <Calendar className='w-4 h-4' color="#C69A31" />
                                Offer Start Date
                                <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                className={STYLES.input}
                                placeholder="mm/dd/yyyy"
                                value={formData.offerStartDate}
                                onChange={(e) => onInputChange('offerStartDate', e.target.value)}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                <Calendar className='w-4 h-4' color="#C69A31" />
                                Offer End Date
                                <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                className={STYLES.input}
                                placeholder="mm/dd/yyyy"
                                value={formData.offerEndDate}
                                onChange={(e) => onInputChange('offerEndDate', e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="flex flex-col mb-6">
                        <label className={`${STYLES.label} flex items-center gap-1.5`}>
                            <span>Early Bird Description</span>
                            <span className="text-red-500">*</span>
                            <span className="text-xs text-gray-400 font-normal">
                                (Max 200 characters)
                            </span>
                        </label>
                        <textarea
                            className={`${STYLES.input} resize-none text-gray-400`}
                            placeholder="e.g., Book before March 31st and get 10% off + free modular kitchen"
                            value={formData.earlyBirdDescription}
                            onChange={(e) => onInputChange('earlyBirdDescription', e.target.value)}
                            maxLength={200}
                            rows={3}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-6 mb-6">
                        <div className="flex flex-col">
                            <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                <DollarSign className='w-4 h-4' color="#C69A31" />
                                Early Bird Price (₹)
                                <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                className={STYLES.input}
                                placeholder="e.g., 1.98 Cr"
                                value={formData.earlyBirdPrice}
                                onChange={(e) => onInputChange('earlyBirdPrice', e.target.value)}
                            />
                            <p className="text-xs text-gray-500 mt-1.5">Special price during early bird period</p>
                        </div>

                        <div className="flex flex-col">
                            <label className={`${STYLES.label} flex items-center gap-1.5`}>
                                <DollarSign className='w-4 h-4' color="#C69A31" />
                                Post Early Bird Price (₹)
                                <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                className={STYLES.input}
                                placeholder="e.g., 2.2 Cr"
                                value={formData.postEarlyBirdPrice}
                                onChange={(e) => onInputChange('postEarlyBirdPrice', e.target.value)}
                            />
                            <p className="text-xs text-gray-500 mt-1.5">Price after early bird period expires</p>
                        </div>
                    </div>

                    <div className="flex flex-col  items-start gap-3 px-5 py-4 bg-[#FFF9E6] rounded-lg">
                        <span className="text-xs font-semibold text-[#000A35] flex items-center gap-1.5">
                            <Eye color="#C69A31" /> Badge Preview
                        </span>
                        <div className="px-3 py-1.5 bg-yellow-600 text-white text-xs font-bold rounded-md">
                            <span className="flex items-center gap-1">
                                <Sparkles className="w-4 h-4" />
                                Early Bird Offer
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EarlyBirdOffer;