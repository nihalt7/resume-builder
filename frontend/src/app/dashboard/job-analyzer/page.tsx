'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FileCheck, Sparkles, Target, ArrowRight, Loader2, Tag, Check, Briefcase, Award } from 'lucide-react';
import { api } from '@/services/api';
import { IJobDescription } from '@/types';

export default function JobAnalyzerPage() {
  const router = useRouter();
  const [jobText, setJobText] = useState('');
  const [targetTitle, setTargetTitle] = useState('');
  const [targetCompany, setTargetCompany] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<any | null>(null);
  const [savedJdId, setSavedJdId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobText.trim() || jobText.trim().length < 20) {
      setError('Please provide at least 20 characters of the job description text.');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const res = await api.post('/ai/analyze-job', {
        rawText: jobText,
        title: targetTitle,
        company: targetCompany,
      });

      if (res.data.success && res.data.data) {
        setAnalysis(res.data.data.analysis);
        if (res.data.data.jobDescription?._id) {
          setSavedJdId(res.data.data.jobDescription._id);
        }
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Job description analysis failed.');
    } finally {
      setLoading(false);
    }
  };

  const sampleJD = `Senior Full Stack Developer at Spotify
Location: Remote / Mumbai
Experience: 3-5 years

We are looking for a Senior Full Stack Developer proficient in React, Next.js, TypeScript, and Node.js.
Key Responsibilities:
- Design and deploy resilient microservices handling high concurrency.
- Collaborate with product designers on intuitive web interfaces.
- Work with Docker, Kubernetes, and AWS cloud infrastructure.
- Write clean automated tests using Jest and Cypress.

Required Qualifications:
- Bachelor's degree in Computer Science or equivalent practical experience.
- Deep expertise in JavaScript, TypeScript, React, and REST APIs.
- Experience with MongoDB and PostgreSQL databases.`;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Page Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-semibold mb-2">
          <FileCheck className="w-3.5 h-3.5 text-amber-600" />
          <span>Semantic Requirement Extraction</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-950">
          Job Description Analyzer
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Paste any job posting from LinkedIn, Indeed, or career pages. Our AI parses technical skills, experience prerequisites, and keyword density.
        </p>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl">
          {error}
        </div>
      )}

      {/* Input Form */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Job Title (Optional)
            </label>
            <input
              type="text"
              value={targetTitle}
              onChange={(e) => setTargetTitle(e.target.value)}
              placeholder="e.g. Senior Full Stack Developer"
              className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Company Name (Optional)
            </label>
            <input
              type="text"
              value={targetCompany}
              onChange={(e) => setTargetCompany(e.target.value)}
              placeholder="e.g. Spotify / Google"
              className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white"
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="block text-xs font-semibold text-slate-700">
              Paste Full Job Description *
            </label>
            <button
              type="button"
              onClick={() => {
                setJobText(sampleJD);
                setTargetTitle('Senior Full Stack Developer');
                setTargetCompany('Spotify');
              }}
              className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800"
            >
              Load Sample JD
            </button>
          </div>
          <textarea
            rows={7}
            value={jobText}
            onChange={(e) => setJobText(e.target.value)}
            placeholder="Paste complete job description text here..."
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
              <span>Analyzing Job Description & Extracting Schema...</span>
            </>
          ) : (
            <>
              <span>Run Job Analysis</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>

      {/* Analysis Report Display */}
      {analysis && (
        <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-4 border-b border-slate-100">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                Job Analysis Report
              </span>
              <h2 className="text-xl font-bold text-slate-950 mt-1">
                {analysis.title} at {analysis.company}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Required Experience: <strong className="text-slate-800">{analysis.requiredExperience}</strong>
              </p>
            </div>

            <button
              onClick={() => router.push(`/dashboard/tailor?title=${encodeURIComponent(analysis.title)}&company=${encodeURIComponent(analysis.company)}`)}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-sm transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Tailor My Resume For This Role</span>
            </button>
          </div>

          {/* Technical Skills Tags */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
              Required Technical Skills:
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {analysis.technicalSkills?.map((skill: string, idx: number) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Soft Skills Tags */}
          {analysis.softSkills && analysis.softSkills.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Core Soft Skills & Methodologies:
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {analysis.softSkills.map((skill: string, idx: number) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Important Search Keywords */}
          {analysis.importantKeywords && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                High-Frequency ATS Keywords:
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {analysis.importantKeywords.map((kw: string, idx: number) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-emerald-50 text-emerald-800 border border-emerald-200"
                  >
                    #{kw}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Responsibilities */}
          {analysis.responsibilities && (
            <div className="pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Key Responsibilities Identified:
              </h3>
              <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-slate-700">
                {analysis.responsibilities.map((resp: string, idx: number) => (
                  <li key={idx}>{resp}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

