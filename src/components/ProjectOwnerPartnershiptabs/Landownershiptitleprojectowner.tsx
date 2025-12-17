import React from 'react';
import { Upload, FileText , Shield } from 'lucide-react';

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
    // onNext,
    // onPrevious,
}) => {
    const ownershipTypes = [
        {
            value: 'outright',
            label: 'Outright Ownership',
            tag: 'Most Preferred',
            tagColor: 'text-green-600',
            description: 'Full ownership with clear title',
            description2: 'Most Preferred',
            highlight: true
        },
        {
            value: 'joint',
            label: 'Joint Development (JD)',
            description: 'Agreement with landowner',
            description2: 'JD Agreement Required',
        },
        {
            value: 'leasehold',
            label: 'Leasehold',
            description: 'Long-term lease/rental',
            description2: 'Lease Period Required',
        },
        {
            value: 'poa',
            label: 'Power of Attorney',
            description: 'Granted with Irrevoc. Only with documentation',
            description2: 'GPA/SPA Documentation',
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
            {/* Warning Banner */}
            <div className="bg-[#FFF9E6] border border-[#E8C46866] rounded-lg p-4 flex items-start gap-3">
                <Shield className="text-yellow-600 w-5 h-5 mt-1" />
                <div>
                    <p className="text-sm font-medium text-[#000A35]">Document with Shield</p>
                    <p className="text-xs text-[#000A35] mt-1">
                        Clean and title is crucial for required confidence. Please provide accurate information.
                    </p>
                </div>
            </div>

            {/* Ownership Structure */}
            <div className="border border-[#E5E5E5] rounded-lg p-6 bg-white">
                <h3 className="text-base font-semibold text-[#000A35] mb-4">Ownership Structure</h3>

                <div className="grid grid-cols-2 gap-4">
                    {ownershipTypes.map((option) => (
                        <div
                            key={option.value}
                            onClick={() => onInputChange('ownershipStructure', option.value)}
                            className={`relative p-4 border-2 rounded-lg cursor-pointer transition ${formData.ownershipStructure === option.value
                                    ? 'border-[#C69A31] bg-[#FFF9E6]'
                                    : 'border-[#E5E5E5] hover:border-gray-300'
                                } ${option.highlight ? 'bg-[#FFF9E6] ' : ''}`}
                        >
                            {option.tag && (
                                <span className={`absolute top-2 right-2 text-xs font-medium ${option.tagColor}`}>
                                    {option.tag}
                                </span>
                            )}
                            <div className="text-sm font-semibold text-[#000A35] mb-1">{option.label}</div>
                            <div className="text-xs text-gray-500 mb-1">{option.description}</div>
                            <div className="text-[10.33px] text-[#C69A31]">{option.description2}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Title Clearance Status */}
            <div className="border border-[#E5E5E5] rounded-lg p-6 bg-white">
                <h3 className="text-base font-semibold text-[#000A35] mb-4">Title Clearance Status</h3>

                <label className="block text-sm font-medium text-[#000A35] mb-3">
                    Title Clearance Status (Multi-select)
                </label>

                <div className="grid grid-cols-2 gap-3">
                    {titleClearanceOptions.map((option) => {
                        const isSelected = (formData.titleClearanceStatus || []).includes(option.value);

                        return (
                            <label
                                key={option.value}
                                className="flex items-center gap-3 p-3 bg-[#F5F5F5] rounded-lg border border-[#E5E5E5] cursor-pointer hover:bg-gray-100 transition-colors"
                            >
                                {/* Custom Checkbox */}
                                <div
                                    onClick={() => toggleTitleClearance(option.value)}
                                    className={`w-5 h-5 flex items-center justify-center border rounded 
                        ${isSelected
                                            ? 'bg-[#5E5E5E] border-[#5E5E5E]'
                                            : 'bg-white border-gray-300'
                                        }`}
                                ></div>

                                <span className="text-sm text-[#000A35]">{option.label}</span>
                            </label>
                        );
                    })}
                </div>

            </div>

            {/* Key Land Documents */}
            <div className="border border-[#E5E5E5] rounded-lg p-6 bg-white">
                <h3 className="text-base font-semibold text-[#000A35] mb-4">Key Land Documents</h3>

                <div className="space-y-4">
                    {documents.map((doc) => {
                        const file = formData[doc.field as keyof typeof formData] as File | null;

                        return (
                            <div key={doc.field} className="border border-[#E5E5E5] rounded-lg p-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        {/* <div className="text-gray-400">
                                            📄
                                        </div> */}
                                        <FileText className="text-[#656565] w-5 h-5" />  
                                        <div>
                                            <div className="text-sm font-medium text-[#000A35]">{doc.label}</div>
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