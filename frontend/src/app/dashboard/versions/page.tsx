'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Layers, Trash2, Edit3, ArrowRight, Target, Sparkles, Loader2, Calendar } from 'lucide-react';
import { api } from '@/services/api';

export default function VersionsPage() {
  const router = useRouter();
  const [versions, setVersions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchVersions = async () => {
    try {
      setLoading(true);
      const res = await api.get('/versions');
      if (res.data.success) {
        setVersions(res.data.data || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVersions();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this tailored resume version?')) return;
    try {
      await api.delete(`/versions/${id}`);
      setVersions(versions.filter((v) => v._id !== id));
    } catch (err) {
      alert('Delete failed');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-semibold mb-2">
          <Layers className="w-3.5 h-3.5 text-slate-600" />
          <span>Multi-Opportunity Organization</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-950">
          Saved Resume Versions
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Every tailored resume generated for a job description is saved as a discrete snapshot, keeping your primary base resume clean and unaltered.
        </p>
      </div>

      {loading ? (
        <div className="h-48 flex items-center justify-center text-slate-400 text-xs">
          <Loader2 className="w-5 h-5 animate-spin mr-2" />
          <span>Loading tailored versions...</span>
        </div>
      ) : versions.length === 0 ? (
        <div className="bg-white rounded-2xl border-2 border-dashed border-slate-200 p-12 text-center space-y-3">
          <Layers className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="font-bold text-slate-800 text-sm">No Tailored Versions Yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Use the AI Resume Tailor to customize your resume for target job descriptions and save separate versions.
          </p>
          <button
            onClick={() => router.push('/dashboard/tailor')}
            className="px-4 py-2 bg-slate-900 text-white font-bold text-xs rounded-xl shadow-xs"
          >
            Tailor a Resume Now
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {versions.map((ver) => (
            <div
              key={ver._id}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-900 text-sm">
                    {ver.versionName}
                  </h3>
                  {ver.atsScore && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      ATS: {ver.atsScore}/100
                    </span>
                  )}
                </div>

                <div className="text-xs text-slate-500 mt-1 flex items-center gap-3">
                  <span>Target: {ver.targetJobTitle} @ {ver.targetCompany}</span>
                  <span>•</span>
                  <span>{new Date(ver.createdAt).toLocaleDateString()}</span>
                </div>

                {ver.matchedKeywords && ver.matchedKeywords.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1">
                    {ver.matchedKeywords.slice(0, 5).map((kw: string, i: number) => (
                      <span key={i} className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                        ✓ {kw}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => router.push(`/dashboard/builder/${ver.resumeId}`)}
                  className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>View Base</span>
                </button>
                <button
                  onClick={() => handleDelete(ver._id)}
                  className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                  title="Delete version"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

