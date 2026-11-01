import React from 'react';
import Link from 'next/link';
import { Sparkles, UploadCloud, Target, Cpu, FileText, Download, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Footer } from '@/components/common/Footer';

export default function FeaturesPage() {
  const featureList = [
    {
      icon: Cpu,
      title: 'AI Resume Builder & Dynamic Editor',
      desc: 'Create high-impact resumes from scratch or structured templates. Drag-and-drop sections, real-time A4 live rendering, and instant automatic saving ensure your changes are never lost.',
    },
    {
      icon: UploadCloud,
      title: 'Resume Import & AI Parsing',
      desc: 'Upload any existing PDF or DOCX resume. Our parser uses multi-tier text extraction and AI schema mapping to extract personal info, work timelines, education, and skills cleanly into the editor.',
    },
    {
      icon: Target,
      title: 'Deterministic ATS Score Engine',
      desc: 'Screen your resume against job descriptions using our transparent 100-point formula: 40% Keywords, 25% Skills, 15% Experience, 10% Education, and 10% Role alignment.',
    },
    {
      icon: Sparkles,
      title: 'AI Resume Tailoring for Specific Jobs',
      desc: 'Paste a target job description and watch the AI optimize your summary and bullet points to match the employer’s technical priorities without inventing false credentials.',
    },
    {
      icon: FileText,
      title: 'AI Cover Letter Generator',
      desc: 'Generate tailored, professional cover letters in seconds that mirror your resume experience and target the specific company values and role requirements.',
    },
    {
      icon: Download,
      title: 'Dual Export: PDF & Editable DOCX for ₹9',
      desc: 'A single ₹9 transaction unlocks both formats permanently for that resume. Enjoy unlimited repeat downloads with zero recurring charges or hidden subscriptions.',
    },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Platform Capabilities
          </span>
          <h1 className="text-4xl font-extrabold text-slate-950 mt-2">
            The Complete AI Career Suite
          </h1>
          <p className="mt-3 text-slate-600 text-sm">
            Everything engineered to elevate your job search from application to interview.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {featureList.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div key={idx} className="p-7 rounded-2xl bg-slate-50 border border-slate-200 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-indigo-600 flex items-center justify-center mb-5 shadow-xs">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">
                    {f.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center bg-slate-900 text-white rounded-3xl p-12 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold">Try All Features For Free</h2>
          <p className="text-xs text-slate-300 mt-2 max-w-lg mx-auto">
            Design your resume, run ATS checks, and preview your templates. Only pay ₹9 when you are ready to export.
          </p>
          <Link
            href="/register"
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs transition-all shadow-md"
          >
            <span>Get Started Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}

