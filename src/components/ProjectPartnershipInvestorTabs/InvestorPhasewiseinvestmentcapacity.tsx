import React, { useState, useEffect, useRef } from 'react';
import { FileText, Building2, TrendingUp } from 'lucide-react';

interface Step4Props {
    formData: any;
    onInputChange: (field: any, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const Step4_PhaseWiseInvestmentCapacity: React.FC<Step4Props> = ({
    formData,
    onInputChange,
    onNext,
    onPrevious
}) => {
    const [loading, setLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [dataExists, setDataExists] = useState(false);
    const hasLoadedRef = useRef(false);

    /* ------------------ Helpers ------------------ */
    const parseAmount = (amount: string): number =>
        parseInt(amount.replace(/,/g, '')) || 0;

    const formatAmount = (amount: number): string =>
        amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

    const hasRealCapacityData = (data: any): boolean =>
        typeof data?.approvals_max_capacity_amount === 'number' ||
        typeof data?.construction_max_capacity_amount === 'number' ||
        typeof data?.marketing_max_capacity_amount === 'number';

    /* ------------------ Fetch Existing Data ------------------ */
    useEffect(() => {
        if (hasLoadedRef.current) return;

        const fetchExistingData = async () => {
            try {
                setFetchLoading(true);
                const accessToken = localStorage.getItem('access_token');
                if (!accessToken) return;

                const response = await fetch(
                    'http://offertub-backend.caterhealth.in/api/phase-investment-capacity/get/',
                    {
                        headers: {
                            Authorization: `Bearer ${accessToken}`,
                            'Content-Type': 'application/json'
                        }
                    }
                );

                console.log('GET status:', response.status);

                if (response.status === 404) {
                    console.log('ℹ️ No existing data — CREATE mode');
                    setDataExists(false);
                    return;
                }

                if (!response.ok) throw new Error('Failed to fetch');

                const data = await response.json();
                console.log('Fetched data:', data);

                if (hasRealCapacityData(data)) {
                    console.log('✅ Existing data found — UPDATE mode');
                    setDataExists(true);

                    onInputChange('approvalCapacity', formatAmount(data.approvals_max_capacity_amount || 0));
                    onInputChange('approvalPercent', String(data.approvals_percentage_of_project_cost || ''));
                    onInputChange('constructionCapacity', formatAmount(data.construction_max_capacity_amount || 0));
                    onInputChange('constructionPercent', String(data.construction_percentage_of_project_cost || ''));
                    onInputChange('constructionTranches', !!data.construction_can_deploy_in_tranches);
                    onInputChange('marketingCapacity', formatAmount(data.marketing_max_capacity_amount || 0));
                    onInputChange('marketingPercent', String(data.marketing_percentage_of_project_cost || ''));
                } else {
                    setDataExists(false);
                }
            } catch (err) {
                console.error(err);
                setDataExists(false);
            } finally {
                setFetchLoading(false);
                hasLoadedRef.current = true;
            }
        };

        fetchExistingData();
    }, []);

    /* ------------------ Save Handler ------------------ */
    const handleSaveAndContinue = async () => {
    try {
        setLoading(true);
        setError(null);

        const accessToken = localStorage.getItem('access_token');
        if (!accessToken) {
            setError('Authentication failed. Please login again.');
            return;
        }

        const payload = {
            approvals_max_capacity_amount: parseAmount(formData.approvalCapacity),
            approvals_percentage_of_project_cost: Number(formData.approvalPercent),
            construction_max_capacity_amount: parseAmount(formData.constructionCapacity),
            construction_percentage_of_project_cost: Number(formData.constructionPercent),
            construction_can_deploy_in_tranches: !!formData.constructionTranches,
            marketing_max_capacity_amount: parseAmount(formData.marketingCapacity),
            marketing_percentage_of_project_cost: Number(formData.marketingPercent),
        };

        const url = dataExists
            ? 'http://offertub-backend.caterhealth.in/api/phase-investment-capacity/update/'
            : 'http://offertub-backend.caterhealth.in/api/phase-investment-capacity/create/';

        const method = dataExists ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method,
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });

        const contentType = response.headers.get('content-type');
        let responseData: any = null;

        if (contentType && contentType.includes('application/json')) {
            responseData = await response.json();
        } else {
            const html = await response.text();
            console.error('❌ Backend HTML error:', html);
            throw new Error('Server error occurred while saving data.');
        }

        if (!response.ok) {
            throw new Error(
                responseData?.message ||
                responseData?.detail ||
                'Failed to save phase-wise investment capacity'
            );
        }

        console.log('✅ Success:', responseData);
        setDataExists(true);
        onNext();

    } catch (err: any) {
        console.error('❌ Save failed:', err);
        setError(err.message || 'Unexpected error occurred');
    } finally {
        setLoading(false);
    }
};


    /* ------------------ UI ------------------ */
    if (fetchLoading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin h-10 w-10 border-b-2 border-[#D4A953]" />
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold mb-2">Phase-wise Investment Capacity</h2>

            {error && (
                <div className="bg-red-50 border border-red-200 p-3 rounded mb-4 text-red-600">
                    {error}
                </div>
            )}

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8">
                    <p className="text-sm text-yellow-800">
                        Real estate projects require funding at different stages. Indicate your capacity for each phase.
                    </p>
                </div>

                <div className="space-y-6">
                    {/* Approvals Phase */}
                    <div className="p-6 bg-[#F5F5F5] rounded-lg bg-white rounded-[16px] border border-[#E5E5E5] p-8 mb-8">
                        <div className="flex items-start gap-3 mb-4">
                            <span className="text-xl bg-[#FFF9E6] p-2"><FileText className='w-4 h-4' color="#C69A31" /></span>
                            <div className="flex-1">
                                <h3 className="text-base font-semibold text-[#000A35] mb-1">Approvals Phase Capacity</h3>
                                <p className="text-sm text-gray-500">Land acquisition, regulatory approvals, initial permissions</p>
                                <p className="text-xs text-gray-500 mt-1">⏱ Typical timeline: 6-18 months</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">
                                    Maximum Capacity (₹) <span className="text-[#000A35]">*</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Amount in rupees"
                                    value={formData.approvalCapacity}
                                    onChange={(e) => onInputChange('approvalCapacity', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">
                                    % of Total Project Cost <span className="text-[#000A35]">*</span>
                                </label>
                                <input
                                    type="number"
                                    placeholder="e.g., 25"
                                    value={formData.approvalPercent}
                                    onChange={(e) => onInputChange('approvalPercent', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Construction Phase */}
                    <div className="p-6 bg-[#F5F5F5] rounded-lg bg-white rounded-[16px] border border-[#E5E5E5] p-8 mb-8">
                        <div className="flex items-start gap-3 mb-4">
                            <span className="text-xl bg-[#FFF9E6] p-2"><Building2 className='w-4 h-4' color="#C69A31" /></span>
                            <div className="flex-1">
                                <h3 className="text-base font-semibold text-[#000A35] mb-1">Construction Phase Capacity</h3>
                                <p className="text-sm text-gray-500">Main construction, material procurement, labor costs</p>
                                <p className="text-xs text-gray-500 mt-1">⏱ Typical timeline: 24-48 months</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">
                                    Maximum Capacity (₹) <span className="text-[#000A35]">*</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Amount in rupees"
                                    value={formData.constructionCapacity}
                                    onChange={(e) => onInputChange('constructionCapacity', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">
                                    % of Total Project Cost <span className="text-[#000A35]">*</span>
                                </label>
                                <input
                                    type="number"
                                    placeholder="e.g., 60"
                                    value={formData.constructionPercent}
                                    onChange={(e) => onInputChange('constructionPercent', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                />
                            </div>
                        </div>
                        <div className="mt-4">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={formData.constructionTranches || false}
                                    onChange={(e) => onInputChange('constructionTranches', e.target.checked)}
                                    className="w-4 h-4 text-[#D4A953] border-gray-300 rounded focus:ring-2 focus:ring-[#D4A953]"
                                />
                                <span className="text-sm text-[#000A35]">Can deploy in tranches/stages</span>
                            </label>
                        </div>
                    </div>

                    {/* Marketing Phase */}
                    <div className="p-6 bg-[#F5F5F5] rounded-lg bg-white rounded-[16px] border border-[#E5E5E5] p-8 mb-8">
                        <div className="flex items-start gap-3 mb-4">
                            <span className="text-xl bg-[#FFF9E6] p-2"><TrendingUp className='w-4 h-4' color="#C69A31" /></span>
                            <div className="flex-1">
                                <h3 className="text-base font-semibold text-[#000A35] mb-1">Marketing/Working Capital Phase</h3>
                                <p className="text-sm text-gray-500">Sales & marketing, including working, operational expenses</p>
                                <p className="text-xs text-gray-500 mt-1">⏱ Typical timeline: 12-36 months</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">
                                    Maximum Capacity (₹) <span className="text-[#000A35]">*</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Amount in rupees"
                                    value={formData.marketingCapacity}
                                    onChange={(e) => onInputChange('marketingCapacity', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#000A35] mb-2">
                                    % of Total Project Cost <span className="text-[#000A35]">*</span>
                                </label>
                                <input
                                    type="number"
                                    placeholder="e.g., 15"
                                    value={formData.marketingPercent}
                                    onChange={(e) => onInputChange('marketingPercent', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A953]"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex justify-between mt-6">
                <button onClick={onPrevious}>← Previous</button>
                <button
                    onClick={handleSaveAndContinue}
                    disabled={loading}
                    className="bg-[#D4A953] text-white px-6 py-2 rounded"
                >
                    {loading ? (dataExists ? 'Updating...' : 'Saving...') : 'Save & Continue'}
                </button>
            </div>
        </div>
    );
};

export default Step4_PhaseWiseInvestmentCapacity;