"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, Flame, Sparkles, BookOpen, Clock,
  FileText, CheckCircle2, ChevronDown, ChevronRight,
  Layers, ExternalLink, BookmarkCheck, Zap, ArrowRight,
  Calculator, Cpu, Target, HelpCircle
} from "lucide-react";
import BcaHeaderNav from "@/components/bca/BcaHeaderNav";
import Footer from "@/components/Footer";
import A5PrintToolbar from "@/components/A5PrintToolbar";

interface UnitItem {
  unitNo: string;
  title: string;
  path: string;
  status?: "ready" | "in_progress" | "available";
  noteUrl?: string;
  importantTopics?: string[];
}

interface BlockItem {
  blockNo: string;
  title: string;
  units: UnitItem[];
}

interface SubjectCatalog {
  code: string;
  title: string;
  sem: string;
  badge: string;
  badgeColor: string;
  summary: string;
  accentColor: string;
  gradient: string;
  blocks: BlockItem[];
}

const revisionSubjectsData: SubjectCatalog[] = [
  {
    code: "BCS-011",
    title: "Computer Basics and PC Software",
    sem: "Semester 1",
    badge: "Computer Hardware & OS",
    badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/30",
    summary: "3 Comprehensive Blocks • 12 Units covering foundational computer architecture, memory hierarchies, OS operations, software evolution, and networking protocols.",
    accentColor: "from-blue-600 via-indigo-600 to-cyan-500",
    gradient: "from-blue-500/15 via-transparent to-transparent",
    blocks: [
      {
        blockNo: "Block 1",
        title: "Basics of Computer Hardware",
        units: [
          {
            unitNo: "Unit 1",
            title: "Computer: Their Origin and Applications",
            path: "/BCA_NEW_Books/1st Semester/BCS-011 Computer Basics and PC Software/Block 1 Basics of Computer Hardware/UNIT 1.pdf",
            status: "ready",
            noteUrl: "/bca/notes/bcs-011-unit-1-interactive-reader/",
            importantTopics: [
              "Data Processor & I-P-O (Input-Process-Output) Cycle",
              "Von Neumann Architecture Diagram & Stored Program Concept",
              "Generations 1 to 5 Comprehensive Comparative Breakdown",
              "Computer Classification (Analog, Digital, Hybrid, Supercomputers)",
              "Solved PYQs: Dec 2025 (Bytes in 1 MB) & June 2026 (Assembler, Speed & Storage Advantages)"
            ]
          },
          {
            unitNo: "Unit 2",
            title: "Functioning of a Computer",
            path: "/BCA_NEW_Books/1st Semester/BCS-011 Computer Basics and PC Software/Block 1 Basics of Computer Hardware/UNIT 2.pdf",
            status: "available",
            importantTopics: [
              "CPU Components: ALU, Control Unit, Registers (PC, MAR, MBR, IR)",
              "Instruction Execution Cycle (Fetch, Decode, Execute)",
              "System Bus Architecture (Data Bus, Address Bus, Control Bus)",
              "Clock Speed, Machine Cycles & Throughput"
            ]
          },
          {
            unitNo: "Unit 3",
            title: "Memory System",
            path: "/BCA_NEW_Books/1st Semester/BCS-011 Computer Basics and PC Software/Block 1 Basics of Computer Hardware/UNIT 3.pdf",
            status: "available",
            importantTopics: [
              "Memory Hierarchy (Speed, Cost, Capacity trade-offs)",
              "Primary Memory: SRAM vs DRAM, ROM types (PROM, EPROM, EEPROM)",
              "Secondary Storage: Magnetic HDD, SSD, Optical Disks, Flash Memory",
              "Cache Memory & Cache Hit/Miss Ratio",
              "Virtual Memory & Paging Mechanisms"
            ]
          },
          {
            unitNo: "Unit 4",
            title: "Input Output Devices",
            path: "/BCA_NEW_Books/1st Semester/BCS-011 Computer Basics and PC Software/Block 1 Basics of Computer Hardware/UNIT 4.pdf",
            status: "available",
            importantTopics: [
              "Input Devices: Keyboard, Mouse, Optical Scanners, OMR, OCR, MICR",
              "Output Devices: CRT, LCD, LED, OLED monitors, Printers (Impact vs Non-Impact)",
              "I/O Interfaces & Controller Ports (USB, HDMI, Serial, Parallel)",
              "Interrupts and Direct Memory Access (DMA)"
            ]
          },
          {
            unitNo: "Unit 5",
            title: "My Personal Computer",
            path: "/BCA_NEW_Books/1st Semester/BCS-011 Computer Basics and PC Software/Block 1 Basics of Computer Hardware/UNIT 5.pdf",
            status: "available",
            importantTopics: [
              "Motherboard Form Factors & Chipset Architecture",
              "SMPS (Switched Mode Power Supply) & Power Ratings",
              "BIOS / UEFI Setup & POST (Power-On Self-Test)",
              "PC Assembly, Safety Precaution & Hardware Troubleshooting"
            ]
          }
        ]
      },
      {
        blockNo: "Block 2",
        title: "Basics of Computer Software",
        units: [
          {
            unitNo: "Unit 1",
            title: "Software Evolution",
            path: "/BCA_NEW_Books/1st Semester/BCS-011 Computer Basics and PC Software/Block 2 Basics of Computer Software/UNIT- 1.pdf",
            status: "available",
            importantTopics: [
              "Classification of Software: System Software vs Application Software",
              "Translators: Compilers, Interpreters, Assemblers comparison",
              "Open Source Software vs Proprietary / Commercial Software",
              "Software Development Lifecycle (SDLC) overview"
            ]
          },
          {
            unitNo: "Unit 2",
            title: "Operating System",
            path: "/BCA_NEW_Books/1st Semester/BCS-011 Computer Basics and PC Software/Block 2 Basics of Computer Software/UNIT-2.pdf",
            status: "available",
            noteUrl: "/bca/notes/bcs-011-unit-2-operating-system/",
            importantTopics: [
              "Operating System Roles & Core Services",
              "OS Kernel vs Shell Architecture",
              "Process Management & Process States (New, Ready, Running, Waiting, Terminated)",
              "CPU Scheduling Algorithms (FCFS, SJF, Round Robin, Priority)",
              "Memory Management: Partitioning, Paging, Segmentation, Thrashing"
            ]
          },
          {
            unitNo: "Unit 3",
            title: "Concept in Programming Language",
            path: "/BCA_NEW_Books/1st Semester/BCS-011 Computer Basics and PC Software/Block 2 Basics of Computer Software/UNIT-3.pdf",
            status: "available",
            noteUrl: "/bca/notes/bcs-011-unit-3-programming-languages/",
            importantTopics: [
              "Generations of Programming Languages (1GL to 5GL)",
              "Language Translators, Linkers and Loaders",
              "Programming Paradigms: Procedural, Object-Oriented, Functional",
              "Syntax & Semantics: BNF (Backus-Naur Form) and Syntax Diagrams"
            ]
          },
          {
            unitNo: "Unit 4",
            title: "Computer Applications",
            path: "/BCA_NEW_Books/1st Semester/BCS-011 Computer Basics and PC Software/Block 2 Basics of Computer Software/UNIT- 4.pdf",
            status: "available",
            importantTopics: [
              "Business Applications: ERP, CRM, Payroll, Inventory Management",
              "Scientific, Engineering & Medical Applications",
              "Education, E-Governance & Digital Signature",
              "Cloud Software: SaaS, PaaS, IaaS introduction"
            ]
          }
        ]
      },
      {
        blockNo: "Block 3",
        title: "Internet Technologies",
        units: [
          {
            unitNo: "Unit 1",
            title: "Networking and Internet",
            path: "/BCA_NEW_Books/1st Semester/BCS-011 Computer Basics and PC Software/Block 3 Internet Technologies/UNIT - 1.pdf",
            status: "available",
            noteUrl: "/bca/notes/bcs-011-block-3-unit-1-networking-and-internet/",
            importantTopics: [
              "Network Types: LAN, MAN, WAN, PAN",
              "Topologies: Star, Bus, Ring, Mesh, Tree with pros/cons",
              "OSI 7 Layer Reference Model vs TCP/IP Protocol Suite",
              "Transmission Media: Guided (Twisted Pair, Coaxial, Optical Fiber) & Unguided (Radio, Microwave, Satellite)",
              "Network Devices: Hub, Switch, Router, Gateway, Repeater, Bridge"
            ]
          },
          {
            unitNo: "Unit 2",
            title: "Web Applications-I",
            path: "/BCA_NEW_Books/1st Semester/BCS-011 Computer Basics and PC Software/Block 3 Internet Technologies/UNIT - 2.pdf",
            status: "available",
            importantTopics: [
              "World Wide Web (WWW) Architecture, Client-Server Model",
              "Uniform Resource Locator (URL) Structure & DNS Resolution",
              "HTTP and HTTPS Protocol Working",
              "HTML Fundamentals, Document Structure, Core Tags & Tables"
            ]
          },
          {
            unitNo: "Unit 3",
            title: "Web Applications-II",
            path: "/BCA_NEW_Books/1st Semester/BCS-011 Computer Basics and PC Software/Block 3 Internet Technologies/UNIT - 3.pdf",
            status: "available",
            importantTopics: [
              "Search Engines, Web Crawlers and Indexing",
              "E-Mail Protocols: SMTP, POP3, IMAP and MIME",
              "Web Security: Firewalls, Malware, Phishing, SSL/TLS Encryption",
              "E-Commerce Security & Cyber Ethics"
            ]
          }
        ]
      }
    ]
  },
  {
    code: "BCS-012",
    title: "Basic Mathematics",
    sem: "Semester 1",
    badge: "Core Pass Target",
    badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    summary: "4 Rigorous Blocks • 16 Units covering Determinants, Matrices, Sequences, Complex Numbers, Differential Calculus, Integration, and Vectors.",
    accentColor: "from-amber-500 via-orange-600 to-rose-600",
    gradient: "from-amber-500/15 via-transparent to-transparent",
    blocks: [
      {
        blockNo: "Block 1",
        title: "Algebra-I",
        units: [
          {
            unitNo: "Unit 1",
            title: "Determinants",
            path: "/BCA_NEW_Books/1st Semester/BCS-012 Basic Mathematics/Block-1 Algebra I/UNIT 1.pdf",
            status: "available",
            importantTopics: [
              "Determinants of Order 2 and 3: Minors and Cofactors",
              "Properties of Determinants (Row/Column transformations)",
              "Cramer's Rule for Solving System of Linear Equations",
              "Area of Triangle using Determinants"
            ]
          },
          {
            unitNo: "Unit 2",
            title: "Matrices-I",
            path: "/BCA_NEW_Books/1st Semester/BCS-012 Basic Mathematics/Block-1 Algebra I/UNIT 2.pdf",
            status: "available",
            importantTopics: [
              "Matrix Definitions: Row, Column, Square, Diagonal, Identity, Zero",
              "Matrix Algebra: Addition, Subtraction, Scalar Multiplication",
              "Matrix Multiplication & its Properties (Non-commutativity)",
              "Transpose of a Matrix, Symmetric and Skew-Symmetric Matrices"
            ]
          },
          {
            unitNo: "Unit 3",
            title: "Matrices-II",
            path: "/BCA_NEW_Books/1st Semester/BCS-012 Basic Mathematics/Block-1 Algebra I/UNIT 3.pdf",
            status: "available",
            importantTopics: [
              "Adjoint of a Square Matrix",
              "Inverse of a Matrix using Adjoint Formula: A^(-1) = adj(A) / |A|",
              "Solving System of Linear Equations using Matrix Inversion Method",
              "Elementary Row Operations & Rank of a Matrix"
            ]
          },
          {
            unitNo: "Unit 4",
            title: "Mathematical Induction",
            path: "/BCA_NEW_Books/1st Semester/BCS-012 Basic Mathematics/Block-1 Algebra I/UNIT 4.pdf",
            status: "available",
            importantTopics: [
              "Principle of Mathematical Induction (PMI) Principle & Steps",
              "Proving Summation Formulas (Sum of first n naturals, squares, cubes)",
              "Proving Divisibility Statements by Induction",
              "Proving Inequality Statements"
            ]
          }
        ]
      },
      {
        blockNo: "Block 2",
        title: "Algebra-II",
        units: [
          {
            unitNo: "Unit 1",
            title: "Sequence and Series",
            path: "/BCA_NEW_Books/1st Semester/BCS-012 Basic Mathematics/Block-2 Algebra II/UNIT 1.pdf",
            status: "available",
            importantTopics: [
              "Arithmetic Progression (AP): nth term, sum of first n terms",
              "Geometric Progression (GP): nth term, sum to n terms, infinite GP sum",
              "Arithmetic-Geometric Progression (A.G.P.)",
              "Sum of Special Series: Σn, Σn^2, Σn^3"
            ]
          },
          {
            unitNo: "Unit 2",
            title: "Complex Number",
            path: "/BCA_NEW_Books/1st Semester/BCS-012 Basic Mathematics/Block-2 Algebra II/UNIT 2.pdf",
            status: "available",
            importantTopics: [
              "Algebra of Complex Numbers (Real and Imaginary parts)",
              "Conjugate and Modulus of a Complex Number",
              "Polar Representation (Argand Plane, Modulus-Argument form)",
              "De Moivre's Theorem and its Basic Applications"
            ]
          },
          {
            unitNo: "Unit 3",
            title: "Equations",
            path: "/BCA_NEW_Books/1st Semester/BCS-012 Basic Mathematics/Block-2 Algebra II/UNIT 3.pdf",
            status: "available",
            importantTopics: [
              "Quadratic Equations: Nature of Roots, Discriminant (D = b^2 - 4ac)",
              "Relations between Roots and Coefficients",
              "Formation of Equations with given Roots",
              "Cubic and Biquadratic Equations (Cardano's method overview)"
            ]
          },
          {
            unitNo: "Unit 4",
            title: "Inequalities",
            path: "/BCA_NEW_Books/1st Semester/BCS-012 Basic Mathematics/Block-2 Algebra II/UNIT 4.pdf",
            status: "available",
            importantTopics: [
              "Linear Inequalities in One and Two Variables",
              "AM-GM-HM Inequality (Arithmetic Mean >= Geometric Mean >= Harmonic Mean)",
              "Cauchy-Schwarz Inequality",
              "Graphical Solution of Linear Inequalities in Two Variables"
            ]
          }
        ]
      },
      {
        blockNo: "Block 3",
        title: "Calculus",
        units: [
          {
            unitNo: "Unit 1",
            title: "Differential Calculus",
            path: "/BCA_NEW_Books/1st Semester/BCS-012 Basic Mathematics/Block-3 Calculus/UNIT 1.pdf",
            status: "available",
            importantTopics: [
              "Real Functions, Domain and Range",
              "Limits of Functions: Left-hand and Right-hand Limits",
              "Standard Limits (sin x / x, (x^n - a^n)/(x - a))",
              "Continuity at a Point and in an Interval",
              "Derivative Definition using First Principle"
            ]
          },
          {
            unitNo: "Unit 2",
            title: "Simple Application of Differential Calculus",
            path: "/BCA_NEW_Books/1st Semester/BCS-012 Basic Mathematics/Block-3 Calculus/UNIT 2.pdf",
            status: "available",
            importantTopics: [
              "Rules of Differentiation: Product Rule, Quotient Rule, Chain Rule",
              "Derivatives of Trigonometric, Exponential and Logarithmic Functions",
              "Rate Measure, Tangents and Normals to a Curve",
              "Maxima and Minima of Single Variable Functions (First & Second Derivative tests)"
            ]
          },
          {
            unitNo: "Unit 3",
            title: "Integration",
            path: "/BCA_NEW_Books/1st Semester/BCS-012 Basic Mathematics/Block-3 Calculus/UNIT 3.pdf",
            status: "available",
            importantTopics: [
              "Indefinite Integrals as Anti-derivative, Standard Formulae",
              "Integration by Substitution Method",
              "Integration by Parts: ∫ u v dx = u ∫ v dx - ∫ [u' ∫ v dx] dx",
              "Integration using Partial Fractions"
            ]
          },
          {
            unitNo: "Unit 4",
            title: "Application of Integral Calculus",
            path: "/BCA_NEW_Books/1st Semester/BCS-012 Basic Mathematics/Block-3 Calculus/UNIT 4.pdf",
            status: "available",
            importantTopics: [
              "Definite Integrals and Fundamental Theorem of Calculus",
              "Properties of Definite Integrals (Splitting, Symmetry, Periodic)",
              "Area bounded by curves (Cartesian form)",
              "Area between two curves"
            ]
          }
        ]
      },
      {
        blockNo: "Block 4",
        title: "Vectors and Three-Dimensional Geometry",
        units: [
          {
            unitNo: "Unit 1",
            title: "Vectors-I",
            path: "/BCA_NEW_Books/1st Semester/BCS-012 Basic Mathematics/Block-4 Vectors and Three Dimensional Geometry/UNIT 1.pdf",
            status: "available",
            importantTopics: [
              "Scalars and Vectors, Position Vector of a Point",
              "Vector Addition (Triangle and Parallelogram laws)",
              "Direction Cosines and Direction Ratios of a Vector",
              "Scalar (Dot) Product: a · b = |a||b| cos θ and Properties"
            ]
          },
          {
            unitNo: "Unit 2",
            title: "Vectors-II",
            path: "/BCA_NEW_Books/1st Semester/BCS-012 Basic Mathematics/Block-4 Vectors and Three Dimensional Geometry/UNIT 2.pdf",
            status: "available",
            importantTopics: [
              "Vector (Cross) Product: a x b and its Geometric Meaning",
              "Area of Parallelogram and Triangle using Cross Product",
              "Scalar Triple Product (Box Product [a b c]) & Coplanarity Condition",
              "Work Done and Moment of a Force using Vectors"
            ]
          },
          {
            unitNo: "Unit 3",
            title: "Three-Dimensional Geometry-I",
            path: "/BCA_NEW_Books/1st Semester/BCS-012 Basic Mathematics/Block-4 Vectors and Three Dimensional Geometry/UNIT 3.pdf",
            status: "available",
            importantTopics: [
              "Equation of a Straight Line in Space (Vector and Cartesian forms)",
              "Angle between two lines",
              "Shortest Distance between two Skew Lines",
              "Equation of a Plane in Normal Form & Passing through 3 points"
            ]
          },
          {
            unitNo: "Unit 4",
            title: "Linear Programming",
            path: "/BCA_NEW_Books/1st Semester/BCS-012 Basic Mathematics/Block-4 Vectors and Three Dimensional Geometry/UNIT 4.pdf",
            status: "available",
            importantTopics: [
              "Introduction to Linear Programming Problem (LPP)",
              "Objective Function, Constraints and Non-negativity Conditions",
              "Graphical Method of Solving LPP (Corner Point Method)",
              "Feasible and Infeasible Regions, Bounded vs Unbounded Solutions"
            ]
          }
        ]
      }
    ]
  }
];

export default function December2026LastMomentRevisionPage() {
  const [activeSubject, setActiveSubject] = useState<string>("BCS-011");
  const [notebookMode, setNotebookMode] = useState<boolean>(false);
  const [expandedBlocks, setExpandedBlocks] = useState<Record<string, boolean>>({
    "BCS-011-Block 1": true,
    "BCS-011-Block 2": true,
    "BCS-011-Block 3": true,
    "BCS-012-Block 1": true,
    "BCS-012-Block 2": true,
    "BCS-012-Block 3": true,
    "BCS-012-Block 4": true,
  });

  const toggleBlock = (blockKey: string) => {
    setExpandedBlocks(prev => ({
      ...prev,
      [blockKey]: !prev[blockKey]
    }));
  };

  const currentSubject = revisionSubjectsData.find(s => s.code === activeSubject) || revisionSubjectsData[0];

  return (
    <div className="min-h-screen bg-[#07090e] flex flex-col font-sans text-slate-100 antialiased selection:bg-rose-500 selection:text-white">
      {/* HEADER */}
      <BcaHeaderNav />

      {/* TOP NAVIGATION BREADCRUMB */}
      <div className="border-b border-white/[0.08] bg-[#0c1017]/80 backdrop-blur-md px-4 sm:px-8 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white transition-colors group"
          >
            <div className="w-6 h-6 rounded-md bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
              <ArrowLeft className="w-3.5 h-3.5" />
            </div>
            <span>Back to BCA Home</span>
          </Link>
          <div className="flex items-center gap-2.5 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
            </span>
            <span className="text-[11px] font-black text-rose-400 uppercase tracking-wider">
              December 2026 Term-End Exam Kit
            </span>
          </div>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <main className={`max-w-6xl mx-auto px-4 sm:px-6 py-8 flex-1 w-full space-y-8 ${notebookMode ? "a5-notebook-shell my-4" : ""}`}>
        <A5PrintToolbar
          title="December 2026 Last Moment Revision Kit"
          notebookMode={notebookMode}
          onToggleNotebookMode={() => setNotebookMode((v) => !v)}
        />

        {/* HERO SECTION */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#111624] via-[#0d121c] to-[#1a0e19] p-6 sm:p-10 border border-white/10 shadow-2xl space-y-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-black uppercase tracking-wider">
              <Flame className="w-4 h-4 text-rose-400 animate-pulse" />
              <span>December 2026 Express Revision System</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-tight">
              December 2026{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-amber-300 to-orange-400">
                Last Moment Revision
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              Curated express revision sheets, complete syllabus breakdown, high-yield repeated questions, and solved notes exclusively for{" "}
              <strong className="text-blue-400 font-black">BCS-011</strong> and{" "}
              <strong className="text-amber-400 font-black">BCS-012</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-3">
              <Link
                href="/bca/notes/bcs-011-block-1-unit-1-computer-origin-and-hardware/"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 via-rose-500 to-orange-500 hover:from-rose-500 hover:to-orange-400 text-white text-xs sm:text-sm font-black shadow-lg shadow-rose-950/50 transition-all hover:scale-[1.02]"
              >
                <Sparkles className="w-4 h-4" />
                <span>Open BCS-011 Unit 1 Solved Notes</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/#semesters"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs sm:text-sm font-bold border border-white/10 transition-all"
              >
                <BookOpen className="w-4 h-4 text-slate-400" />
                <span>All Subject Textbooks</span>
              </Link>
            </div>
          </div>
        </section>

        {/* SUBJECT SELECTION TABS & MASTER CONTROLS */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-rose-500/20 to-orange-500/20 border border-rose-500/30 flex items-center justify-center">
                  <Layers className="w-4 h-4 text-rose-400" />
                </div>
                <span>Syllabus Breakdown & Fast Track Roadmaps</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Select your target course to inspect all Blocks, individual Units, and exam-proven key topics.
              </p>
            </div>

            {/* SUBJECT PILLS */}
            <div className="inline-flex p-1.5 rounded-2xl bg-[#0e141f] border border-white/10 self-start sm:self-auto shadow-inner">
              {revisionSubjectsData.map((sub) => {
                const isActive = activeSubject === sub.code;
                return (
                  <button
                    key={sub.code}
                    onClick={() => setActiveSubject(sub.code)}
                    className={`relative px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center gap-2.5 ${
                      isActive
                        ? "bg-gradient-to-r from-white/15 to-white/10 text-white border border-white/20 shadow-md"
                        : "text-slate-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {sub.code === "BCS-011" ? (
                      <Cpu className={`w-4 h-4 ${isActive ? "text-blue-400" : "text-slate-500"}`} />
                    ) : (
                      <Calculator className={`w-4 h-4 ${isActive ? "text-amber-400" : "text-slate-500"}`} />
                    )}
                    <span>{sub.code}</span>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                      isActive ? "bg-rose-500 text-white" : "bg-white/10 text-slate-400"
                    }`}>
                      {sub.blocks.reduce((acc, b) => acc + b.units.length, 0)} Units
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ACTIVE SUBJECT OVERVIEW HERO CARD */}
          <div className="p-6 rounded-2xl border border-white/10 bg-gradient-to-r from-[#0d131f] via-[#101726] to-[#0d131f] backdrop-blur-md flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-xl">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-2xl font-black text-white tracking-wide">{currentSubject.code}</span>
                <span className="text-xs font-bold text-slate-400">• {currentSubject.sem}</span>
                <span className={`text-[11px] font-black px-3 py-0.5 rounded-full border ${currentSubject.badgeColor}`}>
                  {currentSubject.badge}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-black text-slate-100">{currentSubject.title}</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-3xl">{currentSubject.summary}</p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <div className="text-center px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10">
                <span className="block text-xl font-black text-white">{currentSubject.blocks.length}</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Blocks</span>
              </div>
              <div className="text-center px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10">
                <span className="block text-xl font-black text-white">
                  {currentSubject.blocks.reduce((acc, b) => acc + b.units.length, 0)}
                </span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Units</span>
              </div>
            </div>
          </div>

          {/* BLOCKS CARDS LIST */}
          <div className="space-y-5">
            {currentSubject.blocks.map((block) => {
              const blockKey = `${currentSubject.code}-${block.blockNo}`;
              const isExpanded = !!expandedBlocks[blockKey];

              return (
                <div
                  key={block.blockNo}
                  className="rounded-2xl border border-white/10 bg-[#0d121c] overflow-hidden shadow-lg transition-all hover:border-white/20"
                >
                  {/* BLOCK HEADER */}
                  <button
                    onClick={() => toggleBlock(blockKey)}
                    className="w-full flex items-center justify-between p-5 text-left bg-gradient-to-r from-white/[0.04] via-transparent to-white/[0.02] hover:bg-white/[0.07] transition-colors border-b border-white/[0.08]"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center font-black text-sm shrink-0">
                        {block.blockNo.replace("Block ", "B").replace("Block-", "B")}
                      </div>
                      <div>
                        <div className="text-[11px] font-black uppercase tracking-wider text-rose-400">
                          {block.blockNo}
                        </div>
                        <h4 className="text-base sm:text-lg font-black text-white">
                          {block.title}
                        </h4>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-xs font-black text-slate-300 bg-white/10 px-3 py-1 rounded-lg border border-white/10">
                        {block.units.length} Units
                      </span>
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-400">
                        {isExpanded ? (
                          <ChevronDown className="w-4 h-4 text-white" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-slate-400" />
                        )}
                      </div>
                    </div>
                  </button>

                  {/* UNITS LIST */}
                  {isExpanded && (
                    <div className="p-4 sm:p-6 space-y-4 bg-[#0a0e17]">
                      {block.units.map((unit, uIdx) => (
                        <div
                          key={uIdx}
                          className={`rounded-xl border transition-all ${
                            unit.status === "ready"
                              ? "bg-gradient-to-br from-rose-950/20 via-black to-[#0e1422] border-rose-500/40 p-5 shadow-lg shadow-rose-950/20"
                              : "bg-[#0f1523]/80 border-white/[0.08] hover:border-white/15 p-4 sm:p-5"
                          }`}
                        >
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-white/[0.06]">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="text-xs font-black px-2.5 py-1 rounded-md bg-white/10 text-white border border-white/15 shrink-0">
                                {unit.unitNo}
                              </span>
                              <h5 className="text-sm sm:text-base font-black text-white">
                                {unit.title}
                              </h5>
                              {unit.status === "ready" && (
                                <span className="inline-flex items-center gap-1.5 text-[11px] font-black px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                                  <BookmarkCheck className="w-3.5 h-3.5" />
                                  <span>Solved Notes Ready</span>
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              {unit.noteUrl ? (
                                <Link
                                  href={unit.noteUrl}
                                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-rose-600 to-orange-600 hover:from-rose-500 hover:to-orange-500 text-white text-xs font-black shadow-md shadow-rose-950/50 transition-all hover:scale-[1.02]"
                                >
                                  <Sparkles className="w-3.5 h-3.5" />
                                  <span>Read Solved Notes</span>
                                  <ArrowRight className="w-3 h-3" />
                                </Link>
                              ) : null}
                              <Link
                                href={unit.path}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-xs font-bold border border-white/10 transition-colors"
                              >
                                <FileText className="w-3.5 h-3.5 text-slate-400" />
                                <span>Official PDF</span>
                                <ExternalLink className="w-3 h-3 text-slate-500" />
                              </Link>
                            </div>
                          </div>

                          {/* HIGH-YIELD TOPICS SECTION */}
                          {unit.importantTopics && unit.importantTopics.length > 0 && (
                            <div className="pt-3 space-y-2">
                              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                                <Target className="w-3.5 h-3.5 text-rose-400" />
                                <span>High-Yield Exam Focus Topics:</span>
                              </span>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                {unit.importantTopics.map((top, tIdx) => (
                                  <div
                                    key={tIdx}
                                    className="flex items-start gap-2 text-xs text-slate-300 bg-black/30 p-2.5 rounded-lg border border-white/[0.04]"
                                  >
                                    <CheckCircle2 className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                                    <span className="leading-relaxed">{top}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
