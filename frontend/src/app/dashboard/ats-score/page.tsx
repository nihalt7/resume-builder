'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Target,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  HelpCircle,
  Loader2,
  Check,
  Info,
} from 'lucide-react';
import { api } from '@/services/api';
import { IResumeData, IATSReport } from '@/types';

function ATSScoreContent() {
  const searchParams = useSearchParams();
  const prefillResumeId = searchParams?.get('resumeId');

  const [resumes, setResumes] = useState<IResumeData[]>([]);
  const [selectedResumeId, setSelectedResumeId] = useState(prefillResumeId || '');
  const [targetTitle, setTargetTitle] = useState('Senior Software Engineer');
  const [jobText, setJobText] = useState('');
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<IATSReport | null>(null);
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

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedResumeId) {
      setError('Please select a resume to test.');
      return;
    }
    if (!jobText.trim() || jobText.trim().length < 20) {
      setError('Please provide at least 20 characters of the target job description.');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const res = await api.post('/ats/analyze', {
        resumeId: selectedResumeId,
        jobDescription: {
          title: targetTitle,
          rawText: jobText,
        },
      });

      if (res.data.success && res.data.data) {
        setReport(res.data.data);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'ATS analysis failed.');
    } finally {
      setLoading(false);
    }
  };

  const sampleJD = `Senior Full Stack Developer
Experience Required: 3+ years
We are hiring for a Senior Developer with solid expertise in React, Next.js, TypeScript, Node.js, and MongoDB Atlas.
Responsibilities include designing scalable REST APIs, building accessible responsive UI, collaborating on Git workflows, and optimizing database latency.
Strong problem-solving and communication skills required.`;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Title */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold mb-2 border border-emerald-200">
          <Target className="w-3.5 h-3.5 text-emerald-600" />
          <span>Deterministic 100-Point Scoring</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-950">
          ATS Resume Compatibility Analyzer
        </h1>
        <p className="text-xs text-slate-500 mt-1 leading-relaxed">
          Test your resume against real job descriptions using our transparent 5-tier scoring algorithm. Identify missing keywords, verify skill overlap, and ensure your resume sails past screening filters.
        </p>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl">
          {error}
        </div>
      )}

      {/* Input Selection Form */}
      <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Select Resume to Test *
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
              value={targetTitle}
              onChange={(e) => setTargetTitle(e.target.value)}
              placeholder="e.g. Senior Software Engineer"
              className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white"
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="block text-xs font-semibold text-slate-700">
              Paste Target Job Description *
            </label>
            <button
              type="button"
              onClick={() => {
                setJobText(sampleJD);
                setTargetTitle('Senior Full Stack Developer');
              }}
              className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800"
            >
              Load Sample Job Description
            </button>
          </div>
          <textarea
            rows={6}
            value={jobText}
            onChange={(e) => setJobText(e.target.value)}
            placeholder="Paste job description requirements here..."
            className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white leading-relaxed"
          />
        </div>

        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
              <span>Calculating Deterministic ATS Match Metrics...</span>
            </>
          ) : (
            <>
              <Target className="w-4 h-4 text-emerald-400" />
              <span>Run ATS Compatibility Check</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>

      {/* ATS Report Results */}
      {report && (
        <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm space-y-7">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-100">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Compatibility Rating
              </span>
              <h2 className="text-xl font-bold text-slate-950 mt-0.5">
                ATS Compatibility Report
              </h2>
              <p className="text-xs text-slate-500">
                Transparent breakdown based on keyword frequency, skills overlap, and domain relevance.
              </p>
            </div>

            <div className="flex items-baseline gap-2 bg-slate-50 px-5 py-3 rounded-2xl border border-slate-200">
              <span className="text-4xl font-black text-slate-950">
                {report.overallScore}
              </span>
              <span className="text-sm font-semibold text-slate-400">/ 100</span>
            </div>
          </div>

          {/* Breakdown */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Deterministic Scoring Breakdown:
            </h3>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>Keyword Match (Weight 40%)</span>
                <span>{report.breakdown.keywordMatchScore} / 40 pts</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-600 rounded-full"
                  style={{ width: `${(report.breakdown.keywordMatchScore / 40) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>Skills Overlap (Weight 25%)</span>
                <span>{report.breakdown.skillsMatchScore} / 25 pts</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full"
                  style={{ width: `${(report.breakdown.skillsMatchScore / 25) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>Experience Relevance (Weight 15%)</span>
                <span>{report.breakdown.experienceScore} / 15 pts</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-500 rounded-full"
                  style={{ width: `${(report.breakdown.experienceScore / 15) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>Education Match (Weight 10%)</span>
                <span>{report.breakdown.educationScore} / 10 pts</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-violet-500 rounded-full"
                  style={{ width: `${(report.breakdown.educationScore / 10) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>Role & Title Alignment (Weight 10%)</span>
                <span>{report.breakdown.roleAlignmentScore} / 10 pts</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-500 rounded-full"
                  style={{ width: `${(report.breakdown.roleAlignmentScore / 10) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Keywords */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3">
            <div className="p-4 bg-emerald-50/50 rounded-xl border border-emerald-100">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5 mb-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Matched Keywords ({report.matchedKeywords.length})</span>
              </span>
              <div className="flex flex-wrap gap-1">
                {report.matchedKeywords.map((kw, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded text-[11px] font-medium bg-white text-emerald-800 border border-emerald-200"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 bg-red-50/50 rounded-xl border border-red-100">
              <span className="text-xs font-bold uppercase tracking-wider text-red-800 flex items-center gap-1.5 mb-2">
                <XCircle className="w-4 h-4 text-red-600" />
                <span>Missing Keywords ({report.missingKeywords.length})</span>
              </span>
              <div className="flex flex-wrap gap-1">
                {report.missingKeywords.length > 0 ? (
                  report.missingKeywords.map((kw, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded text-[11px] font-medium bg-white text-red-700 border border-red-200"
                    >
                      {kw}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-slate-500">None! All key terms covered.</span>
                )}
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
              Actionable Improvement Recommendations:
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {report.improvementSuggestions.map((sugg, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-indigo-600 font-bold">•</span>
                  <span>{sugg}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-start gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-500">
            <Info className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
            <span>
              Disclaimer: ATS compatibility scores are deterministic mathematical estimates. Because specific applicant tracking systems vary by corporate configuration, scores serve as optimization benchmarks rather than hiring guarantees.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ATSScorePage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs text-slate-400">Loading ATS Analyzer...</div>}>
      <ATSScoreContent />
    </Suspense>
  );
}
