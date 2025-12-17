import React, { useState } from 'react';
import { Award } from 'lucide-react';       

interface PastProject {
    id: string;
    name: string;
    location: string;
    type: string;
    completionYear: string;
    value: string;
}

interface Step10Props {
    formData: {
        yearsInRealEstate: string;
        totalCompletedProjects: string;
        ongoingProjects: string;
        pastProjects: PastProject[];
    };
    onInputChange: (field: string, value: any) => void;
    onNext: () => void;
    onPrevious: () => void;
}

const STEP10_TrackRecord: React.FC<Step10Props> = ({
    formData,
    onInputChange,
    // onNext,
    // onPrevious,
}) => {
    // const [showAddProject, setShowAddProject] = useState(false);
        const [, setShowAddProject] = useState(false);


    const addProject = () => {
        const newProject: PastProject = {
            id: `project-${Date.now()}`,
            name: '',
            location: '',
            type: '',
            completionYear: '',
            value: ''
        };
        const updatedProjects = [...(formData.pastProjects || []), newProject];
        onInputChange('pastProjects', updatedProjects);
        setShowAddProject(false);
    };

    return (
        <div className="space-y-8">
            {/* <div>
                <h2 className="text-xl font-bold text-[#000A35]">Builder/Developer Track Record</h2>
                <p className="text-sm text-gray-500 mt-1">Showcase your experience and past projects</p>
            </div> */}

            {/* Company Profile */}
            <div className="border border-[#E5E5E5] rounded-lg p-6 bg-white">
                <h3 className="text-base font-semibold text-[#000A35] mb-4">Company Profile</h3>

                <div className="grid grid-cols-3 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Years in Real Estate
                        </label>
                        <input
                            type="number"
                            placeholder="Years of experience"
                            value={formData.yearsInRealEstate}
                            onChange={(e) => onInputChange('yearsInRealEstate', e.target.value)}
                            className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Total Completed Projects
                        </label>
                        <input
                            type="number"
                            placeholder="Number of completed projects"
                            value={formData.totalCompletedProjects}
                            onChange={(e) => onInputChange('totalCompletedProjects', e.target.value)}
                            className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#000A35] mb-2">
                            Ongoing Projects
                        </label>
                        <input
                            type="number"
                            placeholder="Current active projects"
                            value={formData.ongoingProjects}
                            onChange={(e) => onInputChange('ongoingProjects', e.target.value)}
                            className="w-full px-4 py-3 bg-[#F5F5F5] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C69A31]"
                        />
                    </div>
                </div>
            </div>

            {/* Past Completed Projects */}
            <div className="border border-[#E5E5E5] rounded-lg p-6 bg-white">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base font-semibold text-[#000A35]">Past Completed Projects</h3>
                    <button
                        type="button"
                        onClick={addProject}
                        className="px-4 py-2 bg-[#C69A31] text-white text-sm font-medium rounded-lg hover:bg-[#B8922E] transition"
                    >
                        + Add Project
                    </button>
                </div>

                {(!formData.pastProjects || formData.pastProjects.length === 0) && (
                    <div className="text-center py-12 bg-[#F8F9FA] rounded-lg">
                        <Award className="mx-auto mb-4 text-[#C69A31] w-8 h-8" />
                        <p className="text-sm text-gray-500">
                            Add your past projects to showcase your track record
                        </p>
                    </div>
                )}

                {formData.pastProjects && formData.pastProjects.length > 0 && (
                    <div className="space-y-4">
                        {formData.pastProjects.map((project, index) => (
                            <div key={project.id} className="border border-[#E5E5E5] rounded-lg p-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        placeholder="Project Name"
                                        value={project.name}
                                        onChange={(e) => {
                                            const updated = [...formData.pastProjects];
                                            updated[index].name = e.target.value;
                                            onInputChange('pastProjects', updated);
                                        }}
                                        className="px-3 py-2 bg-[#F5F5F5] border border-gray-300 rounded-lg text-sm"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Location"
                                        value={project.location}
                                        onChange={(e) => {
                                            const updated = [...formData.pastProjects];
                                            updated[index].location = e.target.value;
                                            onInputChange('pastProjects', updated);
                                        }}
                                        className="px-3 py-2 bg-[#F5F5F5] border border-gray-300 rounded-lg text-sm"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Project Type"
                                        value={project.type}
                                        onChange={(e) => {
                                            const updated = [...formData.pastProjects];
                                            updated[index].type = e.target.value;
                                            onInputChange('pastProjects', updated);
                                        }}
                                        className="px-3 py-2 bg-[#F5F5F5] border border-gray-300 rounded-lg text-sm"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Completion Year"
                                        value={project.completionYear}
                                        onChange={(e) => {
                                            const updated = [...formData.pastProjects];
                                            updated[index].completionYear = e.target.value;
                                            onInputChange('pastProjects', updated);
                                        }}
                                        className="px-3 py-2 bg-[#F5F5F5] border border-gray-300 rounded-lg text-sm"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default STEP10_TrackRecord;