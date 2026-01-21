import React from 'react';
import { Image, ChevronDown, Upload } from 'lucide-react';

interface MediaUploadsProps {
    formData: any;
    isExpanded: boolean;
    onToggle: () => void;
    onInputChange: (field: string, value: any) => void;
}

const MediaUploads: React.FC<MediaUploadsProps> = ({
    // formData,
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

    const handleFileChange = (field: string, files: FileList | null) => {
        if (files) {
            onInputChange(field, files);
        }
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
                        <p className="text-xs text-gray-500 mt-0.5">Images, Videos for the project</p>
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
                            Property Images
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
                                onChange={(e) => handleFileChange('propertyImages', e.target.files)}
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
                        </div>
                    </div>

                    {/* Property Video */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-3">
                            Property Video (optional)
                        </label>
                        <div className={STYLES.uploadBox}>
                            <div className="w-12 h-12 bg-[#FFF9E6] rounded-full flex items-center justify-center mb-3">
                                <Image className="text-[#C69A31]" size={24} />
                            </div>
                            <p className="text-sm font-semibold text-gray-900 mb-1">
                                Video upload OR YouTube link
                            </p>
                            <p className="text-xs text-gray-500 mb-4">
                                Max size: 100MB
                            </p>
                            <input
                                type="text"
                                placeholder="Paste YouTube URL"
                                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C69A31] focus:border-transparent outline-none"
                                onChange={(e) => onInputChange('propertyVideoUrl', e.target.value)}
                            />
                        </div>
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
                                PDF/Image upload
                            </p>
                            <p className="text-xs text-gray-500 mb-4">
                                Multiple files allowed
                            </p>
                            <input
                                type="file"
                                accept=".pdf,image/*"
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
                        </div>
                    </div>

                    {/* Legal Documents */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-3">
                            Legal Documents <span className="text-red-500">*</span>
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
                                Types needed based on Land Status - Title Deed, Sale Agreement (if resale), RERA Certificate, Encumbrance Certificate, Property Tax Receipts (last 3 years)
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
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MediaUploads;