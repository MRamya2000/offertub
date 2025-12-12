import React from 'react';
import {FileText, Building2, TrendingUp} from 'lucide-react';

interface Step4Props {
    formData: any;
    onInputChange: (field: any, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const Step4_PhaseWiseInvestmentCapacity: React.FC<Step4Props> = ({ formData, onInputChange, onNext, onPrevious }) => {
    return (
        <div className="max-w-5xl mx-auto">
            <div className="">
                <h2 className="text-3xl font-bold text-[#000A35] mb-2">Phase-wise Investment Capacity</h2>
                <p className="text-sm text-gray-500 mb-8">Indicate your capacity for different project phases</p>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8">
                    <p className="text-sm text-yellow-800">
                        Real estate projects require funding at different stages. Indicate your capacity for each phase.
                    </p>
                </div>

                <div className="space-y-6">
                    <div className="p-6 bg-[#F5F5F5] rounded-lg bg-white  rounded-[16px] border border-[#E5E5E5] p-8 mb-8">
                        <div className="flex items-start gap-3 mb-4 ">
                            <span className="text-xl bg-[#FFF9E6] p-2"><FileText className='w-4 h-4' color="#C69A31"/></span>
                            <div className="flex-1">
                                <h3 className="text-base font-semibold text-[#000A35] mb-1">Approvals Phase Capacity</h3>
                                <p className="text-sm text-gray-500">Land acquisition, regulatory approvals, initial permissions</p>
                                <p className="text-xs text-gray-500 mt-1">⏱ Typical timeline: 6-18 months</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 ">
                            <div >
                                <label className="block text-sm font-medium text-[#000A35] mb-2">Maximum Capacity (₹)</label>
                                <input
                                    type="text"
                                    placeholder="Amount in rupees"
                                    value={formData.approvalCapacity}
                                    onChange={(e) => onInputChange('approvalCapacity', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">% of Total Project Cost</label>
                                <input
                                    type="text"
                                    placeholder="e.g., 25%"
                                    value={formData.approvalPercent}
                                    onChange={(e) => onInputChange('approvalPercent', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="p-6 bg-[#F5F5F5] rounded-lg bg-white  rounded-[16px] border border-[#E5E5E5] p-8 mb-8">
                        <div className="flex items-start gap-3 mb-4">
                            <span className="text-xl bg-[#FFF9E6] p-2"><Building2 className='w-4 h-4' color="#C69A31"/></span>
                            <div className="flex-1">
                                <h3 className="text-base font-semibold text-[#000A35] mb-1">Construction Phase Capacity</h3>
                                <p className="text-sm text-gray-500">Main construction, material procurement, labor costs</p>
                                <p className="text-xs text-gray-500 mt-1">⏱ Typical timeline: 24-48 months</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">Maximum Capacity (₹)</label>
                                <input
                                    type="text"
                                    placeholder="Amount in rupees"
                                    value={formData.constructionCapacity}
                                    onChange={(e) => onInputChange('constructionCapacity', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">% of Total Project Cost</label>
                                <input
                                    type="text"
                                    placeholder="e.g., 60%"
                                    value={formData.constructionPercent}
                                    onChange={(e) => onInputChange('constructionPercent', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg"
                                />
                            </div>
                        </div>
                        <div className="mt-4">
                            <label className="flex items-center gap-2">
                                <input type="checkbox" className="w-4 h-4 text-[#D4A953] border-gray-300 rounded" />
                                <span className="text-sm text-[#000A35]">Can deploy in tranches/stages</span>
                            </label>
                        </div>
                    </div>

                    <div className="p-6 bg-[#F5F5F5] rounded-lg bg-white  rounded-[16px] border border-[#E5E5E5] p-8 mb-8">
                        <div className="flex items-start gap-3 mb-4">
                            <span className="text-xl bg-[#FFF9E6] p-2"><TrendingUp className='w-4 h-4' color="#C69A31"/></span>
                            <div className="flex-1">
                                <h3 className="text-base font-semibold text-[#000A35] mb-1">Marketing/Working Capital Phase</h3>
                                <p className="text-sm text-gray-500">Sales & marketing, including working, operational expenses</p>
                                <p className="text-xs text-gray-500 mt-1">⏱ Typical timeline: 12-36 months</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">Maximum Capacity (₹)</label>
                                <input
                                    type="text"
                                    placeholder="Amount in rupees"
                                    value={formData.marketingCapacity}
                                    onChange={(e) => onInputChange('marketingCapacity', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">% of Total Project Cost</label>
                                <input
                                    type="text"
                                    placeholder="e.g., 15%"
                                    value={formData.marketingPercent}
                                    onChange={(e) => onInputChange('marketingPercent', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between mt-8 pt-6 border-t">
                    <button onClick={onPrevious} className="px-6 py-2.5 text-sm font-medium text-[#000A35] bg-white rounded-lg">← Previous</button>
                    <span className="text-sm text-gray-400">Last saved: Just now</span>
                    <button onClick={onNext} className="px-8 py-2.5 text-sm font-semibold text-white bg-[#D4A953] rounded-lg">Save & Continue</button>
                </div>
            </div>
        </div>
    );
};

export default Step4_PhaseWiseInvestmentCapacity;