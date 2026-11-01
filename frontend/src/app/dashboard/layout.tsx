'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  UploadCloud,
  Target,
  Sparkles,
  FileCheck,
  Layers,
  CreditCard,
  Settings,
  Shield,
  LogOut,
  ChevronRight,
  Menu,
  X,
  Plus,
} from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';

const NAV_ITEMS = [
  { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Resume Builder', href: '/dashboard/builder/new', icon: FileText },
  { label: 'Import Resume', href: '/dashboard/import', icon: UploadCloud },
  { label: 'AI Resume Tailoring', href: '/dashboard/tailor', icon: Sparkles },
  { label: 'ATS Score Analyzer', href: '/dashboard/ats-score', icon: Target },
  { label: 'Job Analyzer', href: '/dashboard/job-analyzer', icon: FileCheck },
  { label: 'Cover Letter Generator', href: '/dashboard/cover-letter', icon: FileText },
  { label: 'Resume Versions', href: '/dashboard/versions', icon: Layers },
  { label: 'Purchases & Downloads', href: '/dashboard/payments', icon: CreditCard },
  { label: 'Account Settings', href: '/dashboard/settings', icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, checkAuth, logout, isLoading } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  // Is builder page? If so, we hide the main dashboard sidebar for maximum canvas space
  const isBuilderPage = pathname.includes('/dashboard/builder/');

  if (isBuilderPage) {
    return <div className="min-h-screen bg-slate-100 flex flex-col">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex flex-col w-64 bg-white rounded-2xl border border-slate-200 p-4 shadow-xs h-[calc(100vh-8rem)] sticky top-24 justify-between">
          <div className="space-y-6">
            <div className="px-3 pt-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Workspace
              </span>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800 truncate">
                  {user?.name || 'My Account'}
                </span>
                <span className="text-[10px] bg-emerald-50 text-emerald-700 font-bold px-1.5 py-0.5 rounded border border-emerald-200">
                  {user?.credits || 0} Credits
                </span>
              </div>
            </div>

            <nav className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                      <span>{item.label}</span>
                    </div>
                    {isActive && <ChevronRight className="w-3.5 h-3.5 text-slate-400" />}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Bottom user footer */}
          <div className="pt-4 border-t border-slate-100 space-y-2">
            {user?.role === 'admin' && (
              <Link
                href="/admin"
                className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-amber-800 bg-amber-50 rounded-xl hover:bg-amber-100 transition-colors"
              >
                <Shield className="w-4 h-4 text-amber-600" />
                <span>Admin Console</span>
              </Link>
            )}

            <button
              onClick={() => logout()}
              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}

