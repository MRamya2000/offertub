import React from 'react';
import { Shell, ChevronDown } from 'lucide-react';

interface PropertyFormData {
    generalSearch: boolean;
    preLaunch: boolean;
    otExclusive: boolean;
    udsShare: boolean;
    grSchemes: boolean;
    syndicateCoInvest: boolean;
    timeBoundOffers: boolean;
}

interface PropertyPlacementOptionsProps {
    formData: PropertyFormData;
    isExpanded: boolean;
    onToggle: () => void;
    onInputChange: (field: keyof PropertyFormData, value: any) => void;
}

const PropertyPlacementOptions: React.FC<PropertyPlacementOptionsProps> = ({
    formData,
    isExpanded,
    onToggle,
    onInputChange
}) => {
    const STYLES = {
        section: " mb-5 overflow-hidden ",
        sectionHeader: "bg-white flex items-center justify-between text-[#000A35] px-7 py-5 bg-gray-50 cursor-pointer  rounded-xl shadow-sm border border-gray-200 transition-colors",
        iconContainer: "w-11 h-11 flex items-center justify-center bg-[#FFF9E6] rounded-xl text-2xl text-[#C69A3A]",
        toggle: "w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-yellow-400 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-yellow-600"
    };

    const placementOptions = [
        {
            key: 'generalSearch',
            title: 'General Search',
            description: 'Visible in main property search',
            badge: { text: 'DEFAULT', color: 'blue' as const }
        },
        {
            key: 'preLaunch',
            title: 'Pre-launch',
            description: 'Mark as pre-launch property'
        },
        {
            key: 'otExclusive',
            title: 'OT Exclusive',
            description: 'Only accessible to registered investors',
            badge: { text: 'BACKEND', color: 'yellow' as const }
        },
        {
            key: 'udsShare',
            title: 'UDS (Undivided Share)',
            description: 'Include UDS share percentage'
        },
        {
            key: 'grSchemes',
            title: 'GR Schemes (Guaranteed Return)',
            description: 'Enable guaranteed return configuration'
        },
        {
            key: 'syndicateCoInvest',
            title: 'Syndicate Co-Invest',
            description: 'Enable syndicate investment',
            badge: { text: 'EXCLUSIVE', color: 'yellow' as const }
        },
        {
            key: 'timeBoundOffers',
            title: 'Time-bound Offers',
            description: 'Set offer period with auto-expiry'
        }
    ];

    const badgeColors = {
        blue: 'text-blue-800 bg-blue-100',
        yellow: 'text-yellow-900 bg-yellow-100'
    };

    return (
        <div className={STYLES.section}>
            <div className={STYLES.sectionHeader} onClick={onToggle}>
                <div className="flex items-center gap-4 ">
                    <div className={STYLES.iconContainer}>
                        <Shell />
                    </div>
                    <div>
                        <h3 className="text-base font-bold text-[#000A35]">Property Placement Options</h3>
                        <p className="text-xs text-gray-500 mt-0.5">Where should this property appear?</p>
                    </div>
                </div>
                <span className={`text-gray-400 text-sm transition-transform ${isExpanded ? ' rotate-180' : ''}`}>
                    <ChevronDown className={`${isExpanded ? 'text-[#C69A31]' : 'text-gray-400'}`} />
                </span>
            </div>

            {isExpanded && (
                <div className="px-7 py-7 bg-white rounded-xl shadow-sm border border-gray-200 mt-5">
                    <div className="grid grid-cols-2 gap-4">
                        {placementOptions.map((option) => (
                            <div key={option.key} className="flex items-center justify-between p-5 bg-[#F5F5F5] rounded-xl border border-gray-200">
                                <div className="flex-1">
                                    <h4 className="text-sm font-semibold text-gray-900 mb-1 flex items-center gap-2">
                                        {option.title}
                                        {option.badge && (
                                            <span className={`px-2 py-0.5 text-[10px] font-bold ${badgeColors[option.badge.color]} rounded uppercase tracking-wide`}>
                                                {option.badge.text}
                                            </span>
                                        )}
                                    </h4>
                                    <p className="text-xs text-gray-500">{option.description}</p>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                                    <input
                                        type="checkbox"
                                        checked={formData[option.key as keyof PropertyFormData] as boolean}
                                        onChange={(e) => onInputChange(option.key as keyof PropertyFormData, e.target.checked)}
                                        className="sr-only peer"
                                    />
                                    <div className={STYLES.toggle}></div>
                                </label>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default PropertyPlacementOptions;