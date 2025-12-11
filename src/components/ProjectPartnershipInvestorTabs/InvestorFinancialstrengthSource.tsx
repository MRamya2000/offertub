import React from 'react';
import { FileText } from 'lucide-react';

interface Step5Props {
    formData: any;
    onInputChange: (field: any, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const Step5_FinancialStrengthSources: React.FC<Step5Props> = ({ formData, onInputChange, onNext, onPrevious }) => {
    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onInputChange('netWorthCertificate', e.target.files[0]);
        }
    };

    const calculateTotal = () => {
        const business = parseFloat(formData.businessIncome) || 0;
        const salary = parseFloat(formData.salaryIncome) || 0;
        const realEstate = parseFloat(formData.realEstateHoldings) || 0;
        const equity = parseFloat(formData.equityStockMarket) || 0;
        const inheritance = parseFloat(formData.inheritanceWealth) || 0;
        const other = parseFloat(formData.otherSources) || 0;
        return business + salary + realEstate + equity + inheritance + other;
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className="">
                <h2 className="text-3xl font-bold text-[#000A35] mb-2">Financial Strength & Sources</h2>
                <p className="text-sm text-gray-500 mb-8">Verify your financial capacity</p>

                {/* Net Worth Declaration */}
                <div className="mb-8 p-6 bg-white border border-gray-200 rounded-lg">
                    <h3 className="text-base font-semibold text-[#000A35] mb-6">Net Worth Declaration</h3>
                    
                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-[#000A35] mb-2">
                                Declared Net Worth <span className="text-[#000A35]">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="e.g., 100,00,00,000"
                                value={formData.declaredNetWorth}
                                onChange={(e) => onInputChange('declaredNetWorth', e.target.value)}
                                className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#000A35] mb-2">
                                Verification Method <span className="text-[#000A35]">*</span>
                            </label>
                            <select
                                value={formData.verificationMethod}
                                onChange={(e) => onInputChange('verificationMethod', e.target.value)}
                                className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953] text-[#000A35]"
                            >
                                <option value="">Select verification method</option>
                                <option value="ca-certificate">CA Certificate</option>
                                <option value="bank-statement">Bank Statement</option>
                                <option value="itr">ITR Documents</option>
                                <option value="asset-valuation">Asset Valuation Report</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#000A35] mb-2">
                                Upload CA Net Worth Certificate (PDF, Max 10MB) <span className="text-[#000A35]">*</span>
                            </label>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#D4A953] transition-colors cursor-pointer bg-[#F5F5F5]">
                                <input
                                    type="file"
                                    id="networth-upload"
                                    className="hidden"
                                    accept=".pdf"
                                    onChange={handleFileUpload}
                                />
                                <label htmlFor="networth-upload" className="cursor-pointer flex flex-col items-center gap-1">
                                    <div className='bg-white w-10 h-10 p-2 rounded-md'><FileText className="w-6 h-6 mx-auto mb-3 text-[#D4A953]" /></div>
                                    <p className="text-sm font-medium text-[#000A35] mb-1">Click to upload or drag and drop</p>
                                    <p className="text-xs text-gray-500">PDF files only, maximum 10MB</p>
                                </label>
                                {formData.netWorthCertificate && (
                                    <p className="text-xs text-green-600 mt-2">✓ {formData.netWorthCertificate.name}</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Income/Turnover Profile */}
                <div className="mb-8 p-6 border border-gray-200 rounded-lg bg-white">
                    <h3 className="text-base font-semibold text-[#000A35] mb-6">Income/Turnover Profile</h3>
                    
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-[#000A35] mb-3">
                            Annual Income Bracket <span className="text-[#000A35]">*</span>
                        </label>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { value: '1-5cr', label: '₹1-5 Crore' },
                                { value: '5-10cr', label: '₹5-10 Crore' },
                                { value: '10-25cr', label: '₹10-25 Crore' },
                                { value: '25-50cr', label: '₹25-50 Crore' },
                                { value: '50+cr', label: '₹50+ Crore' }
                            ].map(bracket => (
                                <div
                                    key={bracket.value}
                                    onClick={() => onInputChange('annualIncomeBracket', bracket.value)}
                                    className={`p-4 rounded-lg border-2 cursor-pointer text-center transition-all ${
                                        formData.annualIncomeBracket === bracket.value
                                            ? 'bg-[#FFF9E6] border-[#D4A953]'
                                            : 'bg-white border-gray-200 hover:border-gray-300'
                                    }`}
                                >
                                    <p className="text-sm font-medium text-[#000A35]">{bracket.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Source of Funds */}
                <div className="mb-8 p-6 border border-gray-200 rounded-lg bg-white">
                    <h3 className="text-base font-semibold text-[#000A35] mb-2">Source of Funds</h3>
                    <p className="text-xs text-gray-500 mb-6">Please indicate the percentage breakdown of your fund sources (must total 100%)</p>
                    
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">Business Income</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="number"
                                        placeholder="0"
                                        value={formData.businessIncome}
                                        onChange={(e) => onInputChange('businessIncome', e.target.value)}
                                        className="flex-1 px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                    />
                                    <span className="text-sm text-gray-500">%</span>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">Salary/Professional Income</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="number"
                                        placeholder="0"
                                        value={formData.salaryIncome}
                                        onChange={(e) => onInputChange('salaryIncome', e.target.value)}
                                        className="flex-1 px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                    />
                                    <span className="text-sm text-gray-500">%</span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">Real Estate Holdings</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="number"
                                        placeholder="0"
                                        value={formData.realEstateHoldings}
                                        onChange={(e) => onInputChange('realEstateHoldings', e.target.value)}
                                        className="flex-1 px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                    />
                                    <span className="text-sm text-gray-500">%</span>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">Equity/Stock Market</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="number"
                                        placeholder="0"
                                        value={formData.equityStockMarket}
                                        onChange={(e) => onInputChange('equityStockMarket', e.target.value)}
                                        className="flex-1 px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                    />
                                    <span className="text-sm text-gray-500">%</span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">Inheritance/Family Wealth</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="number"
                                        placeholder="0"
                                        value={formData.inheritanceWealth}
                                        onChange={(e) => onInputChange('inheritanceWealth', e.target.value)}
                                        className="flex-1 px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                    />
                                    <span className="text-sm text-gray-500">%</span>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">Other</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="number"
                                        placeholder="0"
                                        value={formData.otherSources}
                                        onChange={(e) => onInputChange('otherSources', e.target.value)}
                                        className="flex-1 px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                    />
                                    <span className="text-sm text-gray-500">%</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between p-2 bg-[#F5F5F5] rounded-lg">
                            <div>
                            <span className="text-sm font-semibold text-[#000A35]">Total:</span>
                            <p className="text-xs text-gray-500">Must equal 100%</p>
                            </div>
                            <div>
                            <span className={`text-base font-bold ${calculateTotal() === 100 ? 'text-green-600' : 'text-[#C69A31]'}`}>
                                {calculateTotal()}%
                            </span>
                            </div>
                        </div>
                        
                    </div>
                </div>

                {/* Bankable Limit */}
                <div className="mb-8 p-6 border border-gray-200 rounded-lg bg-white">
                    <h3 className="text-base font-semibold text-[#000A35] mb-6">Bankable Limit (Optional)</h3>
                    
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-[#000A35] mb-2">Credit Facilities Available</label>
                            <input
                                type="text"
                                placeholder="Total credit limit"
                                value={formData.creditFacilities}
                                onChange={(e) => onInputChange('creditFacilities', e.target.value)}
                                className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-[#000A35] mb-2">Sanctioned but Undrawn Limits</label>
                            <input
                                type="text"
                                placeholder="Available credit"
                                value={formData.undrawnLimits}
                                onChange={(e) => onInputChange('undrawnLimits', e.target.value)}
                                className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                            />
                        </div>
                    </div>
                </div>

                {/* Existing Obligations */}
                <div className="mb-8 p-6 border border-gray-200 rounded-lg bg-white">
                    <h3 className="text-base font-semibold text-[#000A35] mb-6">Existing Obligations</h3>
                    
                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">Summary of Current Commitments</label>
                        <textarea
                            placeholder="e.g., 3 ongoing projects totaling ₹15 Cr; 2 REIT investments"
                            value={formData.existingObligations}
                            onChange={(e) => onInputChange('existingObligations', e.target.value)}
                            rows={4}
                            maxLength={500}
                            className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953] resize-none"
                        />
                        <p className="text-xs text-gray-500 mt-1">0 / 500 characters</p>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t">
                    <button
                        onClick={onPrevious}
                        className="px-6 py-2.5 text-sm font-medium text-[#000A35] hover:text-[#000A35] bg-white rounded-lg"
                    >
                        ← Previous
                    </button>
                    <span className="text-sm text-gray-400">Last saved: Just now</span>
                    <button
                        onClick={onNext}
                        className="px-8 py-2.5 text-sm font-semibold text-white bg-[#D4A953] rounded-lg hover:bg-[#C69A31]"
                    >
                        Save & Continue
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Step5_FinancialStrengthSources;