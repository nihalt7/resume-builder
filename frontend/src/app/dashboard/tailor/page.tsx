'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  FileText,
  Target,
  ShieldAlert,
  Loader2,
  Check,
  ChevronRight,
} from 'lucide-react';
import { api } from '@/services/api';
import { IResumeData, IATSReport } from '@/types';

function TailorResumeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const prefillResumeId = searchParams?.get('resumeId');
  const prefillTitle = searchParams?.get('title');
  const prefillCompany = searchParams?.get('company');

  const [resumes, setResumes] = useState<IResumeData[]>([]);
  const [selectedResumeId, setSelectedResumeId] = useState(prefillResumeId || '');
  const [jobDescription, setJobDescription] = useState('');
  const [targetJobTitle, setTargetJobTitle] = useState(prefillTitle || '');
  const [targetCompany, setTargetCompany] = useState(prefillCompany || '');
  const [loading, setLoading] = useState(false);
  const [tailorResult, setTailorResult] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.get('/resumes').then((res) => {
      if (res.data.success && res.data.data) {
        setResumes(res.data.data);
        if (!selectedResumeId && res.data.data.length > 0) {
          setSelectedResumeId(res.data.data[0]._id);
        }
      }
    });
  }, [selectedResumeId]);

  const handleGenerateTailored = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedResumeId) {
      setError('Please select a base resume to tailor.');
      return;
    }
    if (!jobDescription.trim() || jobDescription.trim().length < 20) {
      setError('Please paste a comprehensive job description (at least 20 characters).');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const res = await api.post('/ai/tailor-resume', {
        resumeId: selectedResumeId,
        jobDescriptionText: jobDescription,
        targetJobTitle: targetJobTitle || 'Target Role',
        targetCompany: targetCompany || 'Target Company',
      });

      if (res.data.success && res.data.data) {
        setTailorResult(res.data.data);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Resume tailoring failed.');
    } finally {
      setLoading(false);
    }
  };

  const sampleJD = `Senior Frontend Engineer at Razorpay
Bengaluru / Remote
Required Experience: 4+ years
Stack: React, TypeScript, Next.js, Tailwind CSS, Jest, GraphQL

About The Role:
We are seeking an ambitious Senior Frontend Engineer to build world-class fintech payment checkout workflows.
Key Responsibilities:
- Build high-speed, accessible checkout UI components.
- Optimize frontend bundle sizes and core web vitals.
- Work closely with backend teams on REST and GraphQL APIs.

Qualifications:
- Bachelor's degree in CS or equivalent.
- Solid experience in modern React architectures and state management.
- Strong knowledge of web security and performance optimization.`;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Title */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold mb-2">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          <span>Core AI Career Accelerator</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-950">
          AI Resume Tailoring Engine
        </h1>
        <p className="text-xs text-slate-500 mt-1 leading-relaxed">
          Tailor your existing resume specifically for an open job posting. Our AI aligns your summary and bullet points to employer keywords, preserves your authentic career timeline, and saves the tailored result as a dedicated version.
        </p>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl">
          {error}
        </div>
      )}

      {/* Main Workflow Form */}
      <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-xs space-y-5">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Step 1: Select Base Resume *
          </label>
          <select
            value={selectedResumeId}
            onChange={(e) => setSelectedResumeId(e.target.value)}
            className="w-full text-xs px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white font-medium"
          >
            {resumes.map((r) => (
              <option key={r._id} value={r._id}>
                {r.title} ({r.personalInfo?.fullName || 'Candidate'})
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Target Job Title
            </label>
            <input
              type="text"
              value={targetJobTitle}
              onChange={(e) => setTargetJobTitle(e.target.value)}
              placeholder="e.g. Senior Frontend Engineer"
              className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Target Company
            </label>
            <input
              type="text"
              value={targetCompany}
              onChange={(e) => setTargetCompany(e.target.value)}
              placeholder="e.g. Razorpay / Infosys / Google"
              className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white"
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="block text-xs font-semibold text-slate-700">
              Step 2: Target Job Description *
            </label>
            <button
              type="button"
              onClick={() => {
                setJobDescription(sampleJD);
                setTargetJobTitle('Senior Frontend Engineer');
                setTargetCompany('Razorpay');
              }}
              className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800"
            >
              Load Sample Fintech JD
            </button>
          </div>
          <textarea
            rows={7}
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the employer's job description text here..."
            className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white leading-relaxed"
          />
        </div>

        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-1.5 text-[11px] text-slate-600">
          <span className="font-bold text-slate-800 block mb-0.5">Strict AI Optimization Rules:</span>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
            <span>Never fabricates jobs, degrees, certifications, or false companies</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
            <span>Preserves your authentic base resume record safely without overwriting</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
            <span>Saves the tailored result as a dedicated version with ATS compatibility metrics</span>
          </div>
        </div>

        <button
          onClick={handleGenerateTailored}
          disabled={loading}
          className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
              <span>Analyzing Job Alignment & Tailoring Professional Summary...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Generate Tailored Resume & Version</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>

      {tailorResult && (
        <div className="bg-white p-7 rounded-2xl border-2 border-emerald-500 shadow-md space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-4 border-b border-slate-100">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                Tailored Version Generated & Saved
              </span>
              <h2 className="text-xl font-bold text-slate-950 mt-1">
                {tailorResult.version?.versionName}
              </h2>
              <p className="text-xs text-slate-500">
                Saved as a dedicated version record. Your original base resume is completely untouched.
              </p>
            </div>

            <div className="text-right">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                ATS Compatibility
              </span>
              <div className="text-2xl font-black text-emerald-600">
                {tailorResult.atsReport?.overallScore || 85}/100
              </div>
            </div>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
              Tailored Professional Summary:
            </span>
            <p className="text-xs text-slate-700 leading-relaxed italic">
              "{tailorResult.tailoredResume?.professionalSummary?.summary}"
            </p>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
              Keywords Aligned with Employer:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {tailorResult.atsReport?.matchedKeywords?.map((kw: string, idx: number) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200"
                >
                  ✓ {kw}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-100">
            <button
              onClick={() => router.push('/dashboard/versions')}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
            >
              View Saved Resume Versions
            </button>
            <button
              onClick={() => router.push(`/dashboard/cover-letter?resumeId=${selectedResumeId}&jobTitle=${encodeURIComponent(targetJobTitle)}&company=${encodeURIComponent(targetCompany)}`)}
              className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs rounded-xl border border-indigo-200 transition-colors"
            >
              Generate Matching Cover Letter
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TailorResumePage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs text-slate-400">Loading Tailoring Workspace...</div>}>
      <TailorResumeContent />
    </Suspense>
  );
}
