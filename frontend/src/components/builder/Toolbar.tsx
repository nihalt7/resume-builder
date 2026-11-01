'use client';

import React, { useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Download, Sparkles, Check, CheckCircle2, FileText, ChevronDown } from 'lucide-react';
import { useResumeStore } from '@/store/useResumeStore';
import { TemplateId } from '@/types';
import { TEMPLATE_NAMES } from '../templates/TemplateRenderer';

interface ToolbarProps {
  onOpenPaymentModal: () => void;
  onDownloadDirect: (format: 'pdf' | 'docx') => void;
  isPurchased: boolean;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  onOpenPaymentModal,
  onDownloadDirect,
  isPurchased,
}) => {
  const { resume, zoom, setZoom, selectedTemplate, setTemplate, isSaving, lastSaved, updateTitle } = useResumeStore();
  const [downloadDropdownOpen, setDownloadDropdownOpen] = useState(false);

  const handleZoomIn = () => setZoom(Math.min(150, zoom + 10));
  const handleZoomOut = () => setZoom(Math.max(50, zoom - 10));
  const handleResetZoom = () => setZoom(100);

  return (
    <div className="h-14 bg-white border-b border-slate-200 px-4 flex items-center justify-between gap-4 sticky top-16 z-30 shadow-xs">
      {/* Left: Resume Title & Save Indicator */}
      <div className="flex items-center gap-3">
        <input
          type="text"
          value={resume.title}
          onChange={(e) => updateTitle(e.target.value)}
          className="font-bold text-slate-800 text-sm bg-transparent hover:bg-slate-50 focus:bg-white border border-transparent focus:border-slate-300 rounded px-2 py-1 transition-all max-w-[200px] sm:max-w-[260px] truncate"
          title="Click to rename resume"
        />
        <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400">
          {isSaving ? (
            <span className="text-amber-600 animate-pulse">Saving...</span>
          ) : (
            <span className="flex items-center gap-1 text-emerald-600">
              <Check className="w-3.5 h-3.5" />
              <span>Saved</span>
            </span>
          )}
        </div>
      </div>

      {/* Center: Template Switcher & Zoom */}
      <div className="flex items-center gap-2">
        {/* Template Selector */}
        <div className="relative">
          <select
            value={selectedTemplate}
            onChange={(e) => setTemplate(e.target.value as TemplateId)}
            className="text-xs font-semibold bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 rounded-lg px-2.5 py-1.5 cursor-pointer outline-none focus:ring-1 focus:ring-slate-900"
          >
            {Object.entries(TEMPLATE_NAMES).map(([id, info]) => (
              <option key={id} value={id}>
                {info.name}
              </option>
            ))}
          </select>
        </div>

        {/* Zoom Controls */}
        <div className="hidden lg:flex items-center bg-slate-100 rounded-lg p-0.5 border border-slate-200 text-xs">
          <button
            onClick={handleZoomOut}
            className="p-1 hover:bg-white rounded text-slate-600"
            title="Zoom out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleResetZoom}
            className="px-2 font-medium text-slate-700 hover:text-slate-900"
            title="Reset to 100%"
          >
            {zoom}%
          </button>
          <button
            onClick={handleZoomIn}
            className="p-1 hover:bg-white rounded text-slate-600"
            title="Zoom in"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Right: Download Actions */}
      <div className="flex items-center gap-2 relative">
        {isPurchased ? (
          <div className="relative">
            <button
              onClick={() => setDownloadDropdownOpen(!downloadDropdownOpen)}
              className="flex items-center gap-2 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-sm transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Ready</span>
              <ChevronDown className="w-3 h-3 ml-0.5" />
            </button>

            {downloadDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-50">
                <button
                  onClick={() => {
                    onDownloadDirect('pdf');
                    setDownloadDropdownOpen(false);
                  }}
                  className="w-full px-3 py-2 text-left text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                >
                  <FileText className="w-4 h-4 text-red-500" />
                  <span>Download PDF Document</span>
                </button>
                <button
                  onClick={() => {
                    onDownloadDirect('docx');
                    setDownloadDropdownOpen(false);
                  }}
                  className="w-full px-3 py-2 text-left text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                >
                  <FileText className="w-4 h-4 text-blue-500" />
                  <span>Download Word (DOCX)</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={onOpenPaymentModal}
            className="flex items-center gap-2 px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg shadow-sm transition-all hover:shadow-md"
          >
            <Download className="w-3.5 h-3.5 text-emerald-400" />
            <span>Download (₹9)</span>
          </button>
        )}
      </div>
    </div>
  );
};

