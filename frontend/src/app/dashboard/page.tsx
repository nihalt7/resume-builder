'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  FileText,
  Plus,
  UploadCloud,
  Sparkles,
  Target,
  FileCheck,
  Download,
  Edit,
  Trash2,
  Calendar,
  CheckCircle2,
  ArrowRight,
  Loader2,
  Layers,
} from 'lucide-react';
import { api } from '@/services/api';
import { useAuthStore } from '@/store/useAuthStore';
import { IResumeData } from '@/types';
import { RazorpayModal } from '@/components/payment/RazorpayModal';

export default function DashboardOverviewPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [resumes, setResumes] = useState<IResumeData[]>([]);
  const [versionsCount, setVersionsCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [activePaymentResume, setActivePaymentResume] = useState<IResumeData | null>(null);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [resumesRes, versionsRes] = await Promise.all([
        api.get('/resumes'),
        api.get('/versions'),
      ]);

      if (resumesRes.data.success) {
        setResumes(resumesRes.data.data || []);
      }
      if (versionsRes.data.success) {
        setVersionsCount(versionsRes.data.data?.length || 0);
      }
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleCreateNewResume = async () => {
    try {
      const res = await api.post('/resumes', {
        title: 'Untitled Resume',
        templateId: 'modern-professional',
        personalInfo: {
          fullName: user?.name || 'Candidate Name',
          email: user?.email || '',
          phone: '',
          professionalTitle: 'Professional Title',
          location: '',
        },
        professionalSummary: {
          headline: '',
          summary: '',
        },
        workExperience: [],
        education: [],
        skills: [{ category: 'Technical Skills', items: [] }],
        projects: [],
        certifications: [],
        languages: [],
        awards: [],
        volunteer: [],
        sectionOrder: ['personalInfo', 'professionalSummary', 'workExperience', 'education', 'skills', 'projects'],
      });

      if (res.data.success && res.data.data._id) {
        router.push(`/dashboard/builder/${res.data.data._id}`);
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to create resume');
    }
  };

  const handleDeleteResume = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm('Are you sure you want to delete this resume?')) return;
    try {
      await api.delete(`/resumes/${id}`);
      setResumes(resumes.filter((r) => r._id !== id));
    } catch (err: any) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  const handleDownloadClick = (resume: IResumeData, e: React.MouseEvent) => {
    e.stopPropagation();
    if (resume.isPurchased) {
      window.open(`/api/resumes/${resume._id}/download/pdf`, '_blank');
    } else {
      setActivePaymentResume(resume);
    }
  };

  const totalPurchased = resumes.filter((r) => r.isPurchased).length;

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-2xl font-bold text-slate-950">
            Welcome back, {user?.name?.split(' ')[0] || 'Professional'} 👋
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Build, tailor, and analyze your job applications from one unified command center.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/dashboard/import"
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5"
          >
            <UploadCloud className="w-3.5 h-3.5" />
            <span>Import Document</span>
          </Link>
          <button
            onClick={handleCreateNewResume}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-sm transition-all flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5 text-emerald-400" />
            <span>Create New Resume</span>
          </button>
        </div>
      </div>

      {/* Stats Counter Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
            Total Resumes
          </span>
          <div className="text-2xl font-black text-slate-900 mt-1">{resumes.length}</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
            Tailored Versions
          </span>
          <div className="text-2xl font-black text-indigo-600 mt-1">{versionsCount}</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
            Purchased Passes
          </span>
          <div className="text-2xl font-black text-emerald-600 mt-1">
            {totalPurchased}{' '}
            <span className="text-xs font-normal text-slate-400">resumes</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
            Download Price
          </span>
          <div className="text-2xl font-black text-slate-900 mt-1">
            ₹9 <span className="text-xs font-normal text-slate-400">PDF+DOCX</span>
          </div>
        </div>
      </div>

      {/* Quick Launchpad Actions */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Link
            href="/dashboard/tailor"
            className="p-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-all group"
          >
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="text-xs font-bold text-slate-900">AI Tailor Resume</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Target specific JD</div>
          </Link>

          <Link
            href="/dashboard/ats-score"
            className="p-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-all group"
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
              <Target className="w-4 h-4" />
            </div>
            <div className="text-xs font-bold text-slate-900">ATS Score Check</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Deterministic 100 pts</div>
          </Link>

          <Link
            href="/dashboard/job-analyzer"
            className="p-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-all group"
          >
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
              <FileCheck className="w-4 h-4" />
            </div>
            <div className="text-xs font-bold text-slate-900">Analyse Job Desc</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Extract keywords & skills</div>
          </Link>

          <Link
            href="/dashboard/cover-letter"
            className="p-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-all group"
          >
            <div className="w-8 h-8 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
              <FileText className="w-4 h-4" />
            </div>
            <div className="text-xs font-bold text-slate-900">Cover Letter</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Personalized generator</div>
          </Link>
        </div>
      </div>

      {/* Resumes Collection */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-slate-900">Your Resumes</h2>
          <span className="text-xs text-slate-400">
            {resumes.length} document{resumes.length === 1 ? '' : 's'}
          </span>
        </div>

        {loading ? (
          <div className="h-48 flex items-center justify-center text-slate-400 text-xs">
            <Loader2 className="w-5 h-5 animate-spin mr-2" />
            <span>Loading resumes...</span>
          </div>
        ) : resumes.length === 0 ? (
          <div className="bg-white rounded-2xl border-2 border-dashed border-slate-200 p-12 text-center">
            <FileText className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h4 className="font-bold text-slate-800 text-sm">No Resumes Found</h4>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              Get started by creating your first resume or importing an existing PDF/DOCX file.
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <button
                onClick={handleCreateNewResume}
                className="px-4 py-2 bg-slate-900 text-white font-bold text-xs rounded-xl shadow-xs"
              >
                Create From Scratch
              </button>
              <Link
                href="/dashboard/import"
                className="px-4 py-2 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl"
              >
                Import Existing File
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {resumes.map((r) => (
              <div
                key={r._id}
                onClick={() => router.push(`/dashboard/builder/${r._id}`)}
                className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-slate-900 text-sm group-hover:text-indigo-600 transition-colors truncate">
                      {r.title}
                    </h3>
                    <div className="flex items-center gap-1">
                      {r.isPurchased ? (
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Unlocked
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                          Free Preview
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 mt-1 truncate">
                    {r.personalInfo?.professionalTitle || 'Software Professional'}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="capitalize">{r.templateId?.replace('-', ' ') || 'Modern'}</span>
                    <span>{r.workExperience?.length || 0} Positions</span>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      router.push(`/dashboard/builder/${r._id}`);
                    }}
                    className="flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-indigo-600"
                  >
                    <Edit className="w-3.5 h-3.5" />
                    <span>Open Editor</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => handleDownloadClick(r, e)}
                      className={`flex items-center gap-1 px-2.5 py-1 text-xs font-bold rounded-lg transition-colors ${
                        r.isPurchased
                          ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                          : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      <Download className="w-3 h-3" />
                      <span>{r.isPurchased ? 'Download' : '₹9 Download'}</span>
                    </button>

                    <button
                      onClick={(e) => handleDeleteResume(r._id!, e)}
                      className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                      title="Delete resume"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Razorpay Modal */}
      {activePaymentResume && (
        <RazorpayModal
          isOpen={!!activePaymentResume}
          onClose={() => setActivePaymentResume(null)}
          resumeId={activePaymentResume._id!}
          resumeTitle={activePaymentResume.title}
          onSuccess={() => {
            fetchDashboardData();
          }}
        />
      )}
    </div>
  );
}

