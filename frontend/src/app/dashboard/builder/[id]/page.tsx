'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Eye,
  Edit3,
  Download,
  Check,
  Sparkles,
  Layers,
  Palette,
  Loader2,
} from 'lucide-react';
import { useResumeStore } from '@/store/useResumeStore';
import { Toolbar } from '@/components/builder/Toolbar';
import { Canvas } from '@/components/builder/Canvas';
import { SectionTabs } from '@/components/builder/SectionTabs';
import { PersonalInfoForm } from '@/components/builder/PersonalInfoForm';
import { SummaryForm } from '@/components/builder/SummaryForm';
import { ExperienceForm } from '@/components/builder/ExperienceForm';
import { EducationForm } from '@/components/builder/EducationForm';
import { SkillsForm } from '@/components/builder/SkillsForm';
import { ProjectsForm } from '@/components/builder/ProjectsForm';
import { RazorpayModal } from '@/components/payment/RazorpayModal';
import { TEMPLATE_NAMES } from '@/components/templates/TemplateRenderer';
import { TemplateId } from '@/types';
import { api } from '@/services/api';

export default function BuilderPage() {
  const params = useParams();
  const router = useRouter();
  const resumeId = params?.id as string;

  const {
    resume,
    loadResume,
    setResume,
    selectedTemplate,
    setTemplate,
    isPaymentModalOpen,
    setPaymentModalOpen,
  } = useResumeStore();

  const [activeTab, setActiveTab] = useState('personalInfo');
  const [loading, setLoading] = useState(true);
  const [mobileTab, setMobileTab] = useState<'edit' | 'preview'>('edit');

  useEffect(() => {
    if (resumeId && resumeId !== 'new') {
      loadResume(resumeId).then(() => setLoading(false));
    } else if (resumeId === 'new') {
      // Create new draft on backend
      api.post('/resumes', { title: 'Untitled Resume' }).then((res) => {
        if (res.data.success && res.data.data._id) {
          router.replace(`/dashboard/builder/${res.data.data._id}`);
        }
      });
    }
  }, [resumeId, loadResume, router]);

  const handleDownloadDirect = (format: 'pdf' | 'docx') => {
    window.open(`/api/resumes/${resume._id}/download/${format}`, '_blank');
  };

  const renderActiveSectionForm = () => {
    switch (activeTab) {
      case 'personalInfo':
        return <PersonalInfoForm />;
      case 'summary':
        return <SummaryForm />;
      case 'experience':
        return <ExperienceForm />;
      case 'education':
        return <EducationForm />;
      case 'skills':
        return <SkillsForm />;
      case 'projects':
        return <ProjectsForm />;
      case 'templates':
        return (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900">Select Resume Template</h3>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(TEMPLATE_NAMES).map(([id, tpl]) => (
                <button
                  key={id}
                  onClick={() => setTemplate(id as TemplateId)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    selectedTemplate === id
                      ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="text-xs font-bold text-slate-900">{tpl.name}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">{tpl.tag}</div>
                </button>
              ))}
            </div>
          </div>
        );
      default:
        return <PersonalInfoForm />;
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-white text-slate-500 text-xs">
        <Loader2 className="w-5 h-5 animate-spin mr-2 text-indigo-600" />
        <span>Loading resume workspace...</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-100">
      {/* Top Header Navigation */}
      <header className="h-14 bg-white border-b border-slate-200 px-4 flex items-center justify-between z-40">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 px-2.5 py-1.5 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back to Dashboard</span>
          </Link>
          <div className="h-4 w-px bg-slate-200 hidden sm:block" />
          <span className="text-xs font-bold text-slate-900 truncate max-w-[200px]">
            {resume.title}
          </span>
        </div>

        {/* Mobile toggle Edit vs Preview */}
        <div className="flex md:hidden bg-slate-100 p-1 rounded-lg">
          <button
            onClick={() => setMobileTab('edit')}
            className={`px-3 py-1 rounded-md text-xs font-bold ${
              mobileTab === 'edit' ? 'bg-white shadow-xs text-slate-900' : 'text-slate-500'
            }`}
          >
            Edit
          </button>
          <button
            onClick={() => setMobileTab('preview')}
            className={`px-3 py-1 rounded-md text-xs font-bold ${
              mobileTab === 'preview' ? 'bg-white shadow-xs text-slate-900' : 'text-slate-500'
            }`}
          >
            Preview
          </button>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/dashboard/tailor?resumeId=${resume._id}`}
            className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 px-3 py-1.5 rounded-lg transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Tailor</span>
          </Link>

          <Link
            href={`/dashboard/ats-score?resumeId=${resume._id}`}
            className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-3 py-1.5 rounded-lg transition-colors"
          >
            <span>ATS Check</span>
          </Link>
        </div>
      </header>

      {/* Builder Toolbar */}
      <Toolbar
        onOpenPaymentModal={() => setPaymentModalOpen(true)}
        onDownloadDirect={handleDownloadDirect}
        isPurchased={!!resume.isPurchased}
      />

      {/* Main Workspace: Left Editor Sidebar + Right A4 Canvas */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Side: Editor Form */}
        <div
          className={`w-full md:w-[480px] lg:w-[540px] bg-white border-r border-slate-200 flex flex-col sm:flex-row z-10 ${
            mobileTab === 'preview' ? 'hidden md:flex' : 'flex'
          }`}
        >
          {/* Vertical Section Tabs */}
          <div className="sm:w-36 flex-shrink-0">
            <SectionTabs activeTab={activeTab} onTabChange={setActiveTab} />
          </div>

          {/* Form Scroll Area */}
          <div className="flex-1 overflow-y-auto p-5">{renderActiveSectionForm()}</div>
        </div>

        {/* Right Side: Live Canvas Preview */}
        <div className={`flex-1 flex flex-col ${mobileTab === 'edit' ? 'hidden md:flex' : 'flex'}`}>
          <Canvas />
        </div>
      </div>

      {/* ₹9 Payment Modal */}
      {isPaymentModalOpen && (
        <RazorpayModal
          isOpen={isPaymentModalOpen}
          onClose={() => setPaymentModalOpen(false)}
          resumeId={resume._id!}
          resumeTitle={resume.title}
          onSuccess={() => {
            loadResume(resume._id!);
          }}
        />
      )}
    </div>
  );
}

