"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FileText,
  Search,
  Download,
  BookOpen,
  ChevronRight,
  ChevronDown,
  GraduationCap,
  ExternalLink,
  Sparkles,
  Layers,
  X,
  ArrowRight,
  Flame,
  Code2,
} from "lucide-react";
import bcaPdfCatalog from "@/data/bcaPdfCatalog.json";
import ThemeToggle from "@/components/ThemeToggle";
import A5PrintToolbar from "@/components/A5PrintToolbar";

interface CatalogItem {
  type: "dir" | "file";
  name: string;
  path: string;
  sizeMb?: string;
  children?: CatalogItem[];
}

export default function HomeClient() {
  const router = useRouter();
  const [selectedSemIndex, setSelectedSemIndex] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({});
  const [userScheme, setUserScheme] = useState<"bca-2022" | "bca-new-2024" | null>(null);
  const [showSchemeModal, setShowSchemeModal] = useState<boolean>(false);
  const [notebookMode, setNotebookMode] = useState<boolean>(false);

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
      router.push(scheme === "bca-2022" ? "/bca-2022" : "/ignou-bca_new-2024");
    }
  };

  const toggleFolder = (folderPath: string) => {
    setOpenFolders((prev) => ({
      ...prev,
      [folderPath]: !(prev[folderPath] ?? false),
    }));
  };

  const currentSemester = useMemo(() => {
    return (bcaPdfCatalog as CatalogItem[])[selectedSemIndex] || (bcaPdfCatalog as CatalogItem[])[0];
  }, [selectedSemIndex]);

  const countPdfs = (item: CatalogItem): number => {
    if (item.type === "file") return 1;
    if (!item.children) return 0;
    return item.children.reduce((acc, child) => acc + countPdfs(child), 0);
  };

  const totalPdfsInCatalog = useMemo(() => {
    return (bcaPdfCatalog as CatalogItem[]).reduce((sum, sem) => sum + countPdfs(sem), 0);
  }, []);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const tokens = searchQuery
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .filter((t) => t.length > 0);
    if (tokens.length === 0) return null;

    const results: { file: CatalogItem; semName: string; subjectName: string; blockName: string }[] = [];

    const traverse = (node: CatalogItem, semName: string, subjectName: string, blockName: string) => {
      if (node.type === "file") {
        const fullContext = `${semName} ${subjectName} ${blockName} ${node.name} ${node.path}`.toLowerCase();
        if (tokens.every((tok) => fullContext.includes(tok))) {
          results.push({ file: node, semName, subjectName, blockName });
        }
      } else if (node.children) {
        node.children.forEach((child) => {
          traverse(
            child,
            semName || node.name,
            semName ? subjectName || node.name : "",
            subjectName ? blockName || node.name : ""
          );
        });
      }
    };

    (bcaPdfCatalog as CatalogItem[]).forEach((sem) => traverse(sem, sem.name, "", ""));
    return results;
  }, [searchQuery]);

  const getUnitWorkbook = (path: string) => {
    const match = path.match(/Block-3 Calculus[\\\/]UNIT (\d+)\.pdf/i);
    if (match) {
      const uNum = match[1];
      return {
        unit: uNum,
        studentUrl: `/workbooks/bcs-012/block-3/unit-${uNum}-student-workbook.html`,
        teacherUrl: `/workbooks/bcs-012/block-3/unit-${uNum}-teacher-worksheet.html`,
      };
    }
    return null;
  };

  const quickResources = [
    { href: "/computer-basics", label: "Hardware & Win 11 OS", tag: "A4 Notebook", emoji: "🪟" },
    { href: "/ignou-bca_new-2024", label: "Revised BCA_NEW (2024)", tag: "Latest", emoji: "📚" },
    { href: "/bca-2022", label: "BCA-2022 Syllabus", tag: "Archive", emoji: "🏛️" },
    { href: "/assignments", label: "Solved Assignments", tag: "2025-26", emoji: "✍️" },
    { href: "/exam-pass", label: "BCS-012 Workbooks", tag: "Calculus", emoji: "⚡" },
    { href: "/bca/1", label: "Semester 1 Hub", tag: "BCS-111+", emoji: "📝" },
    { href: "/bca/2", label: "Semester 2 Hub", tag: "MCS-011+", emoji: "💻" },
    { href: "/bca/3", label: "Semester 3 Hub", tag: "MCS-021+", emoji: "📊" },
    { href: "/bca", label: "All 6 Semesters", tag: "Full Map", emoji: "📂" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#060c18] text-slate-900 dark:text-slate-100 transition-colors duration-200 selection:bg-[#04AA6D]/20 selection:text-[#04AA6D] overflow-x-hidden">
      {/* ── Sticky Enterprise Header ── */}
      <header className="sticky top-0 z-40 bg-white/90 dark:bg-[#060c18]/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 transition-colors">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-3 min-h-[44px] focus:outline-none">
            <img
              src="/bca-ns-nextsem.gif"
              alt="BCA by NextSem Logo"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl object-cover border border-[#04AA6D]/60 shadow-xs shrink-0"
            />
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-black tracking-tight text-slate-950 dark:text-white leading-none">
                NextSem <span className="text-[#04AA6D]">BCA</span>
              </span>
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 mt-0.5">
                IGNOU Theoretical Study Hub
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setShowSchemeModal(true)}
              className="hidden sm:inline-flex items-center gap-2 min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#0c1328] border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-[#04AA6D] transition-colors cursor-pointer"
            >
              <GraduationCap className="w-4 h-4 text-[#c1a648]" />
              <span>{userScheme === "bca-2022" ? "BCA-2022" : "BCA_NEW 2024"}</span>
            </button>

            <Link
              href="/december-2026-last-moment-revision"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-amber-500 text-white font-black text-xs shadow-sm hover:opacity-95 transition-opacity"
            >
              <Flame className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden xs:inline sm:inline">Dec 2026 Revision</span>
              <span className="sm:hidden">Revision</span>
            </Link>

            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className={`max-w-6xl mx-auto px-4 py-6 sm:py-10 space-y-8 ${notebookMode ? "a5-notebook-shell my-4" : ""}`}>
        <A5PrintToolbar
          title="IGNOU BCA Theoretical Study Hub"
          notebookMode={notebookMode}
          onToggleNotebookMode={() => setNotebookMode((v) => !v)}
        />
        {/* ── First-Time Scheme Prompt Modal (Dual Theme + Dismissible) ── */}
        {showSchemeModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="relative bg-white dark:bg-[#0c1328] rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-700 space-y-5 text-center">
              <button
                onClick={() => setShowSchemeModal(false)}
                aria-label="Close curriculum selector"
                className="absolute top-4 right-4 w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-12 h-12 mx-auto rounded-2xl bg-[#04AA6D]/10 border border-[#04AA6D]/30 flex items-center justify-center text-[#04AA6D]">
                <BookOpen className="w-6 h-6" />
              </div>

              <div className="space-y-1.5">
                <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#04AA6D] bg-[#04AA6D]/10 px-3 py-1 rounded-full border border-[#04AA6D]/30">
                  Select Your IGNOU BCA Scheme
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-950 dark:text-white">
                  Which BCA Syllabus Are You Enrolled In?
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Choose your scheme to open tailored unit PDFs, solved assignments, and PYQ packs.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  onClick={() => handleSelectScheme("bca-new-2024")}
                  className="p-4 rounded-xl border-2 border-[#04AA6D] bg-[#04AA6D]/5 dark:bg-[#04AA6D]/10 hover:bg-[#04AA6D]/15 text-left transition-all flex flex-col justify-between space-y-2.5 cursor-pointer min-h-[110px]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black px-2 py-0.5 rounded bg-[#04AA6D] text-white uppercase">
                      Recommended
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#04AA6D]" />
                  </div>
                  <div>
                    <div className="text-base font-black text-slate-950 dark:text-white">
                      Revised BCA_NEW (2024)
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                      NEP / FYUP syllabus (July 2024 onwards).
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => handleSelectScheme("bca-2022")}
                  className="p-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#060c18] hover:border-slate-400 dark:hover:border-slate-500 text-left transition-all flex flex-col justify-between space-y-2.5 cursor-pointer min-h-[110px]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 uppercase">
                      Archive
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </div>
                  <div>
                    <div className="text-base font-black text-slate-950 dark:text-white">
                      BCA-2022
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                      Old 3-Year scheme (enrolled before July 2024).
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── Hero Section ── */}
        <section className="relative overflow-hidden rounded-3xl bg-white dark:bg-[#0c1328] border border-slate-200 dark:border-slate-800 p-5 sm:p-8 lg:p-10 shadow-sm space-y-6">
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#04AA6D]/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#c1a648]/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-4 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[#04AA6D]/10 text-[#04AA6D] border border-[#04AA6D]/30">
                <Sparkles className="w-3.5 h-3.5" />
                IGNOU BCA • Theoretical Study Hub
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                By Er. Manoj Kumar
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950 dark:text-white leading-[1.15]">
              All IGNOU BCA Notes, Unit PDFs &amp; PYQs in One Place
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Built strictly for distraction-free theoretical exam mastery across{" "}
              <strong className="text-slate-900 dark:text-white">BCA_NEW (2024)</strong> and{" "}
              <strong className="text-slate-900 dark:text-white">BCA-2022</strong> — official unit PDFs, interactive lessons, solved assignments, and formula workbooks.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <Link
                href="/bca/semester-1"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-5 py-3 rounded-xl bg-[#0c1328] hover:bg-[#111c3a] text-white font-black text-sm border-2 border-[#04AA6D] shadow-md shadow-[#04AA6D]/15 transition-all"
              >
                <GraduationCap className="w-5 h-5 text-[#c1a648] shrink-0" />
                <span>Start IGNOU BCA Free Lessons</span>
                <ArrowRight className="w-4 h-4 text-[#04AA6D] shrink-0" />
              </Link>

              <Link
                href={userScheme === "bca-2022" ? "/bca-2022" : "/ignou-bca_new-2024"}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-slate-100 dark:bg-[#060c18] hover:bg-slate-200 dark:hover:bg-slate-900 text-slate-900 dark:text-white font-bold text-sm border border-slate-300 dark:border-slate-700 transition-colors"
              >
                <Layers className="w-4 h-4 text-[#04AA6D]" />
                <span>{userScheme === "bca-2022" ? "Open BCA-2022 Hub" : "Open BCA_NEW 2024"}</span>
              </Link>

              <a
                href="https://nextsem.online/practical"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-3 rounded-xl bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-300 font-bold text-sm border border-slate-200 dark:border-slate-700 transition-colors"
              >
                <Code2 className="w-4 h-4 text-[#04AA6D]" />
                <span>Practical Coding Labs</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>
            </div>
          </div>

          {/* Search Bar (16px font to prevent iOS/Android zoom) */}
          <div className="relative z-10 pt-1">
            <div className="relative">
              <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Search subject code, unit, or topic (e.g. BCS-111, BCS-012, Calculus, C++)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full min-h-[48px] pl-12 pr-20 py-3 rounded-xl bg-slate-50 dark:bg-[#060c18] border border-slate-300 dark:border-slate-700 focus:border-[#04AA6D] focus:ring-2 focus:ring-[#04AA6D]/25 text-base text-slate-950 dark:text-white placeholder-slate-400 font-medium outline-none transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* 4-Card Key Stats Strip */}
          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#060c18] border border-slate-200 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 block">Official Units</span>
              <span className="text-base sm:text-lg font-black text-[#04AA6D]">{totalPdfsInCatalog} PDFs</span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#060c18] border border-slate-200 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 block">Syllabi Covered</span>
              <span className="text-base sm:text-lg font-black text-slate-950 dark:text-white">2024 &amp; 2022</span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#060c18] border border-slate-200 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 block">Study Modes</span>
              <span className="text-base sm:text-lg font-black text-slate-950 dark:text-white">English / Hinglish</span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#060c18] border border-slate-200 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 block">Portal Focus</span>
              <span className="text-base sm:text-lg font-black text-[#c1a648]">Theory &amp; Exams</span>
            </div>
          </div>
        </section>

        {/* ── Search Results ── */}
        {searchResults && (
          <section className="bg-white dark:bg-[#0c1328] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-base sm:text-lg font-black text-slate-950 dark:text-white">
                {searchResults.length} Results for &ldquo;{searchQuery}&rdquo;
              </h2>
              <button
                onClick={() => setSearchQuery("")}
                className="min-h-[36px] px-3 rounded-lg text-xs font-bold text-[#04AA6D] hover:bg-[#04AA6D]/10 cursor-pointer"
              >
                Clear Search
              </button>
            </div>

            {searchResults.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400 py-4 text-center">
                No matching unit PDFs found. Try searching a subject code like <strong>BCS-011</strong> or <strong>BCS-012</strong>.
              </p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {searchResults.map(({ file, semName, subjectName, blockName }) => {
                  const wb = getUnitWorkbook(file.path);
                  return (
                    <div
                      key={file.path}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                          <span>{semName}</span>
                          <span>&rsaquo;</span>
                          <span className="font-bold text-slate-700 dark:text-slate-200">{subjectName}</span>
                          {blockName && <span>&rsaquo; {blockName}</span>}
                        </div>
                        <h3 className="text-sm sm:text-base font-bold text-slate-950 dark:text-white mt-0.5 break-words">
                          {file.name}
                        </h3>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {wb && (
                          <a
                            href={wb.studentUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center min-h-[40px] px-3.5 py-2 text-xs font-bold rounded-lg bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-amber-300 hover:opacity-90"
                          >
                            Workbook
                          </a>
                        )}
                        <a
                          href={file.path}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center min-h-[40px] px-4 py-2 text-xs font-bold rounded-lg bg-[#04AA6D] hover:bg-[#03965f] text-white"
                        >
                          Read PDF
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* ── Quick Academic Resources Grid ── */}
        {!searchQuery && (
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg sm:text-xl font-black text-slate-950 dark:text-white">
                Quick Study Resources
              </h2>
              <button
                onClick={() => handleSelectScheme(userScheme === "bca-2022" ? "bca-new-2024" : "bca-2022", false)}
                className="text-xs font-bold text-[#04AA6D] hover:underline cursor-pointer"
              >
                Switch to {userScheme === "bca-2022" ? "BCA_NEW 2024" : "BCA-2022"}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {quickResources.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group p-4 min-h-[64px] rounded-2xl bg-white dark:bg-[#0c1328] border border-slate-200 dark:border-slate-800 hover:border-[#04AA6D] dark:hover:border-[#04AA6D] transition-all flex items-center justify-between gap-3 shadow-xs"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xl shrink-0">{item.emoji}</span>
                    <div className="min-w-0">
                      <div className="text-sm font-extrabold text-slate-950 dark:text-white group-hover:text-[#04AA6D] truncate">
                        {item.label}
                      </div>
                      <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {item.tag}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#04AA6D] group-hover:translate-x-0.5 transition-all shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ── Exam Focus Banners (Dec 2026 + BCS-012 Workbooks) ── */}
        {!searchQuery && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-gradient-to-br from-rose-950 via-[#0c1328] to-slate-950 border border-rose-500/30 p-5 sm:p-6 text-white flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <span className="inline-block text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">
                  December 2026 TEE
                </span>
                <h3 className="text-lg sm:text-xl font-black">Last Moment Revision Kit</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  High-yield formula cheat-sheets and repeated exam questions for{" "}
                  <strong className="text-white">BCS-011</strong> &amp;{" "}
                  <strong className="text-white">BCS-012</strong>.
                </p>
              </div>
              <Link
                href="/december-2026-last-moment-revision"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-sm transition-colors self-start"
              >
                <span>Open Revision Kit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#0c1328] border border-amber-300/70 dark:border-amber-500/30 p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <span className="inline-block text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-amber-300">
                  Exam Practice
                </span>
                <h3 className="text-lg sm:text-xl font-black text-slate-950 dark:text-white">
                  BCS-012 Calculus Laser Workbooks
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Printable Units 1–4 worksheets with step-by-step marking schemes and teacher answer keys.
                </p>
              </div>
              <Link
                href="/exam-pass"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-black text-sm transition-colors self-start"
              >
                <span>Access All 4 Workbooks</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        )}

        {/* ── Semester-Wise Official Unit PDFs Explorer ── */}
        {!searchQuery && (
          <section id="semesters" className="space-y-4 scroll-mt-20">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h2 className="text-lg sm:text-xl font-black text-slate-950 dark:text-white">
                Semester-Wise Official Study Units
              </h2>
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Select a semester &amp; expand any subject
              </span>
            </div>

            {/* Semester Tabs */}
            <div className="flex items-center gap-2 pb-2 overflow-x-auto scrollbar-none">
              {(bcaPdfCatalog as CatalogItem[]).map((sem, idx) => {
                const isSelected = selectedSemIndex === idx;
                const count = countPdfs(sem);
                return (
                  <button
                    key={sem.name}
                    onClick={() => setSelectedSemIndex(idx)}
                    className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap border ${
                      isSelected
                        ? "bg-[#04AA6D] border-[#04AA6D] text-white shadow-sm"
                        : "bg-white dark:bg-[#0c1328] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-[#04AA6D]/60"
                    }`}
                  >
                    <span>{sem.name}</span>
                    <span className={`text-xs font-mono ml-1.5 ${isSelected ? "text-emerald-100" : "text-slate-400"}`}>
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Subject Accordions */}
            <div className="space-y-3">
              {currentSemester.children?.map((subject) => {
                const pdfCount = countPdfs(subject);
                const isOpen = openFolders[subject.path] ?? false;

                return (
                  <div
                    key={subject.path}
                    className="bg-white dark:bg-[#0c1328] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFolder(subject.path)}
                      className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-[#04AA6D]/10 text-[#04AA6D] flex items-center justify-center shrink-0">
                          <BookOpen className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm sm:text-base font-black text-slate-950 dark:text-white break-words">
                            {subject.name}
                          </h3>
                          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                            {pdfCount} Units &bull; Tap to {isOpen ? "collapse" : "open blocks & PDFs"}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0">
                        <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#060c18] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                          {pdfCount} PDFs
                        </span>
                        {isOpen ? (
                          <ChevronDown className="w-5 h-5 text-slate-400" />
                        ) : (
                          <ChevronRight className="w-5 h-5 text-slate-400" />
                        )}
                      </div>
                    </button>

                    {isOpen && subject.children && (
                      <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#060c18]/70 p-4 sm:p-5 space-y-4">
                        {subject.children.map((block) => {
                          if (block.type === "file") {
                            const wb = getUnitWorkbook(block.path);
                            return (
                              <div
                                key={block.path}
                                className="p-3.5 bg-white dark:bg-[#0c1328] border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                              >
                                <span className="text-sm font-bold text-slate-900 dark:text-white">{block.name}</span>
                                <div className="flex flex-wrap items-center gap-2">
                                  {wb && (
                                    <a
                                      href={wb.studentUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center min-h-[40px] px-3 py-1.5 text-xs font-bold rounded-lg bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-amber-300"
                                    >
                                      Workbook
                                    </a>
                                  )}
                                  <a
                                    href={block.path}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center min-h-[40px] px-4 py-1.5 text-xs font-bold rounded-lg bg-[#04AA6D] hover:bg-[#03965f] text-white"
                                  >
                                    Open PDF
                                  </a>
                                </div>
                              </div>
                            );
                          }

                          return (
                            <div key={block.path} className="space-y-2">
                              <h4 className="text-xs font-extrabold font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                                {block.name}
                              </h4>

                              <div className="bg-white dark:bg-[#0c1328] border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
                                {block.children?.map((unit) => {
                                  const wb = getUnitWorkbook(unit.path);
                                  return (
                                    <div
                                      key={unit.path}
                                      className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-900/40"
                                    >
                                      <div className="flex items-center gap-2.5 min-w-0">
                                        <FileText className="w-4 h-4 text-[#04AA6D] shrink-0" />
                                        <span className="text-sm font-semibold text-slate-950 dark:text-slate-100 break-words">
                                          {unit.name}
                                        </span>
                                      </div>

                                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                                        {wb && (
                                          <>
                                            <a
                                              href={wb.studentUrl}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              className="inline-flex items-center min-h-[40px] px-3 py-1.5 text-xs font-bold rounded-lg bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-amber-300"
                                            >
                                              Workbook
                                            </a>
                                            <a
                                              href={wb.teacherUrl}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              className="inline-flex items-center min-h-[40px] px-3 py-1.5 text-xs font-bold rounded-lg bg-purple-100 dark:bg-purple-500/20 text-purple-900 dark:text-purple-300"
                                            >
                                              Teacher Key
                                            </a>
                                          </>
                                        )}
                                        <a
                                          href={unit.path}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center min-h-[40px] px-4 py-1.5 text-xs font-bold rounded-lg bg-[#04AA6D] hover:bg-[#03965f] text-white"
                                        >
                                          Read PDF
                                        </a>
                                        <a
                                          href={unit.path}
                                          download
                                          aria-label={`Download ${unit.name}`}
                                          className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                                          title="Download PDF"
                                        >
                                          <Download className="w-4 h-4" />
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

      {/* ── Clean Dual-Theme Footer ── */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1328] py-8 px-4 text-xs text-slate-500 dark:text-slate-400 mt-12 transition-colors">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p className="font-bold text-slate-800 dark:text-slate-200">
              bca.nextsem.online &bull; Free IGNOU BCA Theoretical Study Hub
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Curated by Er. Manoj Kumar &bull; Practical coding labs live at{" "}
              <a
                href="https://nextsem.online/practical"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#04AA6D] font-semibold hover:underline"
              >
                nextsem.online/practical
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5 text-slate-600 dark:text-slate-300 font-semibold">
            <Link href="/about" className="hover:text-[#04AA6D]">About Us</Link>
            <Link href="/privacy" className="hover:text-[#04AA6D]">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#04AA6D]">Terms of Use</Link>
            <Link href="/contact" className="hover:text-[#04AA6D]">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
