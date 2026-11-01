import React from 'react';
import { Footer } from '@/components/common/Footer';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="max-w-4xl mx-auto px-4 py-16 flex-1 text-slate-800 text-xs leading-relaxed space-y-6">
        <h1 className="text-3xl font-extrabold text-slate-950 mb-2">
          Terms & Conditions & Commercial Policy
        </h1>
        <p className="text-slate-500 text-[11px]">
          Last revised: January 2026 • CraftCV SaaS
        </p>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">1. Commercial Model & Pricing</h2>
          <p>
            CraftCV provides free resume creation, editing, template styling, and real-time live preview. When exporting or downloading a finished resume document, a one-time fee of <strong>₹9 (Nine Indian Rupees)</strong> is charged per resume. This single payment unlocks both PDF and Microsoft Word (DOCX) formats permanently for that specific resume record.
          </p>
          <p>
            Unlimited repeat downloads of a purchased resume are provided without additional charge. Editing an already purchased resume does not require re-payment.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">2. No Recurring Subscriptions</h2>
          <p>
            CraftCV does not engage in auto-renewing or recurring subscriptions. Payments are made through secure payment channels powered by Razorpay. Users are never billed recurring monthly charges without explicit user initiation.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">3. AI Service Usage & Data Integrity</h2>
          <p>
            Our AI assistance tools are designed to optimize phrasing, correct grammar, and identify relevant keywords. Our algorithms are instructed never to fabricate false qualifications, fraudulent employment dates, or nonexistent degrees. The candidate maintains sole legal responsibility for the veracity of the information contained within their submitted job applications.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">4. ATS Compatibility Disclaimers</h2>
          <p>
            Our ATS Score Analyzer uses deterministic weighted heuristics to estimate compatibility against standard applicant tracking systems. Because individual employers configure screening filters uniquely, CraftCV does not guarantee employment offers or interview invitations.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">5. Refund & Download Recovery Policy</h2>
          <p>
            If a technical failure prevents the generation or download of a purchased document after payment verification, our server automatically preserves the unlocked status on your account, enabling immediate re-download via the user dashboard. For assistance, contact support@craftcv.io.
          </p>
        </section>
      </div>
      <Footer />
    </div>
  );
}

