import React from "react";
import Link from "next/link";
import { BookOpen, ArrowRight, FolderKanban } from "lucide-react";

export const metadata = {
  title: "IGNOU BCA Solved Assignments Directory | NextSem BCA",
  description: "Browse solved assignments and practical lab files for all semesters of IGNOU BCA.",
};

export default function AssignmentsDirectoryPage() {
  const semesters = [
    {
      sem: 1,
      title: "Semester 1",
      courses: ["BCSL-013 (Lab)", "BCS-011", "BCS-012", "FEG-02"],
      active: true,
      href: "/assignments/semester-1",
      solvedCount: "1 Solved (BCSL-013 with Downloadable Files)",
    },
    {
      sem: 2,
      title: "Semester 2",
      courses: ["MCS-011", "MCS-012", "MCS-013", "MCS-015", "BCSL-021", "BCSL-022"],
      active: false,
      href: "#",
      solvedCount: "Upcoming",
    },
    {
      sem: 3,
      title: "Semester 3",
      courses: ["MCS-014", "MCS-021", "MCS-023", "BCSL-032", "BCSL-033", "BCSL-034"],
      active: false,
      href: "#",
      solvedCount: "Upcoming",
    },
    {
      sem: 4,
      title: "Semester 4",
      courses: ["MCS-024", "BCS-040", "MCS-022", "BCSL-043", "BCSL-044", "BCSL-045"],
      active: false,
      href: "#",
      solvedCount: "Upcoming",
    },
    {
      sem: 5,
      title: "Semester 5",
      courses: ["BCS-051", "BCS-052", "BCS-053", "BCS-054", "BCS-055", "BCSL-056", "BCSL-057", "BCSL-058"],
      active: false,
      href: "#",
      solvedCount: "Upcoming",
    },
    {
      sem: 6,
      title: "Semester 6",
      courses: ["BCS-062", "BCSL-063", "BCSP-064 (Major Project)"],
      active: false,
      href: "#",
      solvedCount: "Upcoming",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans px-4 py-8 max-w-5xl mx-auto space-y-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-slate-400">
        <Link href="/" className="hover:text-blue-400">Home</Link>
        <span>/</span>
        <span className="text-white font-semibold">Assignments</span>
      </nav>

      {/* Header */}
      <div className="space-y-2 border-b border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-800 text-blue-400 text-xs font-bold uppercase tracking-wider">
          <FolderKanban size={14} />
          IGNOU BCA Academic Directory
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white">
          Semester-Wise Solved Assignments &amp; Lab Solutions
        </h1>
        <p className="text-sm text-slate-400 max-w-2xl">
          Select your semester to access verified assignment solutions, source code, lab workbooks, and attached files.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {semesters.map((s) => (
          <div
            key={s.sem}
            className={`p-6 rounded-2xl border transition-all ${
              s.active
                ? "bg-slate-900 border-blue-500/40 shadow-xl shadow-blue-950/20"
                : "bg-slate-900/40 border-slate-800/60 opacity-60"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xl font-bold text-white">{s.title}</h2>
              {s.active ? (
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-800">
                  {s.solvedCount}
                </span>
              ) : (
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                  {s.solvedCount}
                </span>
              )}
            </div>

            <p className="text-xs text-slate-400 font-mono mb-4">
              Courses: {s.courses.join(" • ")}
            </p>

            {s.active && (
              <Link
                href={s.href}
                className="inline-flex items-center gap-2 text-sm font-bold text-blue-400 hover:text-blue-300 transition-colors"
              >
                <span>Explore Semester-1 Assignments</span>
                <ArrowRight size={16} />
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
