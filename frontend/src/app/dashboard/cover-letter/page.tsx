'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { FileText, Sparkles, Copy, Check, Download, Loader2, ArrowRight } from 'lucide-react';
import { api } from '@/services/api';
import { IResumeData, ICoverLetter } from '@/types';

function CoverLetterContent() {
  const searchParams = useSearchParams();
  const prefillResumeId = searchParams?.get('resumeId');
  const prefillJobTitle = searchParams?.get('jobTitle');
  const prefillCompany = searchParams?.get('company');

  const [resumes, setResumes] = useState<IResumeData[]>([]);
  const [selectedResumeId, setSelectedResumeId] = useState(prefillResumeId || '');
  const [jobTitle, setJobTitle] = useState(prefillJobTitle || '');
  const [companyName, setCompanyName] = useState(prefillCompany || '');
  const [jobDescription, setJobDescription] = useState('');
  const [tone, setTone] = useState<'professional' | 'enthusiastic' | 'concise' | 'confident'>('professional');
  const [loading, setLoading] = useState(false);
  const [letter, setLetter] = useState<ICoverLetter | null>(null);
  const [copied, setCopied] = useState(false);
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

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedResumeId || !jobTitle || !companyName) {
      setError('Please select a resume, job title, and company name.');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const res = await api.post('/ai/generate-cover-letter', {
        resumeId: selectedResumeId,
        jobTitle,
        companyName,
        jobDescription,
        tone,
      });

      if (res.data.success && res.data.data) {
        setLetter(res.data.data);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to generate cover letter.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (letter?.content?.fullLetterText) {
      navigator.clipboard.writeText(letter.content.fullLetterText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-50 text-violet-800 text-xs font-semibold mb-2">
          <Sparkles className="w-3.5 h-3.5 text-violet-600" />
          <span>Tailored Narrative Generator</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-950">
          AI Cover Letter Generator
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Generate an engaging, personalized cover letter directly mapped from your resume experience and customized for the hiring company.
        </p>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl">
          {error}
        </div>
      )}

      {/* Input Form */}
      <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Select Resume *
            </label>
            <select
              value={selectedResumeId}
              onChange={(e) => setSelectedResumeId(e.target.value)}
              className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white font-medium"
            >
              {resumes.map((r) => (
                <option key={r._id} value={r._id}>
                  {r.title} ({r.personalInfo?.fullName})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Target Job Title *
            </label>
            <input
              type="text"
              required
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              placeholder="e.g. Senior Frontend Developer"
              className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Company Name *
            </label>
            <input
              type="text"
              required
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g. Razorpay / Google"
              className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Tone of Voice
          </label>
          <div className="flex flex-wrap gap-2">
            {(['professional', 'enthusiastic', 'concise', 'confident'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTone(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                  tone === t
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Job Description (Optional context for deeper alignment)
          </label>
          <textarea
            rows={4}
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste job description highlights here..."
            className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white leading-relaxed"
          />
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-violet-400" />
              <span>Generating Targeted Cover Letter...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-violet-400" />
              <span>Generate Tailored Cover Letter</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>

      {/* Generated Result */}
      {letter && (
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-violet-700 bg-violet-50 px-2.5 py-0.5 rounded-full border border-violet-200">
                Generated Cover Letter
              </span>
              <h2 className="text-xl font-bold text-slate-950 mt-1">
                Application for {letter.jobTitle} at {letter.companyName}
              </h2>
            </div>

            <button
              onClick={handleCopy}
              className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Copied to Clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Letter</span>
                </>
              )}
            </button>
          </div>

          <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-800 leading-relaxed font-sans whitespace-pre-wrap">
            {letter.content?.fullLetterText}
          </div>
        </div>
      )}
    </div>
  );
}

export default function CoverLetterPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs text-slate-400">Loading Cover Letter Generator...</div>}>
      <CoverLetterContent />
    </Suspense>
  );
}
