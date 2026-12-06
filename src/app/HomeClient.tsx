"use client";

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Folder, 
  FileText, 
  Search, 
  Download, 
  Eye, 
  BookOpen, 
  CheckCircle2, 
  PenTool, 
  ChevronRight, 
  ChevronDown,
  Layers,
  GraduationCap,
  ExternalLink,
  ShieldCheck,
  FileCheck
} from 'lucide-react';
import bcaPdfCatalog from '@/data/bcaPdfCatalog.json';
import ThemeToggle from '@/components/ThemeToggle';

interface CatalogItem {
  type: 'dir' | 'file';
  name: string;
  path: string;
  sizeMb?: string;
  children?: CatalogItem[];
}

export default function HomeClient() {
  const router = useRouter();
  const [selectedSemIndex, setSelectedSemIndex] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({});
  const [userScheme, setUserScheme] = useState<"bca-2022" | "bca-new-2024" | null>(null);
  const [showSchemeModal, setShowSchemeModal] = useState<boolean>(false);

  useEffect(() => {
    const saved = localStorage.getItem("bca_selected_scheme");
    if (saved === "bca-2022" || saved === "bca-new-2024") {
      setUserScheme(saved);
    } else {
      setShowSchemeModal(true);
    }
  }, []);

  const handleSelectScheme = (scheme: "bca-2022" | "bca-new-2024", shouldRedirect = true) => {
    setUserScheme(scheme);
    localStorage.setItem("bca_selected_scheme", scheme);
    setShowSchemeModal(false);

    if (shouldRedirect) {
      if (scheme === "bca-2022") {
        router.push("/bca-2022");
      } else {
        router.push("/ignou-bca_new-2024");
      }
    }
  };

  const toggleFolder = (folderPath: string) => {
    setOpenFolders(prev => ({
      ...prev,
      [folderPath]: !(prev[folderPath] ?? false)
    }));
  };

  const currentSemester = useMemo(() => {
    return (bcaPdfCatalog as CatalogItem[])[selectedSemIndex] || (bcaPdfCatalog as CatalogItem[])[0];
  }, [selectedSemIndex]);

  const countPdfs = (item: CatalogItem): number => {
    if (item.type === 'file') return 1;
    if (!item.children) return 0;
    return item.children.reduce((acc, child) => acc + countPdfs(child), 0);
  };

  const totalPdfsInCatalog = useMemo(() => {
    return (bcaPdfCatalog as CatalogItem[]).reduce((sum, sem) => sum + countPdfs(sem), 0);
  }, []);

  // Universal Search
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const tokens = searchQuery.toLowerCase().trim().split(/\s+/).filter(t => t.length > 0);
    if (tokens.length === 0) return null;

    const results: { file: CatalogItem; semName: string; subjectName: string; blockName: string }[] = [];

    const traverse = (node: CatalogItem, semName: string, subjectName: string, blockName: string) => {
      if (node.type === 'file') {
        const fullContext = `${semName} ${subjectName} ${blockName} ${node.name} ${node.path}`.toLowerCase();
        const matchesAll = tokens.every(tok => fullContext.includes(tok));
        if (matchesAll) {
          results.push({ file: node, semName, subjectName, blockName });
        }
      } else if (node.children) {
        node.children.forEach(child => {
          traverse(
            child,
            semName || node.name,
            semName ? (subjectName || node.name) : '',
            subjectName ? (blockName || node.name) : ''
          );
        });
      }
    };

    (bcaPdfCatalog as CatalogItem[]).forEach(sem => traverse(sem, sem.name, '', ''));
    return results;
  }, [searchQuery]);

  const getUnitWorkbook = (path: string) => {
    const match = path.match(/Block-3 Calculus[\\\/]UNIT (\d+)\.pdf/i);
    if (match) {
      const uNum = match[1];
      return {
        unit: uNum,
        studentUrl: `/workbooks/bcs-012/block-3/unit-${uNum}-student-workbook.html`,
        teacherUrl: `/workbooks/bcs-012/block-3/unit-${uNum}-teacher-worksheet.html`
      };
    }
    return null;
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700;800;900&family=Inter:wght@400;500;600;700;800&display=swap');
        body, button, input, h1, h2, h3, h4, span, p { font-family: 'Lexend', 'Inter', system-ui, sans-serif !important; }
      ` }} />
    <div className="min-h-screen bg-[#fdfdfd] dark:bg-black text-[#0f172a] dark:text-white transition-colors duration-200 selection:bg-blue-100 dark:selection:bg-blue-900 selection:text-blue-900 dark:selection:text-white" style={{ fontFamily: "'Lexend', 'Inter', sans-serif" }}>
      
      {/* ── Classic Clean Educational Header ── */}
      <header className="bg-white dark:bg-[#0c0d11] border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50 transition-colors">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          
          {/* Official Logo & Clean Title */}
          <Link href="/" className="flex items-center gap-3 group focus:outline-none">
            <img 
              src="/bca-ns-nextsem.gif" 
              alt="BCA by NextSem Logo" 
              className="w-11 h-11 rounded-xl object-cover border border-[#00C875]/60 shadow-xs"
            />
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black tracking-tight text-blue-900 dark:text-blue-400 leading-none">
                NextSem
              </span>
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-0.5">
                BCA Notes
              </span>
            </div>
          </Link>

          {/* Clean Action Buttons & Theme Switcher */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Modern December 2026 Last Moment Revision Button */}
            <Link
              href="/december-2026-last-moment-revision"
              className="relative group overflow-hidden px-3.5 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-rose-600 via-orange-500 to-amber-500 text-white font-black text-xs transition-all duration-300 shadow-md shadow-rose-500/25 hover:shadow-lg hover:shadow-rose-500/40 hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2 border border-rose-400/30"
            >
              <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out pointer-events-none" />
              <span className="flex h-2 w-2 relative shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              <span className="relative uppercase tracking-wide">
                🔥 December 2026 Last Moment Revision
              </span>
            </Link>

            {/* Dark / Light Theme Toggle in Header */}
            <ThemeToggle />
          </div>

        </div>
      </header>

      {/* ── Main Clean Editorial Content ── */}
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        
        {/* FIRST-TIME SCHEME PROMPT MODAL */}
        {showSchemeModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 text-center animate-in fade-in zoom-in-95 duration-200">
              
              <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-700">
                <BookOpen className="w-7 h-7" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                  Select Your IGNOU BCA Curriculum
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-950">
                  Which BCA Syllabus Are You Enrolled In?
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm mx-auto">
                  Please choose your curriculum so we can serve the exact textbooks, syllabus, and assignment keys for your scheme.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {/* Revised BCA_NEW-2024 */}
                <button
                  onClick={() => handleSelectScheme("bca-new-2024")}
                  className="p-5 rounded-xl border-2 border-blue-600 bg-blue-50/60 hover:bg-blue-100/70 text-left transition-all group flex flex-col justify-between space-y-3 cursor-pointer shadow-sm hover:shadow"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black px-2 py-0.5 rounded bg-blue-600 text-white uppercase">
                      Recommended
                    </span>
                    <span className="text-blue-600 text-lg group-hover:translate-x-1 transition-transform">&rarr;</span>
                  </div>
                  <div>
                    <div className="text-base font-black text-slate-900 group-hover:text-blue-700">
                      Revised BCA_NEW (2024)
                    </div>
                    <div className="text-xs text-slate-500 mt-1 leading-snug">
                      New 4-Year FYUP / NEP-aligned syllabus starting July 2024 &amp; 2025.
                    </div>
                  </div>
                </button>

                {/* Pre-Revised BCA-2022 */}
                <button
                  onClick={() => handleSelectScheme("bca-2022")}
                  className="p-5 rounded-xl border-2 border-slate-300 bg-white hover:border-slate-400 hover:bg-slate-50 text-left transition-all group flex flex-col justify-between space-y-3 cursor-pointer shadow-sm hover:shadow"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-700 uppercase">
                      Archive
                    </span>
                    <span className="text-slate-400 text-lg group-hover:translate-x-1 transition-transform">&rarr;</span>
                  </div>
                  <div>
                    <div className="text-base font-black text-slate-900 group-hover:text-slate-700">
                      BCA-2022
                    </div>
                    <div className="text-xs text-slate-500 mt-1 leading-snug">
                      Old 3-Year scheme (Enrolled before July 2024).
                    </div>
                  </div>
                </button>
              </div>

              <div className="text-[11px] text-slate-400">
                You can change your scheme selection anytime from the top banner.
              </div>

            </div>
          </div>
        )}

        {/* TOP CURRICULUM SELECTION BAR / SWITCHER */}
        <div className="p-3.5 sm:p-4 rounded-xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 text-amber-400 text-sm">
              🎓
            </span>
            <div className="text-xs sm:text-sm">
              <span className="text-slate-300">Active Curriculum: </span>
              <strong className="text-white font-extrabold ml-1">
                {userScheme === "bca-2022" ? "BCA-2022 (Old Scheme)" : "Revised BCA_NEW (2024-2025)"}
              </strong>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => handleSelectScheme(userScheme === "bca-2022" ? "bca-new-2024" : "bca-2022")}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all border border-white/20"
            >
              Switch to {userScheme === "bca-2022" ? "Revised BCA_NEW (2024)" : "BCA-2022"}
            </button>
            <Link
              href={userScheme === "bca-2022" ? "/bca-2022" : "/ignou-bca_new-2024"}
              className="px-3.5 py-1.5 rounded-lg bg-blue-500 hover:bg-blue-400 text-white text-xs font-black transition-all shadow-xs"
            >
              Open Dedicated Page &rarr;
            </Link>
          </div>
        </div>

        {/* ── Featured December 2026 Last Moment Revision Banner (Placed Directly Between Bars) ── */}
        {!searchQuery && (
          <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-rose-950 via-slate-900 to-indigo-950 border border-rose-500/30 p-5 sm:p-6 text-white shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="absolute top-0 right-0 w-80 h-full bg-rose-500/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="relative z-10 space-y-1.5 max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                </span>
                <span className="text-[11px] font-black uppercase tracking-wider text-rose-300 bg-rose-500/20 px-2.5 py-0.5 rounded-full border border-rose-500/30">
                  December 2026 Term-End Exam
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-black text-white tracking-tight">
                December 2026 Last Moment Revision Kit
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed">
                High-yield formula cheat-sheets, repeated questions, 1-hour crash notes for <strong className="text-rose-300 font-black">BCS-011</strong> and <strong className="text-amber-300 font-black">BCS-012</strong>.
              </p>
            </div>

            <Link
              href="/december-2026-last-moment-revision"
              className="relative z-10 group overflow-hidden px-5 py-3 rounded-xl bg-gradient-to-r from-rose-600 via-orange-500 to-amber-500 text-white font-black text-xs sm:text-sm shadow-lg shadow-rose-950/50 hover:shadow-rose-600/40 hover:scale-[1.03] transition-all duration-200 shrink-0 flex items-center gap-2 border border-rose-400/30"
            >
              <span>🔥 Start Last Moment Revision</span>
              <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </Link>
          </section>
        )}
        
        {/* Editorial Introduction Box (Text Rich for AdSense Quality Crawling) */}
        <section className="bg-white dark:bg-[#111218] border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 shadow-xs space-y-6 transition-colors">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-5">
            <span className="text-xs font-mono font-bold text-blue-700 dark:text-blue-400 uppercase tracking-wider">
              Bachelor of Computer Applications (BCA) &bull; Academic Portal
            </span>
            <h1 className="text-2xl sm:text-4xl font-black text-slate-950 dark:text-white mt-2 tracking-tight">
              IGNOU BCA Study Hub &bull; Notes, Books, Solved Assignments &amp; Question Papers
            </h1>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 mt-3 leading-relaxed font-normal">
              NextSem BCA provides structured, direct access to the revised BCA syllabus. 
              Find all semester blocks, solved assignments, previous year question papers, formula sheets, 
              and laser revision workbooks arranged cleanly below with zero registration hurdles.
            </p>
          </div>

          {/* Quick Academic Navigation Links Table (High-Value Educational Architecture) */}
          <div className="bg-slate-50/80 dark:bg-[#0c0d12] rounded-xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 transition-colors">
            <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
              Important BCA Study Resources &amp; Quick Access Links
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5 text-xs sm:text-sm font-semibold">
              <Link href="/ignou-bca_new-2024" className="p-3 bg-white dark:bg-[#161822] text-slate-900 dark:text-slate-100 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-600 dark:hover:border-blue-500 hover:text-blue-700 dark:hover:text-blue-400 transition-all flex items-center justify-between">
                <span>📚 Revised BCA_NEW</span>
                <span className="text-blue-600 dark:text-blue-400">&raquo;</span>
              </Link>
              <Link href="/bca-2022" className="p-3 bg-white dark:bg-[#161822] text-slate-900 dark:text-slate-100 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-600 dark:hover:border-blue-500 hover:text-blue-700 dark:hover:text-blue-400 transition-all flex items-center justify-between">
                <span>🏛️ BCA-2022</span>
                <span className="text-blue-600 dark:text-blue-400">&raquo;</span>
              </Link>
              <Link href="/assignments" className="p-3 bg-white dark:bg-[#161822] text-slate-900 dark:text-slate-100 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-600 dark:hover:border-blue-500 hover:text-blue-700 dark:hover:text-blue-400 transition-all flex items-center justify-between">
                <span>✍️ Solved Assignments</span>
                <span className="text-blue-600 dark:text-blue-400">&raquo;</span>
              </Link>
              <Link href="/exam-pass" className="p-3 bg-white dark:bg-[#161822] text-slate-900 dark:text-slate-100 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-600 dark:hover:border-blue-500 hover:text-blue-700 dark:hover:text-blue-400 transition-all flex items-center justify-between">
                <span>⚡ BCS-012 Workbooks</span>
                <span className="text-blue-600 dark:text-blue-400">&raquo;</span>
              </Link>
              <Link href="/bca/1" className="p-3 bg-white dark:bg-[#161822] text-slate-900 dark:text-slate-100 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-600 dark:hover:border-blue-500 hover:text-blue-700 dark:hover:text-blue-400 transition-all flex items-center justify-between">
                <span>📝 Semester 1</span>
                <span className="text-blue-600 dark:text-blue-400">&raquo;</span>
              </Link>
              <Link href="/bca/2" className="p-3 bg-white dark:bg-[#161822] text-slate-900 dark:text-slate-100 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-600 dark:hover:border-blue-500 hover:text-blue-700 dark:hover:text-blue-400 transition-all flex items-center justify-between">
                <span>💻 Semester 2</span>
                <span className="text-blue-600 dark:text-blue-400">&raquo;</span>
              </Link>
              <Link href="/bca/3" className="p-3 bg-white dark:bg-[#161822] text-slate-900 dark:text-slate-100 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-600 dark:hover:border-blue-500 hover:text-blue-700 dark:hover:text-blue-400 transition-all flex items-center justify-between">
                <span>📊 Semester 3</span>
                <span className="text-blue-600 dark:text-blue-400">&raquo;</span>
              </Link>
              <Link href="/bca" className="p-3 bg-white dark:bg-[#161822] text-slate-900 dark:text-slate-100 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-600 dark:hover:border-blue-500 hover:text-blue-700 dark:hover:text-blue-400 transition-all flex items-center justify-between">
                <span>📂 All Semesters</span>
                <span className="text-blue-600 dark:text-blue-400">&raquo;</span>
              </Link>
            </div>
          </div>

          {/* Key Facts Summary Table */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-xs text-slate-600 font-bold block">Degree Level</span>
              <span className="text-base font-black text-slate-950">Undergraduate (BCA)</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-xs text-slate-600 font-bold block">Available Textbooks</span>
              <span className="text-base font-black text-blue-800">{totalPdfsInCatalog} Official Units</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-xs text-slate-600 font-bold block">Medium of Study</span>
              <span className="text-base font-black text-slate-950">English Medium</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-xs text-slate-600 font-bold block">Open Access</span>
              <span className="text-base font-black text-emerald-800">Free PDF Downloads</span>
            </div>
          </div>

          {/* Live Search Bar */}
          <div className="pt-2">
            <div className="relative">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search subject code, title or topic (e.g. BCS-012, Calculus, C++, Discrete Math)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-300 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 text-base text-slate-950 placeholder-slate-400 font-medium outline-none transition-all"
              />
            </div>
          </div>
        </section>

        {/* ── Featured Workbooks Notice Banner ── */}
        {!searchQuery && (
          <section className="bg-amber-50/70 border border-amber-200 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-amber-200 text-amber-900 uppercase">
                  Exam Practice
                </span>
                <h3 className="text-base sm:text-lg font-black text-amber-950">
                  BCS-012 Calculus Laser Workbooks (Units 1 to 4)
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-amber-950 font-medium">
                High-contrast printable sheets with step-by-step marking schemes and formula reference cards.
              </p>
            </div>
            <Link
              href="/exam-pass"
              className="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shrink-0 font-black transition-colors shadow-xs px-5 py-2.5"
            >
              Access All 4 Workbooks &raquo;
            </Link>
          </section>
        )}

        {/* ── Search Results ── */}
        {searchResults && (
          <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h2 className="text-base font-bold text-slate-900">
                Found {searchResults.length} Results for &ldquo;{searchQuery}&rdquo;
              </h2>
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs font-bold text-blue-700 hover:underline"
              >
                Clear Search
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {searchResults.map(({ file, semName, subjectName, blockName }) => {
                const wb = getUnitWorkbook(file.path);
                return (
                  <div key={file.path} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-50 px-2 rounded">
                    <div>
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-500">
                        <span>{semName}</span>
                        <span>&rsaquo;</span>
                        <span className="font-bold text-slate-700">{subjectName}</span>
                        {blockName && <span>&rsaquo; {blockName}</span>}
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 mt-0.5">{file.name}</h4>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {wb && (
                        <a
                          href={wb.studentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 text-xs sm:text-sm font-bold rounded bg-amber-100 text-amber-900 hover:bg-amber-200"
                        >
                          Workbook
                        </a>
                      )}
                      <a
                        href={file.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-1.5 text-xs sm:text-sm font-bold rounded bg-blue-700 hover:bg-blue-800 text-white"
                      >
                        Read PDF
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ── Semester Tabs Navigation (Classic Clean) ── */}
        {!searchQuery && (
          <section id="semesters" className="space-y-4 scroll-mt-20">
            
            {/* Semester Tabs */}
            <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto scrollbar-none">
              {(bcaPdfCatalog as CatalogItem[]).map((sem, idx) => {
                const isSelected = selectedSemIndex === idx;
                const count = countPdfs(sem);
                return (
                  <button
                    key={sem.name}
                    onClick={() => setSelectedSemIndex(idx)}
                    className={`px-4 py-2 rounded-t-lg text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap border-b-2 ${
                      isSelected
                        ? 'border-blue-700 text-blue-900 bg-white shadow-xs'
                        : 'border-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <span>{sem.name}</span>
                    <span className="text-[11px] text-slate-400 font-mono ml-1.5">({count})</span>
                  </button>
                );
              })}
            </div>

            {/* Subject-Wise Clean Tables */}
            <div className="space-y-4">
              {currentSemester.children?.map(subject => {
                const pdfCount = countPdfs(subject);
                const isOpen = openFolders[subject.path] ?? false;

                return (
                  <div key={subject.path} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                    
                    {/* Subject Header Bar */}
                    <div
                      onClick={() => toggleFolder(subject.path)}
                      className="p-4 sm:p-5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors select-none"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded bg-blue-50 text-blue-700 font-bold shrink-0">
                          <BookOpen size={18} />
                        </div>
                        <div>
                          <h3 className="text-base sm:text-lg font-black text-slate-950">
                            {subject.name}
                          </h3>
                          <span className="text-xs sm:text-sm text-slate-600 font-medium">
                            {pdfCount} Units &bull; Click to {isOpen ? 'collapse' : 'view syllabus & blocks'}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-xs sm:text-sm font-mono font-bold px-3 py-1.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                          {pdfCount} PDFs
                        </span>
                        {isOpen ? <ChevronDown size={18} className="text-slate-400" /> : <ChevronRight size={18} className="text-slate-400" />}
                      </div>
                    </div>

                    {/* Blocks & Units Table View */}
                    {isOpen && subject.children && (
                      <div className="border-t border-slate-200 bg-slate-50/50 p-4 sm:p-6 space-y-4">
                        {subject.children.map(block => {
                          if (block.type === 'file') {
                            const wb = getUnitWorkbook(block.path);
                            return (
                              <div key={block.path} className="p-3 bg-white border border-slate-200 rounded-lg flex items-center justify-between gap-3">
                                <span className="text-xs sm:text-sm font-bold text-slate-800">{block.name}</span>
                                <div className="flex items-center gap-2">
                                  {wb && (
                                    <a href={wb.studentUrl} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 text-xs sm:text-sm font-bold rounded bg-amber-100 text-amber-900 hover:bg-amber-200">
                                      Workbook
                                    </a>
                                  )}
                                  <a href={block.path} target="_blank" rel="noopener noreferrer" className="px-3.5 py-1.5 text-xs sm:text-sm font-bold rounded bg-blue-700 hover:bg-blue-800 text-white">
                                    Open PDF
                                  </a>
                                </div>
                              </div>
                            );
                          }

                          return (
                            <div key={block.path} className="space-y-2">
                              <h4 className="text-xs font-extrabold font-mono text-slate-500 uppercase tracking-wider">
                                {block.name}
                              </h4>
                              
                              <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-100 overflow-hidden">
                                {block.children?.map(unit => {
                                  const wb = getUnitWorkbook(unit.path);
                                  return (
                                    <div key={unit.path} className="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-50/80">
                                      <div className="flex items-center gap-2">
                                        <FileText size={15} className="text-slate-400 shrink-0" />
                                        <span className="text-sm sm:text-base font-semibold text-slate-950">
                                          {unit.name}
                                        </span>
                                      </div>

                                      <div className="flex items-center gap-2 shrink-0">
                                        {wb && (
                                          <>
                                            <a
                                              href={wb.studentUrl}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              className="px-3 py-1.5 text-xs sm:text-sm font-bold rounded bg-amber-100 text-amber-900 hover:bg-amber-200"
                                            >
                                              Workbook
                                            </a>
                                            <a
                                              href={wb.teacherUrl}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              className="px-3 py-1.5 text-xs sm:text-sm font-bold rounded bg-purple-100 text-purple-900 hover:bg-purple-200"
                                            >
                                              Teacher Key
                                            </a>
                                          </>
                                        )}
                                        <a
                                          href={unit.path}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="px-3.5 py-1.5 text-xs sm:text-sm font-bold rounded bg-blue-700 hover:bg-blue-800 text-white"
                                        >
                                          Read PDF
                                        </a>
                                        <a
                                          href={unit.path}
                                          download
                                          className="p-1 text-slate-400 hover:text-slate-700 rounded hover:bg-slate-100"
                                          title="Download PDF"
                                        >
                                          <Download size={14} />
                                        </a>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                  </div>
                );
              })}
            </div>

          </section>
        )}

      </main>

      {/* ── Classic Clean Footer ── */}
      <footer className="border-t border-slate-200 bg-white py-8 px-4 text-xs text-slate-500 mt-12">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p className="font-bold text-slate-700">bca.nextsem.online &bull; Free IGNOU BCA Educational Study Portal</p>
            <p className="text-[11px] text-slate-400 mt-0.5">Designed for high-speed, distraction-free textbook reading and revision.</p>
          </div>
          <div className="flex items-center gap-5 text-slate-600 font-medium">
            <Link href="/about" className="hover:text-blue-700">About Us</Link>
            <Link href="/privacy" className="hover:text-blue-700">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-blue-700">Terms of Use</Link>
            <Link href="/contact" className="hover:text-blue-700">Contact</Link>
          </div>
        </div>
      </footer>

    </div>
    </>
  );
}
