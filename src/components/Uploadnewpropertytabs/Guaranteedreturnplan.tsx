import React from 'react';
import { TrendingUp, Upload } from 'lucide-react';

interface PropertyFormData {
    guaranteedReturnEnabled: boolean;
    lockInPeriod: string;
    lockInPeriodUnit: string;
    guaranteedReturnPercent: string;
    returnStructure: 'monthly' | 'quarterly' | 'annual' | 'lumpsum';
    earlyBirdDescription: string;
    guaranteeProvider: string;
    guaranteeCertificate: File | null;
}

interface GuaranteedReturnPlanProps {
    formData: PropertyFormData;
    onInputChange: (field: keyof PropertyFormData, value: any) => void;
    onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const GuaranteedReturnPlan: React.FC<GuaranteedReturnPlanProps> = ({
    formData,
    onInputChange,
    onFileUpload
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
                        <TrendingUp />
                    </div>
                    <div>
                        <h3 className="text-base font-bold text-gray-900">Guaranteed Return Plan</h3>
                        <p className="text-xs text-gray-500 mt-0.5">Configure guaranteed investment returns</p>
                    </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                    <input
                        type="checkbox"
                        checked={formData.guaranteedReturnEnabled}
                        onChange={(e) => onInputChange('guaranteedReturnEnabled', e.target.checked)}
                        className="sr-only peer"
                    />
                    <div className={STYLES.toggle}></div>
                </label>
            </div>

            {formData.guaranteedReturnEnabled && (
                <div className="px-7 py-7 bg-white rounded-xl shadow-sm border border-gray-200 mt-5">
                    {/* Investment Lock-in Period and Guaranteed Return % */}
                    <div className="grid grid-cols-2 gap-6 mb-6">
                        <div>
                            <label className={STYLES.label}>
                                Investment Lock-in Period <span className="text-red-500">*</span>
                            </label>
                            <div className="flex gap-3">
                                <input
                                    type="text"
                                    className={`${STYLES.input} flex-1`}
                                    placeholder="Enter"
                                    value={formData.lockInPeriod}
                                    onChange={(e) => onInputChange("lockInPeriod", e.target.value)}
                                />
                                <select
                                    className={`${STYLES.input} w-28`}
                                    value={formData.lockInPeriodUnit}
                                    onChange={(e) => onInputChange("lockInPeriodUnit", e.target.value)}
                                >
                                    <option value="Years">Years</option>
                                    <option value="Months">Months</option>
                                </select>
                            </div>
                            <p className="text-xs text-gray-500 mt-2">
                                Minimum investment period for guaranteed returns
                            </p>
                        </div>

                        <div>
                            <label className={STYLES.label}>
                                Guaranteed Return % (Per Annum) <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                className={STYLES.input}
                                placeholder="Enter"
                                value={formData.guaranteedReturnPercent}
                                onChange={(e) => onInputChange('guaranteedReturnPercent', e.target.value)}
                            />
                            <p className="text-xs text-gray-500 mt-2">
                                Annual return percentage guaranteed to investor
                            </p>
                        </div>
                    </div>

                    {/* Return Structure */}
                    <div className="mb-6">
                        <label className={STYLES.label}>
                            Return Structure <span className="text-red-500">*</span>
                        </label>
                        <div className="grid grid-cols-4 gap-3 mt-2">
                            {(['monthly', 'quarterly', 'annual', 'lumpsum'] as const).map((structure) => {
                                const labels = {
                                    monthly: 'Monthly Returns',
                                    quarterly: 'Quarterly Returns',
                                    annual: 'Annual Returns',
                                    lumpsum: 'Lump Sum at End'
                                };
                                return (
                                    <button
                                        key={structure}
                                        type="button"
                                        className={`px-4 py-3 text-sm font-semibold rounded-lg border transition-all ${
                                            formData.returnStructure === structure
                                                ? 'bg-[#C69A31] text-white border-[#C69A31]'
                                                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                        }`}
                                        onClick={() => onInputChange('returnStructure', structure)}
                                    >
                                        {labels[structure]}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Early Bird Description and Guarantee Certificate */}
                    <div className="grid grid-cols-2 gap-6 mb-6">
                        <div>
                            <label className={STYLES.label}>
                                Early Bird Description <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                className={`${STYLES.input} resize-none`}
                                placeholder="Describe terms, profit sharing, exit strategy"
                                value={formData.earlyBirdDescription}
                                onChange={(e) => onInputChange('earlyBirdDescription', e.target.value)}
                                rows={4}
                            />
                        </div>

                        <div>
                            <label className={STYLES.label}>
                                Guarantee Certificate
                            </label>
                            <div className="relative">
                                <input
                                    type="file"
                                    id="certificate-upload"
                                    className="hidden"
                                    onChange={onFileUpload}
                                    accept=".pdf,.jpg,.jpeg,.png"
                                />

                                <label
                                    htmlFor="certificate-upload"
                                    className="flex flex-col items-center justify-center h-[120px] border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-[#F5F5F5] hover:bg-gray-100 transition-colors"
                                >
                                    <Upload className="w-6 h-6 text-[#C69A31] mb-2" />
                                    <span className="text-sm font-medium text-gray-700">Upload certificate</span>
                                </label>

                                {formData.guaranteeCertificate && (
                                    <p className="text-xs text-gray-700 mt-2 text-center truncate">
                                        {formData.guaranteeCertificate.name}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Guarantee Provider */}
                    <div>
                        <label className={STYLES.label}>
                            Guarantee Provider <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            className={STYLES.input}
                            placeholder="e.g., Builder / Bank Guarantee"
                            value={formData.guaranteeProvider}
                            onChange={(e) => onInputChange('guaranteeProvider', e.target.value)}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default GuaranteedReturnPlan;