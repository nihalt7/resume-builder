'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { Plus, Trash2, Globe, Github } from 'lucide-react';
import { IProject } from '@/types';

export const ProjectsForm: React.FC = () => {
  const { resume, updateProjects } = useResumeStore();
  const projects = resume.projects || [];
  const [techInputs, setTechInputs] = useState<Record<number, string>>({});

  const handleAddProject = () => {
    const newProj: IProject = {
      id: `proj_${Date.now()}`,
      name: '',
      description: '',
      technologies: [],
      projectUrl: '',
      githubUrl: '',
    };
    updateProjects([...projects, newProj]);
  };

  const handleRemove = (idx: number) => {
    updateProjects(projects.filter((_, i) => i !== idx));
  };

  const handleUpdate = (idx: number, field: keyof IProject, value: any) => {
    const updated = [...projects];
    updated[idx] = { ...updated[idx], [field]: value };
    updateProjects(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div>
          <h3 className="font-bold text-slate-800 text-sm">Key Projects</h3>
          <p className="text-xs text-slate-500">Showcase your technical impact and application delivery</p>
        </div>
        <button
          type="button"
          onClick={handleAddProject}
          className="flex items-center gap-1 text-xs font-bold bg-slate-900 text-white px-3 py-1.5 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Project</span>
        </button>
      </div>

      <div className="space-y-4">
        {projects.map((proj, idx) => (
          <div
            key={proj.id}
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
                  Project Name *
                </label>
                <input
                  type="text"
                  value={proj.name}
                  onChange={(e) => handleUpdate(idx, 'name', e.target.value)}
                  placeholder="e.g. Real-Time Chat Platform"
                  className="w-full text-xs px-2.5 py-1.5 bg-white border border-slate-200 rounded-md outline-none focus:ring-1 focus:ring-slate-900"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Technologies (Comma-separated)
                </label>
                <input
                  type="text"
                  value={proj.technologies?.join(', ') || ''}
                  onChange={(e) =>
                    handleUpdate(
                      idx,
                      'technologies',
                      e.target.value.split(',').map((t) => t.trim()).filter(Boolean)
                    )
                  }
                  placeholder="React, Node.js, MongoDB, Docker"
                  className="w-full text-xs px-2.5 py-1.5 bg-white border border-slate-200 rounded-md outline-none focus:ring-1 focus:ring-slate-900"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Project Description
                </label>
                <textarea
                  rows={3}
                  value={proj.description}
                  onChange={(e) => handleUpdate(idx, 'description', e.target.value)}
                  placeholder="Built scalable event-driven messaging service handling 10k concurrent WebSockets with automated testing..."
                  className="w-full text-xs p-2 bg-white border border-slate-200 rounded-md outline-none focus:ring-1 focus:ring-slate-900"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Live Project URL
                </label>
                <input
                  type="url"
                  value={proj.projectUrl || ''}
                  onChange={(e) => handleUpdate(idx, 'projectUrl', e.target.value)}
                  placeholder="https://myproject.demo.com"
                  className="w-full text-xs px-2.5 py-1.5 bg-white border border-slate-200 rounded-md outline-none focus:ring-1 focus:ring-slate-900"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  GitHub Repository URL
                </label>
                <input
                  type="url"
                  value={proj.githubUrl || ''}
                  onChange={(e) => handleUpdate(idx, 'githubUrl', e.target.value)}
                  placeholder="https://github.com/user/project"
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

