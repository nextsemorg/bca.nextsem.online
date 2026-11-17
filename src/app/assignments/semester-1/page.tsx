import React from "react";
import Link from "next/link";
import { BookOpen, FileCheck, Download, ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "IGNOU BCA Semester 1 Solved Assignments (2026-2027) | NextSem BCA",
  description: "Official IGNOU BCA Semester 1 Solved Lab Assignments with ready-to-download .pptx, .docx, and .xlsx files for BCSL-013.",
};

export default function Semester1AssignmentsPage() {
  const assignments = [
    {
      code: "BCSL-013",
      title: "Computer Basics and PC Software Lab",
      status: "Solved & Available",
      href: "/assignments/semester-1/bcsl-013",
      files: [
        { name: "PowerPoint Presentation (Q2)", ext: ".pptx", color: "text-amber-400 bg-amber-950/60 border-amber-800" },
        { name: "Word Document with Table & Flyer (Q3)", ext: ".docx", color: "text-blue-400 bg-blue-950/60 border-blue-800" },
        { name: "Student Mark List with Formulas (Q4)", ext: ".xlsx", color: "text-emerald-400 bg-emerald-950/60 border-emerald-800" },
      ],
      description: "Complete practical solutions for Linux shell commands, PowerPoint AI slides, Word essay & flyer, Excel student marksheet formulas, and Outlook configuration.",
      session: "July 2026 - January 2027",
    },
    {
      code: "BCS-011",
      title: "Computer Basics and PC Software (Theory)",
      status: "Coming Soon",
      href: "#",
      files: [],
      description: "Theory assignment covering computer architecture, memory hierarchies, logic gates, and networking fundamentals.",
      session: "July 2026 - January 2027",
    },
    {
      code: "BCS-012",
      title: "Basic Mathematics",
      status: "Coming Soon",
      href: "#",
      files: [],
      description: "Solved mathematics assignments covering matrices, determinants, mathematical induction, and calculus.",
      session: "July 2026 - January 2027",
    },
    {
      code: "FEG-02",
      title: "Foundation Course in English - 2",
      status: "Coming Soon",
      href: "#",
      files: [],
      description: "Reading comprehension, essay writing, formal summaries, and business communication exercises.",
      session: "July 2026 - January 2027",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans px-4 py-8 max-w-5xl mx-auto space-y-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-slate-400">
        <Link href="/" className="hover:text-blue-400">Home</Link>
        <span>/</span>
        <Link href="/assignments" className="hover:text-blue-400">Assignments</Link>
        <span>/</span>
        <span className="text-white font-semibold">Semester 1</span>
      </nav>

      {/* Header */}
      <div className="space-y-2 border-b border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-800 text-blue-400 text-xs font-bold uppercase tracking-wider">
          <BookOpen size={14} />
          IGNOU BCA Semester-1 Assignments
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white">
          Solved Assignments &amp; Lab Files (2026 - 2027)
        </h1>
        <p className="text-sm text-slate-400 max-w-2xl">
          Complete, verified solutions formatted according to IGNOU BCA evaluation guidelines. Includes working lab attachments (.pptx, .docx, .xlsx).
        </p>
      </div>

      {/* Assignment Cards */}
      <div className="grid grid-cols-1 gap-6">
        {assignments.map((item) => (
          <div
            key={item.code}
            className={`p-6 rounded-2xl border transition-all ${
              item.status === "Solved & Available"
                ? "bg-slate-900/90 border-slate-700/80 shadow-xl shadow-blue-950/30 hover:border-blue-500/50"
                : "bg-slate-900/40 border-slate-800/60 opacity-60"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono font-black text-lg text-white bg-slate-800 px-3 py-0.5 rounded-lg border border-slate-700">
                    {item.code}
                  </span>
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                    item.status === "Solved & Available"
                      ? "bg-emerald-950/80 text-emerald-300 border-emerald-800"
                      : "bg-slate-800 text-slate-400 border-slate-700"
                  }`}>
                    {item.status}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-slate-100">{item.title}</h2>
              </div>

              {item.status === "Solved & Available" && (
                <Link
                  href={item.href}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-all shadow-lg shadow-blue-600/30 self-start sm:self-center"
                >
                  <span>View Full Solution</span>
                  <ArrowRight size={16} />
                </Link>
              )}
            </div>

            <p className="text-sm text-slate-300 mb-4">{item.description}</p>

            {item.files.length > 0 && (
              <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center gap-2">
                <span className="text-xs text-slate-400 font-semibold flex items-center gap-1 mr-2">
                  <Download size={14} /> Attached Lab Files:
                </span>
                {item.files.map((file, idx) => (
                  <span
                    key={idx}
                    className={`text-xs font-mono font-medium px-2.5 py-1 rounded-md border ${file.color}`}
                  >
                    {file.name}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
