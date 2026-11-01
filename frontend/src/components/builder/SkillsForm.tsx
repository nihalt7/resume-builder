'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { Plus, X, Trash2 } from 'lucide-react';
import { ISkillGroup } from '@/types';

export const SkillsForm: React.FC = () => {
  const { resume, updateSkills } = useResumeStore();
  const skillGroups = resume.skills || [];
  const [newTagInputs, setNewTagInputs] = useState<Record<number, string>>({});

  const handleAddCategory = () => {
    const newGroup: ISkillGroup = {
      category: 'New Skill Category',
      items: [],
    };
    updateSkills([...skillGroups, newGroup]);
  };

  const handleRemoveCategory = (catIdx: number) => {
    updateSkills(skillGroups.filter((_, i) => i !== catIdx));
  };

  const handleUpdateCategoryName = (catIdx: number, category: string) => {
    const updated = [...skillGroups];
    updated[catIdx].category = category;
    updateSkills(updated);
  };

  const handleAddTag = (catIdx: number) => {
    const tag = (newTagInputs[catIdx] || '').trim();
    if (!tag) return;
    const updated = [...skillGroups];
    if (!updated[catIdx].items.includes(tag)) {
      updated[catIdx].items.push(tag);
      updateSkills(updated);
    }
    setNewTagInputs({ ...newTagInputs, [catIdx]: '' });
  };

  const handleRemoveTag = (catIdx: number, tagIdx: number) => {
    const updated = [...skillGroups];
    updated[catIdx].items = updated[catIdx].items.filter((_, i) => i !== tagIdx);
    updateSkills(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div>
          <h3 className="font-bold text-slate-800 text-sm">Skills & Technologies</h3>
          <p className="text-xs text-slate-500">Group your competencies by category for high ATS matching</p>
        </div>
        <button
          type="button"
          onClick={handleAddCategory}
          className="flex items-center gap-1 text-xs font-bold bg-slate-900 text-white px-3 py-1.5 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Category</span>
        </button>
      </div>

      <div className="space-y-4">
        {skillGroups.map((grp, catIdx) => (
          <div
            key={catIdx}
            className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 relative group"
          >
            <div className="flex items-center justify-between gap-3">
              <input
                type="text"
                value={grp.category}
                onChange={(e) => handleUpdateCategoryName(catIdx, e.target.value)}
                placeholder="Category (e.g. Technical Skills, Tools, Soft Skills)"
                className="font-bold text-xs text-slate-900 bg-white border border-slate-200 rounded-md px-2.5 py-1.5 flex-1 outline-none focus:ring-1 focus:ring-slate-900"
              />
              <button
                onClick={() => handleRemoveCategory(catIdx)}
                className="text-slate-400 hover:text-red-600"
                title="Remove group"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Tag Badges */}
            <div className="flex flex-wrap gap-1.5">
              {grp.items.map((item, itemIdx) => (
                <span
                  key={itemIdx}
                  className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-slate-300 rounded-md text-xs font-medium text-slate-800"
                >
                  <span>{item}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(catIdx, itemIdx)}
                    className="text-slate-400 hover:text-red-600 ml-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>

            {/* Input to add tag */}
            <div className="flex items-center gap-2 pt-1">
              <input
                type="text"
                value={newTagInputs[catIdx] || ''}
                onChange={(e) => setNewTagInputs({ ...newTagInputs, [catIdx]: e.target.value })}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddTag(catIdx);
                  }
                }}
                placeholder="Type a skill & press Enter..."
                className="text-xs px-2.5 py-1.5 bg-white border border-slate-200 rounded-md flex-1 outline-none focus:ring-1 focus:ring-slate-900"
              />
              <button
                type="button"
                onClick={() => handleAddTag(catIdx)}
                className="px-3 py-1.5 text-xs font-bold bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-md"
              >
                Add Tag
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

