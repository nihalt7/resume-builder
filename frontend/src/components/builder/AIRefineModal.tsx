'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Check, RefreshCw, ArrowRight, Wand2, Loader2, Edit3 } from 'lucide-react';
import { api } from '@/services/api';

interface AIRefineModalProps {
  isOpen: boolean;
  onClose: () => void;
  originalText: string;
  context?: string;
  onAccept: (refinedText: string) => void;
}

const REFINE_ACTIONS = [
  'Add Action Verbs',
  'Improve Writing',
  'Make Professional',
  'Optimise for ATS',
  'Shorten Content',
  'Expand Content',
  'Fix Grammar',
];

export const AIRefineModal: React.FC<AIRefineModalProps> = ({
  isOpen,
  onClose,
  originalText,
  context = 'Professional Resume Section',
  onAccept,
}) => {
  const [selectedAction, setSelectedAction] = useState(REFINE_ACTIONS[0]);
  const [loading, setLoading] = useState(false);
  const [improvedText, setImprovedText] = useState(originalText);
  const [explanation, setExplanation] = useState('');
  const [isEditingManually, setIsEditingManually] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRefine = async (actionToUse = selectedAction) => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.post('/ai/refine-resume', {
        action: actionToUse,
        text: originalText,
        context,
      });

      if (res.data.success && res.data.data) {
        setImprovedText(res.data.data.improved);
        setExplanation(res.data.data.explanation);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'AI refinement request failed');
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptChanges = () => {
    onAccept(improvedText);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-indigo-100 text-indigo-700 rounded-lg">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-base">
                  AI Resume Assistant & Polish
                </h3>
                <p className="text-xs text-slate-500">
                  Select an enhancement objective to refine your wording
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-200/60"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6">
            {/* Action Badges */}
            <div className="mb-5">
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                Enhancement Objective:
              </label>
              <div className="flex flex-wrap gap-2">
                {REFINE_ACTIONS.map((action) => (
                  <button
                    key={action}
                    onClick={() => {
                      setSelectedAction(action);
                      handleRefine(action);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      selectedAction === action
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {action}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg">
                {error}
              </div>
            )}

            {/* Side-by-Side Comparison as requested in Section 12 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
              {/* Left: Original Content */}
              <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/70">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                  Original Content
                </span>
                <div className="text-xs text-slate-700 leading-relaxed max-h-56 overflow-y-auto whitespace-pre-wrap">
                  {originalText || '(No text provided)'}
                </div>
              </div>

              {/* Right: Improved Content */}
              <div className="border-2 border-indigo-200 rounded-xl p-4 bg-indigo-50/20 relative">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-indigo-600" />
                    <span>AI Improved Content</span>
                  </span>
                  <button
                    onClick={() => setIsEditingManually(!isEditingManually)}
                    className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
                  >
                    <Edit3 className="w-3 h-3" />
                    <span>{isEditingManually ? 'Lock' : 'Edit Manually'}</span>
                  </button>
                </div>

                {loading ? (
                  <div className="h-44 flex flex-col items-center justify-center text-indigo-600 gap-2">
                    <Loader2 className="w-6 h-6 animate-spin" />
                    <span className="text-xs font-medium">Refining content with AI...</span>
                  </div>
                ) : isEditingManually ? (
                  <textarea
                    value={improvedText}
                    onChange={(e) => setImprovedText(e.target.value)}
                    rows={7}
                    className="w-full text-xs text-slate-800 bg-white border border-indigo-200 rounded-lg p-2.5 outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                ) : (
                  <div className="text-xs text-slate-800 leading-relaxed max-h-56 overflow-y-auto whitespace-pre-wrap font-medium">
                    {improvedText}
                  </div>
                )}
              </div>
            </div>

            {explanation && (
              <p className="text-[11px] text-slate-500 italic mt-1 mb-4">
                Note: {explanation}
              </p>
            )}

            {/* Bottom Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => handleRefine()}
                disabled={loading}
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                <span>Regenerate</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-lg"
                >
                  Reject & Cancel
                </button>
                <button
                  type="button"
                  onClick={handleAcceptChanges}
                  disabled={loading}
                  className="px-5 py-2 text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white rounded-lg flex items-center gap-1.5 shadow-sm transition-all"
                >
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Accept Changes</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

