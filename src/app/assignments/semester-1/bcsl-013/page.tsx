"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { 
  Terminal, FileText, Presentation, Table, Mail, CheckCircle2, 
  Copy, Check, Printer, Download, ChevronDown, ChevronRight, 
  Sparkles, Sun, Moon, Laptop, BookOpen, Award, Clock, ArrowRight, 
  ExternalLink, Layers, Trophy, Code2, ShieldCheck, CheckSquare,
  HelpCircle, Eye, EyeOff
} from "lucide-react";
import { PRACTICAL_LESSONS, CAREER_TRACKS } from "@/data/bcaPracticalData";

export default function BCSL013SolvedAssignmentMobileFirst() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [activeSprintTab, setActiveSprintTab] = useState<number>(1);
  const [selectedTrackId, setSelectedTrackId] = useState<string>("web-dev");

  // Collapsible Accordions State: Q1 expanded by default
  const [accordions, setAccordions] = useState<Record<string, boolean>>({
    q1: true,
    q2: false,
    q3: false,
    q4: false,
    q5: false,
    viva: false,
    sprintTracker: false,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  // Scroll detection for auto-hiding top app bar
  useEffect(() => {
    if (typeof window === "undefined") return;

    let lastScrollY = window.scrollY;
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentY = window.scrollY;
          if (currentY > lastScrollY && currentY > 70) {
            setHeaderVisible(false);
          } else if (currentY < lastScrollY || currentY <= 20) {
            setHeaderVisible(true);
          }
          lastScrollY = currentY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleAccordion = (key: string) => {
    setAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const expandAll = () => {
    setAccordions({
      q1: true,
      q2: true,
      q3: true,
      q4: true,
      q5: true,
      viva: true,
      sprintTracker: true,
    });
  };

  const collapseAll = () => {
    setAccordions({
      q1: false,
      q2: false,
      q3: false,
      q4: false,
      q5: false,
      viva: false,
      sprintTracker: false,
    });
  };

  const copyToClipboard = (text: string, id: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const scrollToSection = (id: string) => {
    // Automatically ensure the target accordion is expanded
    setAccordions((prev) => ({ ...prev, [id]: true }));
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Group lessons by Sprint (10 lessons per sprint)
  const sprintLessons = PRACTICAL_LESSONS.slice(
    (activeSprintTab - 1) * 10,
    activeSprintTab * 10
  );

  const currentTheme = mounted ? (resolvedTheme || theme) : "dark";

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B0F19] text-[#0F172A] dark:text-[#F8FAFC] font-sans transition-colors duration-200 selection:bg-indigo-500 selection:text-white pb-24">
      
      {/* =========================================================================
          1. STICKY TOP APP BAR (Compact, Mobile-First, Auto-Hides on Scroll Down)
          ========================================================================= */}
      <header
        className={`sticky top-0 z-40 bg-white/95 dark:bg-[#111827]/95 backdrop-blur-md border-b border-[#E2E8F0] dark:border-slate-800 transition-all duration-300 print:hidden ${
          headerVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="max-w-5xl mx-auto px-3 sm:px-6 py-2.5">
          <div className="flex items-center justify-between gap-2">
            
            {/* Title & Badge */}
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 dark:bg-indigo-500 text-white flex items-center justify-center font-black text-xs shrink-0 shadow-sm">
                LAB
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h1 className="text-xs sm:text-sm font-extrabold tracking-tight text-slate-900 dark:text-white truncate">
                    BCSL-013 Lab
                  </h1>
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/60">
                    2026-27
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                  Computer Basics &amp; PC Software Lab
                </p>
              </div>
            </div>

            {/* Quick Actions (Print PDF & Dark/Light Toggle) */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => window.print()}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all cursor-pointer min-h-[36px]"
                title="Print or Save Solved Assignment as PDF"
              >
                <Printer size={14} className="text-indigo-600 dark:text-indigo-400" />
                <span className="hidden sm:inline">Print PDF</span>
              </button>

              <button
                onClick={() => setTheme(currentTheme === "dark" ? "light" : "dark")}
                className="w-9 h-9 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center transition-all cursor-pointer min-h-[36px]"
                aria-label="Toggle Theme"
              >
                {currentTheme === "dark" ? (
                  <Sun size={16} className="text-amber-400" />
                ) : (
                  <Moon size={16} className="text-indigo-600" />
                )}
              </button>
            </div>
          </div>

          {/* Quick-Jump Section Pill Bar (Horizontally Scrollable on Mobile) */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-2 pb-1 text-[11px] font-bold">
            <button
              onClick={() => scrollToSection("q1")}
              className="px-2.5 py-1 rounded-full whitespace-nowrap bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 border border-indigo-200 dark:border-indigo-800/80 transition-all cursor-pointer shrink-0"
            >
              Q1 Linux
            </button>
            <button
              onClick={() => scrollToSection("q2")}
              className="px-2.5 py-1 rounded-full whitespace-nowrap bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all cursor-pointer shrink-0"
            >
              Q2 PPT
            </button>
            <button
              onClick={() => scrollToSection("q3")}
              className="px-2.5 py-1 rounded-full whitespace-nowrap bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all cursor-pointer shrink-0"
            >
              Q3 Word
            </button>
            <button
              onClick={() => scrollToSection("q4")}
              className="px-2.5 py-1 rounded-full whitespace-nowrap bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all cursor-pointer shrink-0"
            >
              Q4 Excel
            </button>
            <button
              onClick={() => scrollToSection("q5")}
              className="px-2.5 py-1 rounded-full whitespace-nowrap bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all cursor-pointer shrink-0"
            >
              Q5 Gmail
            </button>
            <button
              onClick={() => scrollToSection("sprintTracker")}
              className="px-2.5 py-1 rounded-full whitespace-nowrap bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 border border-emerald-200 dark:border-emerald-800/80 transition-all cursor-pointer shrink-0"
            >
              ⚡ Lab Dashboard
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-5xl mx-auto px-3 sm:px-6 pt-4 space-y-6">

        {/* =========================================================================
            2. HERO & DOWNLOAD ACTION CARD (Thumb-Friendly Mobile Grid)
            ========================================================================= */}
        <section className="bg-white dark:bg-[#111827] rounded-2xl p-4 sm:p-6 border border-[#E2E8F0] dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 text-[11px] font-bold uppercase tracking-wider">
                <Sparkles size={12} />
                IGNOU BCA Semester 1 Lab Solution
              </div>
              <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white leading-tight">
                BCSL-013 Solved Assignment &amp; Practical Files
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Complete solutions with verified Linux commands, PowerPoint presentation, Word essay &amp; flyer, Excel nested IF marksheet, and Gmail &amp; Google Calendar configuration.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
              <button
                onClick={expandAll}
                className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline px-2 py-1"
              >
                Expand All
              </button>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <button
                onClick={collapseAll}
                className="text-[11px] font-bold text-slate-500 hover:underline px-2 py-1"
              >
                Collapse All
              </button>
            </div>
          </div>

          {/* Download Action Grid */}
          <div className="pt-2 border-t border-[#E2E8F0] dark:border-slate-800">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5 flex items-center gap-1.5">
              <Download size={13} className="text-indigo-600 dark:text-indigo-400" />
              <span>Download Actual Submission Files (.pptx, .docx, .xlsx):</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {/* PPTX */}
              <a
                href="/downloads/bcsl-013/BCSL013_Q2_Advantages_Disadvantages_AI.pptx"
                download
                className="flex items-center justify-between p-3 rounded-xl bg-amber-50 hover:bg-amber-100/80 dark:bg-amber-950/20 dark:hover:bg-amber-950/40 border border-amber-200 dark:border-amber-800/50 transition-all group active:scale-[0.98] min-h-[44px]"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                    <Presentation size={16} />
                  </div>
                  <div className="min-w-0 text-left">
                    <div className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">Q2 Presentation</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">.pptx • 8 Slides • 108 KB</div>
                  </div>
                </div>
                <Download size={15} className="text-amber-600 dark:text-amber-400 shrink-0 group-hover:translate-y-0.5 transition-transform" />
              </a>

              {/* DOCX */}
              <a
                href="/downloads/bcsl-013/BCSL013_Q3_Use_of_AI_in_Learning.docx"
                download
                className="flex items-center justify-between p-3 rounded-xl bg-indigo-50 hover:bg-indigo-100/80 dark:bg-indigo-950/20 dark:hover:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/50 transition-all group active:scale-[0.98] min-h-[44px]"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                    <FileText size={16} />
                  </div>
                  <div className="min-w-0 text-left">
                    <div className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">Q3 Document &amp; Flyer</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">.docx • 2 Pages • 11 KB</div>
                  </div>
                </div>
                <Download size={15} className="text-indigo-600 dark:text-indigo-400 shrink-0 group-hover:translate-y-0.5 transition-transform" />
              </a>

              {/* XLSX */}
              <a
                href="/downloads/bcsl-013/BCSL013_Q4_Student_Mark_List.xlsx"
                download
                className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100/80 dark:bg-emerald-950/20 dark:hover:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 transition-all group active:scale-[0.98] min-h-[44px]"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <Table size={16} />
                  </div>
                  <div className="min-w-0 text-left">
                    <div className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">Q4 Marksheet Sheet</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">.xlsx • Formulas • 18 KB</div>
                  </div>
                </div>
                <Download size={15} className="text-emerald-600 dark:text-emerald-400 shrink-0 group-hover:translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </section>

        {/* =========================================================================
            QUESTION 1: LINUX OPERATING SYSTEM (16 MARKS)
            ========================================================================= */}
        <section id="q1" className="bg-white dark:bg-[#111827] rounded-2xl border border-[#E2E8F0] dark:border-slate-800 shadow-sm overflow-hidden scroll-mt-24">
          {/* Accordion Header */}
          <button
            onClick={() => toggleAccordion("q1")}
            className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-slate-50/50 dark:bg-slate-900/50 hover:bg-slate-100/70 dark:hover:bg-slate-850 transition-colors cursor-pointer min-h-[56px]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/80 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                <Terminal size={18} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300">
                    Q1 • 16 Marks
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">Section 1</span>
                </div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                  Linux Operating System Commands &amp; Scripting
                </h3>
              </div>
            </div>

            <div className="p-1.5 rounded-lg bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 shrink-0">
              <ChevronDown
                size={18}
                className={`transition-transform duration-300 ${accordions.q1 ? "rotate-180" : ""}`}
              />
            </div>
          </button>

          {/* Accordion Body */}
          {accordions.q1 && (
            <div className="p-4 sm:p-6 border-t border-[#E2E8F0] dark:border-slate-800 space-y-6">
              
              {/* Part A: 10 Linux Commands */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs sm:text-sm font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-wide">
                    Part (a): 10 Linux Commands with Syntax &amp; Output (10 Marks)
                  </h4>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">10 Commands</span>
                </div>

                <div className="grid grid-cols-1 gap-3.5">
                  {[
                    {
                      num: "i",
                      name: "history command",
                      purpose: "Lists chronological history of executed shell commands with event numbers.",
                      cmd: "history | tail -n 5",
                      output: "  501  ls -la\n  502  mkdir assignment\n  503  cd assignment\n  504  cat > notes.txt\n  505  history | tail -n 5",
                      id: "cmd-history"
                    },
                    {
                      num: "ii",
                      name: "info command",
                      purpose: "Reads multi-page GNU hypertext info documentation trees.",
                      cmd: "info coreutils 'ls invocation'",
                      output: "File: coreutils.info,  Node: ls invocation,  Next: dir invocation\n`ls' lists information about files (of any type, including directories).",
                      id: "cmd-info"
                    },
                    {
                      num: "iii",
                      name: "cp command",
                      purpose: "Copies source files or directories to a destination target.",
                      cmd: "cp source.txt backup_source.txt\nls -l source.txt backup_source.txt",
                      output: "-rw-r--r-- 1 student student 420 Nov 17 21:00 backup_source.txt\n-rw-r--r-- 1 student student 420 Nov 17 21:00 source.txt",
                      id: "cmd-cp"
                    },
                    {
                      num: "iv",
                      name: "who command",
                      purpose: "Displays all users currently logged into the local Linux system.",
                      cmd: "who",
                      output: "student  pts/0        2026-11-17 20:45 (:0)",
                      id: "cmd-who"
                    },
                    {
                      num: "v",
                      name: "cmp command",
                      purpose: "Compares two files byte by byte and outputs the first mismatched line and byte.",
                      cmd: "cmp file1.txt file2.txt",
                      output: "file1.txt file2.txt differ: byte 25, line 2",
                      id: "cmd-cmp"
                    },
                    {
                      num: "vi",
                      name: "cat command",
                      purpose: "Concatenates file contents and prints them to standard output (stdout).",
                      cmd: "cat sample.txt",
                      output: "Linux is a secure, multi-user, multi-tasking operating system based on UNIX.",
                      id: "cmd-cat"
                    },
                    {
                      num: "vii",
                      name: "more command",
                      purpose: "Terminal pager utility allowing screenful-by-screenful file viewing.",
                      cmd: "more /etc/os-release",
                      output: "PRETTY_NAME=\"Ubuntu 24.04 LTS\"\nNAME=\"Ubuntu\"\nVERSION_ID=\"24.04\"\n--More--(45%)",
                      id: "cmd-more"
                    },
                    {
                      num: "viii",
                      name: "wc command",
                      purpose: "Prints newline count, word count, and byte count for target files.",
                      cmd: "wc sample.txt",
                      output: "  2   24  148 sample.txt  (2 lines, 24 words, 148 bytes)",
                      id: "cmd-wc"
                    },
                    {
                      num: "ix",
                      name: "mkdir command",
                      purpose: "Creates new directory folders; -p creates parent hierarchies safely.",
                      cmd: "mkdir -p bca_lab/bcsl013/assignments\nls -ld bca_lab/bcsl013/assignments",
                      output: "drwxr-xr-x 2 student student 4096 Nov 17 21:05 bca_lab/bcsl013/assignments",
                      id: "cmd-mkdir"
                    },
                    {
                      num: "x",
                      name: "grep command",
                      purpose: "Searches text streams for regular expression matches and prints matching lines.",
                      cmd: "grep -i \"linux\" sample.txt",
                      output: "Linux is a secure, multi-user, multi-tasking operating system based on UNIX.",
                      id: "cmd-grep"
                    }
                  ].map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#1E293B] text-slate-100 overflow-hidden shadow-sm"
                    >
                      {/* Terminal macOS Header */}
                      <div className="px-3 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                          <span className="ml-2 font-mono text-[11px] font-bold text-slate-300">
                            {item.num}) {item.name}
                          </span>
                        </div>

                        <button
                          onClick={() => copyToClipboard(item.cmd, item.id)}
                          className="flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-mono transition-all cursor-pointer min-h-[28px]"
                        >
                          {copiedId === item.id ? (
                            <>
                              <Check size={11} className="text-emerald-400" />
                              <span className="text-emerald-400 font-bold">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy size={11} />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Terminal Body */}
                      <div className="p-3 space-y-2 text-xs font-mono">
                        <p className="text-[11px] font-sans text-slate-400 font-normal">
                          {item.purpose}
                        </p>
                        
                        {/* Command */}
                        <div className="overflow-x-auto whitespace-pre py-1 text-emerald-400 font-bold">
                          {item.cmd.split("\n").map((line, i) => (
                            <div key={i}>$ {line}</div>
                          ))}
                        </div>

                        {/* Sample Output */}
                        <div className="pt-2 border-t border-slate-800/80 text-[11px] text-slate-300 overflow-x-auto whitespace-pre bg-black/40 p-2 rounded">
                          {item.output}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Part B: File operations & Permissions */}
              <div className="space-y-4 pt-4 border-t border-[#E2E8F0] dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs sm:text-sm font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-wide">
                    Part (b): File Creation, Word Count &amp; Permissions (6 Marks)
                  </h4>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">Steps 1–5</span>
                </div>

                <div className="space-y-3">
                  {/* Step 1 */}
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#1E293B] text-slate-100 p-3.5 space-y-2 font-mono text-xs">
                    <div className="flex items-center justify-between text-[11px] font-sans font-bold text-slate-300">
                      <span>Step 1: Create linux_advantages.txt (Two Paragraphs)</span>
                      <button
                        onClick={() => copyToClipboard(`cat << 'EOF' > linux_advantages.txt\nThe Linux operating system is an open-source, highly secure, and stable environment that powers modern supercomputers and web servers. The user has complete control over system kernels and software packages without compulsory license fees.\n\nThe versatility of the Linux architecture allows seamless multitasking and memory management. The robust file permission structure protects the system against malware, making it the preferred choice for computer scientists worldwide.\nEOF`, "partb-step1")}
                        className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                      >
                        {copiedId === "partb-step1" ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                        <span>Copy</span>
                      </button>
                    </div>
                    <div className="overflow-x-auto whitespace-pre text-emerald-400 bg-black/40 p-2.5 rounded text-[11px] leading-relaxed">
{`cat << 'EOF' > linux_advantages.txt
The Linux operating system is an open-source, highly secure, and stable environment that powers modern supercomputers and web servers. The user has complete control over system kernels and software packages without compulsory license fees.

The versatility of the Linux architecture allows seamless multitasking and memory management. The robust file permission structure protects the system against malware, making it the preferred choice for computer scientists worldwide.
EOF`}
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#1E293B] text-slate-100 p-3.5 space-y-1.5 font-mono text-xs">
                    <div className="flex items-center justify-between text-[11px] font-sans font-bold text-slate-300">
                      <span>Step 2: Copy to assignment.txt</span>
                      <button
                        onClick={() => copyToClipboard("cp linux_advantages.txt assignment.txt", "partb-step2")}
                        className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                      >
                        {copiedId === "partb-step2" ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                        <span>Copy</span>
                      </button>
                    </div>
                    <div className="text-emerald-400 bg-black/40 p-2 rounded text-[11px] overflow-x-auto whitespace-pre">
                      $ cp linux_advantages.txt assignment.txt
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#1E293B] text-slate-100 p-3.5 space-y-2 font-mono text-xs">
                    <div className="flex items-center justify-between text-[11px] font-sans font-bold text-slate-300">
                      <span>Step 3: Count &quot;the&quot; Occurrences (Case-Insensitive)</span>
                      <button
                        onClick={() => copyToClipboard('grep -o -i "\\bthe\\b" assignment.txt | wc -l', "partb-step3")}
                        className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                      >
                        {copiedId === "partb-step3" ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                        <span>Copy</span>
                      </button>
                    </div>
                    <div className="text-emerald-400 bg-black/40 p-2 rounded text-[11px] overflow-x-auto whitespace-pre">
                      $ grep -o -i &quot;\bthe\b&quot; assignment.txt | wc -l
                    </div>
                    <div className="bg-emerald-950/60 border border-emerald-800 text-emerald-300 p-2 rounded text-[11px] font-bold">
                      Output: 7
                    </div>
                    <p className="text-[10px] font-sans text-slate-400 leading-normal">
                      Explanation: <code>-o</code> outputs each matching token on a new line, <code>-i</code> matches case-insensitively, <code>\b</code> sets word boundaries, and <code>wc -l</code> counts total lines.
                    </p>
                  </div>

                  {/* Step 4 & 5 */}
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#1E293B] text-slate-100 p-3.5 space-y-2 font-mono text-xs">
                    <div className="text-[11px] font-sans font-bold text-slate-300">
                      Step 4 &amp; 5: Inspect and Change Permissions to r--r--r-- (444)
                    </div>
                    <div className="text-emerald-400 bg-black/40 p-2 rounded text-[11px] overflow-x-auto whitespace-pre space-y-1">
                      <div>$ ls -l assignment.txt</div>
                      <div className="text-slate-400">-rw-r--r-- 1 student student 438 Nov 17 21:10 assignment.txt</div>
                      <div className="pt-1.5">$ chmod 444 assignment.txt</div>
                      <div>$ ls -l assignment.txt</div>
                      <div className="text-emerald-300 font-bold">-r--r--r-- 1 student student 438 Nov 17 21:10 assignment.txt</div>
                    </div>
                    <p className="text-[10px] font-sans text-slate-400 leading-normal">
                      Explanation: Octal 4 represents Read-Only (`r`). Applying `chmod 444` grants Read permission to Owner, Group, and Others while stripping Write and Execute.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          )}
        </section>

        {/* =========================================================================
            QUESTION 2: POWERPOINT PRESENTATION (16 MARKS)
            ========================================================================= */}
        <section id="q2" className="bg-white dark:bg-[#111827] rounded-2xl border border-[#E2E8F0] dark:border-slate-800 shadow-sm overflow-hidden scroll-mt-24">
          <button
            onClick={() => toggleAccordion("q2")}
            className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-slate-50/50 dark:bg-slate-900/50 hover:bg-slate-100/70 dark:hover:bg-slate-850 transition-colors cursor-pointer min-h-[56px]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/80 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
                <Presentation size={18} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300">
                    Q2 • 16 Marks
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">Presentation</span>
                </div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                  Presentation on &quot;Advantages and Disadvantages of Using AI&quot;
                </h3>
              </div>
            </div>

            <div className="p-1.5 rounded-lg bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 shrink-0">
              <ChevronDown
                size={18}
                className={`transition-transform duration-300 ${accordions.q2 ? "rotate-180" : ""}`}
              />
            </div>
          </button>

          {accordions.q2 && (
            <div className="p-4 sm:p-6 border-t border-[#E2E8F0] dark:border-slate-800 space-y-6">
              
              {/* Sequence of Steps */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                <div className="font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <CheckSquare size={15} className="text-amber-600 dark:text-amber-400" />
                  <span>Exact Practical Sequence of Steps Performed:</span>
                </div>
                <ol className="list-decimal list-inside space-y-1.5 text-slate-700 dark:text-slate-300 leading-relaxed">
                  <li><strong>Apply Unified Master Theme:</strong> In MS PowerPoint, go to <code>Design &gt; Themes</code> and apply &quot;Office Slate/Ion&quot;.</li>
                  <li><strong>Create 8 Standard Slides:</strong> Structure slides from Title, Definition, 2 Advantages slides, 2 Disadvantages slides, Synergy, to Conclusion.</li>
                  <li><strong>Insert Audio:</strong> On Slide 3, choose <code>Insert &gt; Media &gt; Audio &gt; Audio on My PC</code>, then enable <em>&quot;Play in Background&quot;</em>.</li>
                  <li><strong>Insert Video (Full Screen):</strong> On Slide 6, choose <code>Insert &gt; Video &gt; Video on My PC</code>, then check <em>&quot;Play Full Screen&quot;</em>.</li>
                  <li><strong>Timer Transitions:</strong> Press <code>Ctrl+A</code>, open <code>Transitions</code>, check <em>&quot;After: 00:08.00&quot;</em>, uncheck <em>&quot;On Mouse Click&quot;</em>, and click <code>Apply To All</code>.</li>
                  <li><strong>Handout Print Settings:</strong> Go to <code>File &gt; Print</code>, choose <em>&quot;Handouts (4 Slides Horizontal)&quot;</em> to print 4 slides per page.</li>
                </ol>
              </div>

              {/* Responsive Slides Table with Sticky First Column */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    8 Slides Structural Blueprint (Scroll horizontally on mobile):
                  </span>
                  <a
                    href="/downloads/bcsl-013/BCSL013_Q2_Advantages_Disadvantages_AI.pptx"
                    download
                    className="text-[11px] font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
                  >
                    <Download size={12} />
                    <span>Download .pptx</span>
                  </a>
                </div>

                <div className="relative overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                  <table className="w-full text-left text-xs border-collapse min-w-[620px]">
                    <thead>
                      <tr className="bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 font-bold">
                        <th className="p-3 border-b border-slate-200 dark:border-slate-700 sticky left-0 bg-slate-100 dark:bg-slate-800 z-10 w-16 text-center shadow-[2px_0_6px_rgba(0,0,0,0.06)]">
                          Slide
                        </th>
                        <th className="p-3 border-b border-slate-200 dark:border-slate-700 w-44">Heading</th>
                        <th className="p-3 border-b border-slate-200 dark:border-slate-700">Content Points</th>
                        <th className="p-3 border-b border-slate-200 dark:border-slate-700 w-52">Speaker Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                      {[
                        { num: 1, title: "Advantages & Disadvantages of AI", content: "Subtitle: Emerging Tech in Computer Science • BCSL-013 Lab Demo", notes: "Welcome everyone. Today we examine the transformative power and risks of Artificial Intelligence." },
                        { num: 2, title: "What is Artificial Intelligence?", content: "• Simulation of human cognitive capacity • Pillars: ML, NLP, Robotics, Computer Vision • Rapid growth in education & healthcare", notes: "AI is adaptive statistical learning based on large neural model weights." },
                        { num: 3, title: "Advantage: Efficiency & 24/7 Uptime", content: "• Zero fatigue, 24/7 continuous operation • Automated routine processes • High-speed numerical analytics (🎵 Audio embedded)", notes: "Automated systems maintain 99.9% uptime without human fatigue." },
                        { num: 4, title: "Advantage: Precision & Healthcare", content: "• Minimization of calculation errors • Early medical diagnostics (MRI/CT) • Drug discovery acceleration", notes: "Diagnostics models identify anomalies months before visible symptoms appear." },
                        { num: 5, title: "Disadvantage: Cost & Displacement", content: "• High GPU cloud compute costs • Workforce dislocation in entry-level data processing • Skill gap between manual and tech workforce", notes: "Economic disruption necessitates continuous workforce reskilling." },
                        { num: 6, title: "Disadvantage: Ethics & Hallucinations", content: "• Inherited training dataset bias • Lack of moral agency & empathy • Cybersecurity & deepfake threats (🎬 Full-screen video)", notes: "A neural net optimizes statistical probabilities, not moral truth." },
                        { num: 7, title: "Human-AI Synergy", content: "• AI as augmented co-pilot, not replacement • Regulatory safety frameworks • Emphasis on human creativity & oversight", notes: "The ideal future pairs machine speed with human conscience and ethics." },
                        { num: 8, title: "Conclusion & References", content: "• Responsible deployment ensures shared benefits • Open Q&A session • IGNOU Computer Science Curriculum", notes: "Thank you for your attention. I am now open to evaluation questions." }
                      ].map((s) => (
                        <tr key={s.num} className="hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-colors">
                          <td className="p-3 font-mono font-bold text-center sticky left-0 bg-white dark:bg-[#111827] z-10 text-indigo-600 dark:text-indigo-400 shadow-[2px_0_6px_rgba(0,0,0,0.06)]">
                            {s.num}
                          </td>
                          <td className="p-3 font-bold text-slate-900 dark:text-white">{s.title}</td>
                          <td className="p-3">{s.content}</td>
                          <td className="p-3 italic text-slate-500 dark:text-slate-400">{s.notes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}
        </section>

        {/* =========================================================================
            QUESTION 3: WORD PROCESSOR & FLYER DESIGN (16 MARKS)
            ========================================================================= */}
        <section id="q3" className="bg-white dark:bg-[#111827] rounded-2xl border border-[#E2E8F0] dark:border-slate-800 shadow-sm overflow-hidden scroll-mt-24">
          <button
            onClick={() => toggleAccordion("q3")}
            className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-slate-50/50 dark:bg-slate-900/50 hover:bg-slate-100/70 dark:hover:bg-slate-850 transition-colors cursor-pointer min-h-[56px]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/80 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                <FileText size={18} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300">
                    Q3 • 16 Marks
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">Word &amp; Flyer</span>
                </div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                  Word Processing Document &amp; Open University Flyer
                </h3>
              </div>
            </div>

            <div className="p-1.5 rounded-lg bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 shrink-0">
              <ChevronDown
                size={18}
                className={`transition-transform duration-300 ${accordions.q3 ? "rotate-180" : ""}`}
              />
            </div>
          </button>

          {accordions.q3 && (
            <div className="p-4 sm:p-6 border-t border-[#E2E8F0] dark:border-slate-800 space-y-6">
              
              {/* Part A: 2-Page Document Content */}
              <div className="space-y-4">
                <h4 className="text-xs sm:text-sm font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-wide">
                  Part (a): 2-Page Word Document on &quot;Use of AI in Learning&quot; (6 Marks)
                </h4>

                {/* Multi-Level List */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                  <div className="font-bold text-slate-900 dark:text-white">
                    i) Multi-level Outline of AI Capabilities in Education:
                  </div>
                  <div className="font-mono text-[11px] bg-white dark:bg-black/50 p-3 rounded-lg border border-slate-200 dark:border-slate-800 leading-relaxed text-slate-800 dark:text-slate-200 overflow-x-auto">
                    1. Adaptive &amp; Personalized Learning Systems<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;1.1 Dynamic Pace Adjustment<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;1.1.1 Remedial problem sets for struggling students<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;1.1.2 Advanced extension tasks for accelerated learners<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;1.2 Multimodal Content Generation<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;1.2.1 Text-to-speech narration for accessibility<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;1.2.2 Instant architectural diagram generation<br/>
                    2. Automated Evaluation &amp; Code Feedback<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;2.1 Code Syntax &amp; Logic Diagnostics (C / C++ / Python)<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;2.2 Grammar &amp; Academic Stylistic Scoring
                  </div>
                </div>

                {/* AI Tools Table */}
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white mb-2">
                    ii) Table of Educational AI Tools and Use Cases:
                  </div>
                  <div className="relative overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                    <table className="w-full text-left text-xs border-collapse min-w-[500px]">
                      <thead>
                        <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold">
                          <th className="p-2.5 border-b border-slate-200 dark:border-slate-700 sticky left-0 bg-slate-100 dark:bg-slate-800 z-10 shadow-[2px_0_6px_rgba(0,0,0,0.06)]">
                            AI Tool
                          </th>
                          <th className="p-2.5 border-b border-slate-200 dark:border-slate-700">Primary Educational Use Case</th>
                          <th className="p-2.5 border-b border-slate-200 dark:border-slate-700">Target Learners</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                        {[
                          { tool: "Google Gemini / ChatGPT", use: "24/7 personal tutor, summarizing textbooks, explaining complex math theorems", group: "Distance & Self-Paced Learners" },
                          { tool: "Khanmigo (Khan Academy)", use: "Socratic interactive guide that prompts students with hints instead of answers", group: "Undergrad Scholars" },
                          { tool: "GitHub Copilot", use: "Assisting CS students in debugging code syntax, data structures, and APIs", group: "BCA / MCA Coding Labs" },
                          { tool: "Grammarly AI", use: "Stylistic tone checking, vocabulary enhancement, academic citation formatting", group: "Project Report Writers" }
                        ].map((row, i) => (
                          <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-900/60">
                            <td className="p-2.5 font-bold text-indigo-600 dark:text-indigo-400 sticky left-0 bg-white dark:bg-[#111827] z-10 shadow-[2px_0_6px_rgba(0,0,0,0.06)]">
                              {row.tool}
                            </td>
                            <td className="p-2.5">{row.use}</td>
                            <td className="p-2.5">{row.group}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Analytical Paragraph */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs space-y-1.5">
                  <div className="font-bold text-slate-900 dark:text-white">
                    iii) Analytical Paragraph on &quot;Learning without AI Tools&quot;:
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-[11px]">
                    Learning without AI tools cultivates profound cognitive stamina, critical thinking, and unfiltered problem-solving resilience. When students interact directly with physical library textbooks, handwritten mathematical derivations, and collaborative peer discussions, they engage in deep reading and memory encoding that automated answer-generators often bypass. The friction of struggling through a complex algorithm or hunting through multiple encyclopedias develops patience, analytical synthesis, and original research methodology—virtues that prevent students from becoming passively dependent on algorithmic shortcuts.
                  </p>
                </div>
              </div>

              {/* Part B: Flyer Design Poster Card */}
              <div className="space-y-3 pt-4 border-t border-[#E2E8F0] dark:border-slate-800">
                <h4 className="text-xs sm:text-sm font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-wide">
                  Part (b): Flyer on &quot;Learning Through Open University System&quot; (10 Marks)
                </h4>

                {/* Styled Visual Poster Card */}
                <div className="rounded-2xl p-5 sm:p-7 bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-950 text-white border-2 border-indigo-500/60 shadow-xl space-y-4 text-center">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-slate-950 font-black text-[10px] uppercase tracking-widest shadow">
                    🎓 Open &amp; Distance Learning Hub
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black tracking-tight uppercase text-white drop-shadow">
                    Learning Through Open University System
                  </h3>

                  <p className="text-xs sm:text-sm text-indigo-200 font-medium max-w-xl mx-auto">
                    Break Barriers • Study Anywhere at Your Own Pace • Earn UGC-DEB Recognized Degrees
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-left">
                    <div className="p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 space-y-1">
                      <div className="text-base">⏰</div>
                      <div className="font-bold text-amber-300 text-xs">Flexible Scheduling</div>
                      <div className="text-[11px] text-indigo-100">Study while working full-time with weekend academic counseling.</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 space-y-1">
                      <div className="text-base">💰</div>
                      <div className="font-bold text-amber-300 text-xs">Affordable Higher Ed</div>
                      <div className="text-[11px] text-indigo-100">Low-cost semester fees with free printed self-learning books.</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 space-y-1">
                      <div className="text-base">🌐</div>
                      <div className="font-bold text-amber-300 text-xs">Pan-India Support</div>
                      <div className="text-[11px] text-indigo-100">67 Regional Centers and 2,000+ local study support centers.</div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-indigo-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-indigo-200">
                    <span>Admissions Open: July &amp; January Cycles</span>
                    <span className="font-extrabold text-white bg-indigo-600 px-3 py-1 rounded-lg">
                      Official Portal: ignou.ac.in
                    </span>
                  </div>
                </div>
              </div>

            </div>
          )}
        </section>

        {/* =========================================================================
            QUESTION 4: SPREADSHEET / EXCEL FORMULAE (16 MARKS)
            ========================================================================= */}
        <section id="q4" className="bg-white dark:bg-[#111827] rounded-2xl border border-[#E2E8F0] dark:border-slate-800 shadow-sm overflow-hidden scroll-mt-24">
          <button
            onClick={() => toggleAccordion("q4")}
            className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-slate-50/50 dark:bg-slate-900/50 hover:bg-slate-100/70 dark:hover:bg-slate-850 transition-colors cursor-pointer min-h-[56px]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/80 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                <Table size={18} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300">
                    Q4 • 16 Marks
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">Excel Marksheet</span>
                </div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                  Student Mark List Spreadsheet &amp; Nested IF Formula
                </h3>
              </div>
            </div>

            <div className="p-1.5 rounded-lg bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 shrink-0">
              <ChevronDown
                size={18}
                className={`transition-transform duration-300 ${accordions.q4 ? "rotate-180" : ""}`}
              />
            </div>
          </button>

          {accordions.q4 && (
            <div className="p-4 sm:p-6 border-t border-[#E2E8F0] dark:border-slate-800 space-y-6">
              
              {/* Formula Copy Pills */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Exact Excel Formulas Applied in Marksheet (Tap to copy):
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      <span>Total Marks (E2)</span>
                      <button
                        onClick={() => copyToClipboard("=SUM(B2:D2)", "f-sum")}
                        className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        {copiedId === "f-sum" ? <Check size={11} className="text-emerald-500" /> : <Copy size={11} />}
                        <span>Copy</span>
                      </button>
                    </div>
                    <code className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 block truncate">
                      =SUM(B2:D2)
                    </code>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      <span>Percentage % (F2)</span>
                      <button
                        onClick={() => copyToClipboard("=(E2/800)*100", "f-pct")}
                        className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        {copiedId === "f-pct" ? <Check size={11} className="text-emerald-500" /> : <Copy size={11} />}
                        <span>Copy</span>
                      </button>
                    </div>
                    <code className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 block truncate">
                      =(E2/800)*100
                    </code>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      <span>Division (G2)</span>
                      <button
                        onClick={() => copyToClipboard('=IF(F2>=75, "1st with Distinction", IF(F2>=60, "1st Division", IF(F2>=50, "2nd Division", IF(F2>=35, "3rd Division", "Fail"))))', "f-div")}
                        className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        {copiedId === "f-div" ? <Check size={11} className="text-emerald-500" /> : <Copy size={11} />}
                        <span>Copy</span>
                      </button>
                    </div>
                    <code className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 block truncate">
                      =IF(F2&gt;=75, &quot;1st with Distinction&quot;...
                    </code>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-[11px] overflow-x-auto whitespace-pre border border-slate-800">
                  <span className="text-slate-400 font-sans font-bold block mb-1">Full Nested IF Formula for Cell G2:</span>
                  <span className="text-emerald-400 font-bold">
                    =IF(F2&gt;=75, &quot;1st with Distinction&quot;, IF(F2&gt;=60, &quot;1st Division&quot;, IF(F2&gt;=50, &quot;2nd Division&quot;, IF(F2&gt;=35, &quot;3rd Division&quot;, &quot;Fail&quot;))))
                  </span>
                </div>
              </div>

              {/* Solved Data Table with Sticky First Column */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Computed Marksheet (Sticky Student Name on mobile scroll):
                  </span>
                  <a
                    href="/downloads/bcsl-013/BCSL013_Q4_Student_Mark_List.xlsx"
                    download
                    className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                  >
                    <Download size={12} />
                    <span>Download .xlsx</span>
                  </a>
                </div>

                <div className="relative overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                  <table className="w-full text-center text-xs border-collapse min-w-[580px]">
                    <thead>
                      <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold">
                        <th className="p-2.5 border-b border-slate-200 dark:border-slate-700 text-left sticky left-0 bg-slate-100 dark:bg-slate-800 z-10 shadow-[2px_0_6px_rgba(0,0,0,0.06)]">
                          Student Name
                        </th>
                        <th className="p-2.5 border-b border-slate-200 dark:border-slate-700">Hindi (200)</th>
                        <th className="p-2.5 border-b border-slate-200 dark:border-slate-700">Maths (200)</th>
                        <th className="p-2.5 border-b border-slate-200 dark:border-slate-700">Finance (400)</th>
                        <th className="p-2.5 border-b border-slate-200 dark:border-slate-700 font-extrabold text-slate-900 dark:text-white">
                          Total (800)
                        </th>
                        <th className="p-2.5 border-b border-slate-200 dark:border-slate-700 font-extrabold text-indigo-600 dark:text-indigo-400">
                          Percentage %
                        </th>
                        <th className="p-2.5 border-b border-slate-200 dark:border-slate-700 font-extrabold text-emerald-700 dark:text-emerald-300">
                          Division
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-700 dark:text-slate-300 font-mono">
                      {[
                        { name: "Arvind", h: 150, m: 150, f: 300, total: 600, pct: "75.00%", div: "1st with Distinction", badge: "emerald" },
                        { name: "Ajay", h: 165, m: 145, f: 320, total: 630, pct: "78.75%", div: "1st with Distinction", badge: "emerald" },
                        { name: "Rehman", h: 160, m: 136, f: 250, total: 546, pct: "68.25%", div: "1st Division", badge: "blue" },
                        { name: "Roger", h: 145, m: 149, f: 190, total: 484, pct: "60.50%", div: "1st Division", badge: "blue" },
                        { name: "Samay", h: 135, m: 154, f: 250, total: 539, pct: "67.38%", div: "1st Division", badge: "blue" },
                        { name: "Baljeet", h: 130, m: 165, f: 350, total: 645, pct: "80.63%", div: "1st with Distinction", badge: "emerald" },
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-900/60">
                          <td className="p-2.5 text-left font-sans font-bold text-slate-900 dark:text-white sticky left-0 bg-white dark:bg-[#111827] z-10 shadow-[2px_0_6px_rgba(0,0,0,0.06)]">
                            {row.name}
                          </td>
                          <td className="p-2.5">{row.h}</td>
                          <td className="p-2.5">{row.m}</td>
                          <td className="p-2.5">{row.f}</td>
                          <td className="p-2.5 font-bold text-slate-900 dark:text-white">{row.total}</td>
                          <td className="p-2.5 font-bold text-indigo-600 dark:text-indigo-400">{row.pct}</td>
                          <td className="p-2.5 font-sans font-bold">
                            <span className={`px-2 py-0.5 rounded text-[11px] ${
                              row.badge === "emerald"
                                ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
                                : "bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800"
                            }`}>
                              {row.div}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}
        </section>

        {/* =========================================================================
            QUESTION 5: GMAIL & GOOGLE CALENDAR / EMAIL CONFIGURATION (16 MARKS)
            ========================================================================= */}
        <section id="q5" className="bg-white dark:bg-[#111827] rounded-2xl border border-[#E2E8F0] dark:border-slate-800 shadow-sm overflow-hidden scroll-mt-24">
          <button
            onClick={() => toggleAccordion("q5")}
            className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-slate-50/50 dark:bg-slate-900/50 hover:bg-slate-100/70 dark:hover:bg-slate-850 transition-colors cursor-pointer min-h-[56px]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-200 dark:border-cyan-800/80 flex items-center justify-center text-cyan-600 dark:text-cyan-400 shrink-0">
                <Mail size={18} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-100 dark:bg-cyan-900/60 text-cyan-700 dark:text-cyan-300">
                    Q5 • 16 Marks
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">Gmail &amp; Filters</span>
                </div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                  Gmail &amp; Google Calendar Scheduling, Email Templates &amp; Spam Filters
                </h3>
              </div>
            </div>

            <div className="p-1.5 rounded-lg bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 shrink-0">
              <ChevronDown
                size={18}
                className={`transition-transform duration-300 ${accordions.q5 ? "rotate-180" : ""}`}
              />
            </div>
          </button>

          {accordions.q5 && (
            <div className="p-4 sm:p-6 border-t border-[#E2E8F0] dark:border-slate-800 space-y-6">
              
              {/* 5a: Meeting Schedule via Google Calendar */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                <div className="font-extrabold text-slate-900 dark:text-white text-xs sm:text-sm">
                  a) Schedule Weekly Recurring Meeting in Google Calendar (3 Consecutive Weeks):
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-[11px]">
                  <strong>Gmail / Google Calendar Action:</strong> In Gmail, open the side panel and click <strong>Google Calendar</strong> (or navigate to <code>calendar.google.com</code>) &gt; Click <code>+ Create &gt; Event</code>:
                </p>
                <ol className="list-decimal list-inside space-y-1 text-slate-700 dark:text-slate-300 leading-relaxed text-[11px]">
                  <li><strong>Title:</strong> Enter <em>&quot;BCSL-013 Weekly Group Study&quot;</em>.</li>
                  <li><strong>Date &amp; Time:</strong> Select upcoming <strong>Saturday, 10:00 AM – 12:00 PM</strong>.</li>
                  <li><strong>Recurrence:</strong> Click the recurrence dropdown (defaults to <em>&quot;Does not repeat&quot;</em>) &gt; Select <strong>Custom...</strong> &gt; Set <em>Repeat every 1 week on Saturday</em> &gt; Under <em>Ends</em>, choose <strong>After 3 occurrences</strong> &gt; Click <strong>Done</strong>.</li>
                  <li><strong>Add Guests (Attendees):</strong> Type <code>arvind@bca.in, ajay@bca.in, rehman@bca.in, roger@bca.in</code> in the <em>Add guests</em> field.</li>
                  <li><strong>Video Conferencing / Description:</strong> Optionally click <em>Add Google Meet video conferencing</em> &gt; Click <code>Save</code> &gt; Click <code>Send</code> to dispatch calendar invitations to all attendees.</li>
                </ol>
              </div>

              {/* 5b: Styled Mail Client Box with One-Tap Copy */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
                <div className="px-4 py-2.5 bg-slate-100 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                    <Mail size={14} className="text-cyan-600 dark:text-cyan-400" />
                    <span>b) Email Invite with Custom Student Signature:</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard(`To: arvind@bca.in; ajay@bca.in; rehman@bca.in; roger@bca.in\nSubject: Invitation to Attend Weekly Group Study Session\n\nDear Friends,\nHope this email finds you well. To prepare thoroughly for our upcoming IGNOU BCSL-013 and BCS-011 examinations, we are organizing a weekly group study session starting this Saturday at 10:00 AM. Please bring your practical notebooks and lab exercises.\nLooking forward to seeing you all.\n\n--\nBest Regards,\nAarav Sharma | BCA Scholar (Semester 1)\nEnrollment No: 2409876543 • Study Centre: 29010 (Regional Centre Delhi-2)\nIndira Gandhi National Open University (IGNOU)\nEmail: aarav.sharma24@ignou.ac.in`, "email-text")}
                    className="flex items-center gap-1 text-[11px] font-bold text-cyan-600 dark:text-cyan-400 hover:underline cursor-pointer"
                  >
                    {copiedId === "email-text" ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                    <span>{copiedId === "email-text" ? "Copied!" : "Copy Email Text"}</span>
                  </button>
                </div>

                <div className="p-4 bg-white dark:bg-slate-900 text-xs space-y-3 font-sans">
                  <div className="space-y-1 text-slate-600 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-2.5">
                    <div><strong className="text-slate-900 dark:text-white">To:</strong> arvind@bca.in; ajay@bca.in; rehman@bca.in; roger@bca.in</div>
                    <div><strong className="text-slate-900 dark:text-white">Subject:</strong> Invitation to Attend Weekly Group Study Session</div>
                  </div>

                  <div className="text-slate-700 dark:text-slate-300 leading-relaxed text-[11px] space-y-2">
                    <p>Dear Friends,</p>
                    <p>
                      Hope this email finds you well. To prepare thoroughly for our upcoming IGNOU BCSL-013 and BCS-011 examinations, we are organizing a weekly group study session starting this Saturday at 10:00 AM. Please bring your practical notebooks and lab exercises.
                    </p>
                    <p>Looking forward to seeing you all.</p>
                  </div>

                  {/* Clean Signature Box with Dummy Info */}
                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800 text-[11px] font-mono text-emerald-600 dark:text-emerald-400 leading-relaxed">
                    --<br/>
                    Best Regards,<br/>
                    <strong>Aarav Sharma</strong> | BCA Scholar (Semester 1)<br/>
                    Enrollment No: 2409876543 • Study Centre: 29010 (Regional Centre Delhi-2)<br/>
                    Indira Gandhi National Open University (IGNOU)<br/>
                    Email: aarav.sharma24@ignou.ac.in
                  </div>
                </div>
              </div>

              {/* 5c: Discussion Circle */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs">
                <div className="font-extrabold text-slate-900 dark:text-white text-xs sm:text-sm">
                  c) Invitation Message on &quot;Future of Computing&quot;:
                </div>
                <div className="text-slate-700 dark:text-slate-300 leading-relaxed text-[11px] bg-white dark:bg-black/40 p-3 rounded-lg border border-slate-200 dark:border-slate-800">
                  <div className="font-bold text-slate-900 dark:text-white mb-1">
                    Subject: Brainstorming Circle: The Future of Computing &amp; Quantum AI
                  </div>
                  <p>
                    Hey team! Next Tuesday evening, we are hosting an open roundtable on the &quot;Future of Computing&quot;—covering Quantum processing, edge AI, and decentralized systems. Let&apos;s share ideas, debate emerging trends, and explore potential BCA final-year project concepts. Your unique perspectives will make the discussion truly enriching!
                  </p>
                </div>
              </div>

              {/* 5d: Gmail Filter to Automatically Delete Junk / Spam Emails */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                <div className="font-extrabold text-slate-900 dark:text-white text-xs sm:text-sm">
                  d) Configure Gmail Filter &amp; Block Rules to Automatically Delete Junk / Spam Emails:
                </div>
                <ol className="list-decimal list-inside space-y-1 text-slate-700 dark:text-slate-300 leading-relaxed text-[11px]">
                  <li>In <strong>Gmail</strong>, click the <strong>Show search options</strong> icon (slider icon on the right side of the search bar at the top).</li>
                  <li>In the search filter popup, enter the spammer address in the <strong>From:</strong> field (e.g., <code>spammer@junkdomain.com</code> or domain <code>*@junkdomain.com</code>).</li>
                  <li>Click the <code>Create filter</code> button at the bottom-right of the search panel.</li>
                  <li>In the filter actions list, check <strong>Delete it</strong> (automatically routes incoming matches directly to <em>Trash</em>) and optionally check <strong>Never mark it as important</strong>.</li>
                  <li>Check <em>&quot;Also apply filter to matching conversations&quot;</em> to clean existing junk &gt; Click <code>Create filter</code>.</li>
                  <li><strong>Alternative Instant Action:</strong> Open the email &gt; Click <strong>More</strong> (three vertical dots ⋮) on the right &gt; Select <em>&quot;Block [Sender]&quot;</em> or <em>&quot;Filter messages like this&quot;</em>.</li>
                </ol>
              </div>

            </div>
          )}
        </section>

        {/* =========================================================================
            QUESTION VIVA-VOCE STRATEGY (20 MARKS)
            ========================================================================= */}
        <section id="viva" className="bg-white dark:bg-[#111827] rounded-2xl border border-[#E2E8F0] dark:border-slate-800 shadow-sm overflow-hidden scroll-mt-24">
          <button
            onClick={() => toggleAccordion("viva")}
            className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-slate-50/50 dark:bg-slate-900/50 hover:bg-slate-100/70 dark:hover:bg-slate-850 transition-colors cursor-pointer min-h-[56px]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-violet-50 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800/80 flex items-center justify-center text-violet-600 dark:text-violet-400 shrink-0">
                <HelpCircle size={18} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-violet-100 dark:bg-violet-900/60 text-violet-700 dark:text-violet-300">
                    Viva • 20 Marks
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">Exam Strategy</span>
                </div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                  Viva-Voce Guidance &amp; Examiner Question Bank
                </h3>
              </div>
            </div>

            <div className="p-1.5 rounded-lg bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 shrink-0">
              <ChevronDown
                size={18}
                className={`transition-transform duration-300 ${accordions.viva ? "rotate-180" : ""}`}
              />
            </div>
          </button>

          {accordions.viva && (
            <div className="p-4 sm:p-6 border-t border-[#E2E8F0] dark:border-slate-800 space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                  <span className="text-[10px] font-black uppercase text-indigo-600 dark:text-indigo-400">Q1. Linux Permissions</span>
                  <div className="font-bold text-slate-900 dark:text-white">What is the difference between chmod 755 and 444?</div>
                  <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                    755 grants Read, Write, Execute to owner (7) and Read/Execute to group/others (5). 444 grants Read-Only (`r--r--r--`) to everybody with zero write access.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                  <span className="text-[10px] font-black uppercase text-indigo-600 dark:text-indigo-400">Q2. grep &amp; Pipes</span>
                  <div className="font-bold text-slate-900 dark:text-white">How does grep -o -i "\bthe\b" work with wc -l?</div>
                  <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                    `-o` isolates each exact match on its own line; `-i` ensures case-insensitivity; `\b` blocks substrings like &quot;there&quot;; and `wc -l` counts the resulting lines.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                  <span className="text-[10px] font-black uppercase text-indigo-600 dark:text-indigo-400">Q3. Excel IF Logic</span>
                  <div className="font-bold text-slate-900 dark:text-white">Why evaluate &gt;=75 before &gt;=60 in nested IF?</div>
                  <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                    Excel evaluates conditions left-to-right. If &gt;=60 was checked first, a student with 80% would trigger 1st Division and never reach the Distinction tier.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                  <span className="text-[10px] font-black uppercase text-indigo-600 dark:text-indigo-400">Q4. Gmail Filters &amp; Trash</span>
                  <div className="font-bold text-slate-900 dark:text-white">How does Gmail handle Deleted emails versus Spam filters?</div>
                  <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                    When a filter applies &quot;Delete it&quot;, the email moves to <strong>Trash (Bin)</strong>, where it is automatically and permanently purged after 30 days. Clicking <em>&quot;Delete forever&quot;</em> in Trash bypasses recovery and purges the message immediately.
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* =========================================================================
            4. STUDENT LEARNING DASHBOARD & 50-DAY SPRINT TRACKER
            ========================================================================= */}
        <section id="sprintTracker" className="bg-white dark:bg-[#111827] rounded-2xl border border-[#E2E8F0] dark:border-slate-800 shadow-sm overflow-hidden scroll-mt-24">
          <button
            onClick={() => toggleAccordion("sprintTracker")}
            className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-emerald-50/40 dark:bg-emerald-950/20 hover:bg-emerald-100/60 dark:hover:bg-emerald-950/40 transition-colors cursor-pointer min-h-[56px]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black text-xs shrink-0 shadow-sm">
                ⚡
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300">
                    Interactive Hub
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">50 Days Lab</span>
                </div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                  Student Learning Dashboard &amp; 50-Day Practical Sprint Tracker
                </h3>
              </div>
            </div>

            <div className="p-1.5 rounded-lg bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 shrink-0">
              <ChevronDown
                size={18}
                className={`transition-transform duration-300 ${accordions.sprintTracker ? "rotate-180" : ""}`}
              />
            </div>
          </button>

          {accordions.sprintTracker && (
            <div className="p-4 sm:p-6 border-t border-[#E2E8F0] dark:border-slate-800 space-y-6">
              
              {/* 2x2 Compact Mobile Stat Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                  <span className="text-[10px] font-extrabold uppercase text-slate-500 dark:text-slate-400">Completed Days</span>
                  <div className="text-lg font-black text-slate-900 dark:text-white">0 / 50 Days</div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-indigo-600 h-full w-[4%]" />
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                  <span className="text-[10px] font-extrabold uppercase text-slate-500 dark:text-slate-400">Active Sprints</span>
                  <div className="text-lg font-black text-indigo-600 dark:text-indigo-400">1 / 5 Active</div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-indigo-500 h-full w-[20%]" />
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                  <span className="text-[10px] font-extrabold uppercase text-slate-500 dark:text-slate-400">GitHub Repos</span>
                  <div className="text-lg font-black text-emerald-600 dark:text-emerald-400">Proof of Work</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">Auto-Evaluated</div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                  <span className="text-[10px] font-extrabold uppercase text-slate-500 dark:text-slate-400">Total Marks</span>
                  <div className="text-lg font-black text-amber-600 dark:text-amber-400">100 Marks</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">Assignment + Viva</div>
                </div>
              </div>

              {/* CBT Banner */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-600/10 via-purple-600/10 to-indigo-600/10 border border-indigo-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-black uppercase text-indigo-600 dark:text-indigo-400 tracking-wider">
                    Interactive Assessment
                  </span>
                  <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                    Computer Based Test (CBT) &amp; Live Lab Simulator
                  </h4>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    Test your command line proficiency, HTML5 syntax, and office application skills with live feedback.
                  </p>
                </div>
                <Link
                  href="/cbt"
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-all shadow-sm shrink-0 min-h-[44px] flex items-center gap-1.5"
                >
                  <span>Launch CBT Test</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

              {/* Career Track Selector (Tactile Radio Cards) */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Select Your BCA Specialization Track:
                  </span>
                  <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                    4 Career Paths
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {CAREER_TRACKS.map((track) => (
                    <button
                      key={track.id}
                      onClick={() => setSelectedTrackId(track.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer min-h-[44px] flex flex-col justify-between ${
                        selectedTrackId === track.id
                          ? "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-600 dark:border-indigo-500 ring-2 ring-indigo-500/20 shadow-sm"
                          : "bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-850 border-slate-200 dark:border-slate-800"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xl">{track.icon}</span>
                        <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                          {track.badge}
                        </span>
                      </div>
                      <div>
                        <h5 className="text-xs font-black text-slate-900 dark:text-white">{track.title}</h5>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-1 leading-normal">
                          {track.description}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 50-Day Practical Sprint Tabs & Daily Task List */}
              <div className="space-y-3 pt-2 border-t border-[#E2E8F0] dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    50-Day Practical Roadmap by Sprints:
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">Sprint {activeSprintTab} of 5</span>
                </div>

                {/* Sprint Tabs */}
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 text-xs font-bold">
                  {[
                    { id: 1, name: "Sprint 1", days: "Days 1–10", topic: "HTML5 Semantics" },
                    { id: 2, name: "Sprint 2", days: "Days 11–20", topic: "CSS3 & Flexbox" },
                    { id: 3, name: "Sprint 3", days: "Days 21–30", topic: "JavaScript DOM" },
                    { id: 4, name: "Sprint 4", days: "Days 31–40", topic: "Linux & Git" },
                    { id: 5, name: "Sprint 5", days: "Days 41–50", topic: "Fullstack Capstone" }
                  ].map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setActiveSprintTab(s.id)}
                      className={`px-3 py-2 rounded-xl text-left whitespace-nowrap transition-all cursor-pointer min-h-[44px] shrink-0 border ${
                        activeSprintTab === s.id
                          ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border-slate-200 dark:border-slate-700"
                      }`}
                    >
                      <div className="font-extrabold">{s.name}</div>
                      <div className={`text-[10px] ${activeSprintTab === s.id ? "text-indigo-100" : "text-slate-400"}`}>
                        {s.days} • {s.topic}
                      </div>
                    </button>
                  ))}
                </div>

                {/* Lesson Cards for Active Sprint */}
                <div className="grid grid-cols-1 gap-2.5 pt-2">
                  {sprintLessons.map((lesson) => (
                    <div
                      key={lesson.id}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-indigo-400/50 transition-all"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono font-bold text-xs px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                            Day {lesson.day}
                          </span>
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                            <Clock size={11} /> {lesson.estimatedTime || "2 Hours"}
                          </span>
                          <span className="text-[10px] font-medium text-slate-400">
                            • {lesson.category}
                          </span>
                        </div>
                        <h5 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                          {lesson.title}
                        </h5>
                      </div>

                      <Link
                        href={`https://nextsem.online/practical/${lesson.slug}`}
                        className="w-full sm:w-auto px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all text-center shrink-0 min-h-[44px] flex items-center justify-center gap-1 active:scale-98 shadow-sm"
                      >
                        <span>Start Lab</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}
        </section>

      </main>

      {/* Footer Information */}
      <footer className="max-w-5xl mx-auto px-3 sm:px-6 pt-10 text-center text-xs text-slate-500 dark:text-slate-400 space-y-1 print:hidden">
        <p className="font-medium">
          NextSem BCA • Verified IGNOU Curriculum Standard • Academic Year 2026–2027
        </p>
        <p className="text-[11px] text-slate-400 dark:text-slate-500">
          Mobile-first responsive architecture designed for high-clarity viewing, PDF generation, and practical exam preparation.
        </p>
      </footer>

    </div>
  );
}
