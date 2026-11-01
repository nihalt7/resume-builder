'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { Sparkles } from 'lucide-react';
import { AIRefineModal } from './AIRefineModal';

export const SummaryForm: React.FC = () => {
  const { resume, updateSummary } = useResumeStore();
  const summary = resume.professionalSummary;
  const [refineModalOpen, setRefineModalOpen] = useState(false);

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">
          Professional Headline
        </label>
        <input
          type="text"
          value={summary?.headline || ''}
          onChange={(e) => updateSummary({ ...summary, headline: e.target.value })}
          placeholder="e.g. Senior Software Engineer specializing in distributed cloud systems"
          className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-1">
          <label className="block text-xs font-semibold text-slate-700">
            Professional Summary *
          </label>
          <button
            type="button"
            onClick={() => setRefineModalOpen(true)}
            className="flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1 rounded-md transition-colors"
          >
            <Sparkles className="w-3 h-3" />
            <span>AI Enhance Summary</span>
          </button>
        </div>
        <textarea
          rows={6}
          value={summary?.summary || ''}
          onChange={(e) => updateSummary({ ...summary, summary: e.target.value })}
          placeholder="Brief 3-4 sentence overview of your career achievements, core strengths, and value proposition..."
          className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white leading-relaxed"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">
          Career Objective (Optional)
        </label>
        <input
          type="text"
          value={summary?.objective || ''}
          onChange={(e) => updateSummary({ ...summary, objective: e.target.value })}
          placeholder="Target role or strategic career goal"
          className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white"
        />
      </div>

      {refineModalOpen && (
        <AIRefineModal
          isOpen={refineModalOpen}
          onClose={() => setRefineModalOpen(false)}
          originalText={summary.summary}
          context="Resume Executive Summary"
          onAccept={(refined) => updateSummary({ ...summary, summary: refined })}
        />
      )}
    </div>
  );
};

