'use client';

import React from 'react';
import { User, FileText, Briefcase, GraduationCap, Code2, FolderGit2, Palette, ArrowUpDown } from 'lucide-react';
import { useResumeStore } from '@/store/useResumeStore';

interface SectionTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const SECTIONS = [
  { id: 'personalInfo', label: 'Personal Info', icon: User },
  { id: 'summary', label: 'Summary', icon: FileText },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'templates', label: 'Templates', icon: Palette },
];

export const SectionTabs: React.FC<SectionTabsProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="w-full flex sm:flex-col gap-1 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0 border-b sm:border-b-0 sm:border-r border-slate-200 p-2 sm:p-3 bg-white">
      {SECTIONS.map((sec) => {
        const Icon = sec.icon;
        const isActive = activeTab === sec.id;
        return (
          <button
            key={sec.id}
            onClick={() => onTabChange(sec.id)}
            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              isActive
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-500'}`} />
            <span>{sec.label}</span>
          </button>
        );
      })}
    </div>
  );
};

