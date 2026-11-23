"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { 
  Folder, 
  FileText, 
  ChevronRight, 
  ChevronDown, 
  Download, 
  ExternalLink, 
  BookOpen, 
  Sparkles, 
  Search, 
  Layers,
  GraduationCap,
  ArrowRight,
  Eye,
  CheckCircle2
} from 'lucide-react';
import bcaPdfCatalog from '@/data/bcaPdfCatalog.json';

interface CatalogItem {
  type: 'dir' | 'file';
  name: string;
  path: string;
  sizeMb?: string;
  children?: CatalogItem[];
}

export default function HomeClient() {
  const [selectedSemIndex, setSelectedSemIndex] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');
  // Default only open: 1st Subject and its 1st Block (showing its units directly)
  const initialOpenFolders = useMemo(() => {
    const sem = (bcaPdfCatalog as CatalogItem[])[0];
    const initialMap: Record<string, boolean> = {};
    if (sem && sem.children && sem.children.length > 0) {
      const firstSubject = sem.children[0];
      initialMap[firstSubject.path] = true;
      if (firstSubject.children && firstSubject.children.length > 0) {
        const firstBlock = firstSubject.children[0];
        initialMap[firstBlock.path] = true;
      }
    }
    return initialMap;
  }, []);

  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>(initialOpenFolders);

  const toggleFolder = (folderPath: string) => {
    setOpenFolders(prev => ({
      ...prev,
      [folderPath]: !(prev[folderPath] ?? false)
    }));
  };

  const currentCategory = (bcaPdfCatalog as CatalogItem[])[selectedSemIndex] || (bcaPdfCatalog as CatalogItem[])[0];

  // Helper to count PDFs inside a folder recursively
  const countPdfs = (item: CatalogItem): number => {
    if (item.type === 'file') return 1;
    if (!item.children) return 0;
    return item.children.reduce((acc, child) => acc + countPdfs(child), 0);
  };

  const totalPdfsInCatalog = useMemo(() => {
    return (bcaPdfCatalog as CatalogItem[]).reduce((sum, sem) => sum + countPdfs(sem), 0);
  }, []);

  // Filtered items when search is active
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const q = searchQuery.toLowerCase().trim();
    const results: { file: CatalogItem; semName: string; subjectName: string }[] = [];

    const traverse = (node: CatalogItem, semName: string, subjectName: string) => {
      if (node.type === 'file' && node.name.toLowerCase().includes(q)) {
        results.push({ file: node, semName, subjectName });
      } else if (node.children) {
        node.children.forEach(child => {
          traverse(
            child, 
            semName || node.name, 
            subjectName || (semName ? node.name : '')
          );
        });
      }
    };

    (bcaPdfCatalog as CatalogItem[]).forEach(sem => traverse(sem, sem.name, ''));
    return results;
  }, [searchQuery]);

  // Recursive renderer for Directory and Files
  const renderItem = (item: CatalogItem, depth: number = 0) => {
    if (item.type === 'dir') {
      const isOpen = openFolders[item.path] ?? false;
      const pdfCount = countPdfs(item);

      return (
        <div key={item.path} className="space-y-1 my-1">
          <div
            onClick={() => toggleFolder(item.path)}
            className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer select-none ${
              depth === 0
                ? 'bg-slate-900 border-slate-800 hover:border-emerald-500/50'
                : 'bg-slate-950/60 border-slate-800/80 hover:bg-slate-900/60'
            }`}
            style={{ marginLeft: `${depth * 12}px` }}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
                <Folder size={depth === 0 ? 18 : 15} />
              </div>
              <span className={`truncate text-sm font-bold ${depth === 0 ? 'text-white' : 'text-slate-200'}`}>
                {item.name}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-slate-900 text-emerald-400 border border-slate-800">
                {pdfCount} PDFs
              </span>
              <div className="text-slate-500">
                {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </div>
            </div>
          </div>

          {isOpen && item.children && (
            <div className="space-y-1 pl-2 border-l border-slate-800/80 ml-4 animate-in fade-in duration-150">
              {item.children.map(child => renderItem(child, depth + 1))}
            </div>
          )}
        </div>
      );
    }

    // PDF File Row
    return (
      <div
        key={item.path}
        className="flex items-center justify-between p-2.5 sm:p-3 rounded-xl bg-[#0c101c] hover:bg-[#111728] border border-slate-800/80 hover:border-emerald-500/50 transition-all group"
        style={{ marginLeft: `${depth * 12}px` }}
      >
        <div className="flex items-center gap-2.5 min-w-0 pr-2">
          <div className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 shrink-0 group-hover:scale-105 transition-transform">
            <FileText size={15} />
          </div>
          <div className="min-w-0">
            <h4 className="text-xs sm:text-sm font-semibold text-white truncate group-hover:text-emerald-400 transition-colors">
              {item.name}
            </h4>
            {item.sizeMb && (
              <span className="text-[10px] font-mono text-slate-500">
                Size: {item.sizeMb} MB • Official Textbook PDF
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href={`/ai-pdf-reader?file=${encodeURIComponent(item.path)}&title=${encodeURIComponent(item.name)}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold text-xs font-mono transition-transform active:scale-95 shadow-sm"
            title="Interactive Step-by-Step AI Tutor with Auto-Turns"
          >
            <Sparkles size={12} className="text-yellow-300 animate-pulse" />
            <span>Study with NextSem AI</span>
          </Link>
          <a
            href={item.path}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs font-mono transition-transform active:scale-95 shadow-sm"
          >
            <Eye size={12} />
            <span className="hidden sm:inline">Open PDF</span>
          </a>
          <a
            href={item.path}
            download
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors"
            title="Download PDF"
          >
            <Download size={14} />
          </a>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-black">
      
      {/* ── Top Header Navigation ── */}
      <header className="sticky top-0 z-50 bg-[#090d18]/90 backdrop-blur-md border-b border-slate-800 px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 shadow-lg shadow-emerald-500/20 flex items-center justify-center">
              <div className="w-full h-full bg-[#0d1222] rounded-[10px] flex items-center justify-center">
                <GraduationCap className="text-emerald-400 w-5 h-5" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold tracking-wider text-emerald-400 uppercase">
                  NextSem BCA
                </span>
                <span className="text-[10px] px-2 py-0.2 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 font-mono font-bold">
                  Official IGNOU Books
                </span>
              </div>
              <h1 className="text-base sm:text-lg font-black tracking-tight text-white leading-tight">
                BCA Degree Textbook &amp; PDF Library
              </h1>
            </div>
          </div>

          {/* Practical Redirect CTA Card Button */}
          <div className="flex items-center gap-3">
            <a
              href="https://nextsem.online/bca/practical"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 hover:text-emerald-300 text-xs font-bold font-mono transition-all"
            >
              <Sparkles size={13} />
              <span className="hidden sm:inline">Practical Lab on NextSem »</span>
              <span className="sm:hidden">Practicals »</span>
            </a>
          </div>
        </div>
      </header>

      {/* ── Main Library Content ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-6 flex-1 w-full">
        
        {/* Banner with Total Count & Search */}
        <section className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#0c1224] via-[#0e162c] to-[#0c1224] border border-slate-800 shadow-xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold">
                <CheckCircle2 size={13} />
                <span>STRUCTURED SEMESTER PDF REPOSITORY</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Complete IGNOU BCA Course Books
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Explore <strong className="text-emerald-400">{totalPdfsInCatalog} official textbook PDFs</strong> structured semester-wise, block-wise, and unit-wise with direct 1-click reading.
              </p>
            </div>

            {/* Live Search Box */}
            <div className="w-full md:w-80">
              <div className="relative">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search book code or title (e.g. BCS-011, C++)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 text-xs sm:text-sm text-white placeholder-slate-500 outline-none transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Semester Selector Navigation Tabs */}
          {!searchQuery && (
            <div className="mt-6 pt-6 border-t border-slate-800/80 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {(bcaPdfCatalog as CatalogItem[]).map((sem, idx) => {
                const isSelected = selectedSemIndex === idx;
                const count = countPdfs(sem);
                return (
                  <button
                    key={sem.name}
                    onClick={() => setSelectedSemIndex(idx)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                      isSelected
                        ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20 font-black'
                        : 'bg-slate-950/80 text-slate-400 hover:text-white hover:bg-slate-900 border border-slate-800'
                    }`}
                  >
                    <Layers size={14} className={isSelected ? 'text-slate-950' : 'text-emerald-400'} />
                    <span>{sem.name}</span>
                    <span className="text-[10px] font-mono opacity-80">({count})</span>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* ── Search Results Mode ── */}
        {searchResults && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">
                Search Results for &ldquo;{searchQuery}&rdquo; ({searchResults.length} books found)
              </h3>
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs text-emerald-400 hover:underline"
              >
                Clear Search
              </button>
            </div>

            <div className="space-y-2">
              {searchResults.map(({ file, semName, subjectName }) => (
                <div
                  key={file.path}
                  className="p-3.5 rounded-xl bg-[#0c101c] border border-slate-800 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-400 mb-1">
                      <span>{semName}</span>
                      {subjectName && <span>❯ {subjectName}</span>}
                    </div>
                    <h4 className="text-sm font-bold text-white truncate">{file.name}</h4>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={file.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs font-mono"
                    >
                      Open PDF
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Structured Semester File Tree Mode ── */}
        {!searchResults && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <span>{currentCategory.name}</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Click on any subject or block to expand and view official unit PDFs.
                </p>
              </div>

              <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-emerald-400">
                {countPdfs(currentCategory)} Total PDFs in this section
              </span>
            </div>

            <div className="rounded-2xl bg-[#0a0e1c] border border-slate-800 p-4 sm:p-6 space-y-2">
              {currentCategory.children?.map(item => renderItem(item, 0))}
            </div>
          </section>
        )}

      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-slate-800/80 bg-[#07090e] py-6 px-4 text-center text-xs text-slate-500">
        NextSem BCA • Official IGNOU BCA Textbook Repository • Designed by <strong>Er. Manoj Kumar</strong>
      </footer>

    </div>
  );
}
