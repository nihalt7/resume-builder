'use client';

import React, { useEffect, useState } from 'react';
import { CreditCard, Download, FileText, CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import { api } from '@/services/api';

export default function PaymentsPage() {
  const [purchases, setPurchases] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/payments/history').then((res) => {
      if (res.data.success) {
        setPurchases(res.data.data || []);
      }
      setLoading(false);
    });
  }, []);

  const handleDownload = (resumeId: string, format: 'pdf' | 'docx') => {
    window.open(`/api/resumes/${resumeId}/download/${format}`, '_blank');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold mb-2">
          <CreditCard className="w-3.5 h-3.5 text-emerald-600" />
          <span>Pay-As-You-Go Audit</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-950">
          Purchases & Download Passes
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Every ₹9 transaction unlocks permanent unlimited downloads for both PDF and DOCX formats for that resume.
        </p>
      </div>

      {loading ? (
        <div className="h-48 flex items-center justify-center text-slate-400 text-xs">
          <Loader2 className="w-5 h-5 animate-spin mr-2" />
          <span>Loading transactions...</span>
        </div>
      ) : purchases.length === 0 ? (
        <div className="bg-white rounded-2xl border-2 border-dashed border-slate-200 p-12 text-center space-y-2">
          <CreditCard className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="font-bold text-slate-800 text-sm">No Download Purchases Yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            You can create, edit, and preview resumes for free. When you download a resume, a one-time ₹9 pass will appear here.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span className="font-bold text-slate-800">
              {purchases.length} Purchase Pass{purchases.length === 1 ? '' : 'es'}
            </span>
            <div className="flex items-center gap-1 text-emerald-700">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Razorpay Verified</span>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {purchases.map((p) => {
              const resume = p.resumeId || {};
              const resumeId = typeof resume === 'string' ? resume : resume._id;
              const title = typeof resume === 'object' && resume.title ? resume.title : 'Purchased Resume';

              return (
                <div key={p._id} className="p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-slate-900 text-sm">{title}</h4>
                      <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold px-2 py-0.5 rounded-full">
                        Paid • Unlimited Downloads
                      </span>
                    </div>

                    <div className="text-xs text-slate-400 mt-1 space-x-2">
                      <span>Order: {p.razorpayOrderId}</span>
                      <span>•</span>
                      <span>{new Date(p.createdAt).toLocaleDateString()}</span>
                      <span>•</span>
                      <strong className="text-slate-700">₹{(p.amount / 100).toFixed(2)} INR</strong>
                    </div>
                  </div>

                  {/* Direct Download Actions */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleDownload(resumeId, 'pdf')}
                      className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1 shadow-xs"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>PDF</span>
                    </button>

                    <button
                      onClick={() => handleDownload(resumeId, 'docx')}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg transition-colors flex items-center gap-1 border border-slate-200"
                    >
                      <FileText className="w-3.5 h-3.5 text-blue-600" />
                      <span>DOCX</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

