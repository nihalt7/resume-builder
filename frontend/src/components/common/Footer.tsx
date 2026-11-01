import React from 'react';
import Link from 'next/link';
import { Sparkles, Shield, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 mt-20 pt-16 pb-12 text-slate-600 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-100">
          {/* Col 1: Brand */}
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold">
                <Sparkles className="w-4 h-4 text-emerald-400" />
              </div>
              <span className="text-xl font-black tracking-tight text-slate-900">
                Craft<span className="text-indigo-600">CV</span>
              </span>
            </Link>
            <p className="text-xs text-slate-500 leading-relaxed">
              Commercial-grade AI Resume Builder and job application acceleration platform. Create, edit, and preview for free; download in PDF and DOCX for just ₹9.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md inline-block border border-emerald-200 font-semibold">
              <Shield className="w-3.5 h-3.5" />
              <span>Razorpay Verified Merchant</span>
            </div>
          </div>

          {/* Col 2: Product */}
          <div>
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-4">
              AI Solutions
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link href="/dashboard/builder/new" className="hover:text-slate-900">AI Resume Builder</Link></li>
              <li><Link href="/dashboard/import" className="hover:text-slate-900">Import & AI Parsing</Link></li>
              <li><Link href="/dashboard/tailor" className="hover:text-slate-900">Resume Tailoring</Link></li>
              <li><Link href="/dashboard/ats-score" className="hover:text-slate-900">ATS Score Analyzer</Link></li>
              <li><Link href="/dashboard/job-analyzer" className="hover:text-slate-900">Job Description Parser</Link></li>
              <li><Link href="/dashboard/cover-letter" className="hover:text-slate-900">Cover Letter Generator</Link></li>
            </ul>
          </div>

          {/* Col 3: Templates & Pricing */}
          <div>
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-4">
              Templates & Models
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link href="/features" className="hover:text-slate-900">Modern Professional</Link></li>
              <li><Link href="/features" className="hover:text-slate-900">Minimal ATS 100%</Link></li>
              <li><Link href="/features" className="hover:text-slate-900">Executive & C-Level</Link></li>
              <li><Link href="/features" className="hover:text-slate-900">Tech & Software Engineer</Link></li>
              <li><Link href="/pricing" className="hover:text-slate-900 font-bold text-slate-900">₹9 Per Resume Download</Link></li>
              <li><span className="text-slate-400">Zero Monthly Subscriptions</span></li>
            </ul>
          </div>

          {/* Col 4: Legal & Support */}
          <div>
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-4">
              Company & Legal
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link href="/contact" className="hover:text-slate-900">Contact & Support</Link></li>
              <li><Link href="/terms" className="hover:text-slate-900">Terms & Conditions</Link></li>
              <li><Link href="/terms" className="hover:text-slate-900">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-slate-900">Refund Policy (Immediate Re-download)</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} CraftCV SaaS. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            <span>Engineered with excellence for ambitious job seekers.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

