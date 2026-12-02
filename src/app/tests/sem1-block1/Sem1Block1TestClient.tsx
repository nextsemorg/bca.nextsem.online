"use client";

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  Calculator,
  CheckCircle2,
  Clock,
  Cpu,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { SEM1_BLOCK1_QUESTIONS, Block1Question } from '@/data/sem1Block1TestData';

type SubjectFilter = 'ALL' | 'BCS-012' | 'BCS-111';
type TestMode = 'practice' | 'exam';

export default function Sem1Block1TestClient() {
  const [subjectFilter, setSubjectFilter] = useState<SubjectFilter>('ALL');
  const [mode, setMode] = useState<TestMode>('practice');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(30 * 60);

  const questions: Block1Question[] = useMemo(() => {
    if (subjectFilter === 'ALL') return SEM1_BLOCK1_QUESTIONS;
    return SEM1_BLOCK1_QUESTIONS.filter((q) => q.subject === subjectFilter);
  }, [subjectFilter]);

  useEffect(() => {
    if (mode !== 'exam' || submitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [mode, submitted]);

  const handleFilterChange = (next: SubjectFilter) => {
    setSubjectFilter(next);
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(next === 'ALL' ? 30 * 60 : 15 * 60);
  };

  const handleModeChange = (next: TestMode) => {
    setMode(next);
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(subjectFilter === 'ALL' ? 30 * 60 : 15 * 60);
  };

  const handleSelect = (qId: string, optionIdx: number) => {
    if (submitted) return;
    if (mode === 'practice' && answers[qId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  const resetTest = () => {
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(subjectFilter === 'ALL' ? 30 * 60 : 15 * 60);
  };

  const stats = useMemo(() => {
    let attempted = 0;
    let correct = 0;
    let mathsCorrect = 0;
    let mathsTotal = 0;
    let csCorrect = 0;
    let csTotal = 0;

    for (const q of questions) {
      if (q.subject === 'BCS-012') mathsTotal++;
      else csTotal++;

      const picked = answers[q.id];
      if (picked !== undefined) {
        attempted++;
        if (picked === q.correctIndex) {
          correct++;
          if (q.subject === 'BCS-012') mathsCorrect++;
          else csCorrect++;
        }
      }
    }
    const pct = questions.length > 0 ? Math.round((correct / questions.length) * 100) : 0;
    return { attempted, correct, pct, mathsCorrect, mathsTotal, csCorrect, csTotal };
  }, [questions, answers]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="min-h-screen bg-[#060c18] text-slate-100 px-3 py-5 sm:px-6 lg:px-10">
      <div className="max-w-5xl mx-auto space-y-5">
        {/* Header */}
        <header className="rounded-2xl border border-emerald-500/30 bg-slate-900/95 p-4 sm:p-6 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/bca/semester-1"
              className="inline-flex items-center gap-2 min-h-[44px] rounded-xl border border-slate-700 bg-slate-800/90 px-3.5 py-2 text-xs font-bold text-slate-200 hover:border-emerald-400"
            >
              <ArrowLeft className="w-4 h-4" />
              Semester 1 Hub
            </Link>

            <div className="flex items-center gap-2">
              {mode === 'exam' && (
                <div className="inline-flex items-center gap-1.5 min-h-[44px] rounded-xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2 text-xs font-mono font-bold text-amber-300">
                  <Clock className="w-4 h-4" />
                  {mins}:{secs}
                </div>
              )}
              <button
                type="button"
                onClick={resetTest}
                className="inline-flex items-center gap-1.5 min-h-[44px] rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-bold text-slate-200 hover:border-cyan-400"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
            </div>
          </div>

          <div className="mt-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-[11px] font-bold text-emerald-300">
              <Sparkles className="w-3.5 h-3.5" />
              IGNOU BCA • Semester 1 • Block 1 Mock Test
            </span>
            <h1 className="mt-2.5 text-xl sm:text-3xl font-extrabold tracking-tight text-white">
              BCS-012 (Maths) &amp; BCS-111 (Computer Basics) — Block 1 Test
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-400">
              Covers BCS-012 Algebra-I (Determinants, Matrices, Mathematical Induction) and BCS-111 Hardware Basics (Origin, Architecture, Memory, I/O, PC).
            </p>
          </div>

          {/* Controls: Subject Filter + Mode Switcher */}
          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-800">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'ALL', label: 'Combined (30 Qs)', icon: BookOpen },
                  { id: 'BCS-012', label: 'BCS-012 Maths (15)', icon: Calculator },
                  { id: 'BCS-111', label: 'BCS-111 Basics (15)', icon: Cpu },
                ] as const
              ).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleFilterChange(id)}
                  className={`inline-flex items-center gap-1.5 min-h-[44px] rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                    subjectFilter === id
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/50'
                      : 'border border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleModeChange('practice')}
                className={`min-h-[44px] rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                  mode === 'practice'
                    ? 'bg-cyan-600 text-white'
                    : 'border border-slate-700 bg-slate-950 text-slate-300'
                }`}
              >
                Practice (Instant Key)
              </button>
              <button
                type="button"
                onClick={() => handleModeChange('exam')}
                className={`min-h-[44px] rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                  mode === 'exam'
                    ? 'bg-amber-600 text-white'
                    : 'border border-slate-700 bg-slate-950 text-slate-300'
                }`}
              >
                Exam (Timed)
              </button>
            </div>
          </div>
        </header>

        {/* Live Score / Scorecard */}
        {(submitted || (mode === 'practice' && stats.attempted > 0)) && (
          <section className="rounded-2xl border border-cyan-500/30 bg-slate-900/90 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-300 shrink-0">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {submitted ? 'Final Test Score' : 'Live Practice Progress'}
                </div>
                <div className="text-xl font-extrabold text-white">
                  {stats.correct} / {questions.length} Correct ({stats.pct}%)
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-bold">
              {stats.mathsTotal > 0 && (
                <span className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-cyan-300">
                  BCS-012 Maths: {stats.mathsCorrect}/{stats.mathsTotal}
                </span>
              )}
              {stats.csTotal > 0 && (
                <span className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-emerald-300">
                  BCS-111 Basics: {stats.csCorrect}/{stats.csTotal}
                </span>
              )}
            </div>
          </section>
        )}

        {/* Questions List */}
        <div className="space-y-4">
          {questions.map((q, idx) => {
            const picked = answers[q.id];
            const showAnswer = submitted || (mode === 'practice' && picked !== undefined);

            return (
              <article
                key={q.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-slate-800 px-2.5 py-1 text-[11px] font-extrabold text-white">
                      Q{idx + 1}
                    </span>
                    <span
                      className={`rounded-md px-2.5 py-1 text-[11px] font-bold ${
                        q.subject === 'BCS-012'
                          ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                          : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                      }`}
                    >
                      {q.subject}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">{q.unit}</span>
                  </div>
                </div>

                <h2 className="text-sm sm:text-base font-bold text-white leading-snug">
                  {q.question}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = picked === optIdx;
                    const isRight = optIdx === q.correctIndex;

                    let btnStyle =
                      'border-slate-700 bg-slate-950/80 text-slate-200 hover:border-slate-500';
                    if (showAnswer) {
                      if (isRight) {
                        btnStyle = 'border-emerald-500 bg-emerald-500/15 text-emerald-200';
                      } else if (isPicked) {
                        btnStyle = 'border-rose-500 bg-rose-500/15 text-rose-200';
                      } else {
                        btnStyle = 'border-slate-800 bg-slate-950/40 text-slate-500';
                      }
                    } else if (isPicked) {
                      btnStyle = 'border-cyan-400 bg-cyan-500/15 text-cyan-200';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelect(q.id, optIdx)}
                        className={`min-h-[44px] w-full text-left rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm font-medium transition-colors flex items-start gap-2.5 ${btnStyle}`}
                      >
                        <span className="font-mono font-bold shrink-0">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        <span className="flex-1">{opt}</span>
                        {showAnswer && isRight && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        )}
                        {showAnswer && isPicked && !isRight && (
                          <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {showAnswer && (
                  <div className="rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-xs text-slate-300 leading-relaxed">
                    <span className="font-bold text-emerald-400">Explanation: </span>
                    {q.explanation}
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Exam Submit Button */}
        {mode === 'exam' && !submitted && (
          <div className="sticky bottom-4 flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className="min-h-[48px] w-full sm:w-auto px-8 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm shadow-xl shadow-emerald-950/60"
            >
              Submit Exam ({stats.attempted}/{questions.length} Answered)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
