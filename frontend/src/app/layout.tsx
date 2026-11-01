import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/common/Navbar';

export const metadata: Metadata = {
  title: 'CraftCV — AI Resume Builder & Job Application SaaS',
  description:
    'Build ATS-optimised resumes, tailor applications to job descriptions with AI, analyze ATS match scores, and export in PDF & DOCX for just ₹9.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 flex flex-col antialiased">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
      </body>
    </html>
  );
}

