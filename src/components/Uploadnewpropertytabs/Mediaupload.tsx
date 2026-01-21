import React from 'react';
import { Image, ChevronDown, Upload, X } from 'lucide-react';

interface MediaUploadsProps {
    formData: any;
    isExpanded: boolean;
    onToggle: () => void;
    onInputChange: (field: string, value: any) => void;
}

const MediaUploads: React.FC<MediaUploadsProps> = ({
    formData,  // ✅ FIXED: Uncommented this line
    isExpanded,
    onToggle,
    onInputChange
}) => {
    const STYLES = {
        section: "mb-5 overflow-hidden",
        sectionHeader: "bg-white flex items-center justify-between text-[#000A35] px-7 py-5 bg-gray-50 cursor-pointer rounded-xl shadow-sm border border-gray-200 transition-colors",
        iconContainer: "w-11 h-11 flex items-center justify-center bg-[#FFF9E6] rounded-xl text-2xl text-[#C69A3A]",
        uploadBox: "flex flex-col items-center justify-center p-8 bg-[#F5F5F5] rounded-xl border-2 border-dashed border-gray-300 hover:border-[#C69A31] transition-colors cursor-pointer"
    };

    // Handle file selection - Convert FileList to File[]
    const handleFileChange = (field: string, files: FileList | null) => {
        if (files && files.length > 0) {
            const fileArray = Array.from(files);
            console.log(`📁 ${field} files selected:`, fileArray.length);
            fileArray.forEach((file, index) => {
                console.log(`  [${index + 1}] ${file.name} (${(file.size / 1024).toFixed(2)} KB)`);
            });
            onInputChange(field, fileArray);
        }
    };

    // Handle removing a file
    const handleRemoveFile = (field: string, indexToRemove: number) => {
        const currentFiles = formData[field] || [];
        const updatedFiles = currentFiles.filter((_: any, index: number) => index !== indexToRemove);
        console.log(`🗑️ Removed file from ${field}, remaining:`, updatedFiles.length);
        onInputChange(field, updatedFiles);
    };

    // Render file list
    const renderFileList = (field: string, files: File[]) => {
        if (!files || files.length === 0) return null;

        return (
            <div className="mt-3 space-y-2">
                {files.map((file, index) => (
                    <div 
                        key={index}
                        className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200"
                    >
                        <div className="flex items-center gap-3 flex-1">
                            <div className="w-8 h-8 bg-[#FFF9E6] rounded flex items-center justify-center">
                                <Image className="text-[#C69A31]" size={16} />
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
                            onClick={() => handleRemoveFile(field, index)}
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
            <div className={STYLES.sectionHeader} onClick={onToggle}>
                <div className="flex items-center gap-4">
                    <div className={STYLES.iconContainer}>
                        <Image />
                    </div>
                    <div>
                        <h3 className="text-base font-bold text-[#000A35]">Media Uploads</h3>
                        <p className="text-xs text-gray-500 mt-0.5">Images, Videos, Documents for the project</p>
                    </div>
                </div>
                <span className={`text-gray-400 text-sm transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
                    <ChevronDown className={`${isExpanded ? 'text-[#C69A31]' : 'text-gray-400'}`} />
                </span>
            </div>

            {isExpanded && (
                <div className="px-7 py-7 bg-white rounded-xl shadow-sm border border-gray-200 mt-5 space-y-6">
                    {/* Property Images */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-3">
                            Property Images <span className="text-red-500">*</span>
                        </label>
                        <div className={STYLES.uploadBox}>
                            <div className="w-12 h-12 bg-[#FFF9E6] rounded-full flex items-center justify-center mb-3">
                                <Image className="text-[#C69A31]" size={24} />
                            </div>
                            <p className="text-sm font-semibold text-gray-900 mb-1">
                                Add Pictures of the project
                            </p>
                            <p className="text-xs text-gray-500 mb-4">
                                Minimum: 5 images • Maximum: 20 images, Recommended ratio: 16:9 or 4:3
                            </p>
                            <input
                                type="file"
                                accept="image/*"
                                multiple
                                onChange={(e) => handleFileChange('images', e.target.files)}
                                className="hidden"
                                id="property-images"
                            />
                            <label 
                                htmlFor="property-images"
                                className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#C69A31] border border-[#C69A31] rounded-lg hover:bg-yellow-50 transition-colors cursor-pointer"
                            >
                                <Upload size={16} />
                                Choose Files
                            </label>
                            {formData.images?.length > 0 && (
                                <p className="text-xs text-green-600 mt-2">
                                    {formData.images.length} image(s) selected
                                </p>
                            )}
                        </div>
                        {renderFileList('images', formData.images || [])}
                    </div>

                    {/* Property Videos */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-3">
                            Property Videos (optional)
                        </label>
                        <div className={STYLES.uploadBox}>
                            <div className="w-12 h-12 bg-[#FFF9E6] rounded-full flex items-center justify-center mb-3">
                                <svg className="text-[#C69A31]" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <p className="text-sm font-semibold text-gray-900 mb-1">
                                Upload property videos
                            </p>
                            <p className="text-xs text-gray-500 mb-4">
                                Max size: 100MB per video
                            </p>
                            <input
                                type="file"
                                accept="video/*"
                                multiple
                                onChange={(e) => handleFileChange('videos', e.target.files)}
                                className="hidden"
                                id="property-videos"
                            />
                            <label 
                                htmlFor="property-videos"
                                className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#C69A31] border border-[#C69A31] rounded-lg hover:bg-yellow-50 transition-colors cursor-pointer"
                            >
                                <Upload size={16} />
                                Choose Files
                            </label>
                            {formData.videos?.length > 0 && (
                                <p className="text-xs text-green-600 mt-2">
                                    {formData.videos.length} video(s) selected
                                </p>
                            )}
                        </div>
                        {renderFileList('videos', formData.videos || [])}
                    </div>

                    {/* Floor Plans */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-3">
                            Floor Plans (if applicable)
                        </label>
                        <div className={STYLES.uploadBox}>
                            <div className="w-12 h-12 bg-[#FFF9E6] rounded-full flex items-center justify-center mb-3">
                                <svg className="text-[#C69A31]" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <p className="text-sm font-semibold text-gray-900 mb-1">
                                PDF upload
                            </p>
                            <p className="text-xs text-gray-500 mb-4">
                                Multiple files allowed
                            </p>
                            <input
                                type="file"
                                accept=".pdf"
                                multiple
                                onChange={(e) => handleFileChange('floorPlans', e.target.files)}
                                className="hidden"
                                id="floor-plans"
                            />
                            <label 
                                htmlFor="floor-plans"
                                className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#C69A31] border border-[#C69A31] rounded-lg hover:bg-yellow-50 transition-colors cursor-pointer"
                            >
                                <Upload size={16} />
                                Choose Files
                            </label>
                            {formData.floorPlans?.length > 0 && (
                                <p className="text-xs text-green-600 mt-2">
                                    {formData.floorPlans.length} file(s) selected
                                </p>
                            )}
                        </div>
                        {renderFileList('floorPlans', formData.floorPlans || [])}
                    </div>

                    {/* Legal Documents */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-3">
                            Legal Documents <span className="text-red-500">*</span>
                        </label>
                        <div className={STYLES.uploadBox}>
                            <div className="w-12 h-12 bg-[#FFF9E6] rounded-full flex items-center justify-center mb-3">
                                <svg className="text-[#C69A31]" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                            <p className="text-sm font-semibold text-gray-900 mb-1">
                                PDF upload
                            </p>
                            <p className="text-xs text-gray-500 mb-4">
                                Types needed: Title Deed, Sale Agreement, RERA Certificate, Encumbrance Certificate, Property Tax Receipts
                            </p>
                            <input
                                type="file"
                                accept=".pdf"
                                multiple
                                onChange={(e) => handleFileChange('legalDocuments', e.target.files)}
                                className="hidden"
                                id="legal-documents"
                            />
                            <label 
                                htmlFor="legal-documents"
                                className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#C69A31] border border-[#C69A31] rounded-lg hover:bg-yellow-50 transition-colors cursor-pointer"
                            >
                                <Upload size={16} />
                                Choose Files
                            </label>
                            {formData.legalDocuments?.length > 0 && (
                                <p className="text-xs text-green-600 mt-2">
                                    {formData.legalDocuments.length} file(s) selected
                                </p>
                            )}
                        </div>
                        {renderFileList('legalDocuments', formData.legalDocuments || [])}
                    </div>

                    {/* UDS Documents */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-3">
                            UDS Documents (if applicable)
                        </label>
                        <div className={STYLES.uploadBox}>
                            <div className="w-12 h-12 bg-[#FFF9E6] rounded-full flex items-center justify-center mb-3">
                                <svg className="text-[#C69A31]" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <p className="text-sm font-semibold text-gray-900 mb-1">
                                PDF upload
                            </p>
                            <p className="text-xs text-gray-500 mb-4">
                                Undivided Share documents
                            </p>
                            <input
                                type="file"
                                accept=".pdf"
                                multiple
                                onChange={(e) => handleFileChange('udsDocuments', e.target.files)}
                                className="hidden"
                                id="uds-documents"
                            />
                            <label 
                                htmlFor="uds-documents"
                                className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#C69A31] border border-[#C69A31] rounded-lg hover:bg-yellow-50 transition-colors cursor-pointer"
                            >
                                <Upload size={16} />
                                Choose Files
                            </label>
                            {formData.udsDocuments?.length > 0 && (
                                <p className="text-xs text-green-600 mt-2">
                                    {formData.udsDocuments.length} file(s) selected
                                </p>
                            )}
                        </div>
                        {renderFileList('udsDocuments', formData.udsDocuments || [])}
                    </div>
                </div>
            )}
        </div>
    );
};

export default MediaUploads;