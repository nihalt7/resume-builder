'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  FileText,
  UploadCloud,
  Cpu,
  Target,
  Download,
  ShieldCheck,
  Zap,
  HelpCircle,
  Eye,
  Check,
  Star,
} from 'lucide-react';
import { Footer } from '@/components/common/Footer';
import { TEMPLATE_NAMES } from '@/components/templates/TemplateRenderer';
import { TemplateId } from '@/types';

export default function LandingPage() {
  const [selectedTemplateTab, setSelectedTemplateTab] = useState<TemplateId>('modern-professional');

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-20 pb-20 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          {/* Launch Pill */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 text-white text-xs font-semibold mb-8 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>AI-Powered Job Application SaaS</span>
            <span className="text-slate-400">•</span>
            <span className="text-emerald-300 font-bold">₹9 Per Download Only</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-950 tracking-tight max-w-4xl mx-auto leading-[1.1]"
          >
            Create Professional Resumes. Tailored by AI.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-emerald-600">
              Only ₹9.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed"
          >
            Build ATS-friendly resumes, import existing documents with AI parsing, match job descriptions with 100% deterministic ATS scores, and download both PDF & Word for just ₹9.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5"
          >
            <Link
              href="/register"
              className="w-full sm:w-auto px-7 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl shadow-lg shadow-slate-900/10 flex items-center justify-center gap-2 text-sm transition-all"
            >
              <span>Build My Resume (Free)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/dashboard/import"
              className="w-full sm:w-auto px-7 py-3.5 bg-white hover:bg-slate-50 text-slate-800 font-bold border border-slate-200 rounded-xl shadow-xs flex items-center justify-center gap-2 text-sm transition-all"
            >
              <UploadCloud className="w-4 h-4 text-indigo-600" />
              <span>Import Existing PDF / DOCX</span>
            </Link>
          </motion.div>

          {/* Trust Guarantees */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 font-medium">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Free Creation & Live Preview</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>₹9 One-Time Download</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Zero Recurring Subscriptions</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Both PDF + DOCX Included</span>
            </div>
          </div>
        </div>
      </section>

      {/* Live Value Proposition Grid */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">
              SaaS Engine Architecture
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-950">
              Everything You Need to Land Interviews
            </h3>
            <p className="mt-3 text-slate-600 text-sm">
              We replaced bloated monthly subscription tools with an honest, pay-as-you-go commercial platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-5">
                <UploadCloud className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">
                AI Resume Import & Parsing
              </h4>
              <p className="text-slate-600 text-xs leading-relaxed">
                Upload your old PDF or DOCX file. Our document extraction and AI parser automatically categorize your work experience, degrees, and skills directly into our live editor.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5">
                <Target className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">
                Deterministic ATS Scoring
              </h4>
              <p className="text-slate-600 text-xs leading-relaxed">
                No random or hallucinated numbers. Our algorithmic engine weights keywords (40%), skills (25%), experience (15%), education (10%), and role alignment (10%) with pinpoint repeatability.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5">
                <Cpu className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">
                1-Click Resume Tailoring
              </h4>
              <p className="text-slate-600 text-xs leading-relaxed">
                Paste any job description from LinkedIn or Indeed. The AI intelligently aligns your professional summary and experience bullet points to match the target role without fabricating facts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Templates Showcase Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                8 Designer Styles
              </span>
              <h3 className="text-3xl font-extrabold text-slate-950 mt-1">
                Engineered for High ATS Readability
              </h3>
            </div>
            <Link
              href="/register"
              className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-indigo-600"
            >
              <span>Explore All Templates in Editor</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Template Grid Preview Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {Object.entries(TEMPLATE_NAMES).map(([id, tpl]) => (
              <div
                key={id}
                onClick={() => setSelectedTemplateTab(id as TemplateId)}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  selectedTemplateTab === id
                    ? 'border-slate-900 bg-slate-50 shadow-md'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="w-full h-36 bg-slate-100 rounded-lg mb-3 flex items-center justify-center border border-slate-200 p-2">
                  <div className="w-full h-full bg-white rounded border border-slate-200 p-2 flex flex-col justify-between">
                    <div className="w-12 h-1.5 bg-slate-800 rounded-full" />
                    <div className="space-y-1">
                      <div className="w-full h-1 bg-slate-200 rounded-full" />
                      <div className="w-3/4 h-1 bg-slate-200 rounded-full" />
                    </div>
                    <div className="w-1/2 h-1 bg-indigo-200 rounded-full" />
                  </div>
                </div>
                <div className="text-xs font-bold text-slate-900">{tpl.name}</div>
                <div className="text-[10px] text-slate-500 font-medium mt-0.5">{tpl.tag}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Honest Pricing Comparison */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Disruptive Pricing
            </span>
            <h3 className="text-3xl sm:text-5xl font-black mt-2">
              Why Pay ₹2,500/month For a Resume?
            </h3>
            <p className="mt-3 text-slate-300 text-sm">
              Competitor platforms trick users with recurring credit card subscriptions. CraftCV gives you full power for just ₹9.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* The Competitor Trap */}
            <div className="p-8 rounded-2xl bg-slate-800/60 border border-slate-700/80">
              <span className="text-xs font-bold uppercase text-red-400">Other Resume Sites</span>
              <h4 className="text-2xl font-bold mt-1 text-white">The Subscription Trap</h4>
              <div className="text-3xl font-black my-4 text-slate-400">
                ₹1,999 - ₹2,999 <span className="text-sm font-normal text-slate-500">/ month</span>
              </div>
              <ul className="space-y-3 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="text-red-400 font-bold">✕</span>
                  <span>Credit card required upfront</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-400 font-bold">✕</span>
                  <span>Sneaky monthly recurring rebills</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-400 font-bold">✕</span>
                  <span>Charged separately for PDF and DOCX</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-400 font-bold">✕</span>
                  <span>Difficult cancellation processes</span>
                </li>
              </ul>
            </div>

            {/* CraftCV Honest Model */}
            <div className="p-8 rounded-2xl bg-slate-850 border-2 border-emerald-500 relative shadow-2xl">
              <div className="absolute top-4 right-4 bg-emerald-500 text-slate-950 text-[10px] font-black uppercase px-2 py-0.5 rounded-full">
                Honest SaaS
              </div>
              <span className="text-xs font-bold uppercase text-emerald-400">CraftCV</span>
              <h4 className="text-2xl font-bold mt-1 text-white">Pay Per Resume</h4>
              <div className="text-4xl font-black my-4 text-emerald-400 flex items-baseline gap-1">
                <span>₹9</span>
                <span className="text-xs font-normal text-slate-300">one-time payment</span>
              </div>
              <ul className="space-y-3 text-xs text-slate-200">
                <li className="flex items-center gap-2 font-medium">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Resume creation, editing, and preview 100% FREE</span>
                </li>
                <li className="flex items-center gap-2 font-medium">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>One ₹9 payment unlocks BOTH PDF and DOCX</span>
                </li>
                <li className="flex items-center gap-2 font-medium">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Unlimited repeat downloads for your purchased resume</span>
                </li>
                <li className="flex items-center gap-2 font-medium">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>No card on file, no monthly fees, pay with UPI/QR code</span>
                </li>
              </ul>

              <Link
                href="/register"
                className="mt-6 w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl flex items-center justify-center gap-2 text-xs transition-all shadow-md"
              >
                <span>Start Creating Free</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer Banner */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center bg-slate-50 border border-slate-200 rounded-3xl p-12 shadow-xs">
          <h3 className="text-3xl font-extrabold text-slate-950">
            Ready to Accelerate Your Career?
          </h3>
          <p className="mt-2 text-sm text-slate-600 max-w-xl mx-auto">
            Join thousands of professionals landing interviews with ATS-optimized, AI-tailored resumes.
          </p>
          <div className="mt-6 flex justify-center">
            <Link
              href="/register"
              className="px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl shadow-lg flex items-center gap-2 text-sm transition-all"
            >
              <span>Build My Resume Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

