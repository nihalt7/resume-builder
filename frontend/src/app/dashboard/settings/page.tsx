'use client';

import React, { useState } from 'react';
import { User, Mail, Shield, Check, Lock, Loader2 } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';

export default function SettingsPage() {
  const { user } = useAuthStore();
  const [name, setName] = useState(user?.name || '');
  const [email] = useState(user?.email || '');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-950">Account Settings</h1>
        <p className="text-xs text-slate-500 mt-1">Manage your identity, access credentials, and platform tier.</p>
      </div>

      <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Registered Email (Primary Login)
            </label>
            <input
              type="email"
              disabled
              value={email}
              className="w-full text-xs px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-slate-500 cursor-not-allowed"
            />
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-800">Account Access Tier</span>
              <p className="text-[11px] text-slate-500">Standard user account with pay-per-download pricing (₹9/resume)</p>
            </div>
            <span className="px-2.5 py-1 rounded-full text-xs font-bold capitalize bg-slate-900 text-white">
              {user?.role || 'user'}
            </span>
          </div>

          <div className="flex items-center justify-between pt-2">
            {saved ? (
              <span className="flex items-center gap-1 text-xs text-emerald-600 font-bold">
                <Check className="w-4 h-4" />
                <span>Profile updated</span>
              </span>
            ) : <span />}

            <button
              type="submit"
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
            >
              Save Profile Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

