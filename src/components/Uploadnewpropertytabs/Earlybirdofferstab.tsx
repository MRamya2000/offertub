import React from 'react';
import { Sparkles } from 'lucide-react';

interface PropertyFormData {
    earlyBirdEnabled: boolean;
    offerStartDate: string;
    offerEndDate: string;
    earlyBirdPrice: string;
    earlyBirdDescription: string;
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
        label: "block text-sm font-semibold text-[#000A35] mb-2",
        section: "mb-5 overflow-hidden",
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
                    {/* Offer Valid From and Until */}
                    <div className="grid grid-cols-2 gap-6 mb-6">
                        <div>
                            <label className={STYLES.label}>
                                Offer Valid From <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="date"
                                className={STYLES.input}
                                placeholder="mm/dd/yyyy"
                                value={formData.offerStartDate}
                                onChange={(e) => onInputChange('offerStartDate', e.target.value)}
                            />
                        </div>

                        <div>
                            <label className={STYLES.label}>
                                Offer Valid Until <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="date"
                                className={STYLES.input}
                                placeholder="mm/dd/yyyy"
                                value={formData.offerEndDate}
                                onChange={(e) => onInputChange('offerEndDate', e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Early Bird Price and Description */}
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label className={STYLES.label}>
                                Early Bird Price <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                className={STYLES.input}
                                placeholder="Enter price"
                                value={formData.earlyBirdPrice}
                                onChange={(e) => onInputChange('earlyBirdPrice', e.target.value)}
                            />
                        </div>

                        <div>
                            <label className={STYLES.label}>
                                Early Bird Description <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                className={STYLES.input}
                                placeholder="Describe terms, profit sharing, exit strategy"
                                value={formData.earlyBirdDescription}
                                onChange={(e) => onInputChange('earlyBirdDescription', e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EarlyBirdOffer;