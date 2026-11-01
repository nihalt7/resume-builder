'use client';

import React from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { TemplateRenderer } from '../templates/TemplateRenderer';

export const Canvas: React.FC = () => {
  const { resume, zoom } = useResumeStore();

  const scale = zoom / 100;

  return (
    <div className="flex-1 overflow-auto bg-slate-200/70 p-6 flex justify-center items-start min-h-screen">
      <div
        style={{
          transform: `scale(${scale})`,
          transformOrigin: 'top center',
          transition: 'transform 0.15s ease-out',
        }}
        className="my-4"
      >
        {/* A4 Page Container (210mm x 297mm) */}
        <div className="a4-sheet bg-white shadow-2xl rounded-sm border border-slate-300 overflow-hidden relative">
          <TemplateRenderer resume={resume} />
        </div>
      </div>
    </div>
  );
};

