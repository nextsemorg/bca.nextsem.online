"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
} from "lucide-react";
import { COMPUTER_BASICS_LESSONS, type ComputerBasicsLesson } from "@/data/computerBasicsLessons";
import A5PrintToolbar from "@/components/A5PrintToolbar";
import HardwareAssemblyLab from "@/components/HardwareAssemblyLab";
import ThemeToggle from "@/components/ThemeToggle";

interface Props {
  lesson: ComputerBasicsLesson;
  prevLesson: ComputerBasicsLesson | null;
  nextLesson: ComputerBasicsLesson | null;
}

export default function ComputerBasicsLessonClient({
  lesson,
  prevLesson,
  nextLesson,
}: Props) {
  const [notebookMode, setNotebookMode] = useState(false);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  const headers = lesson.referenceTable[0]?.headers || ["Item", "Action", "Details"];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#060c18] text-slate-900 dark:text-slate-100">
      <header className="no-print sticky top-0 z-40 bg-white/90 dark:bg-[#060c18]/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <Link
            href="/computer-basics"
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#0c1328] border border-slate-200 dark:border-slate-800 text-xs font-bold shrink-0"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-500" />
            <span>All Lessons</span>
          </Link>
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="hidden sm:inline text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 truncate">
              Lesson {lesson.id} / 7 &bull; {lesson.level}
            </span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className={`max-w-4xl mx-auto px-4 py-6 sm:py-8 space-y-6 ${notebookMode ? "a5-notebook-shell my-4" : ""}`}>
        {/* Lesson 1–7 Quick Switcher Bar */}
        <nav className="no-print flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none" aria-label="Lesson navigation">
          {COMPUTER_BASICS_LESSONS.map((l) => {
            const isCurrent = l.id === lesson.id;
            return (
              <Link
                key={l.slug}
                href={`/computer-basics/${l.slug}`}
                className={`inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap border transition-colors shrink-0 ${
                  isCurrent
                    ? "bg-emerald-600 border-emerald-500 text-white shadow-xs"
                    : "bg-white dark:bg-[#0c1328] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-emerald-500/60"
                }`}
              >
                <span className="font-mono font-black">L{l.id}</span>
                <span className="hidden sm:inline max-w-[140px] truncate">{l.title.split(":")[0]}</span>
              </Link>
            );
          })}
        </nav>

        <A5PrintToolbar
          title={`Lesson ${lesson.id}: ${lesson.title}`}
          notebookMode={notebookMode}
          onToggleNotebookMode={() => setNotebookMode((v) => !v)}
        />

        {/* Lesson Header */}
        <section className="rounded-2xl bg-white dark:bg-[#0c1328] border border-slate-200 dark:border-slate-800 p-5 sm:p-7 space-y-2.5">
          <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase">
            Lesson {lesson.id} &bull; {lesson.level}
          </span>
          <h1 className="text-xl sm:text-3xl font-black text-slate-950 dark:text-white">
            {lesson.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {lesson.summary}
          </p>
        </section>

        {/* Lesson 1 Visual Hardware & Full PC Assembly Lab */}
        {lesson.id === 1 && <HardwareAssemblyLab notebookMode={notebookMode} />}

        {/* Real Windows 11 Visual Screenshots (Lessons 2-7) */}
        {lesson.screenshots && lesson.screenshots.length > 0 && (
          <section className="rounded-2xl bg-white dark:bg-[#0c1328] border border-emerald-500/30 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base sm:text-lg font-black text-slate-950 dark:text-white">
                Visual Guide (🪟 Windows 11)
              </h2>
              <span className="text-xs font-mono font-bold text-emerald-500">REAL SCREENSHOT</span>
            </div>
            <div className={`grid grid-cols-1 ${lesson.screenshots.length > 1 ? "md:grid-cols-2" : ""} gap-3.5`}>
              {lesson.screenshots.map((shot) => (
                <div
                  key={shot.img}
                  className="rounded-2xl overflow-hidden bg-slate-50 dark:bg-[#060c18] border border-slate-200 dark:border-slate-800"
                >
                  <img
                    src={shot.img}
                    alt={shot.title}
                    className="w-full h-auto max-h-96 object-contain bg-[#040812] block"
                  />
                  <div className="p-3">
                    <div className="text-sm font-extrabold text-slate-950 dark:text-white">{shot.title}</div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{shot.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Core Notes (hidden on Lesson 1 to avoid repeating Hardware Lab text) */}
        {lesson.id !== 1 && (
        <section className="rounded-2xl bg-white dark:bg-[#0c1328] border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <h2 className="text-base sm:text-lg font-black text-slate-950 dark:text-white">
            1. Core Concepts (Short A4 Notes)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {lesson.keyPoints.map((kp) => (
              <div
                key={kp.heading}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#060c18] border border-slate-200 dark:border-slate-800 space-y-1"
              >
                <div className="text-sm font-extrabold text-slate-950 dark:text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{kp.heading}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {kp.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
        )}

        {/* Quick Reference Table (hidden on Lesson 1 to keep it visual & concise) */}
        {lesson.id !== 1 && (
        <section className="rounded-2xl bg-white dark:bg-[#0c1328] border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <h2 className="text-base sm:text-lg font-black text-slate-950 dark:text-white">
            2. Quick Reference Table
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 font-mono text-emerald-600 dark:text-emerald-400">
                  <th className="py-2.5 px-3">{headers[0]}</th>
                  <th className="py-2.5 px-3">{headers[1]}</th>
                  <th className="py-2.5 px-3">{headers[2]}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {lesson.referenceTable.map((row, idx) => (
                  <tr key={idx}>
                    <td className="py-2.5 px-3 font-bold text-slate-950 dark:text-white">{row.col1}</td>
                    <td className="py-2.5 px-3 font-mono text-slate-700 dark:text-emerald-300">{row.col2}</td>
                    <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300">{row.col3}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        )}

        {/* Hands-On Practice */}
        <section className="rounded-2xl bg-white dark:bg-[#0c1328] border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <h2 className="text-base sm:text-lg font-black text-slate-950 dark:text-white flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-emerald-500" />
            <span>3. Try This on Your 🪟 Windows 11 PC</span>
          </h2>
          <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            {lesson.handsOnSteps.map((step, i) => (
              <li key={i} className="leading-relaxed">{step}</li>
            ))}
          </ol>
        </section>

        {/* Quick Self-Check */}
        <section className="rounded-2xl bg-white dark:bg-[#0c1328] border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <h2 className="text-base sm:text-lg font-black text-slate-950 dark:text-white flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-emerald-500" />
            <span>4. Quick Self-Check</span>
          </h2>
          <div className="space-y-3">
            {lesson.quickCheck.map((item, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#060c18] border border-slate-200 dark:border-slate-800 space-y-1.5"
              >
                <div className="text-xs sm:text-sm font-bold text-slate-950 dark:text-white">
                  Q{idx + 1}. {item.q}
                </div>
                {notebookMode || revealed[idx] ? (
                  <div className="text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                    Ans: {item.a}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setRevealed((p) => ({ ...p, [idx]: true }))}
                    className="no-print text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                  >
                    Show Answer
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Previous / Next Navigation */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-2">
          {prevLesson ? (
            <Link
              href={`/computer-basics/${prevLesson.slug}`}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-white dark:bg-[#0c1328] border border-slate-200 dark:border-slate-800 text-xs sm:text-sm font-bold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Prev: Lesson {prevLesson.id}</span>
            </Link>
          ) : (
            <div />
          )}

          {nextLesson && (
            <Link
              href={`/computer-basics/${nextLesson.slug}`}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold"
            >
              <span>Next: Lesson {nextLesson.id}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </main>
    </div>
  );
}
