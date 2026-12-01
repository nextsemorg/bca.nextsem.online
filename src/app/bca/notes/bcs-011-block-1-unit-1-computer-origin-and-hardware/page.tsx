"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft, BookOpen, Clock, CheckCircle2, 
  HelpCircle, Sparkles, Layers, Cpu, Award, Download, Copy, Check
} from "lucide-react";
import BcaHeaderNav from "@/components/bca/BcaHeaderNav";
import Footer from "@/components/Footer";

export default function Bcs011Block1Unit1NotesPage() {
  const [activeTab, setActiveTab] = useState<"quick-notes" | "pyp-solutions" | "generations-table">("quick-notes");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyCode = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-black text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
      <BcaHeaderNav />

      {/* SUB-HEADER BREADCRUMB */}
      <div className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0d0e12] px-4 sm:px-8 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link 
            href="/december-2026-last-moment-revision" 
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to December 2026 Revision</span>
          </Link>
          <span className="text-xs font-black px-2.5 py-0.5 rounded bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800 uppercase tracking-wider">
            BCS-011 &bull; Block 1 Unit 1
          </span>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        
        {/* HERO TITLE */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-extrabold uppercase">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Unit 1: Computer Their Origin and Applications</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-950 dark:text-white tracking-tight">
            BCS-011 Quick Revision Notes &amp; Solved PYPs
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
            High-yield summary extracted directly from official textbook <em>Block 1: Basics of Computer Hardware (UNIT 1)</em> combined with step-by-step solved questions from <strong>December 2025</strong> and <strong>June 2026</strong> Term-End Examinations.
          </p>
        </div>

        {/* TABS */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 gap-2">
          <button
            onClick={() => setActiveTab("quick-notes")}
            className={`px-4 py-2.5 font-bold text-xs sm:text-sm border-b-2 transition-all cursor-pointer ${
              activeTab === "quick-notes"
                ? "border-blue-600 text-blue-600 dark:text-blue-400"
                : "border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            1. High-Yield Revision Notes
          </button>
          <button
            onClick={() => setActiveTab("pyp-solutions")}
            className={`px-4 py-2.5 font-bold text-xs sm:text-sm border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === "pyp-solutions"
                ? "border-rose-600 text-rose-600 dark:text-rose-400"
                : "border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <span>2. Solved PYQs (Dec 2025 &amp; June 2026)</span>
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
          </button>
          <button
            onClick={() => setActiveTab("generations-table")}
            className={`px-4 py-2.5 font-bold text-xs sm:text-sm border-b-2 transition-all cursor-pointer ${
              activeTab === "generations-table"
                ? "border-emerald-600 text-emerald-600 dark:text-emerald-400"
                : "border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            3. Computer Generations Summary Table
          </button>
        </div>

        {/* TAB 1: REVISION NOTES */}
        {activeTab === "quick-notes" && (
          <div className="space-y-6">
            
            {/* 1. What is Computer & Data Processor */}
            <div className="bg-white dark:bg-[#111218] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3 shadow-xs">
              <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                <span className="w-6 h-6 rounded-md bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300 text-xs font-black flex items-center justify-center">1</span>
                <span>Definition of Computer &amp; Why It Is a &ldquo;Data Processor&rdquo;</span>
              </h2>
              <div className="text-sm text-slate-700 dark:text-slate-300 space-y-2 leading-relaxed">
                <p>
                  The word <strong>computer</strong> originates from the word <em>&ldquo;compute&rdquo;</em>, which means to calculate. It is an electronic device performing three fundamental tasks: <strong>Inputting, Processing, and Outputting (I-P-O Cycle)</strong>.
                </p>
                <div className="p-3.5 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 rounded-lg text-xs sm:text-sm text-blue-900 dark:text-blue-200">
                  <strong>Why called Data Processor?</strong> It accepts unorganized raw facts and symbols (<strong>Data</strong>), applies user-defined mathematical or logical operations (<strong>Processing</strong>), and generates meaningful, organized results (<strong>Information</strong>).
                </div>
              </div>
            </div>

            {/* 2. Von Neumann Architecture */}
            <div className="bg-white dark:bg-[#111218] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4 shadow-xs">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-md bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-300 text-xs font-black flex items-center justify-center">2</span>
                  <span>Von Neumann Architecture (Core Exam Concept &bull; 6 Marks)</span>
                </h2>
                <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">Repeated in Dec 2025 Q4(a)</span>
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Mathematician <strong>John Von Neumann</strong> conceived a computer model in 1945 based on the <strong>Stored Program Concept</strong>, in which both instructions and data share the same unified memory space.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#181a24] border border-slate-200 dark:border-slate-800 space-y-1">
                  <strong className="text-blue-600 dark:text-blue-400 font-extrabold block">1. Central Processing Unit (CPU)</strong>
                  <p className="text-slate-600 dark:text-slate-400">Contains the <strong>ALU</strong> (arithmetic and logic decisions) and <strong>Control Unit (CU)</strong> (supervises and decodes instructions).</p>
                </div>

                <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#181a24] border border-slate-200 dark:border-slate-800 space-y-1">
                  <strong className="text-emerald-600 dark:text-emerald-400 font-extrabold block">2. Primary Memory (RAM)</strong>
                  <p className="text-slate-600 dark:text-slate-400">Holds data, active programs, and intermediate results with fast read/write addressable registers.</p>
                </div>

                <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#181a24] border border-slate-200 dark:border-slate-800 space-y-1">
                  <strong className="text-purple-600 dark:text-purple-400 font-extrabold block">3. Input / Output (I/O) System</strong>
                  <p className="text-slate-600 dark:text-slate-400">Interfaces the computer with humans and secondary devices (Keyboard, Monitor, Storage).</p>
                </div>
              </div>
            </div>

            {/* 3. Classification of Computers */}
            <div className="bg-white dark:bg-[#111218] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4 shadow-xs">
              <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                <span className="w-6 h-6 rounded-md bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-300 text-xs font-black flex items-center justify-center">3</span>
                <span>Classification by Technology: Analog, Digital, Hybrid</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#181a24] border border-slate-200 dark:border-slate-800 space-y-1.5">
                  <span className="font-black text-slate-900 dark:text-white text-sm block">Analog Computers</span>
                  <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">Processes continuous physical quantities (voltage, pressure, temperature). Provides approximate results (e.g. speedometer, analog voltmeter).</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#181a24] border border-slate-200 dark:border-slate-800 space-y-1.5">
                  <span className="font-black text-blue-600 dark:text-blue-400 text-sm block">Digital Computers</span>
                  <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">Counts discrete binary states (0s and 1s). Highly accurate and programmable (e.g. PCs, Laptops, Calculators).</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#181a24] border border-slate-200 dark:border-slate-800 space-y-1.5">
                  <span className="font-black text-emerald-600 dark:text-emerald-400 text-sm block">Hybrid Computers</span>
                  <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">Combines speed of analog measurement with accuracy of digital processing (e.g. ICU Heart Monitor, Petrol Pump dispensers).</p>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: SOLVED PREVIOUS YEAR QUESTIONS */}
        {activeTab === "pyp-solutions" && (
          <div className="space-y-6">

            {/* PYQ 1: EXACT NUMBER OF BYTES IN 1 MB */}
            <div className="bg-white dark:bg-[#111218] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-blue-700 dark:text-blue-400 uppercase tracking-wide">
                  December 2025 &bull; Question 1(a)(i) [2 Marks]
                </span>
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Verified Answer</span>
              </div>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                What is the exact number of bytes in 1 MB?
              </h3>
              <div className="bg-slate-50 dark:bg-[#181a24] p-4 rounded-lg border border-slate-200 dark:border-slate-800 text-sm text-slate-800 dark:text-slate-200 space-y-2">
                <p><strong>Solution:</strong></p>
                <div className="font-mono text-xs sm:text-sm bg-white dark:bg-black p-3 rounded border border-slate-200 dark:border-slate-800 space-y-1">
                  <div>1 KB (Kilobyte) = 2^10 bytes = 1,024 bytes</div>
                  <div>1 MB (Megabyte) = 1,024 KB = 1,024 &times; 1,024 bytes = <strong>1,048,576 bytes</strong></div>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Answer: The exact number of bytes in 1 Megabyte (MB) is <strong>1,048,576 bytes</strong> (or 2^20 bytes).
                </p>
              </div>
            </div>

            {/* PYQ 2: WHAT IS AN ASSEMBLER */}
            <div className="bg-white dark:bg-[#111218] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-blue-700 dark:text-blue-400 uppercase tracking-wide">
                  December 2025 &bull; Question 1(a)(ii) [2 Marks]
                </span>
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Verified Answer</span>
              </div>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                What is an assembler?
              </h3>
              <div className="bg-slate-50 dark:bg-[#181a24] p-4 rounded-lg border border-slate-200 dark:border-slate-800 text-sm text-slate-800 dark:text-slate-200 space-y-2">
                <p><strong>Solution:</strong></p>
                <p className="leading-relaxed">
                  An <strong>assembler</strong> is a system software program (language translator) that translates source code written in <strong>assembly language</strong> (which uses mnemonic codes like <code className="font-mono text-xs px-1 py-0.5 bg-slate-200 dark:bg-slate-800 rounded">MOV</code>, <code className="font-mono text-xs px-1 py-0.5 bg-slate-200 dark:bg-slate-800 rounded">ADD</code>, <code className="font-mono text-xs px-1 py-0.5 bg-slate-200 dark:bg-slate-800 rounded">SUB</code>) directly into <strong>machine language</strong> (binary 0s and 1s) executable by the computer&apos;s processor.
                </p>
              </div>
            </div>

            {/* PYQ 3: ADVANTAGES OF COMPUTERS */}
            <div className="bg-white dark:bg-[#111218] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-blue-700 dark:text-blue-400 uppercase tracking-wide">
                  December 2025 &bull; Question 1(b) [6 Marks]
                </span>
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Verified Answer</span>
              </div>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                List any three advantages of computers and describe each one of them.
              </h3>
              <div className="bg-slate-50 dark:bg-[#181a24] p-4 rounded-lg border border-slate-200 dark:border-slate-800 text-sm text-slate-800 dark:text-slate-200 space-y-3">
                <div className="space-y-1">
                  <strong className="text-blue-600 dark:text-blue-400">1. High Processing Speed:</strong>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">Computers perform calculations in microseconds (10^-6 s), nanoseconds (10^-9 s), and picoseconds (10^-12 s), processing millions of instructions per second (MIPS).</p>
                </div>
                <div className="space-y-1">
                  <strong className="text-emerald-600 dark:text-emerald-400">2. Diligence &amp; Consistency:</strong>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">Unlike humans, a computer is completely free from monotony, tiredness, or lack of concentration. It will execute the millionth calculation with the exact same accuracy as the first.</p>
                </div>
                <div className="space-y-1">
                  <strong className="text-purple-600 dark:text-purple-400">3. Vast Storage Capacity:</strong>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">Through primary memory and auxiliary storage devices (Hard Drives, SSDs, Cloud), computers can store immense amounts of text, audio, and visual data for instantaneous retrieval.</p>
                </div>
              </div>
            </div>

            {/* PYQ 4: VON NEUMANN ARCHITECTURE */}
            <div className="bg-white dark:bg-[#111218] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-rose-700 dark:text-rose-400 uppercase tracking-wide">
                  December 2025 &bull; Question 4(a) [6 Marks]
                </span>
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Verified Answer</span>
              </div>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                Draw the diagram of the Von Neumann Architecture for a computer and explain how it works.
              </h3>
              <div className="bg-slate-50 dark:bg-[#181a24] p-4 rounded-lg border border-slate-200 dark:border-slate-800 text-sm text-slate-800 dark:text-slate-200 space-y-3">
                <div className="bg-white dark:bg-black p-4 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-mono text-center space-y-2">
                  <div className="p-2 border border-slate-300 dark:border-slate-700 rounded bg-slate-50 dark:bg-[#12131a] font-bold">
                    INPUT DEVICE &rarr; [ CENTRAL PROCESSING UNIT (ALU + CU + Registers) ] &rarr; OUTPUT DEVICE
                  </div>
                  <div className="text-slate-500">↕ (Bidir Data &amp; Instruction Bus)</div>
                  <div className="p-2 border border-blue-300 dark:border-blue-700 rounded bg-blue-50/50 dark:bg-blue-950/30 font-bold text-blue-700 dark:text-blue-300">
                    MEMORY UNIT (Unified Data &amp; Program Storage)
                  </div>
                </div>
                <div className="text-xs sm:text-sm space-y-1.5 text-slate-700 dark:text-slate-300">
                  <p><strong>How it works:</strong></p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li><strong>Fetch:</strong> The Control Unit fetches the next instruction from the Memory Unit using the Program Counter (PC).</li>
                    <li><strong>Decode:</strong> The CU decodes the instruction into micro-control signals.</li>
                    <li><strong>Execute:</strong> The ALU performs arithmetic or comparison operations, reading/writing operands to Memory.</li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: GENERATIONS TABLE */}
        {activeTab === "generations-table" && (
          <div className="bg-white dark:bg-[#111218] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4 shadow-xs">
            <h2 className="text-lg font-black text-slate-900 dark:text-white">
              Official Table 1.1: Features of Five Generations of Computers
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                    <th className="py-2.5 px-3">Criteria</th>
                    <th className="py-2.5 px-3">1st Gen (1940-56)</th>
                    <th className="py-2.5 px-3">2nd Gen (1956-63)</th>
                    <th className="py-2.5 px-3">3rd Gen (1964-71)</th>
                    <th className="py-2.5 px-3">4th Gen (1971-Pres)</th>
                    <th className="py-2.5 px-3">5th Gen (Present+)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                  <tr>
                    <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">Technology</td>
                    <td className="py-2.5 px-3 text-rose-600 dark:text-rose-400 font-semibold">Vacuum Tube</td>
                    <td className="py-2.5 px-3 text-amber-600 dark:text-amber-400 font-semibold">Transistor</td>
                    <td className="py-2.5 px-3 text-purple-600 dark:text-purple-400 font-semibold">Integrated Circuit (IC)</td>
                    <td className="py-2.5 px-3 text-blue-600 dark:text-blue-400 font-semibold">Microprocessor (VLSI)</td>
                    <td className="py-2.5 px-3 text-emerald-600 dark:text-emerald-400 font-semibold">Artificial Intelligence</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">Speed</td>
                    <td className="py-2.5 px-3">Slowest</td>
                    <td className="py-2.5 px-3">Slow</td>
                    <td className="py-2.5 px-3">Medium (Microsec)</td>
                    <td className="py-2.5 px-3">Fast (Nanosec)</td>
                    <td className="py-2.5 px-3 font-bold text-emerald-500">Fastest (Parallel)</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">Size</td>
                    <td className="py-2.5 px-3">Entire Room (30 Tons)</td>
                    <td className="py-2.5 px-3">Large</td>
                    <td className="py-2.5 px-3">Medium</td>
                    <td className="py-2.5 px-3">Small (Desktop/Laptop)</td>
                    <td className="py-2.5 px-3">Ultra Compact</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">Language</td>
                    <td className="py-2.5 px-3">Machine Language</td>
                    <td className="py-2.5 px-3">Assembly, FORTRAN, COBOL</td>
                    <td className="py-2.5 px-3">High-Level (BASIC, Pascal)</td>
                    <td className="py-2.5 px-3">C, C++, 4GL, Java</td>
                    <td className="py-2.5 px-3">Natural Language, LISP, Prolog</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">Examples</td>
                    <td className="py-2.5 px-3">ENIAC, EDVAC, UNIVAC-1</td>
                    <td className="py-2.5 px-3">IBM 1401, CDC 3600</td>
                    <td className="py-2.5 px-3">IBM 360, NCR 395</td>
                    <td className="py-2.5 px-3">Apple II, IBM PC, Intel 4004</td>
                    <td className="py-2.5 px-3">PARAM Supercomputer, Robotics</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}
