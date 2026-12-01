"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Layers, Sparkles, GraduationCap } from "lucide-react";
import BcaHeaderNav from "@/components/bca/BcaHeaderNav";
import Footer from "@/components/Footer";

export default function Bca2022Page() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 antialiased">
      {/* HEADER */}
      <BcaHeaderNav />

      {/* TOP NAVIGATION BREADCRUMB */}
      <div className="border-b border-slate-200 bg-white px-4 sm:px-8 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link 
            href="/" 
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-blue-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to BCA Home</span>
          </Link>
          <span className="text-xs font-extrabold px-2.5 py-0.5 rounded bg-blue-100 text-blue-800 border border-blue-200 uppercase tracking-wider">
            IGNOU BCA (2022 Syllabus)
          </span>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 flex-1 w-full space-y-8">
        
        {/* HEADER HERO */}
        <div className="space-y-3 text-center sm:text-left border-b border-slate-200 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-blue-700">
            <GraduationCap className="w-4 h-4" />
            <span>Pre-Revised Curriculum Archive</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
            IGNOU BCA (2022 Scheme)
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Dedicated workspace for students enrolled under the IGNOU BCA 2022 curriculum. Study notes, assignments, and reference materials are currently being organized.
          </p>
        </div>

        {/* CLEAN EMPTY STATE / COMING SOON CARD */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 text-center space-y-4 shadow-sm">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
            <Layers className="w-8 h-8" />
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            BCA-2022 Workspace Initialized
          </h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
            This page is set up as a clean, independent section specifically for BCA-2022 materials. Curriculum units and study links will appear here.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/ignou-bca_new-2024"
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-colors shadow-xs"
            >
              View Revised BCA_NEW (2024)
            </Link>
            <Link
              href="/"
              className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
            >
              Return to Home
            </Link>
          </div>
        </div>

      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
