import React from 'react';
import { Handshake, Upload, X } from 'lucide-react';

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

    // Handle file selection - Convert FileList to File[]
    const handleFileChange = (files: FileList | null) => {
        if (files && files.length > 0) {
            const fileArray = Array.from(files);
            console.log(`📁 UDS documents selected:`, fileArray.length);
            fileArray.forEach((file, index) => {
                console.log(`  [${index + 1}] ${file.name} (${(file.size / 1024).toFixed(2)} KB)`);
            });
            onInputChange('udsDocuments', fileArray);
        }
    };

    // Handle removing a file
    const handleRemoveFile = (indexToRemove: number) => {
        const currentFiles = formData.udsDocuments || [];
        const updatedFiles = currentFiles.filter((_: any, index: number) => index !== indexToRemove);
        console.log(`🗑️ Removed UDS document, remaining:`, updatedFiles.length);
        onInputChange('udsDocuments', updatedFiles);
    };

    // Render file list
    const renderFileList = () => {
        const files = formData.udsDocuments || [];
        if (!files || files.length === 0) return null;

        return (
            <div className="mt-3 space-y-2">
                {files.map((file: File, index: number) => (
                    <div 
                        key={index}
                        className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200"
                    >
                        <div className="flex items-center gap-3 flex-1">
                            <div className="w-8 h-8 bg-[#FFF9E6] rounded flex items-center justify-center">
                                <svg className="text-[#C69A31]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-gray-900 truncate">
                                    {file.name}
                                </p>
                                <p className="text-xs text-gray-500">
                                    {(file.size / 1024).toFixed(2)} KB
                                </p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => handleRemoveFile(index)}
                            className="ml-3 p-1 text-red-500 hover:bg-red-50 rounded transition-colors"
                        >
                            <X size={16} />
                        </button>
                    </div>
                ))}
            </div>
        );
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
                            <p className="text-xs text-gray-500 mt-0.5">Include UDS share percentage and documents</p>
                        </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                        <input
                            type="checkbox"
                            checked={formData.udsShare || false}
                            onChange={(e) => {
                                const isChecked = e.target.checked;
                                onInputChange('udsShare', isChecked);
                                
                                // Clear UDS fields when disabled
                                if (!isChecked) {
                                    onInputChange('udsArea', '');
                                    onInputChange('udsPercentage', '');
                                    onInputChange('udsDocuments', []);
                                }
                            }}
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
                                        step="0.01"
                                        placeholder="e.g., 800"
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
                                    UDS Percentage (%)
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    max="100"
                                    placeholder="e.g., 2.5"
                                    value={formData.udsPercentage || ''}
                                    onChange={(e) => onInputChange('udsPercentage', e.target.value)}
                                    className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C69A31] focus:border-transparent outline-none"
                                />
                            </div>
                        </div>

                        {/* UDS Calculation Display */}
                        {(formData.udsArea || formData.udsPercentage) && (
                            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                                <p className="text-sm font-semibold text-yellow-900 mb-2">
                                    💡 UDS Calculation
                                </p>
                                <div className="text-xs text-yellow-800 space-y-1">
                                    {formData.udsArea && (
                                        <p>• Your UDS Area: <strong>{formData.udsArea} {formData.udsAreaUnit || 'Sq Ft'}</strong></p>
                                    )}
                                    {formData.udsPercentage && (
                                        <p>• Your UDS Percentage: <strong>{formData.udsPercentage}%</strong> of total land</p>
                                    )}
                                    {formData.udsArea && formData.udsPercentage && (
                                        <p className="mt-2 pt-2 border-t border-yellow-300">
                                            • Estimated Total Project Land: <strong>{(parseFloat(formData.udsArea) / (parseFloat(formData.udsPercentage) / 100)).toFixed(2)} {formData.udsAreaUnit || 'Sq Ft'}</strong>
                                        </p>
                                    )}
                                </div>
                            </div>
                        )}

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
                                    Upload UDS-related documents
                                </p>
                                <p className="text-xs text-gray-500 mb-4">
                                    Sale deed, UDS certificate, encumbrance certificate (PDF format, multiple files allowed)
                                </p>
                                <input
                                    type="file"
                                    accept=".pdf"
                                    multiple
                                    onChange={(e) => handleFileChange(e.target.files)}
                                    className="hidden"
                                    id="uds-documentation"
                                />
                                <label 
                                    htmlFor="uds-documentation"
                                    className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#C69A31] border border-[#C69A31] rounded-lg hover:bg-yellow-50 transition-colors cursor-pointer"
                                >
                                    <Upload size={16} />
                                    Choose Files
                                </label>
                                {formData.udsDocuments?.length > 0 && (
                                    <p className="text-xs text-green-600 mt-2">
                                        {formData.udsDocuments.length} document(s) selected
                                    </p>
                                )}
                            </div>
                            {renderFileList()}
                        </div>

                    </div>
                )}
            </div>
        </div>
    );
};

export default UDS;