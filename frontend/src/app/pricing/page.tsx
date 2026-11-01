import React from 'react';
import Link from 'next/link';
import { Check, ShieldCheck, ArrowRight, Sparkles, HelpCircle } from 'lucide-react';
import { Footer } from '@/components/common/Footer';

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
            Simple & Transparent
          </span>
          <h1 className="text-4xl font-extrabold text-slate-950 mt-2">
            No Subscriptions. Just ₹9 Per Resume.
          </h1>
          <p className="mt-3 text-slate-600 text-sm">
            Craft your resume with our AI tools at zero cost. Unlock both PDF and DOCX download formats with one simple payment of ₹9.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-20">
          {/* Free Tier */}
          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 shadow-xs flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase text-slate-500">Creation & Editing</span>
              <h3 className="text-2xl font-bold text-slate-900 mt-1">Free Forever</h3>
              <div className="text-4xl font-black text-slate-950 my-5">
                ₹0 <span className="text-xs font-normal text-slate-500">always free</span>
              </div>
              <ul className="space-y-3 text-xs text-slate-700">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Unlimited resume drafts & edits</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Access to all 8 professional templates</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Resume import (PDF & DOCX parsing)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Real-time A4 live canvas preview</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>AI assistant credits included</span>
                </li>
              </ul>
            </div>

            <Link
              href="/register"
              className="mt-8 w-full py-3 text-center text-xs font-bold bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl transition-colors"
            >
              Start For Free
            </Link>
          </div>

          {/* Paid Download Pass */}
          <div className="p-8 rounded-2xl bg-white border-2 border-slate-900 shadow-xl relative flex flex-col justify-between">
            <div className="absolute -top-3.5 right-6 bg-slate-900 text-white text-[10px] font-black uppercase px-3 py-1 rounded-full shadow-sm">
              Single Payment
            </div>
            <div>
              <span className="text-xs font-bold uppercase text-indigo-600">Download Pass</span>
              <h3 className="text-2xl font-bold text-slate-900 mt-1">Full Export Access</h3>
              <div className="text-4xl font-black text-slate-950 my-5 flex items-baseline gap-1">
                <span>₹9</span>
                <span className="text-xs font-normal text-slate-500">per resume</span>
              </div>
              <ul className="space-y-3 text-xs text-slate-700">
                <li className="flex items-center gap-2 font-medium">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Instant High-Fidelity PDF Export</span>
                </li>
                <li className="flex items-center gap-2 font-medium">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Fully Editable Microsoft Word DOCX Export</span>
                </li>
                <li className="flex items-center gap-2 font-medium">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Permanent unlock: unlimited repeat downloads</span>
                </li>
                <li className="flex items-center gap-2 font-medium">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Edit your resume anytime without paying again</span>
                </li>
                <li className="flex items-center gap-2 font-medium">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Zero monthly commitments or automatic renewals</span>
                </li>
              </ul>
            </div>

            <Link
              href="/register"
              className="mt-8 w-full py-3 text-center text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
            >
              <span>Build & Export for ₹9</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-slate-900 text-center mb-8">
            Frequently Asked Questions
          </h3>
          <div className="space-y-4">
            <div className="p-5 rounded-xl border border-slate-200 bg-slate-50">
              <h4 className="font-bold text-slate-900 text-xs">
                Does one ₹9 payment cover both PDF and DOCX formats?
              </h4>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Yes! When you complete the ₹9 payment for a resume, both the PDF and the editable Microsoft Word (DOCX) downloads are unlocked permanently.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-slate-200 bg-slate-50">
              <h4 className="font-bold text-slate-900 text-xs">
                What if I need to update my resume after paying?
              </h4>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                You can edit your purchased resume as many times as you like. All future downloads of that resume remain 100% free with unlimited repeats.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-slate-200 bg-slate-50">
              <h4 className="font-bold text-slate-900 text-xs">
                Is there any recurring subscription or monthly auto-debit?
              </h4>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Absolutely none. We do not store credit card tokens for recurring billing. Every ₹9 transaction is an explicit one-time UPI, card, or netbanking payment powered by Razorpay.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

