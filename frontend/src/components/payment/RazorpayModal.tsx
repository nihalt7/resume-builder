'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, FileText, Download, ShieldCheck, Sparkles, X, ArrowRight, Loader2 } from 'lucide-react';
import confetti from 'canvas-confetti';
// import { api } from '@/services/api';
// import { useResumeStore } from '@/store/useResumeStore';

interface RazorpayModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeId: string;
  resumeTitle?: string;
  onSuccess: () => void;
}

/* --- PAYMENT GATEWAY DISABLED TEMPORARILY ---
declare global {
  interface Window {
    Razorpay: any;
  }
}
------------------------------------------- */

export const RazorpayModal: React.FC<RazorpayModalProps> = ({
  isOpen,
  onClose,
  resumeId,
  resumeTitle = 'My Resume',
  onSuccess,
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSuccessState, setIsSuccessState] = useState(false);

  /* --- PAYMENT GATEWAY DISABLED TEMPORARILY ---
  const loadRazorpayScript = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (typeof window !== 'undefined' && window.Razorpay) {
        return resolve(true);
      }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };
  ------------------------------------------- */

  const handlePayment = async () => {
    // --- DIRECT FREE UNLOCK (TEMPORARY) ---
    setLoading(true);
    setError(null);

    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
    });

    setIsSuccessState(true);
    onSuccess();
    setLoading(false);

    /* --- ORIGINAL RAZORPAY PAYMENT FLOW (UNCOMMENT TO RESTORE) ---
    try {
      setLoading(true);
      setError(null);

      // 1. Create order on backend (900 paise = ₹9)
      const orderRes = await api.post('/payments/create-order', { resumeId });
      const orderData = orderRes.data.data;

      if (orderData.alreadyPurchased) {
        onSuccess();
        onClose();
        return;
      }

      // 2. Load Razorpay SDK
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error('Failed to load secure Razorpay gateway. Please check your internet connection.');
      }

      // 3. Configure Checkout Options
      const options = {
        key: orderData.keyId || 'rzp_test_placeholder',
        amount: orderData.amount, // 900 paise
        currency: orderData.currency || 'INR',
        name: 'CraftCV',
        description: `Download Pass: ${resumeTitle}`,
        image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=100&h=100&fit=crop&crop=faces',
        order_id: orderData.orderId,
        handler: async (response: any) => {
          try {
            setLoading(true);
            // 4. Verify Payment Server-Side
            const verifyRes = await api.post('/payments/verify', {
              resumeId,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });

            if (verifyRes.data.success) {
              // Celebrate with confetti
              confetti({
                particleCount: 120,
                spread: 70,
                origin: { y: 0.6 },
              });
              setIsSuccessState(true);
              onSuccess();
            }
          } catch (verErr: any) {
            setError(verErr.response?.data?.message || 'Payment verification failed.');
          } finally {
            setLoading(false);
          }
        },
        prefill: {
          name: 'Job Seeker',
          email: 'user@craftcv.io',
        },
        theme: {
          color: '#0f172a',
        },
        modal: {
          ondismiss: () => {
            setLoading(false);
          },
        },
      };

      // Open Razorpay Checkout Window
      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', (resp: any) => {
        setError(`Payment failed: ${resp.error.description || 'Transaction declined'}`);
        setLoading(false);
      });
      rzp.open();
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'Payment initialization failed');
      setLoading(false);
    }
    --------------------------------------------------------------- */
  };

  const handleDownload = (format: 'pdf' | 'docx') => {
    const downloadUrl = `/api/resumes/${resumeId}/download/${format}`;
    window.open(downloadUrl, '_blank');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {!isSuccessState ? (
            <div className="p-7">
              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold mb-4">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span>Free Access Active</span>
              </div>

              {/* Title & Description */}
              <h3 className="text-2xl font-black tracking-tight text-slate-900">
                Your Resume Is Ready!
              </h3>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                Download your professionally formatted resume for <strong className="text-slate-900">Free</strong> during our launch period.
              </p>

              {/* Feature Checklist */}
              <div className="my-6 p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-2.5">
                <div className="flex items-center gap-2.5 text-sm text-slate-800 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>High-Fidelity PDF Format</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-slate-800 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Fully Editable Word DOCX Format</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-slate-800 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>No payment required • No hidden subscriptions</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-slate-800 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Unlimited repeat downloads for this resume</span>
                </div>
              </div>

              {/* --- PRICING CALLOUT COMMENTED OUT ---
              <div className="flex items-baseline justify-between py-2 border-b border-slate-100 mb-6">
                <div>
                  <span className="text-xs uppercase tracking-wider font-semibold text-slate-500">Total Due</span>
                  <div className="text-3xl font-black text-slate-950 flex items-baseline gap-1">
                    <span>₹9</span>
                    <span className="text-xs text-slate-500 font-normal">only</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="line-through text-xs text-slate-400 font-medium">Regular ₹99</span>
                  <div className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                    Save 91%
                  </div>
                </div>
              </div>
              --------------------------------------- */}

              {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg">
                  {error}
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-2.5">
                <button
                  onClick={handlePayment}
                  disabled={loading}
                  className="w-full py-3.5 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-slate-900/10 transition-all disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Unlocking Resume...</span>
                    </>
                  ) : (
                    <>
                      <span>Unlock & Download Free</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  disabled={loading}
                  className="w-full py-2.5 text-sm font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-50 rounded-lg transition-colors"
                >
                  Continue Editing
                </button>
              </div>

              {/* --- TRUST BADGE COMMENTED OUT ---
              <div className="mt-4 flex items-center justify-center gap-1.5 text-slate-400 text-[11px]">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>256-Bit SSL Encrypted • Powered by Razorpay</span>
              </div>
              ----------------------------------- */}
            </div>
          ) : (
            /* Success & Immediate Download Screen */
            <div className="p-8 text-center">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black text-slate-900">
                Resume Unlocked!
              </h3>
              <p className="text-sm text-slate-600 mt-1.5">
                Your resume is now unlocked for unlimited downloads in both formats.
              </p>

              <div className="my-6 space-y-3">
                <button
                  onClick={() => handleDownload('pdf')}
                  className="w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF Document</span>
                </button>

                <button
                  onClick={() => handleDownload('docx')}
                  className="w-full py-3 px-4 bg-white hover:bg-slate-50 text-slate-800 font-semibold border border-slate-300 rounded-xl flex items-center justify-center gap-2 transition-all"
                >
                  <FileText className="w-4 h-4 text-blue-600" />
                  <span>Download Editable Word (DOCX)</span>
                </button>
              </div>

              <button
                onClick={onClose}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800"
              >
                Back to Resume Editor
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
