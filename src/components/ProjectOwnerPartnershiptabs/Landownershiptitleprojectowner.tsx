import React from 'react';
import { Upload } from 'lucide-react';

interface Step3Props {
    formData: {
        ownershipStructure: string;
        titleClearanceStatus: string[];
        saleDeedRelinquishmentDeed: File | null;
        encumbranceCertificate: File | null;
        linkDocuments: File | null;
        pattadarPassbook: File | null;
        fmb: File | null;
        titleSearchReport: File | null;
        legalOpinion: File | null;
    };
    onInputChange: (field: string, value: any) => void;
    onFileUpload: (field: string, file: File | null) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const STEP3_LandOwnership: React.FC<Step3Props> = ({
    formData,
    onInputChange,
    onFileUpload,
    onNext,
    onPrevious,
}) => {
    const ownershipTypes = [
        { 
            value: 'outright', 
            label: 'Outright Ownership', 
            tag: 'Most Preferred',
            tagColor: 'text-green-600',
            description: 'Full ownership with clear title',
            highlight: true
        },
        { 
            value: 'joint', 
            label: 'Joint Development (JD)', 
            description: 'Agreement with landowner'
        },
        { 
            value: 'leasehold', 
            label: 'Leasehold', 
            description: 'Long-term lease/rental' 
        },
        { 
            value: 'poa', 
            label: 'Power of Attorney', 
            description: 'Granted with Irrevoc. Only with documentation'
        },
    ];

    const titleClearanceOptions = [
        { value: 'clear-marketable', label: 'Clear & Marketable Title' },
        { value: 'minor-encumbrances', label: 'Title with Minor Encumbrances' },
        { value: 'under-clearance', label: 'Title under Clearance Process' },
    ];

    const documents = [
        { field: 'saleDeedRelinquishmentDeed', label: 'Sale/Deed/Relinquishment Deed', size: 'PDF, Max 10MB' },
        { field: 'encumbranceCertificate', label: 'Encumbrance Certificate (EC)', size: 'PDF, Max 10MB' },
        { field: 'linkDocuments', label: 'Link Documents *', size: 'PDF, Max 10MB' },
        { field: 'pattadarPassbook', label: 'Pattadar Passbook/Adda', size: 'PDF, Max 10MB' },
        { field: 'fmb', label: 'FMB Sketch/Survey Map *', size: 'PDF, Max 10MB' },
        { field: 'titleSearchReport', label: 'Title Search Report', size: 'PDF, Max 10MB' },
        { field: 'legalOpinion', label: 'Legal Opinion', size: 'PDF, Max 10MB' },
    ];

    const handleFileChange = (field: string, e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        onFileUpload(field, file);
    };

    const toggleTitleClearance = (value: string) => {
        const currentArray = formData.titleClearanceStatus || [];
        if (currentArray.includes(value)) {
            onInputChange('titleClearanceStatus', currentArray.filter(item => item !== value));
        } else {
            onInputChange('titleClearanceStatus', [...currentArray, value]);
        }
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-xl font-bold text-gray-900">Land Ownership & Title</h2>
                <p className="text-sm text-gray-500 mt-1">Clear land title is crucial for investor confidence</p>
            </div>

            {/* Warning Banner */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start gap-3">
                <span className="text-yellow-600 text-xl">⚠️</span>
                <div>
                    <p className="text-sm font-medium text-yellow-800">Document with Shield</p>
                    <p className="text-xs text-yellow-700 mt-1">
                        Clean and title is crucial for required confidence. Please provide accurate information.
                    </p>
                </div>
            </div>

            {/* Ownership Structure */}
            <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-4">Ownership Structure</h3>
                
                <div className="grid grid-cols-2 gap-4">
                    {ownershipTypes.map((option) => (
                        <div
                            key={option.value}
                            onClick={() => onInputChange('ownershipStructure', option.value)}
                            className={`relative p-4 border-2 rounded-lg cursor-pointer transition ${
                                formData.ownershipStructure === option.value
                                    ? 'border-[#C69A31] bg-[#FFF9E6]'
                                    : 'border-gray-200 hover:border-gray-300'
                            } ${option.highlight ? 'bg-yellow-50' : ''}`}
                        >
                            {option.tag && (
                                <span className={`absolute top-2 right-2 text-xs font-medium ${option.tagColor}`}>
                                    {option.tag}
                                </span>
                            )}
                            <div className="text-sm font-semibold text-gray-900 mb-1">{option.label}</div>
                            <div className="text-xs text-gray-500">{option.description}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Title Clearance Status */}
            <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-4">Title Clearance Status</h3>
                
                <div className="space-y-3">
                    {titleClearanceOptions.map((option) => (
                        <label
                            key={option.value}
                            className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
                        >
                            <input
                                type="checkbox"
                                checked={(formData.titleClearanceStatus || []).includes(option.value)}
                                onChange={() => toggleTitleClearance(option.value)}
                                className="w-4 h-4 text-[#C69A31] border-gray-300 rounded focus:ring-[#C69A31]"
                            />
                            <span className="text-sm text-gray-900">{option.label}</span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Key Land Documents */}
            <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-4">Key Land Documents</h3>
                
                <div className="space-y-4">
                    {documents.map((doc) => {
                        const file = formData[doc.field as keyof typeof formData] as File | null;
                        
                        return (
                            <div key={doc.field} className="border border-gray-200 rounded-lg p-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="text-gray-400">
                                            📄
                                        </div>
                                        <div>
                                            <div className="text-sm font-medium text-gray-900">{doc.label}</div>
                                            <div className="text-xs text-gray-500">{doc.size}</div>
                                        </div>
                                    </div>
                                    
                                    <label className="cursor-pointer">
                                        <input
                                            type="file"
                                            accept=".pdf"
                                            onChange={(e) => handleFileChange(doc.field, e)}
                                            className="hidden"
                                        />
                                        <div className="px-4 py-2 bg-[#C69A31] text-white text-sm font-medium rounded-lg hover:bg-[#B8922E] transition flex items-center gap-2">
                                            <Upload width={16} height={16} />
                                            {file ? 'Change' : 'Upload'}
                                        </div>
                                    </label>
                                </div>
                                
                                {file && (
                                    <div className="mt-3 text-xs text-green-600 flex items-center gap-1">
                                        <span>✓</span>
                                        <span>{file.name}</span>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default STEP3_LandOwnership;