'use client';

import React from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { Plus, Trash2, GraduationCap } from 'lucide-react';
import { IEducation } from '@/types';

export const EducationForm: React.FC = () => {
  const { resume, updateEducation } = useResumeStore();
  const education = resume.education || [];

  const handleAddEducation = () => {
    const newEdu: IEducation = {
      id: `edu_${Date.now()}`,
      institution: '',
      degree: "Bachelor's Degree",
      fieldOfStudy: '',
      startDate: '',
      endDate: '',
      grade: '',
      location: '',
    };
    updateEducation([newEdu, ...education]);
  };

  const handleRemove = (idx: number) => {
    updateEducation(education.filter((_, i) => i !== idx));
  };

  const handleUpdate = (idx: number, field: keyof IEducation, value: any) => {
    const updated = [...education];
    updated[idx] = { ...updated[idx], [field]: value };
    updateEducation(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div>
          <h3 className="font-bold text-slate-800 text-sm">Education</h3>
          <p className="text-xs text-slate-500">Add degrees, colleges, and academic achievements</p>
        </div>
        <button
          type="button"
          onClick={handleAddEducation}
          className="flex items-center gap-1 text-xs font-bold bg-slate-900 text-white px-3 py-1.5 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Education</span>
        </button>
      </div>

      <div className="space-y-4">
        {education.map((edu, idx) => (
          <div
            key={edu.id}
            className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 relative group"
          >
            <button
              onClick={() => handleRemove(idx)}
              className="absolute top-3 right-3 text-slate-400 hover:text-red-600 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pr-6">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Institution / University *
                </label>
                <input
                  type="text"
                  value={edu.institution}
                  onChange={(e) => handleUpdate(idx, 'institution', e.target.value)}
                  placeholder="e.g. Stanford University"
                  className="w-full text-xs px-2.5 py-1.5 bg-white border border-slate-200 rounded-md outline-none focus:ring-1 focus:ring-slate-900"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Degree / Certificate *
                </label>
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) => handleUpdate(idx, 'degree', e.target.value)}
                  placeholder="e.g. Bachelor of Technology"
                  className="w-full text-xs px-2.5 py-1.5 bg-white border border-slate-200 rounded-md outline-none focus:ring-1 focus:ring-slate-900"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Field of Study
                </label>
                <input
                  type="text"
                  value={edu.fieldOfStudy}
                  onChange={(e) => handleUpdate(idx, 'fieldOfStudy', e.target.value)}
                  placeholder="e.g. Computer Science & Engineering"
                  className="w-full text-xs px-2.5 py-1.5 bg-white border border-slate-200 rounded-md outline-none focus:ring-1 focus:ring-slate-900"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Graduation Year / End Date
                </label>
                <input
                  type="text"
                  value={edu.endDate}
                  onChange={(e) => handleUpdate(idx, 'endDate', e.target.value)}
                  placeholder="2020-05"
                  className="w-full text-xs px-2.5 py-1.5 bg-white border border-slate-200 rounded-md outline-none focus:ring-1 focus:ring-slate-900"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  CGPA or Percentage
                </label>
                <input
                  type="text"
                  value={edu.grade || ''}
                  onChange={(e) => handleUpdate(idx, 'grade', e.target.value)}
                  placeholder="e.g. 8.9 / 10 CGPA"
                  className="w-full text-xs px-2.5 py-1.5 bg-white border border-slate-200 rounded-md outline-none focus:ring-1 focus:ring-slate-900"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

