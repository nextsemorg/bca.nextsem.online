'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';

interface RouteEntry {
  path: string;
  label: string;
  category: 'BCA & Notes' | 'Practicals & Labs' | 'Exams & CBT' | 'AI & Tools' | 'Core & Legal';
  type: 'Static Page' | 'Dynamic Route' | 'HTML Studio';
}

const FILE_TYPES = [
  { ext: '.pdf', label: 'PDF Textbooks & Papers', count: 659, mb: 710.54, color: 'bg-emerald-500' },
  { ext: '.html', label: 'Static HTML & Studios', count: 499, mb: 83.72, color: 'bg-cyan-500' },
  { ext: '.png', label: 'Diagrams & UI Assets', count: 394, mb: 42.87, color: 'bg-indigo-500' },
  { ext: '.txt', label: 'Extracted Text & Index', count: 3755, mb: 29.23, color: 'bg-amber-500' },
  { ext: '.jpg', label: 'Cover & Media Images', count: 40, mb: 19.72, color: 'bg-pink-500' },
  { ext: '.aab', label: 'Android App Bundles', count: 3, mb: 16.3, color: 'bg-violet-500' },
  { ext: '.md', label: 'Markdown Notes & Docs', count: 272, mb: 15.33, color: 'bg-teal-500' },
  { ext: '.js/.tsx/.ts', label: 'App & Script Code', count: 447, mb: 13.2, color: 'bg-sky-500' },
];

const SEMESTERS = [
  { name: '1st Semester', subjects: 8, pdfs: 122, mb: 135.05, href: '/bca/semester-1' },
  { name: '2nd Semester', subjects: 6, pdfs: 49, mb: 46.63, href: '/bca/2' },
  { name: '3rd Semester', subjects: 5, pdfs: 23, mb: 22.01, href: '/bca/3' },
  { name: '4th Semester', subjects: 8, pdfs: 70, mb: 79.12, href: '/bca/4' },
  { name: '5th Semester', subjects: 4, pdfs: 31, mb: 16.58, href: '/bca/5' },
  { name: 'Programme Guide', subjects: 1, pdfs: 1, mb: 1.6, href: '/curriculum' },
];

const FOLDER_BREAKDOWN = [
  { name: 'out/ (Firebase Hosting Build)', files: 4806, mb: 450.12 },
  { name: 'public/ (Books, PDFs & Studios)', files: 428, mb: 337.0 },
  { name: 'docs/ (Generated HTML & Docs)', files: 411, mb: 91.43 },
  { name: 'play-store-assets/', files: 80, mb: 30.62 },
  { name: 'src/ (Next.js App & Data)', files: 334, mb: 6.68 },
  { name: 'scripts/ (Automation & Build)', files: 81, mb: 2.54 },
];

const PUBLISHED_ROUTES: RouteEntry[] = [
  { path: '/', label: 'Home Portal', category: 'Core & Legal', type: 'Static Page' },
  { path: '/bca', label: 'BCA Hub', category: 'BCA & Notes', type: 'Static Page' },
  { path: '/bca/semester-1', label: 'BCA Semester 1', category: 'BCA & Notes', type: 'Static Page' },
  { path: '/bca/semester-1/bcs-011-computer-basics/unit-1/lessons', label: 'BCS-011 Unit 1 Lessons', category: 'BCA & Notes', type: 'Static Page' },
  { path: '/bca/semester-1/bcs-011-computer-basics/unit-2-operating-system', label: 'BCS-011 Unit 2 OS', category: 'BCA & Notes', type: 'Static Page' },
  { path: '/bca/notes/bcs-011-block-1-unit-1-computer-origin-and-hardware', label: 'BCS-011 Block 1 Unit 1 Notes', category: 'BCA & Notes', type: 'Static Page' },
  { path: '/bca/notes/bcs-011-block-3-unit-1-networking-and-internet', label: 'BCS-011 Block 3 Unit 1 Notes', category: 'BCA & Notes', type: 'Static Page' },
  { path: '/bca/notes/bcs-011-unit-1-interactive-reader', label: 'BCS-011 Unit 1 Interactive Reader', category: 'BCA & Notes', type: 'Static Page' },
  { path: '/bca/notes/bcs-011-unit-2-operating-system', label: 'BCS-011 Unit 2 Notes', category: 'BCA & Notes', type: 'Static Page' },
  { path: '/bca/notes/bcs-011-unit-3-programming-languages', label: 'BCS-011 Unit 3 Programming Languages', category: 'BCA & Notes', type: 'Static Page' },
  { path: '/bca/notes/bcs-011-unit-5', label: 'BCS-011 Unit 5 Notes', category: 'BCA & Notes', type: 'Static Page' },
  { path: '/bca/[semester]', label: 'Dynamic Semester View', category: 'BCA & Notes', type: 'Dynamic Route' },
  { path: '/bca/[semester]/[subject]', label: 'Dynamic Subject View', category: 'BCA & Notes', type: 'Dynamic Route' },
  { path: '/bca-2022', label: 'BCA 2022 Old Syllabus', category: 'BCA & Notes', type: 'Static Page' },
  { path: '/ignou-bca_new-2024', label: 'IGNOU BCA_NEW 2024', category: 'BCA & Notes', type: 'Static Page' },
  { path: '/mca', label: 'MCA Portal', category: 'BCA & Notes', type: 'Static Page' },
  { path: '/du', label: 'DU Portal', category: 'BCA & Notes', type: 'Static Page' },
  { path: '/curriculum', label: 'Full Curriculum', category: 'BCA & Notes', type: 'Static Page' },
  { path: '/course', label: 'Course Overview', category: 'BCA & Notes', type: 'Static Page' },
  { path: '/course/projects', label: 'Course Projects', category: 'Practicals & Labs', type: 'Static Page' },
  { path: 'https://nextsem.online/practical', label: 'BCA Practical Hub', category: 'Practicals & Labs', type: 'Static Page' },
  { path: 'https://nextsem.online/practical/how-it-works', label: 'Practical How It Works', category: 'Practicals & Labs', type: 'Static Page' },
  { path: 'https://nextsem.online/practical/test-studio', label: 'Practical Test Studio', category: 'Practicals & Labs', type: 'Static Page' },
  { path: 'https://nextsem.online/practical/[daySlug]', label: 'Daily Practical Lab', category: 'Practicals & Labs', type: 'Dynamic Route' },
  { path: '/assignments', label: 'Assignments Hub', category: 'Practicals & Labs', type: 'Static Page' },
  { path: '/assignments/semester-1', label: 'Semester 1 Assignments', category: 'Practicals & Labs', type: 'Static Page' },
  { path: '/assignments/bcsl-013', label: 'BCSL-013 Solved Assignment', category: 'Practicals & Labs', type: 'Static Page' },
  { path: '/playground', label: 'Code Playground', category: 'Practicals & Labs', type: 'Static Page' },
  { path: '/cbt', label: 'CBT Exam Simulator', category: 'Exams & CBT', type: 'Static Page' },
  { path: '/exam-pass', label: 'Exam Pass Revision', category: 'Exams & CBT', type: 'Static Page' },
  { path: '/december-2026-last-moment-revision', label: 'Dec 2026 Last-Moment Revision', category: 'Exams & CBT', type: 'Static Page' },
  { path: '/tests/sprint1', label: 'Sprint 1 Mock Test', category: 'Exams & CBT', type: 'Static Page' },
  { path: '/tests/sem1-block1', label: 'Sem 1 Block 1 Test (BCS-012 & BCS-111)', category: 'Exams & CBT', type: 'Static Page' },
  { path: '/algorithms-and-flowcharts-10-master-problems.html', label: 'Algorithms & Flowcharts 10 Problems', category: 'Exams & CBT', type: 'HTML Studio' },
  { path: '/os-unit2-fill-in-the-blanks.html', label: 'OS Unit 2 Fill-in-the-Blanks', category: 'Exams & CBT', type: 'HTML Studio' },
  { path: '/ai', label: 'AI Assistant Hub', category: 'AI & Tools', type: 'Static Page' },
  { path: '/bca/semmy-ai', label: 'Semmy AI Tutor', category: 'AI & Tools', type: 'Static Page' },
  { path: '/gemini-ai', label: 'Gemini AI Studio', category: 'AI & Tools', type: 'Static Page' },
  { path: '/ai-pdf-reader', label: 'AI PDF Reader', category: 'AI & Tools', type: 'Static Page' },
  { path: '/bca/viewer', label: 'Inbuilt BCA Viewer', category: 'AI & Tools', type: 'Static Page' },
  { path: '/pdf-to-markdown', label: 'PDF to Markdown Converter', category: 'AI & Tools', type: 'Static Page' },
  { path: '/ncert/pdf', label: 'NCERT PDF Bridge', category: 'AI & Tools', type: 'Static Page' },
  { path: '/bca_portal_master_sitemap.html', label: 'Master HTML Sitemap', category: 'Core & Legal', type: 'HTML Studio' },
  { path: '/dashboard', label: 'Student Dashboard', category: 'Core & Legal', type: 'Static Page' },
  { path: '/profile', label: 'User Profile', category: 'Core & Legal', type: 'Static Page' },
  { path: '/jobs', label: 'Tech Jobs & Internships', category: 'Core & Legal', type: 'Static Page' },
  { path: '/sitemap', label: 'Portal Sitemap', category: 'Core & Legal', type: 'Static Page' },
  { path: '/about', label: 'About NextSem', category: 'Core & Legal', type: 'Static Page' },
  { path: '/contact', label: 'Contact Support', category: 'Core & Legal', type: 'Static Page' },
  { path: '/privacy', label: 'Privacy Policy', category: 'Core & Legal', type: 'Static Page' },
  { path: '/terms', label: 'Terms of Service', category: 'Core & Legal', type: 'Static Page' },
];

const CATEGORIES = ['All', 'BCA & Notes', 'Practicals & Labs', 'Exams & CBT', 'AI & Tools', 'Core & Legal'] as const;

export default function PortalInventoryPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredRoutes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PUBLISHED_ROUTES.filter((r) => {
      const catMatch = activeCategory === 'All' || r.category === activeCategory;
      const textMatch = !q || r.label.toLowerCase().includes(q) || r.path.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [search, activeCategory]);

  const maxTypeMb = Math.max(...FILE_TYPES.map((f) => f.mb));

  return (
    <div className="min-h-screen bg-[#060c18] text-slate-100 px-3 py-6 sm:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header Banner */}
        <header className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-slate-900/95 via-[#0b1629] to-emerald-950/30 p-5 sm:p-7 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
                ● LIVE PORTAL INVENTORY &amp; TELEMETRY
              </span>
              <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                bca.nextsem.online — Content, Space &amp; Traffic Hub
              </h1>
              <p className="mt-1.5 text-sm text-slate-300 max-w-2xl">
                Complete audit of published Next.js routes, IGNOU BCA textbooks, PDFs, HTML studios, storage usage, and monetization status.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-xs font-bold text-slate-200 hover:border-emerald-400 hover:text-white transition"
              >
                ← Back to Portal
              </Link>
              <a
                href="https://console.firebase.google.com/project/ignou-study-notes-by-nextsem/hosting/sites"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-500 transition"
              >
                Firebase Hosting Console ↗
              </a>
            </div>
          </div>
        </header>

        {/* Top 4 KPI Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Deployed Hosting (`out/`)</div>
            <div className="mt-2 text-2xl font-extrabold text-emerald-400">450.12 MB</div>
            <div className="mt-1 text-xs text-slate-400">4,806 static export files • Firebase Hosting</div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Repository Space</div>
            <div className="mt-2 text-2xl font-extrabold text-cyan-400">939.69 MB</div>
            <div className="mt-1 text-xs text-slate-400">6,508 files (PDFs, HTML, Assets, Code)</div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Published Content</div>
            <div className="mt-2 text-2xl font-extrabold text-indigo-400">55+ Routes</div>
            <div className="mt-1 text-xs text-slate-400">659 PDFs • 499 HTML • 272 Markdown Docs</div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Traffic &amp; Monetization</div>
            <div className="mt-2 text-lg font-extrabold text-emerald-400">AdSense + GA4 Active</div>
            <div className="mt-1 text-xs text-slate-400">ca-pub-5947565211927754 • G-HT7CETXT6J</div>
          </div>
        </section>

        {/* Space Breakdown by File Type & Folders */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5">
            <h2 className="text-base font-extrabold text-white mb-4">📦 Storage Breakdown by File Type</h2>
            <div className="space-y-3">
              {FILE_TYPES.map((ft) => {
                const pct = Math.max(4, Math.round((ft.mb / maxTypeMb) * 100));
                return (
                  <div key={ft.ext}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-bold text-slate-200">
                        <code className="text-emerald-300">{ft.ext}</code> — {ft.label}
                      </span>
                      <span className="text-slate-400 font-semibold">
                        {ft.count.toLocaleString()} files • {ft.mb} MB
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                      <div className={`h-full rounded-full ${ft.color}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5 flex flex-col justify-between gap-4">
            <div>
              <h2 className="text-base font-extrabold text-white mb-4">🗂️ Folder Space &amp; Traffic Insights</h2>
              <div className="space-y-2.5">
                {FOLDER_BREAKDOWN.map((f) => (
                  <div key={f.name} className="flex items-center justify-between rounded-xl border border-slate-800/90 bg-slate-950/60 px-3.5 py-2.5 text-xs">
                    <span className="font-bold text-slate-200 truncate pr-2">{f.name}</span>
                    <span className="shrink-0 font-semibold text-cyan-300">
                      {f.files.toLocaleString()} files • {f.mb} MB
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-200">
              <strong>📈 Traffic &amp; Bandwidth Note:</strong> Static assets (`jpg`, `png`, `js`, `css`, fonts) use{' '}
              <code>max-age=31536000, immutable</code> caching on Firebase CDN to minimize bandwidth cost. To view daily active visitors &amp; pageviews, check Firebase Hosting Usage or add a GA4 Measurement ID (<code>G-XXXXXXXXXX</code>) in <code>layout.tsx</code>.
            </div>
          </div>
        </section>

        {/* Semester-Wise Books & PDFs */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5">
          <h2 className="text-base font-extrabold text-white mb-4">📚 IGNOU BCA Books &amp; PDFs (`public/BCA_NEW_Books`)</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {SEMESTERS.map((sem) => (
              <Link
                key={sem.name}
                href={sem.href}
                className="group rounded-xl border border-slate-800 bg-slate-950/70 p-4 hover:border-emerald-500/50 transition flex items-center justify-between"
              >
                <div>
                  <div className="text-sm font-extrabold text-white group-hover:text-emerald-300 transition">{sem.name}</div>
                  <div className="mt-1 text-xs text-slate-400">
                    {sem.subjects} Subjects • {sem.pdfs} PDFs
                  </div>
                </div>
                <span className="rounded-lg bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-1 text-xs font-extrabold text-emerald-300">
                  {sem.mb} MB
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Searchable Published Routes Directory */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
            <h2 className="text-base font-extrabold text-white">
              🌐 Published Pages &amp; Studios ({filteredRoutes.length})
            </h2>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search route or page title..."
              className="w-full sm:w-72 rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  activeCategory === cat
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredRoutes.map((route) => {
              const isDynamic = route.path.includes('[');
              const isHtml = route.type === 'HTML Studio';
              return (
                <div
                  key={route.path}
                  className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-emerald-400">{route.category}</span>
                      <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-300">
                        {route.type}
                      </span>
                    </div>
                    <div className="mt-1 text-sm font-bold text-white">{route.label}</div>
                    <code className="mt-0.5 block text-[11px] text-slate-400 break-all">{route.path}</code>
                  </div>
                  {!isDynamic && (
                    isHtml ? (
                      <a
                        href={route.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center justify-center rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3 py-1.5 text-xs font-bold text-cyan-300 hover:bg-cyan-500/20 transition"
                      >
                        Open Studio ↗
                      </a>
                    ) : (
                      <Link
                        href={route.path}
                        className="mt-1 inline-flex items-center justify-center rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-300 hover:bg-emerald-500/20 transition"
                      >
                        Visit Page →
                      </Link>
                    )
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
