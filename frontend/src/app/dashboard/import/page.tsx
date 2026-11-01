'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { UploadCloud, FileText, CheckCircle2, AlertCircle, Loader2, Sparkles, ArrowRight } from 'lucide-react';
import { api } from '@/services/api';

export default function ResumeImportPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [stepMessage, setStepMessage] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelected(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelected(e.target.files[0]);
    }
  };

  const handleFileSelected = (selectedFile: File) => {
    setError(null);
    const validExtensions = ['.pdf', '.docx', '.doc'];
    const isExtensionValid = validExtensions.some((ext) =>
      selectedFile.name.toLowerCase().endsWith(ext)
    );

    if (!isExtensionValid) {
      setError('Invalid file type. Please upload a PDF or DOCX document.');
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError('File size exceeds the 10 MB limit.');
      return;
    }

    setFile(selectedFile);
  };

  const handleUploadAndParse = async () => {
    if (!file) return;

    try {
      setLoading(true);
      setError(null);
      setStepMessage('Extracting document text...');

      const formData = new FormData();
      formData.append('file', file);

      setTimeout(() => setStepMessage('Parsing career timelines & skill schema with AI...'), 1200);
      setTimeout(() => setStepMessage('Structuring into live editor format...'), 2400);

      const res = await api.post('/resumes/import', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (res.data.success && res.data.data?._id) {
        setStepMessage('Successfully parsed! Opening resume builder...');
        router.push(`/dashboard/builder/${res.data.data._id}`);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Resume import failed. Please verify the document format.');
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Title */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold mb-2">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          <span>Smart AI Document Parsing</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">
          Import & Parse Existing Resume
        </h1>
        <p className="text-xs text-slate-500 mt-1 leading-relaxed">
          Upload your existing PDF or Word resume. Our AI extraction parses your contact information, work experience, degrees, and skills directly into our live visual builder.
        </p>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Drag & Drop Upload Container */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all ${
          isDragging
            ? 'border-indigo-600 bg-indigo-50/40'
            : file
            ? 'border-emerald-500 bg-emerald-50/20'
            : 'border-slate-300 bg-white hover:border-slate-400'
        }`}
      >
        {file ? (
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-slate-900 text-sm">{file.name}</div>
              <div className="text-xs text-slate-500 mt-0.5">
                {(file.size / (1024 * 1024)).toFixed(2)} MB • Ready for AI Parsing
              </div>
            </div>
            <button
              type="button"
              onClick={() => setFile(null)}
              className="text-xs text-slate-500 hover:text-red-600 underline font-medium"
            >
              Choose a different file
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mx-auto">
              <UploadCloud className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-slate-800 text-sm">
                Drag and drop your resume file here
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Supports PDF or DOCX documents up to 10 MB
              </p>
            </div>
            <div>
              <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs transition-colors shadow-xs">
                <span>Browse Files on Computer</span>
                <input
                  type="file"
                  accept=".pdf,.docx,.doc"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        )}
      </div>

      {/* Parse Action Button */}
      {file && (
        <div className="flex justify-end">
          <button
            onClick={handleUploadAndParse}
            disabled={loading}
            className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-md transition-all disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
                <span>{stepMessage}</span>
              </>
            ) : (
              <>
                <span>Extract & Import Into Editor</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      )}

      {/* Workflow Explanatory Steps */}
      <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
        <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
          How AI Resume Parsing Works:
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600">
          <div>
            <span className="font-bold text-slate-800 block mb-1">1. Document Extraction</span>
            Extracts raw text streams cleanly from PDF buffers and Word XML structures without losing character ordering.
          </div>
          <div>
            <span className="font-bold text-slate-800 block mb-1">2. Schema Categorization</span>
            Identifies roles, companies, degrees, dates, and technical skill groups using strict JSON typing.
          </div>
          <div>
            <span className="font-bold text-slate-800 block mb-1">3. Live Review & Edit</span>
            Populates directly into our live A4 visual editor so you can refine wording, switch templates, and download.
          </div>
        </div>
      </div>
    </div>
  );
}

