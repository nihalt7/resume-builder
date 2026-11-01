'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Shield,
  Users,
  CreditCard,
  FileText,
  Cpu,
  ArrowLeft,
  DollarSign,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import { api } from '@/services/api';
import { useAuthStore } from '@/store/useAuthStore';

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [analytics, setAnalytics] = useState<any | null>(null);
  const [usersList, setUsersList] = useState<any[]>([]);
  const [paymentsList, setPaymentsList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'payments' | 'settings'>('overview');
  const [pricingInput, setPricingInput] = useState('9');
  const [pricingSaved, setPricingSaved] = useState(false);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const [dashRes, usersRes, payRes] = await Promise.all([
        api.get('/admin/dashboard'),
        api.get('/admin/users'),
        api.get('/admin/payments'),
      ]);

      if (dashRes.data.success) {
        setAnalytics(dashRes.data.data);
      }
      if (usersRes.data.success) {
        setUsersList(usersRes.data.data?.users || []);
      }
      if (payRes.data.success) {
        setPaymentsList(payRes.data.data || []);
      }
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleSavePricing = async () => {
    try {
      await api.post('/admin/settings', {
        key: 'pricing_resume_download_inr',
        value: parseInt(pricingInput, 10),
      });
      setPricingSaved(true);
      setTimeout(() => setPricingSaved(false), 2000);
    } catch (err) {
      alert('Failed to update pricing');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-amber-600" />
                <h1 className="text-xl font-bold text-slate-950">
                  CraftCV Administration Console
                </h1>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Real-time commercial analytics, user monitoring, and pricing configuration.
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-semibold">
            {(['overview', 'users', 'payments', 'settings'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-lg capitalize transition-all ${
                  activeTab === tab
                    ? 'bg-white text-slate-950 shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="h-64 flex items-center justify-center text-slate-400 text-xs">
            <Loader2 className="w-6 h-6 animate-spin text-amber-600 mr-2" />
            <span>Loading admin console data...</span>
          </div>
        ) : (
          <>
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && analytics && (
              <div className="space-y-6">
                {/* Metric Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                      Total Registered Users
                    </span>
                    <div className="text-3xl font-black text-slate-900 mt-1">
                      {analytics.stats?.totalUsers || 0}
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                      Total Resumes Created
                    </span>
                    <div className="text-3xl font-black text-indigo-600 mt-1">
                      {analytics.stats?.totalResumes || 0}
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                      Total Download Passes
                    </span>
                    <div className="text-3xl font-black text-emerald-600 mt-1">
                      {analytics.stats?.totalPurchases || 0}
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                      Total Revenue (INR)
                    </span>
                    <div className="text-3xl font-black text-slate-950 mt-1">
                      ₹{analytics.stats?.totalRevenueINR || 0}
                    </div>
                  </div>
                </div>

                {/* Recent Purchases Feed */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                  <h3 className="font-bold text-slate-900 text-sm">
                    Recent Verified Transactions (Razorpay)
                  </h3>
                  <div className="divide-y divide-slate-100">
                    {analytics.recentPurchases?.map((rp: any) => (
                      <div key={rp._id} className="py-3 flex justify-between items-center text-xs">
                        <div>
                          <div className="font-semibold text-slate-900">
                            {rp.userId?.name || 'Customer'} ({rp.userId?.email || 'N/A'})
                          </div>
                          <div className="text-slate-400 text-[11px]">
                            Resume: {rp.resumeId?.title || 'Resume'} • Order: {rp.razorpayOrderId}
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="font-bold text-emerald-600">₹{(rp.amount / 100).toFixed(2)}</span>
                          <div className="text-[10px] text-slate-400">{new Date(rp.createdAt).toLocaleDateString()}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* USERS TAB */}
            {activeTab === 'users' && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex justify-between items-center text-xs text-slate-500">
                  <span className="font-bold text-slate-900">{usersList.length} Registered Accounts</span>
                </div>
                <div className="divide-y divide-slate-100">
                  {usersList.map((u) => (
                    <div key={u._id} className="p-4 flex justify-between items-center text-xs">
                      <div>
                        <div className="font-bold text-slate-900">{u.name}</div>
                        <div className="text-slate-500">{u.email}</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          u.role === 'admin' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {u.role}
                        </span>
                        <span className="text-slate-400 text-[11px]">
                          Joined {new Date(u.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PAYMENTS TAB */}
            {activeTab === 'payments' && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                <div className="p-4 border-b border-slate-100">
                  <h3 className="font-bold text-slate-900 text-xs">All Payments & Razorpay Records</h3>
                </div>
                <div className="divide-y divide-slate-100">
                  {paymentsList.map((p) => (
                    <div key={p._id} className="p-4 flex justify-between items-center text-xs">
                      <div>
                        <div className="font-bold text-slate-900">
                          {p.userId?.name || 'Customer'} — Order: {p.razorpayOrderId}
                        </div>
                        <div className="text-[11px] text-slate-400 font-mono">
                          Payment ID: {p.razorpayPaymentId || 'Pending capture'}
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-slate-900">₹{(p.amount / 100).toFixed(2)} INR</span>
                        <div className="text-[10px] uppercase font-bold text-emerald-600">{p.status}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SETTINGS TAB */}
            {activeTab === 'settings' && (
              <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-xs max-w-2xl space-y-5">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Resume Download Price Configuration</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Configure the pay-per-resume unlock price charged via Razorpay.
                  </p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Download Price (INR)
                    </label>
                    <div className="flex items-center gap-3">
                      <div className="relative flex-1">
                        <span className="absolute left-3 top-2.5 text-xs font-bold text-slate-400">₹</span>
                        <input
                          type="number"
                          value={pricingInput}
                          onChange={(e) => setPricingInput(e.target.value)}
                          className="w-full text-xs pl-7 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-1 focus:ring-slate-900"
                        />
                      </div>
                      <button
                        onClick={handleSavePricing}
                        className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl"
                      >
                        Update Price
                      </button>
                    </div>
                    {pricingSaved && (
                      <p className="text-xs text-emerald-600 font-bold mt-1.5">
                        Pricing configuration updated!
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

