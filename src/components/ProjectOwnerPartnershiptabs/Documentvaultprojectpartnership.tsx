import React, { useState } from 'react';
import { Upload } from 'lucide-react';

interface DocumentItem {
    name: string;
    required: boolean;
    file: File | null;
    maxSize: string;
}

interface Step13Props {
    formData: {
        documents: {
            [key: string]: File | null;
        };
    };
    onInputChange: (field: string, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const STEP13_DocumentVault: React.FC<Step13Props> = ({
    formData,
    onInputChange,
    onNext,
    onPrevious,
}) => {
    const [uploadedDocs, setUploadedDocs] = useState<{ [key: string]: File | null }>({});

    const documentCategories = [
        {
            title: 'Entity Documents',
            icon: '📋',
            documents: [
                { key: 'certificateOfIncorporation', name: 'Certificate of Incorporation', required: true },
                { key: 'gstRegistration', name: 'GST Registration Certificate', required: false },
                { key: 'moaAoa', name: 'MOA & AOA', required: false },
                { key: 'boardResolution', name: 'Board Resolution', required: true },
            ]
        },
        {
            title: 'Land & Title Documents',
            icon: '🗺️',
            documents: [
                { key: 'saleDeed', name: 'Sale Deed / Mother Deed', required: true },
                { key: 'encumbranceCertificate', name: 'Encumbrance Certificate', required: true },
                { key: 'linkDocuments', name: 'Link Documents', required: true },
                { key: 'pattadarPassbook', name: 'Pattadar Passbook/Khata', required: true },
                { key: 'fmbSketch', name: 'FMB Sketch/Survey Map', required: true },
                { key: 'titleSearchReport', name: 'Title Search Report', required: false },
                { key: 'legalOpinion', name: 'Legal Opinion on Title', required: false },
            ]
        },
        {
            title: 'Approval & NOC Documents',
            icon: '✅',
            documents: [
                { key: 'reraRegistration', name: 'RERA Registration Certificate', required: true },
                { key: 'buildingPlanApproval', name: 'Building Plan Approval', required: true },
                { key: 'landUseConversion', name: 'Land Use Conversion Certificate', required: false },
                { key: 'fireNoc', name: 'Fire NOC', required: false },
                { key: 'waterSewageNoc', name: 'Water & Sewage NOC', required: false },
                { key: 'environmentClearance', name: 'Environment Clearance', required: false },
            ]
        },
        {
            title: 'Financial Documents',
            icon: '💰',
            documents: [
                { key: 'financialStatements', name: 'Last 3 Years Financial Statements', required: true },
                { key: 'bankStatements', name: 'Bank Statements (6 months)', required: true },
                { key: 'incomeTaxReturns', name: 'Income Tax Returns (3 years)', required: true },
                { key: 'detailedProjectReport', name: 'Detailed Project Report (DPR)', required: true },
                { key: 'projectCostSheet', name: 'Project Cost Sheet', required: true },
                { key: 'propertyValuation', name: 'Property Valuation Report', required: false },
            ]
        }
    ];

    const handleFileUpload = (key: string, file: File | null) => {
        setUploadedDocs(prev => ({ ...prev, [key]: file }));
        
        const updatedDocuments = { ...formData.documents, [key]: file };
        onInputChange('documents', updatedDocuments);
    };

    const calculateProgress = () => {
        const totalDocs = documentCategories.reduce((sum, cat) => sum + cat.documents.length, 0);
        const uploadedCount = Object.values(uploadedDocs).filter(doc => doc !== null).length;
        return `${uploadedCount}/${totalDocs}`;
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-xl font-bold text-gray-900">Document Vault</h2>
                <p className="text-sm text-gray-500 mt-1">
                    Upload all required documents - investors review these carefully
                </p>
            </div>

            {/* Progress Banner */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-900">Document Upload Progress</span>
                    <span className="text-sm font-bold text-[#C69A31]">{calculateProgress()} uploaded</span>
                </div>
            </div>

            {/* Document Categories */}
            {documentCategories.map((category) => (
                <div key={category.title} className="border border-gray-200 rounded-lg p-6">
                    <h3 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <span>{category.icon}</span>
                        {category.title}
                    </h3>

                    <div className="space-y-3">
                        {category.documents.map((doc) => {
                            const uploadedFile = uploadedDocs[doc.key];
                            
                            return (
                                <div key={doc.key} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                                    <div className="flex items-center gap-3">
                                        <span className="text-gray-400">📄</span>
                                        <div>
                                            <div className="text-sm font-medium text-gray-900">
                                                {doc.name} {doc.required && <span className="text-red-500">*</span>}
                                            </div>
                                            <div className="text-xs text-gray-500">PDF, Max 20MB</div>
                                            {uploadedFile && (
                                                <div className="text-xs text-green-600 mt-1">
                                                    ✓ {uploadedFile.name}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <label className="cursor-pointer">
                                        <input
                                            type="file"
                                            accept=".pdf"
                                            onChange={(e) => {
                                                const file = e.target.files?.[0] || null;
                                                handleFileUpload(doc.key, file);
                                            }}
                                            className="hidden"
                                        />
                                        <div className="px-4 py-2 bg-[#C69A31] text-white text-sm font-medium rounded-lg hover:bg-[#B8922E] transition flex items-center gap-2">
                                            <Upload width={16} height={16} />
                                            {uploadedFile ? 'Change' : 'Upload'}
                                        </div>
                                    </label>
                                </div>
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default STEP13_DocumentVault;