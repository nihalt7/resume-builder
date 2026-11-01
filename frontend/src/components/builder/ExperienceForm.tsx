'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { Plus, Trash2, Sparkles, Building2, Calendar, MapPin } from 'lucide-react';
import { IWorkExperience } from '@/types';
import { AIRefineModal } from './AIRefineModal';

export const ExperienceForm: React.FC = () => {
  const { resume, updateExperience } = useResumeStore();
  const experiences = resume.workExperience || [];

  const [activeRefineBullet, setActiveRefineBullet] = useState<{
    expIdx: number;
    bulletIdx: number;
    text: string;
  } | null>(null);

  const handleAddExperience = () => {
    const newExp: IWorkExperience = {
      id: `exp_${Date.now()}`,
      companyName: '',
      jobTitle: '',
      location: '',
      startDate: '',
      endDate: '',
      isCurrent: false,
      responsibilities: ['Spearheaded core feature development resulting in measurable business impact.'],
      achievements: [],
    };
    updateExperience([newExp, ...experiences]);
  };

  const handleRemoveExperience = (idx: number) => {
    const updated = experiences.filter((_, i) => i !== idx);
    updateExperience(updated);
  };

  const handleUpdateField = (idx: number, field: keyof IWorkExperience, value: any) => {
    const updated = [...experiences];
    updated[idx] = { ...updated[idx], [field]: value };
    updateExperience(updated);
  };

  const handleAddBullet = (expIdx: number) => {
    const updated = [...experiences];
    updated[expIdx].responsibilities.push('');
    updateExperience(updated);
  };

  const handleUpdateBullet = (expIdx: number, bulletIdx: number, text: string) => {
    const updated = [...experiences];
    updated[expIdx].responsibilities[bulletIdx] = text;
    updateExperience(updated);
  };

  const handleRemoveBullet = (expIdx: number, bulletIdx: number) => {
    const updated = [...experiences];
    updated[expIdx].responsibilities = updated[expIdx].responsibilities.filter((_, i) => i !== bulletIdx);
    updateExperience(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div>
          <h3 className="font-bold text-slate-800 text-sm">Work Experience</h3>
          <p className="text-xs text-slate-500">Highlight key responsibilities and measurable impact</p>
        </div>
        <button
          type="button"
          onClick={handleAddExperience}
          className="flex items-center gap-1 text-xs font-bold bg-slate-900 text-white px-3 py-1.5 rounded-lg hover:bg-slate-800 transition-colors shadow-xs"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Position</span>
        </button>
      </div>

      <div className="space-y-5">
        {experiences.map((exp, idx) => (
          <div
            key={exp.id}
            className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 relative group"
          >
            <button
              onClick={() => handleRemoveExperience(idx)}
              className="absolute top-3 right-3 text-slate-400 hover:text-red-600 transition-colors"
              title="Delete this role"
            >
              <Trash2 className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pr-6">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Job Title *
                </label>
                <input
                  type="text"
                  value={exp.jobTitle}
                  onChange={(e) => handleUpdateField(idx, 'jobTitle', e.target.value)}
                  placeholder="e.g. Lead Software Engineer"
                  className="w-full text-xs px-2.5 py-1.5 bg-white border border-slate-200 rounded-md outline-none focus:ring-1 focus:ring-slate-900"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Company Name *
                </label>
                <input
                  type="text"
                  value={exp.companyName}
                  onChange={(e) => handleUpdateField(idx, 'companyName', e.target.value)}
                  placeholder="e.g. Google / Microsoft"
                  className="w-full text-xs px-2.5 py-1.5 bg-white border border-slate-200 rounded-md outline-none focus:ring-1 focus:ring-slate-900"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Start Date
                </label>
                <input
                  type="text"
                  value={exp.startDate}
                  onChange={(e) => handleUpdateField(idx, 'startDate', e.target.value)}
                  placeholder="2022-01"
                  className="w-full text-xs px-2.5 py-1.5 bg-white border border-slate-200 rounded-md outline-none focus:ring-1 focus:ring-slate-900"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-[11px] font-semibold text-slate-700">
                    End Date
                  </label>
                  <label className="flex items-center gap-1 text-[11px] text-slate-500 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={exp.isCurrent}
                      onChange={(e) => handleUpdateField(idx, 'isCurrent', e.target.checked)}
                      className="rounded text-slate-900"
                    />
                    <span>Present</span>
                  </label>
                </div>
                {!exp.isCurrent && (
                  <input
                    type="text"
                    value={exp.endDate}
                    onChange={(e) => handleUpdateField(idx, 'endDate', e.target.value)}
                    placeholder="2024-05"
                    className="w-full text-xs px-2.5 py-1.5 bg-white border border-slate-200 rounded-md outline-none focus:ring-1 focus:ring-slate-900"
                  />
                )}
              </div>
            </div>

            {/* Bullet Points */}
            <div className="pt-2">
              <label className="block text-[11px] font-semibold text-slate-700 mb-1.5">
                Key Responsibilities & Impact:
              </label>
              <div className="space-y-2">
                {exp.responsibilities.map((resp, bIdx) => (
                  <div key={bIdx} className="flex items-start gap-2">
                    <textarea
                      rows={2}
                      value={resp}
                      onChange={(e) => handleUpdateBullet(idx, bIdx, e.target.value)}
                      placeholder="Led microservice migration resulting in 30% reduction in API response times..."
                      className="w-full text-xs p-2 bg-white border border-slate-200 rounded-md outline-none focus:ring-1 focus:ring-slate-900"
                    />
                    <div className="flex flex-col gap-1 pt-1">
                      <button
                        type="button"
                        onClick={() => setActiveRefineBullet({ expIdx: idx, bulletIdx: bIdx, text: resp })}
                        title="Refine with AI"
                        className="p-1 text-indigo-600 hover:text-indigo-900 hover:bg-indigo-50 rounded"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveBullet(idx, bIdx)}
                        title="Remove bullet"
                        className="p-1 text-slate-400 hover:text-red-600 rounded"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => handleAddBullet(idx)}
                className="mt-2 text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
              >
                <Plus className="w-3 h-3" />
                <span>Add Bullet Point</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {activeRefineBullet && (
        <AIRefineModal
          isOpen={!!activeRefineBullet}
          onClose={() => setActiveRefineBullet(null)}
          originalText={activeRefineBullet.text}
          context="Resume Work Experience Bullet Point"
          onAccept={(refined) => {
            handleUpdateBullet(activeRefineBullet.expIdx, activeRefineBullet.bulletIdx, refined);
            setActiveRefineBullet(null);
          }}
        />
      )}
    </div>
  );
};

