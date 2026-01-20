import React from 'react';
import { Handshake, Upload } from 'lucide-react';

interface UDSProps {
    formData: any;
    onInputChange: (field: string, value: any) => void;
}

const UDS: React.FC<UDSProps> = ({
    formData,
    onInputChange
}) => {
    const STYLES = {
        section: "mb-5 overflow-hidden",
        card: "bg-white px-7 py-5 rounded-xl shadow-sm border border-gray-200",
        header: "flex items-center justify-between mb-5",
        iconContainer: "w-11 h-11 flex items-center justify-center bg-[#FFF9E6] rounded-xl text-2xl text-[#C69A3A]",
        toggle: "w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-yellow-400 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-yellow-600",
        uploadBox: "flex flex-col items-center justify-center p-6 bg-[#F5F5F5] rounded-xl border-2 border-dashed border-gray-300 hover:border-[#C69A31] transition-colors cursor-pointer"
    };

    return (
        <div className={STYLES.section}>
            <div className={STYLES.card}>
                <div className={STYLES.header}>
                    <div className="flex items-center gap-4">
                        <div className={STYLES.iconContainer}>
                            <Handshake />
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-[#000A35]">UDS (Undivided Share)</h3>
                            <p className="text-xs text-gray-500 mt-0.5">Include UDS share percentage</p>
                        </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                        <input
                            type="checkbox"
                            checked={formData.udsShare || false}
                            onChange={(e) => onInputChange('udsShare', e.target.checked)}
                            className="sr-only peer"
                        />
                        <div className={STYLES.toggle}></div>
                    </label>
                </div>

                {formData.udsShare && (
                    <div className="space-y-5 pt-5 border-t border-gray-200">
                        {/* UDS Area and Percentage */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                    UDS Area
                                </label>
                                <div className="flex gap-2">
                                    <input
                                        type="number"
                                        placeholder="e.g., 20"
                                        value={formData.udsArea || ''}
                                        onChange={(e) => onInputChange('udsArea', e.target.value)}
                                        className="flex-1 px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C69A31] focus:border-transparent outline-none"
                                    />
                                    <select 
                                        className="px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C69A31] focus:border-transparent outline-none bg-white"
                                        value={formData.udsAreaUnit || 'Sq Ft'}
                                        onChange={(e) => onInputChange('udsAreaUnit', e.target.value)}
                                    >
                                        <option>Sq Ft</option>
                                        <option>Sq Yd</option>
                                        <option>Sq M</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                    UDS Percentage
                                </label>
                                <input
                                    type="number"
                                    placeholder="Number (% of total land)"
                                    value={formData.udsPercentage || ''}
                                    onChange={(e) => onInputChange('udsPercentage', e.target.value)}
                                    className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C69A31] focus:border-transparent outline-none"
                                />
                            </div>
                        </div>

                        {/* UDS Documentation */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-900 mb-3">
                                UDS Documentation
                            </label>
                            <div className={STYLES.uploadBox}>
                                <div className="w-12 h-12 bg-[#FFF9E6] rounded-full flex items-center justify-center mb-3">
                                    <svg className="text-[#C69A31]" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <p className="text-sm font-semibold text-gray-900 mb-1">
                                    File upload
                                </p>
                                <p className="text-xs text-gray-500 mb-4">
                                    Sale deed/Agreement proof
                                </p>
                                <input
                                    type="file"
                                    accept=".pdf"
                                    onChange={(e) => onInputChange('udsDocumentation', e.target.files?.[0])}
                                    className="hidden"
                                    id="uds-documentation"
                                />
                                <label 
                                    htmlFor="uds-documentation"
                                    className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#C69A31] border border-[#C69A31] rounded-lg hover:bg-yellow-50 transition-colors cursor-pointer"
                                >
                                    <Upload size={16} />
                                    Choose File
                                </label>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default UDS;