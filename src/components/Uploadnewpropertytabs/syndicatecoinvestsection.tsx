import React from 'react';
import { Users } from 'lucide-react';

interface SyndicateCoInvestProps {
    formData: any;
    onInputChange: (field: string, value: any) => void;
}

const SyndicateCoInvest: React.FC<SyndicateCoInvestProps> = ({
    formData,
    onInputChange
}) => {
    const STYLES = {
        section: "mb-5 overflow-hidden",
        card: "bg-white px-7 py-5 rounded-xl shadow-sm border border-gray-200",
        header: "flex items-center justify-between mb-5",
        iconContainer: "w-11 h-11 flex items-center justify-center bg-[#FFF9E6] rounded-xl text-2xl text-[#C69A3A]",
        toggle: "w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-yellow-400 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-yellow-600"
    };

    return (
        <div className={STYLES.section}>
            <div className={STYLES.card}>
                <div className={STYLES.header}>
                    <div className="flex items-center gap-4">
                        <div className={STYLES.iconContainer}>
                            <Users />
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-[#000A35]">Syndicate Co-Invest</h3>
                            <p className="text-xs text-gray-500 mt-0.5">Enable syndicate investment</p>
                        </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                        <input
                            type="checkbox"
                            checked={formData.syndicateCoInvest || false}
                            onChange={(e) => onInputChange('syndicateCoInvest', e.target.checked)}
                            className="sr-only peer"
                        />
                        <div className={STYLES.toggle}></div>
                    </label>
                </div>

                {formData.syndicateCoInvest && (
                    <div className="space-y-5 pt-5 border-t border-gray-200">
                        {/* Total Investment Amount */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                    Total Investment Amount <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    placeholder="e.g., 20"
                                    value={formData.syndicateTotalAmount || ''}
                                    onChange={(e) => onInputChange('syndicateTotalAmount', e.target.value)}
                                    className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C69A31] focus:border-transparent outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                    Minimum Investment Per Investor <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    placeholder="Enter"
                                    value={formData.syndicateMinInvestment || ''}
                                    onChange={(e) => onInputChange('syndicateMinInvestment', e.target.value)}
                                    className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C69A31] focus:border-transparent outline-none"
                                />
                            </div>
                        </div>

                        {/* Maximum Number of Investors */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                    Maximum Number of Investors <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    placeholder="e.g., 20"
                                    value={formData.syndicateMaxInvestors || ''}
                                    onChange={(e) => onInputChange('syndicateMaxInvestors', e.target.value)}
                                    className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C69A31] focus:border-transparent outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                    Lock-in Period <span className="text-red-500">*</span>
                                </label>
                                <div className="flex gap-2">
                                    <input
                                        type="number"
                                        placeholder="Enter"
                                        value={formData.syndicateLockInPeriod || ''}
                                        onChange={(e) => onInputChange('syndicateLockInPeriod', e.target.value)}
                                        className="flex-1 px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C69A31] focus:border-transparent outline-none"
                                    />
                                    <select 
                                        className="px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C69A31] focus:border-transparent outline-none bg-white"
                                        value={formData.syndicateLockInUnit || 'Years'}
                                        onChange={(e) => onInputChange('syndicateLockInUnit', e.target.value)}
                                    >
                                        <option>Years</option>
                                        <option>Months</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Investment Terms */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                Investment Terms <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                placeholder="Describe terms, profit sharing, exit strategy"
                                value={formData.syndicateInvestmentTerms || ''}
                                onChange={(e) => onInputChange('syndicateInvestmentTerms', e.target.value)}
                                rows={4}
                                className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C69A31] focus:border-transparent outline-none resize-none"
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SyndicateCoInvest;