"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Sparkles,
  Search,
  BookOpen,
  ArrowLeft,
  ExternalLink,
  Bot,
  User,
  Copy,
  Check,
  FileText,
  SplitSquareVertical,
  Globe,
  Compass,
  Cpu,
  Zap,
  Crop,
  Send,
  HelpCircle,
  ListOrdered,
  X,
  Maximize2,
  RefreshCw,
  Eye,
  Trash2,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  BookMarked,
  Layers,
  GraduationCap,
  FolderOpen,
  Play,
  RotateCcw,
  CheckCircle2,
  PenTool,
  MessageCircleQuestion,
  Award,
} from "lucide-react";
import katex from "katex";
import "katex/dist/katex.min.css";
import { bcaSemesters, BcaSemester, BcaSubject, BcaBlock, BcaUnit } from "@/data/bcaCoursesData";
import { UNIT1_FULL_CURRICULUM, DetailedTutorLesson } from "@/data/unit1Curriculum";
import { resolveBcaPdfUrl, getCurriculumForUnit } from "@/data/pdfCurriculumRegistry";
import bcaPypCatalog from "@/data/bcaPypCatalog.json";

// Helper function to render inline markdown (bold **text**, italics *text*, bullet points)
function renderFormattedInline(content: string) {
  if (!content) return null;
  // Match bold **text**
  const boldParts = content.split(/(\*\*[^*]+?\*\*)/g);
  return (
    <>
      {boldParts.map((sub, sIdx) => {
        if (sub.startsWith("**") && sub.endsWith("**")) {
          return (
            <strong key={sIdx} className="text-white font-semibold">
              {sub.slice(2, -2)}
            </strong>
          );
        }
        return sub;
      })}
    </>
  );
}

// Component to render inline and block math using KaTeX + clean Markdown formatting
function MathRenderer({ text }: { text: string }) {
  if (!text) return null;
  const parts = text.split(/(\$\$[\s\S]*?\$\$|\$[^$\n]+?\$)/g);

  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("$$") && part.endsWith("$$")) {
          const math = part.slice(2, -2);
          try {
            const html = katex.renderToString(math, { displayMode: true, throwOnError: false });
            return (
              <div
                key={index}
                className="my-3 py-2 px-3 rounded-xl bg-[#18191c] border border-[#3c4043] overflow-x-auto text-center font-serif text-[#e8eaed]"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            );
          } catch {
            return <span key={index}>{part}</span>;
          }
        } else if (part.startsWith("$") && part.endsWith("$")) {
          const math = part.slice(1, -1);
          try {
            const html = katex.renderToString(math, { displayMode: false, throwOnError: false });
            return <span key={index} className="font-serif px-0.5" dangerouslySetInnerHTML={{ __html: html }} />;
          } catch {
            return <span key={index}>{part}</span>;
          }
        }
        return <span key={index}>{renderFormattedInline(part)}</span>;
      })}
    </>
  );
}

export default function AiPdfSplitStudio() {
  const [selectedSemester, setSelectedSemester] = useState<number>(1);
  const [selectedSubject, setSelectedSubject] = useState<BcaSubject>(bcaSemesters[0].subjects[1] || bcaSemesters[0].subjects[0]);
  const [selectedBlock, setSelectedBlock] = useState<BcaBlock>(bcaSemesters[0].subjects[1]?.blocks[0] || bcaSemesters[0].subjects[0].blocks[0]);
  const [selectedUnit, setSelectedUnit] = useState<BcaUnit>(bcaSemesters[0].subjects[1]?.blocks[0]?.units[3] || bcaSemesters[0].subjects[0].blocks[0].units[0]);
  const [pdfUrl, setPdfUrl] = useState<string>("/Unit-1.pdf");

  // Dynamic Curriculum mapped to the active unit
  const activeCurriculum: DetailedTutorLesson[] = getCurriculumForUnit(
    selectedSubject.code,
    selectedBlock.name,
    selectedUnit.fileName,
    selectedUnit.displayName
  );

  // Synchronized PDF Page State (Updates automatically with lesson step)
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Modal & Layout States
  const [isCourseModalOpen, setIsCourseModalOpen] = useState<boolean>(false);
  const [modalActiveTab, setModalActiveTab] = useState<"textbooks" | "pyps">("textbooks");
  const [selectedPypSession, setSelectedPypSession] = useState<string>("june-2026");
  const [isPdfHidden, setIsPdfHidden] = useState<boolean>(false);
  const [splitRatio, setSplitRatio] = useState<number>(50);
  const [copied, setCopied] = useState<boolean>(false);
  const [fontSizeLevel, setFontSizeLevel] = useState<"sm" | "base" | "lg" | "xl">("base"); // Text size controls

  // ── NextSem AI Auto-Tutor Step Progress State ──
  const [isTutorModeActive, setIsTutorModeActive] = useState<boolean>(false);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [userFillInput, setUserFillInput] = useState<string>("");
  const [userSelectedMcq, setUserSelectedMcq] = useState<number | null>(null);
  const [userGuidedInput, setUserGuidedInput] = useState<string>("");
  const [randomizedOptions, setRandomizedOptions] = useState<Array<{ text: string; origIndex: number }>>([]);
  const [checkpointStatus, setCheckpointStatus] = useState<"pending" | "correct" | "incorrect">("pending");
  const [doubtText, setDoubtText] = useState<string>("");
  const [doubtReply, setDoubtReply] = useState<string | null>(null);
  const [isDoubtLoading, setIsDoubtLoading] = useState<boolean>(false);

  // Google Lens Snipping States
  const [isLensActive, setIsLensActive] = useState<boolean>(false);
  const [isSnipping, setIsSnipping] = useState<boolean>(false);
  const [snipStart, setSnipStart] = useState<{ x: number; y: number } | null>(null);
  const [snipCurrent, setSnipCurrent] = useState<{ x: number; y: number } | null>(null);

  const pdfContainerRef = useRef<HTMLDivElement>(null);
  const tutorScrollRef = useRef<HTMLDivElement>(null);

  const currentLesson: DetailedTutorLesson =
    activeCurriculum[currentStepIndex] || activeCurriculum[0] || UNIT1_FULL_CURRICULUM[0];

  // Auto-synchronize PDF page when lesson changes & scroll tutor to the very TOP
  const jumpToLesson = (stepIdx: number, curriculumToUse = activeCurriculum) => {
    setIsTutorModeActive(true);
    setCurrentStepIndex(stepIdx);
    const targetLesson = curriculumToUse[stepIdx] || curriculumToUse[0];
    if (targetLesson) {
      setCurrentPage(targetLesson.pdfPage);

      // Randomize MCQ options order so they aren't predictable
      if (targetLesson.checkpoint?.type === "mcq" && targetLesson.checkpoint.options) {
        const mapped = targetLesson.checkpoint.options.map((opt, idx) => ({ text: opt, origIndex: idx }));
        // Fisher-Yates shuffle
        for (let i = mapped.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [mapped[i], mapped[j]] = [mapped[j], mapped[i]];
        }
        setRandomizedOptions(mapped);
      } else {
        setRandomizedOptions([]);
      }

      // Initialize guided writing starter text
      if (targetLesson.checkpoint?.type === "guided-answer" && targetLesson.checkpoint.starterText) {
        setUserGuidedInput(targetLesson.checkpoint.starterText);
      } else {
        setUserGuidedInput("");
      }
    }
    setUserFillInput("");
    setUserSelectedMcq(null);
    setCheckpointStatus("pending");
    setDoubtText("");
    setDoubtReply(null);

    // Smoothly scroll the tutor reading container back to the top
    if (tutorScrollRef.current) {
      tutorScrollRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Next topic progression (Automatically turns the PDF page to match)
  const handleNextTopic = () => {
    if (currentStepIndex < activeCurriculum.length - 1) {
      jumpToLesson(currentStepIndex + 1);
    }
  };

  const handlePrevTopic = () => {
    if (currentStepIndex > 0) {
      jumpToLesson(currentStepIndex - 1);
    }
  };

  // Handler when user selects a different BCA unit from the modal
  const handleSelectUnit = (subject: BcaSubject, block: BcaBlock, unit: BcaUnit) => {
    setSelectedSubject(subject);
    setSelectedBlock(block);
    setSelectedUnit(unit);

    // Resolve real PDF URL from catalog
    const resolvedUrl = resolveBcaPdfUrl(subject.code, block.name, unit.fileName);
    setPdfUrl(resolvedUrl);

    // Load matching curriculum and reset to lesson 0
    const newCurriculum = getCurriculumForUnit(subject.code, block.name, unit.fileName, unit.displayName);
    setIsCourseModalOpen(false);
    jumpToLesson(0, newCurriculum);
  };

  // Check Fill in the blank
  const handleCheckFillBlank = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUser = userFillInput.trim().toLowerCase();
    const cleanCorrect = String(currentLesson.checkpoint.correctAnswer).trim().toLowerCase();

    if (cleanUser === cleanCorrect) {
      setCheckpointStatus("correct");
    } else {
      setCheckpointStatus("incorrect");
    }
  };

  // Check MCQ
  const handleSelectMcq = (origIdx: number) => {
    setUserSelectedMcq(origIdx);
    if (origIdx === currentLesson.checkpoint.correctAnswer) {
      setCheckpointStatus("correct");
    } else {
      setCheckpointStatus("incorrect");
    }
  };

  // Check Guided Answer with word count (30, 50, 120, 150, 300 words)
  const handleCheckGuidedAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    const words = userGuidedInput.trim().split(/\s+/).filter(Boolean).length;
    const minWords = Math.floor((currentLesson.checkpoint.targetWordCount || 30) * 0.7);

    // Check required keyphrases if specified
    const keyPhrases = currentLesson.checkpoint.keyPhrasesToInclude || [];
    const lowerText = userGuidedInput.toLowerCase();
    const hasKeyPhrases = keyPhrases.length === 0 || keyPhrases.some((phrase) => lowerText.includes(phrase.toLowerCase()));

    if (words >= minWords && hasKeyPhrases) {
      setCheckpointStatus("correct");
    } else {
      setCheckpointStatus("incorrect");
    }
  };

  // Student asks doubt (wired to /api/ai/doubt running local Ollama llama3.2:1b)
  const handleAskDoubt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!doubtText.trim() || isDoubtLoading) return;

    setIsDoubtLoading(true);
    setDoubtReply(null);

    try {
      const res = await fetch("/api/ai/doubt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          doubt: doubtText.trim(),
          topic: currentLesson.title,
          subject: selectedSubject.name || selectedSubject.code,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setDoubtReply(data.reply);
      } else {
        setDoubtReply(
          `Aapke doubt "${doubtText}" ka solution:\n• Iss step (${currentLesson.title}) me concept directly PDF ke Page ${currentLesson.pdfPage} par explained hai.\n• Rule: ${currentLesson.keyExamTakeaways[0]}.\n• Formula: ${currentLesson.mathFormula || "See theorem proof"}.`
        );
      }
    } catch {
      setDoubtReply(
        `Aapke doubt "${doubtText}" ka solution:\n• Iss step (${currentLesson.title}) me concept directly PDF ke Page ${currentLesson.pdfPage} par explained hai.\n• Rule: ${currentLesson.keyExamTakeaways[0]}.\n• Formula: ${currentLesson.mathFormula || "See theorem proof"}.`
      );
    } finally {
      setIsDoubtLoading(false);
    }
  };

  const copyToClipboard = () => {
    const text = `${currentLesson.title}\n\n${currentLesson.explanation}\n\nKey Takeaways:\n${currentLesson.keyExamTakeaways.join("\n")}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // ── Google Lens Snip Handlers ──
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!isLensActive || !pdfContainerRef.current) return;
    const rect = pdfContainerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setIsSnipping(true);
    setSnipStart({ x, y });
    setSnipCurrent({ x, y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isSnipping || !pdfContainerRef.current) return;
    const rect = pdfContainerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const y = Math.max(0, Math.min(e.clientY - rect.top, rect.height));
    setSnipCurrent({ x, y });
  };

  const handleMouseUp = () => {
    if (!isSnipping || !snipStart || !snipCurrent) {
      setIsSnipping(false);
      return;
    }
    const width = Math.abs(snipCurrent.x - snipStart.x);
    const height = Math.abs(snipCurrent.y - snipStart.y);

    if (width > 20 && height > 20) {
      if (width > 15 && height > 15) {
        setIsTutorModeActive(true);
        // Automatically ask AI doubt for the highlighted question/area
        const autoPrompt = `Explain step-by-step the question/formula highlighted on Page ${currentPage} of ${selectedSubject.code} (${currentLesson.title}).`;
        setDoubtText(autoPrompt);
        // Trigger instant doubt solve with Ollama
        setIsDoubtLoading(true);
        setDoubtReply(null);
        fetch("/api/ai/doubt", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            doubt: autoPrompt,
            topic: currentLesson.title,
            subject: selectedSubject.name || selectedSubject.code,
          }),
        })
          .then((res) => res.json())
          .then((data) => setDoubtReply(data.reply))
          .catch(() => {
            setDoubtReply(
              `⚡ NS Lens Solution (Page ${currentPage}):\n\n• Concept: ${currentLesson.conceptHeading}\n• Core Theorem / Formula: ${currentLesson.mathFormula || "See question proof"}\n• Step-by-Step Breakdown: ${currentLesson.explanation.slice(0, 300)}...`
            );
          })
          .finally(() => setIsDoubtLoading(false));

        // Scroll to Doubt / AI Analysis section
        if (tutorScrollRef.current) {
          tutorScrollRef.current.scrollTo({ top: 400, behavior: "smooth" });
        }
      }
      setIsSnipping(false);
      setSnipStart(null);
      setSnipCurrent(null);
      setIsLensActive(false);
    };

    const snipBox =
      snipStart && snipCurrent
        ? {
          left: Math.min(snipStart.x, snipCurrent.x),
          top: Math.min(snipStart.y, snipCurrent.y),
          width: Math.abs(snipCurrent.x - snipStart.x),
          height: Math.abs(snipCurrent.y - snipStart.y),
        }
        : null;

    return (
      <div className="min-h-screen bg-[#1f2023] text-[#e8eaed] flex flex-col font-sans selection:bg-[#4d5156] selection:text-white">
        {/* ── Top Header ── */}
        <header className="h-14 bg-[#202124] border-b border-[#3c4043] px-4 sm:px-6 flex items-center justify-between gap-4 shrink-0 z-30">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="p-1.5 rounded-lg bg-[#303134] hover:bg-[#3c4043] text-[#bdc1c6] hover:text-white text-xs font-mono flex items-center gap-1 transition-all"
            >
              <ArrowLeft size={14} />
              <span>Home</span>
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl overflow-hidden flex items-center justify-center shadow-md border border-[#3c4043] bg-[#0c1328] shrink-0">
                <Image
                  src="/nextsem-logo-mark.svg"
                  alt="NextSem Logo"
                  width={32}
                  height={32}
                  className="w-full h-full object-contain p-0.5"
                  priority
                />
              </div>
              <div>
                <h1 className="text-sm font-bold text-white flex items-center gap-2">
                  <span>NextSem AI Auto-Navigating Tutor</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#174ea6]/40 text-[#8ab4f8] border border-[#1a73e8]/50 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8ab4f8] animate-pulse"></span>
                    {selectedSubject.code} • {selectedUnit.displayName || selectedUnit.fileName}
                  </span>
                </h1>
              </div>
            </div>
          </div>

          {/* Action Controls */}
          <div className="flex items-center gap-2">
            {/* Hide/Show PDF Viewer Toggle */}
            <button
              onClick={() => setIsPdfHidden(!isPdfHidden)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-sans font-medium transition-all cursor-pointer shadow-sm ${isPdfHidden
                ? "bg-[#8ab4f8] text-[#202124] font-bold border-[#8ab4f8]"
                : "bg-[#303134] hover:bg-[#3c4043] border-[#5f6368] text-[#bdc1c6]"
                }`}
              title={isPdfHidden ? "Show Left PDF Viewer" : "Hide Left PDF Viewer for Full Width Tutor"}
            >
              <SplitSquareVertical size={13} />
              <span>{isPdfHidden ? "Show PDF" : "Hide PDF"}</span>
            </button>

            {/* Change Course Modal Button */}
            <button
              onClick={() => setIsCourseModalOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#303134] hover:bg-[#3c4043] border border-[#8ab4f8]/50 text-white text-xs font-sans font-medium transition-all cursor-pointer shadow-sm"
            >
              <GraduationCap size={14} className="text-[#8ab4f8]" />
              <span>Change Subject / Sem</span>
              <ChevronDown size={13} className="text-[#9aa0a6]" />
            </button>
          </div>
        </header>

        {/* ── Split Work Area ── */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
          {/* ── LEFT PANE: Auto-Navigating PDF Viewer ── */}
          {!isPdfHidden && (
            <div
              style={{ width: `${splitRatio}%` }}
              className="h-[calc(100vh-3.5rem)] flex flex-col border-r border-[#3c4043] bg-[#202124] relative"
            >
              {/* PDF Top Bar */}
              <div className="p-2.5 px-4 bg-[#282a2d] border-b border-[#3c4043] flex items-center justify-between text-xs font-sans">
                <div className="flex items-center gap-2 truncate">
                  <FileText size={14} className="text-[#8ab4f8] shrink-0" />
                  <span className="text-[#bdc1c6] truncate">
                    <strong className="text-white">{selectedUnit.displayName || selectedUnit.fileName}</strong> (Auto-Navigated to Page {currentPage})
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsLensActive(!isLensActive)}
                    className={`px-3 py-1 rounded-full text-xs font-bold font-sans flex items-center gap-1.5 transition-all cursor-pointer shadow-sm ${isLensActive
                      ? "bg-[#8ab4f8] text-[#202124] font-bold border border-white animate-pulse"
                      : "bg-[#303134] hover:bg-[#3c4043] text-[#8ab4f8] border border-[#5f6368]"
                      }`}
                    title="Crop any question or diagram to ask NextSem AI"
                  >
                    <div className="w-3.5 h-3.5 rounded-sm overflow-hidden flex items-center justify-center bg-[#0c1328] shrink-0 border border-[#2563eb]/50">
                      <Image
                        src="/nextsem-logo-mark.svg"
                        alt="NS Logo"
                        width={14}
                        height={14}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span>{isLensActive ? "Click & Drag on PDF..." : "⚡ NS Lens Snip"}</span>
                  </button>

                  <a
                    href={pdfUrl}
                    download
                    className="px-2.5 py-1 rounded-full bg-[#303134] hover:bg-[#3c4043] border border-[#5f6368] text-[#bdc1c6] text-[11px]"
                  >
                    Download
                  </a>
                </div>
              </div>

              {/* Clean Dropdown-based Topic Selector */}
              <div className="p-2.5 px-4 bg-[#202124] border-b border-[#3c4043] text-xs font-sans flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-[#8ab4f8] font-medium shrink-0 flex items-center gap-1 bg-[#174ea6]/20 px-2.5 py-1 rounded-full border border-[#1a73e8]/30">
                    <BookMarked size={12} />
                    Lesson {currentStepIndex + 1}/{activeCurriculum.length}:
                  </span>
                </div>

                {/* Clean Topic Dropdown Select */}
                <div className="flex-1 max-w-sm">
                  <select
                    value={currentStepIndex}
                    onChange={(e) => jumpToLesson(Number(e.target.value))}
                    className="w-full py-1.5 px-3 rounded-full bg-[#303134] border border-[#5f6368] text-white text-xs font-medium outline-none cursor-pointer hover:border-[#8ab4f8] transition-colors"
                  >
                    {activeCurriculum.map((lesson, idx) => (
                      <option key={lesson.id} value={idx} className="bg-[#202124] text-white py-1">
                        {lesson.title} (PDF Page {lesson.pdfPage})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Quick Prev / Next Buttons */}
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={handlePrevTopic}
                    disabled={currentStepIndex === 0}
                    className="p-1.5 rounded-full bg-[#303134] hover:bg-[#3c4043] disabled:opacity-30 text-[#bdc1c6] transition-all"
                    title="Previous Step"
                  >
                    <ChevronLeft size={14} />
                  </button>
                  <button
                    onClick={handleNextTopic}
                    disabled={currentStepIndex === activeCurriculum.length - 1}
                    className="p-1.5 rounded-full bg-[#303134] hover:bg-[#3c4043] disabled:opacity-30 text-[#bdc1c6] transition-all"
                    title="Next Step"
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>

              {/* Native PDF Iframe pointing to exact synchronized page */}
              <div
                ref={pdfContainerRef}
                className="flex-1 w-full bg-[#181a27] relative select-none"
              >
                <iframe
                  key={`pdf-page-${currentPage}`}
                  src={`${pdfUrl}#page=${currentPage}&toolbar=1&navpanes=0&pagemode=none`}
                  className="w-full h-full border-0 bg-white"
                  title="NextSem BCA PDF Viewer"
                />

                {isLensActive && (
                  <div
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    className="absolute inset-0 z-50 bg-black/25 cursor-crosshair"
                  >
                    {!isSnipping && (
                      <div className="absolute top-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-[#202124]/95 border border-[#8ab4f8] text-[#8ab4f8] text-xs font-sans font-bold flex items-center gap-2 shadow-2xl backdrop-blur-md pointer-events-none animate-bounce">
                        <Crop size={14} className="text-[#8ab4f8] animate-spin" />
                        <span>Mouse se kisi bhi question ya formula par rectangular box banayein</span>
                      </div>
                    )}

                    {snipBox && (
                      <div
                        style={{
                          left: `${snipBox.left}px`,
                          top: `${snipBox.top}px`,
                          width: `${snipBox.width}px`,
                          height: `${snipBox.height}px`,
                        }}
                        className="absolute border-2 border-[#8ab4f8] bg-[#8ab4f8]/20 shadow-[0_0_25px_rgba(138,180,248,0.5)] pointer-events-none rounded"
                      >
                        <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 border-white"></div>
                        <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t-2 border-r-2 border-white"></div>
                        <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b-2 border-l-2 border-white"></div>
                        <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-2 border-r-2 border-white"></div>
                        <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#202124] text-[10px] font-sans text-[#8ab4f8] border border-[#8ab4f8] font-bold whitespace-nowrap shadow-lg flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#81c995] animate-pulse"></span>
                          NS Lens Scan: Release to start Tutor step
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── RIGHT PANE: NEXTSEM AI INTERACTIVE TUTOR ENGINE (Auto-Progressing) ── */}
          <div
            ref={tutorScrollRef}
            style={{ width: isPdfHidden ? "100%" : `${100 - splitRatio}%` }}
            className="h-[calc(100vh-3.5rem)] flex flex-col bg-[#202124] overflow-y-auto text-[#e8eaed]"
          >
            {/* Header Bar */}
            <div className="p-3 px-6 border-b border-[#3c4043] flex items-center justify-between shrink-0 bg-[#202124]">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-md overflow-hidden flex items-center justify-center bg-[#0c1328] border border-[#2563eb]/60 shrink-0 shadow-sm">
                  <Image
                    src="/nextsem-logo-mark.svg"
                    alt="NextSem"
                    width={20}
                    height={20}
                    className="w-full h-full object-contain p-0.5"
                  />
                </div>
                <span className="text-xs font-bold text-white tracking-wide uppercase">
                  NextSem AI Tutor
                </span>
                {isTutorModeActive && (
                  <>
                    <span className="text-xs text-[#5f6368]">•</span>
                    <span className="text-xs font-mono text-[#8ab4f8] bg-[#174ea6]/20 px-2 py-0.5 rounded-full border border-[#1a73e8]/30">
                      Step {currentStepIndex + 1} of {activeCurriculum.length}
                    </span>
                  </>
                )}
              </div>

              {/* Header Right Actions: Font Size Selector + Copy */}
              <div className="flex items-center gap-2">
                {/* Font Size Increase / Decrease Controls */}
                <div className="flex items-center bg-[#303134] rounded-full p-0.5 border border-[#5f6368] text-[11px] font-mono">
                  <button
                    onClick={() => {
                      if (fontSizeLevel === "xl") setFontSizeLevel("lg");
                      else if (fontSizeLevel === "lg") setFontSizeLevel("base");
                      else if (fontSizeLevel === "base") setFontSizeLevel("sm");
                    }}
                    className="px-2 py-0.5 rounded-full hover:bg-[#3c4043] text-[#bdc1c6] hover:text-white transition-all"
                    title="Decrease Text Size"
                  >
                    A-
                  </button>
                  <span className="px-1 text-[10px] text-[#8ab4f8] uppercase font-bold">{fontSizeLevel}</span>
                  <button
                    onClick={() => {
                      if (fontSizeLevel === "sm") setFontSizeLevel("base");
                      else if (fontSizeLevel === "base") setFontSizeLevel("lg");
                      else if (fontSizeLevel === "lg") setFontSizeLevel("xl");
                    }}
                    className="px-2 py-0.5 rounded-full hover:bg-[#3c4043] text-[#bdc1c6] hover:text-white transition-all"
                    title="Increase Text Size"
                  >
                    A+
                  </button>
                </div>

                {isTutorModeActive && (
                  <button
                    onClick={copyToClipboard}
                    className="p-1.5 rounded-full bg-[#303134] hover:bg-[#3c4043] text-[#bdc1c6] hover:text-white transition-all"
                    title="Copy Topic Notes"
                  >
                    {copied ? <Check size={14} className="text-[#81c995]" /> : <Copy size={14} />}
                  </button>
                )}
              </div>
            </div>

            {/* Main Body */}
            <div className="flex-1 p-6 sm:p-8 space-y-6 max-w-3xl">
              {!isTutorModeActive ? (
                /* ── WELCOME SCREEN (Student Enters NextSem Guided Tutor) ── */
                <div className="py-16 text-center space-y-6 max-w-lg mx-auto">
                  <div className="w-20 h-20 rounded-3xl overflow-hidden flex items-center justify-center mx-auto shadow-2xl border border-[#3c4043] bg-[#0c1328] p-2 hover:scale-105 transition-transform">
                    <Image
                      src="/nextsem-logo-mark.svg"
                      alt="NextSem.online Logo"
                      width={72}
                      height={72}
                      className="w-full h-full object-contain"
                      priority
                    />
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-2xl font-bold text-white tracking-tight">
                      NextSem AI Tutor
                    </h2>
                    <p className="text-sm text-[#bdc1c6] leading-relaxed">
                      Aapko kuch type ya search nahi karna hai. AI khud ba khud <strong>{selectedSubject.code}: {selectedUnit.displayName || selectedUnit.fileName}</strong> ke
                      ek-ek concept ko samjhayega, aur jaise aap checkpoint pass karenge, <strong>PDF automatic agle page par navigate hoti jayegi</strong>!
                    </p>
                  </div>

                  {/* Big Start Button */}
                  <div className="pt-4">
                    <button
                      onClick={() => jumpToLesson(0)}
                      className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-[#8ab4f8] to-[#a8c7fa] hover:from-[#a8c7fa] hover:to-[#8ab4f8] text-[#202124] text-sm font-bold font-sans transition-all cursor-pointer shadow-xl shadow-blue-500/10"
                    >
                      <Play size={16} fill="currentColor" />
                      <span>Start Guided Tutor: {activeCurriculum[0]?.title || "Lesson 1"}</span>
                    </button>
                  </div>

                  {/* Features preview */}
                  <div className="grid grid-cols-3 gap-2 pt-6 border-t border-[#3c4043] text-center text-xs text-[#9aa0a6]">
                    <div>
                      <span className="block font-bold text-white">🔄 Auto-Navigating</span>
                      PDF page syncs with topic
                    </div>
                    <div>
                      <span className="block font-bold text-white">✏️ Real Calculations</span>
                      KaTeX matrix formulas
                    </div>
                    <div>
                      <span className="block font-bold text-white">🎯 Checkpoint Loop</span>
                      Answer to advance
                    </div>
                  </div>
                </div>
              ) : (
                /* ── ACTIVE NEXTSEM AI TUTOR INTERFACE ── */
                <div className="space-y-6">
                  {/* Topic Header & Progress Track */}
                  <div className="space-y-3 pb-4 border-b border-[#3c4043]">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-[#8ab4f8] uppercase tracking-wider">
                        Section {currentLesson.sectionCode} • Lesson {currentStepIndex + 1}
                      </span>
                      <span className="text-xs font-mono text-[#81c995] bg-[#137333]/20 px-2.5 py-0.5 rounded-full border border-[#81c995]/30">
                        📄 Synced with PDF Page {currentLesson.pdfPage}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-white tracking-tight">
                      {currentLesson.title}
                    </h2>

                    {/* Progress Line */}
                    <div className="w-full h-1.5 rounded-full bg-[#303134] overflow-hidden">
                      <div
                        style={{ width: `${((currentStepIndex + 1) / activeCurriculum.length) * 100}%` }}
                        className="h-full bg-gradient-to-r from-blue-500 to-[#8ab4f8] transition-all duration-500"
                      />
                    </div>
                  </div>

                  {/* Concept Explanation Heading */}
                  <div className="space-y-3">
                    <h3 className={`font-bold text-white ${fontSizeLevel === "sm" ? "text-sm" : fontSizeLevel === "lg" ? "text-lg" : fontSizeLevel === "xl" ? "text-xl" : "text-base"
                      }`}>
                      {currentLesson.conceptHeading}
                    </h3>

                    <div className={`leading-relaxed text-[#bdc1c6] font-sans whitespace-pre-wrap ${fontSizeLevel === "sm" ? "text-xs" : fontSizeLevel === "lg" ? "text-base" : fontSizeLevel === "xl" ? "text-lg" : "text-[15px]"
                      }`}>
                      <MathRenderer text={currentLesson.explanation} />
                    </div>

                    {/* Math Formula Card if present */}
                    {currentLesson.mathFormula && (
                      <MathRenderer text={`$$${currentLesson.mathFormula}$$`} />
                    )}

                    {/* Book Solved Example if present */}
                    {currentLesson.bookExample && (
                      <div className="p-4 rounded-2xl bg-[#18191c] border border-[#3c4043] space-y-1.5 text-xs text-[#bdc1c6] font-sans">
                        <span className="text-xs font-bold text-[#8ab4f8] uppercase tracking-wider block">
                          📖 Official IGNOU Book Solved Example:
                        </span>
                        <MathRenderer text={currentLesson.bookExample} />
                      </div>
                    )}
                  </div>

                  {/* Key Takeaways */}
                  <div className="pt-4 border-t border-[#3c4043] space-y-2">
                    <h4 className="text-xs font-mono font-bold text-[#8ab4f8] uppercase tracking-wider">
                      Key Exam Takeaways:
                    </h4>
                    <ul className="list-disc pl-5 text-sm text-[#bdc1c6] space-y-1.5">
                      {currentLesson.keyExamTakeaways.map((kt, kIdx) => (
                        <li key={kIdx}>
                          <MathRenderer text={kt} />
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* ── INTERACTIVE MID-LESSON CHECKPOINT (NextSem AI Tutor Style) ── */}
                  <div className="p-6 rounded-3xl bg-[#282a2d] border border-[#3c4043] space-y-4 shadow-xl">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold font-mono text-[#81c995] uppercase tracking-wider flex items-center gap-1.5">
                        <HelpCircle size={14} />
                        Checkpoint: Answer to proceed
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#303134] text-[#9aa0a6] font-mono">
                        {currentLesson.checkpoint.type.toUpperCase()}
                      </span>
                    </div>

                    {/* Question Prompt */}
                    <div className="text-sm font-semibold text-white">
                      <MathRenderer text={currentLesson.checkpoint.question} />
                    </div>

                    {/* MCQ Option Selection (Randomized / Shuffled) */}
                    {currentLesson.checkpoint.type === "mcq" && (
                      <div className="space-y-2 pt-1">
                        {(randomizedOptions.length > 0
                          ? randomizedOptions
                          : (currentLesson.checkpoint.options || []).map((text, origIndex) => ({ text, origIndex }))
                        ).map(({ text: opt, origIndex }) => {
                          let optStyle =
                            "bg-[#202124] hover:bg-[#303134] text-[#bdc1c6] border-[#3c4043]";

                          if (userSelectedMcq !== null) {
                            if (origIndex === currentLesson.checkpoint.correctAnswer) {
                              optStyle = "bg-[#137333]/30 border-[#81c995] text-[#81c995] font-bold";
                            } else if (userSelectedMcq === origIndex) {
                              optStyle = "bg-[#c5221f]/30 border-[#f28b82] text-[#f28b82]";
                            }
                          }

                          return (
                            <button
                              key={origIndex}
                              onClick={() => handleSelectMcq(origIndex)}
                              className={`w-full text-left p-3 px-4 rounded-xl border text-xs font-sans flex items-center justify-between transition-all cursor-pointer ${optStyle}`}
                            >
                              <span>
                                <MathRenderer text={opt} />
                              </span>
                              {userSelectedMcq !== null && origIndex === currentLesson.checkpoint.correctAnswer && (
                                <Check size={14} className="text-[#81c995] shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Fill in the Blank Input */}
                    {currentLesson.checkpoint.type === "fill-blank" && (
                      <form onSubmit={handleCheckFillBlank} className="flex items-center gap-2 pt-1">
                        <input
                          type="text"
                          value={userFillInput}
                          onChange={(e) => setUserFillInput(e.target.value)}
                          placeholder={currentLesson.checkpoint.hint || "Type final numerical or conceptual answer..."}
                          className="flex-1 py-2.5 px-4 rounded-xl bg-[#202124] border border-[#3c4043] focus:border-[#8ab4f8] text-white text-xs font-mono outline-none"
                        />
                        <button
                          type="submit"
                          className="px-5 py-2.5 rounded-xl bg-[#8ab4f8] hover:bg-[#a8c7fa] text-[#202124] text-xs font-bold transition-all cursor-pointer shadow-sm"
                        >
                          Check Answer
                        </button>
                      </form>
                    )}

                    {/* Guided Writing / Answer Completion (30, 50, 120, 150, 300 words) */}
                    {currentLesson.checkpoint.type === "guided-answer" && (
                      <form onSubmit={handleCheckGuidedAnswer} className="space-y-3 pt-1">
                        <div className="flex items-center justify-between text-[11px] font-mono text-[#8ab4f8]">
                          <span>✍️ Complete the answer below:</span>
                          <span>
                            Target: {currentLesson.checkpoint.targetWordCount || 50} words • Current:{" "}
                            <strong className="text-white">
                              {userGuidedInput.trim().split(/\s+/).filter(Boolean).length}
                            </strong>{" "}
                            words
                          </span>
                        </div>
                        <textarea
                          rows={4}
                          value={userGuidedInput}
                          onChange={(e) => setUserGuidedInput(e.target.value)}
                          placeholder="Thoda answer pehle se likha hai, baki aap complete karein..."
                          className="w-full p-3.5 rounded-xl bg-[#202124] border border-[#3c4043] focus:border-[#8ab4f8] text-white text-xs leading-relaxed outline-none resize-none font-sans"
                        />
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-[10px] text-[#9aa0a6] italic">
                            {currentLesson.checkpoint.hint || "Complete all missing parts and key points to proceed."}
                          </span>
                          <button
                            type="submit"
                            className="px-5 py-2 rounded-xl bg-[#8ab4f8] hover:bg-[#a8c7fa] text-[#202124] text-xs font-bold transition-all cursor-pointer shadow-sm shrink-0"
                          >
                            Submit Response
                          </button>
                        </div>
                      </form>
                    )}

                    {/* Checkpoint Status Feedback */}
                    {checkpointStatus === "correct" && (
                      <div className="p-3 rounded-xl bg-[#137333]/20 border border-[#81c995]/40 text-[#81c995] text-xs flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 size={16} />
                          <span><strong>Bilkul Sahi!</strong> {currentLesson.checkpoint.explanation}</span>
                        </div>
                      </div>
                    )}

                    {checkpointStatus === "incorrect" && (
                      <div className="p-3 rounded-xl bg-[#c5221f]/20 border border-[#f28b82]/40 text-[#f28b82] text-xs flex items-center gap-2">
                        <X size={16} />
                        <span>Galat jawab. Hint: {currentLesson.checkpoint.hint || "Formula check karein."}</span>
                      </div>
                    )}

                    {/* Ask Custom Doubt in Mid-Lesson */}
                    <div className="pt-3 border-t border-[#3c4043]/60 space-y-2">
                      <span className="text-xs text-[#9aa0a6] flex items-center justify-between font-medium">
                        <span className="flex items-center gap-1.5">
                          <MessageCircleQuestion size={13} className="text-[#8ab4f8]" />
                          Koi doubt hai is step me? NextSem AI se poohein:
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#137333]/20 text-[#81c995] border border-[#81c995]/30">
                          ⚡ Local Ollama Active
                        </span>
                      </span>
                      <form onSubmit={handleAskDoubt} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={doubtText}
                          onChange={(e) => setDoubtText(e.target.value)}
                          placeholder="Type your doubt here (e.g. explain in simple words)..."
                          className="flex-1 py-2 px-3 rounded-lg bg-[#202124] border border-[#3c4043] text-xs text-[#bdc1c6] outline-none focus:border-[#8ab4f8]"
                        />
                        <button
                          type="submit"
                          disabled={isDoubtLoading}
                          className="px-4 py-2 rounded-lg bg-[#303134] hover:bg-[#3c4043] text-[#8ab4f8] text-xs font-bold disabled:opacity-50 flex items-center gap-1.5"
                        >
                          {isDoubtLoading ? (
                            <>
                              <RefreshCw size={12} className="animate-spin text-[#8ab4f8]" />
                              <span>Thinking...</span>
                            </>
                          ) : (
                            <span>Ask AI</span>
                          )}
                        </button>
                      </form>

                      {doubtReply && (
                        <div className="p-3.5 rounded-2xl bg-[#174ea6]/20 border border-[#1a73e8]/40 text-xs text-[#bdc1c6] whitespace-pre-wrap leading-relaxed">
                          <strong className="text-white block mb-1">🤖 NextSem AI Solution:</strong>
                          <MathRenderer text={doubtReply} />
                        </div>
                      )}
                    </div>

                    {/* Next Step Progression Action Bar */}
                    <div className="pt-3 border-t border-[#3c4043] flex items-center justify-between">
                      <button
                        onClick={handlePrevTopic}
                        disabled={currentStepIndex === 0}
                        className="px-4 py-2 rounded-full bg-[#303134] hover:bg-[#3c4043] disabled:opacity-30 text-xs font-medium text-[#bdc1c6] transition-all cursor-pointer"
                      >
                        ← Previous Lesson
                      </button>

                      <button
                        onClick={handleNextTopic}
                        disabled={currentStepIndex === activeCurriculum.length - 1}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#8ab4f8] hover:bg-[#a8c7fa] text-[#202124] text-xs font-bold font-sans transition-all cursor-pointer shadow-md disabled:opacity-40"
                      >
                        <span>Proceed to Next Lesson (Auto-Turns PDF)</span>
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── BCA SEMESTER & SUBJECT SELECTOR MODAL ── */}
        {isCourseModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#202124] border border-[#3c4043] w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
              <div className="p-4 px-6 border-b border-[#3c4043] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <GraduationCap className="text-[#8ab4f8]" size={20} />
                  <h3 className="text-base font-bold text-white">
                    Select IGNOU BCA Semester, Subject &amp; Unit
                  </h3>
                </div>
                <button
                  onClick={() => setIsCourseModalOpen(false)}
                  className="p-1 rounded-full hover:bg-[#303134] text-[#9aa0a6] hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* Modal Mode Selector: Textbooks vs Previous Year Papers */}
                <div className="flex items-center gap-2 p-1 bg-[#18191c] rounded-2xl border border-[#3c4043] max-w-md">
                  <button
                    onClick={() => setModalActiveTab("textbooks")}
                    className={`flex-1 py-2 px-4 rounded-xl text-xs font-bold font-sans transition-all cursor-pointer flex items-center justify-center gap-2 ${modalActiveTab === "textbooks"
                        ? "bg-[#8ab4f8] text-[#202124] shadow-md"
                        : "text-[#bdc1c6] hover:text-white"
                      }`}
                  >
                    <BookOpen size={14} />
                    <span>Syllabus Textbooks</span>
                  </button>
                  <button
                    onClick={() => setModalActiveTab("pyps")}
                    className={`flex-1 py-2 px-4 rounded-xl text-xs font-bold font-sans transition-all cursor-pointer flex items-center justify-center gap-2 ${modalActiveTab === "pyps"
                        ? "bg-[#81c995] text-[#202124] shadow-md font-bold"
                        : "text-[#bdc1c6] hover:text-white"
                      }`}
                  >
                    <FileText size={14} />
                    <span>PYP Question Papers</span>
                  </button>
                </div>

                {modalActiveTab === "pyps" ? (
                  /* ── PREVIOUS YEAR PAPERS TAB (June 2026 & Dec 2025) ── */
                  <div className="space-y-6">
                    {/* Session Switcher */}
                    <div className="flex items-center gap-2">
                      {bcaPypCatalog.map((session) => (
                        <button
                          key={session.sessionKey}
                          onClick={() => setSelectedPypSession(session.sessionKey)}
                          className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${selectedPypSession === session.sessionKey
                              ? "bg-[#81c995] text-[#202124] font-bold shadow-md"
                              : "bg-[#303134] text-[#bdc1c6] hover:text-white"
                            }`}
                        >
                          BCA_NEW: {session.session}
                        </button>
                      ))}
                    </div>

                    {/* Papers in selected session */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-mono text-[#81c995] uppercase tracking-wider">
                        Semester 1 Question Papers ({selectedPypSession.toUpperCase()}):
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {bcaPypCatalog
                          .find((s) => s.sessionKey === selectedPypSession)
                          ?.papers.map((paper, pIdx) => (
                            <div
                              key={pIdx}
                              onClick={() => {
                                const pypSubject: BcaSubject = {
                                  code: paper.courseCode,
                                  name: `${paper.courseName} (${selectedPypSession.toUpperCase()} Exam)`,
                                  isLab: false,
                                  path: paper.path,
                                  blocks: [],
                                };
                                const pypBlock: BcaBlock = {
                                  name: `${selectedPypSession.toUpperCase()} Term-End Examination`,
                                  path: paper.path,
                                  units: [],
                                };
                                const pypUnit: BcaUnit = {
                                  fileName: paper.fileName,
                                  displayName: `${paper.courseCode} ${selectedPypSession.toUpperCase()}`,
                                  isInteractive: true,
                                };

                                setSelectedSubject(pypSubject);
                                setSelectedBlock(pypBlock);
                                setSelectedUnit(pypUnit);
                                setPdfUrl(paper.path);

                                const pypCurriculum = getCurriculumForUnit(
                                  paper.courseCode,
                                  pypBlock.name,
                                  paper.fileName,
                                  pypUnit.displayName
                                );
                                setIsCourseModalOpen(false);
                                jumpToLesson(0, pypCurriculum);
                              }}
                              className="p-4 rounded-2xl bg-[#282a2d] hover:bg-[#303134] border border-[#3c4043] hover:border-[#81c995] transition-all cursor-pointer space-y-2 group"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-mono font-bold text-[#81c995] bg-[#137333]/20 px-2 py-0.5 rounded-full border border-[#81c995]/30">
                                  {paper.courseCode}
                                </span>
                                <span className="text-[10px] text-[#9aa0a6] font-mono">
                                  {paper.maxMarks} Marks • {paper.timeHours} Hours
                                </span>
                              </div>
                              <p className="text-sm font-semibold text-white group-hover:text-[#81c995] transition-colors">
                                {paper.courseName}
                              </p>
                              <div className="pt-1 flex items-center justify-between text-[11px] text-[#8ab4f8]">
                                <span className="flex items-center gap-1 font-mono">
                                  <Sparkles size={11} className="text-yellow-400" />
                                  Model Solutions Ready
                                </span>
                                <span className="group-hover:translate-x-1 transition-transform">Solve with AI →</span>
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* ── STANDARD TEXTBOOKS TAB ── */
                  <>
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#3c4043]">
                      {bcaSemesters.map((sem) => (
                        <button
                          key={sem.id}
                          onClick={() => {
                            setSelectedSemester(sem.id);
                            setSelectedSubject(sem.subjects[0]);
                            setSelectedBlock(sem.subjects[0]?.blocks[0]);
                            setSelectedUnit(sem.subjects[0]?.blocks[0]?.units[0]);
                          }}
                          className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${selectedSemester === sem.id
                            ? "bg-[#8ab4f8] text-[#202124] shadow-md"
                            : "bg-[#303134] text-[#bdc1c6] hover:text-white"
                            }`}
                        >
                          {sem.name}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-xs font-mono text-[#8ab4f8] uppercase tracking-wider">
                        Available Subjects in Semester {selectedSemester}:
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {bcaSemesters
                          .find((s) => s.id === selectedSemester)
                          ?.subjects.map((sub) => (
                            <div
                              key={sub.code}
                              onClick={() => {
                                setSelectedSubject(sub);
                                setSelectedBlock(sub.blocks[0]);
                                setSelectedUnit(sub.blocks[0]?.units[0]);
                              }}
                              className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${selectedSubject.code === sub.code
                                ? "bg-[#174ea6]/30 border-[#8ab4f8] text-white shadow-md"
                                : "bg-[#303134] border-[#3c4043] text-[#bdc1c6] hover:border-[#5f6368]"
                                }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-mono font-bold text-[#8ab4f8]">
                                  {sub.code}
                                </span>
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#202124] text-[#9aa0a6]">
                                  {sub.blocks.length} Blocks
                                </span>
                              </div>
                              <p className="text-sm font-semibold text-white mt-1">
                                {sub.name}
                              </p>
                            </div>
                          ))}
                      </div>
                    </div>

                    {selectedSubject && (
                      <div className="space-y-3 pt-3 border-t border-[#3c4043]">
                        <h4 className="text-xs font-mono text-[#81c995] uppercase tracking-wider">
                          Units in {selectedSubject.code}:
                        </h4>

                        <div className="space-y-3">
                          {selectedSubject.blocks.map((block, bIdx) => (
                            <div
                              key={bIdx}
                              className="p-3.5 rounded-2xl bg-[#282a2d] border border-[#3c4043] space-y-2"
                            >
                              <span className="text-xs font-bold text-white flex items-center gap-1.5">
                                <FolderOpen size={13} className="text-[#8ab4f8]" />
                                {block.name}
                              </span>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                                {block.units.map((unit, uIdx) => (
                                  <button
                                    key={uIdx}
                                    onClick={() => handleSelectUnit(selectedSubject, block, unit)}
                                    className="text-left p-2.5 px-3 rounded-xl bg-[#202124] hover:bg-[#303134] border border-[#3c4043] hover:border-[#8ab4f8] text-xs transition-all cursor-pointer flex items-center justify-between group"
                                  >
                                    <span className="text-[#bdc1c6] group-hover:text-white truncate">
                                      {unit.displayName}
                                    </span>
                                    <ChevronRight size={13} className="text-[#5f6368] group-hover:text-[#8ab4f8] shrink-0 ml-2" />
                                  </button>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
}
