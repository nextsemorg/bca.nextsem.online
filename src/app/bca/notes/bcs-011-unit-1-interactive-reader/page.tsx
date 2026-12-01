"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, ChevronLeft, ChevronRight, BookOpen,
  Sparkles, CheckCircle2, AlertCircle, FileText,
  ExternalLink, Layers, Info, ShieldCheck, Flame,
  Lightbulb, BookmarkCheck, ArrowRight, BookCheck,
  HelpCircle, Quote, Star, Tag, Compass, ListOrdered,
  Cpu, Award, GraduationCap, LayoutGrid
} from "lucide-react";
import BcaHeaderNav from "@/components/bca/BcaHeaderNav";
import Footer from "@/components/Footer";

interface ExamQuestion {
  question: string;
  marks?: string;
  examBadge?: string;
  answerParts: {
    label?: string;
    text: string;
  }[];
}

interface KeyTerm {
  term: string;
  def: string;
}

interface TopicSection {
  topicId: string;
  topicTitle: string;
  topicDescription: string;
  coreNotes: {
    pointTitle: string;
    pointText: string;
  }[];
  examQuestions?: ExamQuestion[];
  keyTerms?: KeyTerm[];
}

interface PageData {
  pageNumber: number;
  pageHeader: string;
  pageOverview: string;
  topics: TopicSection[];
}

const unit1PagesData: PageData[] = [
  {
    pageNumber: 1,
    pageHeader: "Unit 1: Computer: Their Origin and Applications",
    pageOverview:
      "Page 1 contains the official Course Architecture and Syllabus Structure of Unit 1. It outlines the complete 11-section roadmap covering the historical origin of computers, the 5 generations, the Von-Neumann architectural model, and modern technology classifications.",
    topics: [
      {
        topicId: "1.0 to 1.2",
        topicTitle: "Foundational Concepts & Historical Milestones (Pages 6-8)",
        topicDescription: "The evolution from manual counting to electro-mechanical calculating machines.",
        coreNotes: [
          {
            pointTitle: "1.0 Introduction & 1.1 Objectives (Page 6)",
            pointText: "Establishes the definition of a computer as an electronic data processor and outlines the I-P-O (Input-Process-Output) cycle."
          },
          {
            pointTitle: "1.2 Origin of Computers (Page 6)",
            pointText: "Traces numeration systems from Babylonian, Greek, and Roman to the universally accepted Indian Decimal System (0-9)."
          },
          {
            pointTitle: "Early Calculating Inventions (Pages 6-8)",
            pointText: "Chronicles mechanical breakthroughs: 1.2.1 Abacus (Heaven/Earth beads), 1.2.2 Napier's Bones (Logarithms, 1617 A.D.), 1.2.3 Slide Rule (E. Gunter), 1.2.4 Pascal's Calculator (Pascaline, gears), 1.2.6 Difference Engine & 1.2.7 Analytical Engine (Charles Babbage, punch cards)."
          }
        ],
        examQuestions: [
          {
            question: "Why is Charles Babbage recognized as the 'Father of Computers' in this syllabus?",
            marks: "2 Marks",
            examBadge: "Core Historical Question",
            answerParts: [
              {
                label: "Key Contribution",
                text: "Charles Babbage designed the Analytical Engine (1833), which introduced the stored-program concept with an Arithmetic Unit ('Mill'), Memory ('Store'), and sequential input via punch cards—the direct ancestor of modern computer architecture."
              }
            ]
          }
        ],
        keyTerms: [
          {
            term: "Analytical Engine",
            def: "General-purpose mechanical computing engine designed by Charles Babbage in 1833 featuring a Mill (CPU) and Store (Memory)."
          }
        ]
      },
      {
        topicId: "1.3",
        topicTitle: "1.3 Computer Generations (Pages 9-12)",
        topicDescription: "The 5 technological eras of digital computers from vacuum tubes to AI.",
        coreNotes: [
          {
            pointTitle: "First Generation (1940-1956)",
            pointText: "Relied on Vacuum Tubes for circuitry and Magnetic Drums for memory. Programmed in binary Machine Language. High heat, massive room size (e.g., ENIAC, EDVAC, UNIVAC-1)."
          },
          {
            pointTitle: "Second Generation (1956-1963)",
            pointText: "Replaced vacuum tubes with Transistors. Introduced Assembly language, magnetic core memory, and early high-level languages (FORTRAN, COBOL)."
          },
          {
            pointTitle: "Third Generation (1964-1971)",
            pointText: "Used Integrated Circuits (ICs) on silicon chips. Introduced keyboards, monitors, and Operating Systems (e.g., IBM-360 series)."
          },
          {
            pointTitle: "Fourth Generation (1971-Present)",
            pointText: "Powered by Very Large Scale Integration (VLSI) & Microprocessors (Intel 4004 to modern multi-core CPUs). Birth of personal computers (PCs), GUI, and the Internet."
          },
          {
            pointTitle: "Fifth Generation (Present & Beyond)",
            pointText: "Based on Ultra Large Scale Integration (ULSI), Parallel Processing, and Artificial Intelligence (AI, NLP, Machine Learning, Neural Networks)."
          }
        ],
        examQuestions: [
          {
            question: "Draw the comparison table for the Five Computer Generations with their primary switching technologies.",
            marks: "5 Marks",
            examBadge: "Every-Year Repeated Question",
            answerParts: [
              {
                label: "1st Gen (1940-1956)",
                text: "Hardware: Vacuum Tubes • Language: Machine Language • Example: ENIAC, UNIVAC."
              },
              {
                label: "2nd Gen (1956-1963)",
                text: "Hardware: Transistors • Language: Assembly & early FORTRAN/COBOL • Example: IBM 1401."
              },
              {
                label: "3rd Gen (1964-1971)",
                text: "Hardware: Integrated Circuits (ICs) • Language: High-level (BASIC, Pascal) • Example: IBM 360."
              },
              {
                label: "4th Gen (1971-Present)",
                text: "Hardware: VLSI / Microprocessors • Language: C, C++, Java, Python • Example: Modern PCs."
              },
              {
                label: "5th Gen (Present-Beyond)",
                text: "Hardware: ULSI & AI Chips • Language: Natural Language / AI Models • Focus: Artificial Intelligence."
              }
            ]
          }
        ]
      },
      {
        topicId: "1.4 & 1.5",
        topicTitle: "1.4 Computer Systems, Von-Neumann Architecture & ICs (Pages 13-21)",
        topicDescription: "Operational units, stored-program architecture, and hardware classifications.",
        coreNotes: [
          {
            pointTitle: "1.4.1 to 1.4.3 Operational Units & System Unit",
            pointText: "How data flows through the ALU (Arithmetic Logic Unit), Control Unit (CU), Registers, and System Bus (Data, Address, and Control buses)."
          },
          {
            pointTitle: "1.4.4 Von-Neumann Architecture (Page 16)",
            pointText: "The stored-program concept where data and instructions share the same memory space, executed sequentially via the CPU Fetch-Decode-Execute cycle."
          },
          {
            pointTitle: "1.4.5 & 1.4.6 Computer Classification",
            pointText: "By Size/Capacity: Microcomputers, Minicomputers, Mainframes, and Supercomputers. By Technology: Analog, Digital, and Hybrid Computers."
          },
          {
            pointTitle: "1.5 Integrated Circuits & Transistors (Pages 20-21)",
            pointText: "Comparison of Transistors vs Vacuum Tubes (size, power consumption, reliability, and heat dissipation)."
          }
        ],
        examQuestions: [
          {
            question: "What is the Von-Neumann Architecture? Explain its core working mechanism.",
            marks: "5 Marks",
            examBadge: "IGNOU Dec 2025 / June 2026 Core Topic",
            answerParts: [
              {
                label: "Definition",
                text: "Proposed by John von Neumann in 1945, it is a theoretical computer design where program instructions and data are stored together in the same physical memory unit."
              },
              {
                label: "Main Components",
                text: "1. Central Processing Unit (ALU + Control Unit + Registers), 2. Main Memory Unit, 3. Input/Output Interfaces, 4. Common System Bus."
              },
              {
                label: "Working Mechanism",
                text: "Operates via the sequential Instruction Cycle: CPU fetches an instruction from memory using the Program Counter (PC), decodes it in the Instruction Register (IR), executes the operation in the ALU, and writes back the results."
              }
            ]
          }
        ],
        keyTerms: [
          {
            term: "Von-Neumann Architecture",
            def: "Computer design architecture that stores program instructions and data in the same read-write memory."
          },
          {
            term: "Hybrid Computer",
            def: "A computer that combines the continuous measurement capabilities of analog computers with the high-speed logical precision of digital computers (e.g., intensive care ICU monitoring systems)."
          }
        ]
      }
    ]
  },
  {
    pageNumber: 2,
    pageHeader: "Sections 1.0, 1.1, 1.2 & 1.2.1",
    pageOverview:
      "Page 2 introduces the fundamental concept of computers, outlines the unit's learning objectives, and begins the historical origin with ancient numeration systems and the Abacus.",
    topics: [
      {
        topicId: "1.0",
        topicTitle: "1.0 Introduction & Definition of Computer",
        topicDescription: "Formal definition of a computer and its primary role as a Data Processing Device.",
        coreNotes: [
          {
            pointTitle: "Definition of Computer",
            pointText: "A computer is an electronic device that performs three fundamental tasks: inputting, processing, and outputting. While the word 'compute' originally means to calculate, a modern computer is vastly more versatile than just a calculating machine."
          },
          {
            pointTitle: "The 3 Fundamental Tasks",
            pointText: "1. Inputting (accepting data through input peripherals), 2. Processing (performing required user operations on data via the CPU), and 3. Outputting (generating resultant processed data through output devices)."
          },
          {
            pointTitle: "Data Processing Device (I-P-O Cycle)",
            pointText: "A computer is classified as a data processing device because it takes unorganized input data, performs mathematical/logical transformations, and produces structured, meaningful information."
          }
        ],
        examQuestions: [
          {
            question: "Define a Computer. What are the three fundamental tasks performed by a computer?",
            marks: "3 Marks",
            examBadge: "High Frequency IGNOU Question",
            answerParts: [
              {
                label: "Definition",
                text: "A computer is an electronic data processing device that accepts raw data, processes it according to stored instructions, and produces meaningful output."
              },
              {
                label: "1. Inputting",
                text: "Accepting raw data and instructions from the user through input devices (e.g., keyboard, mouse)."
              },
              {
                label: "2. Processing",
                text: "Performing arithmetic calculations and logical decision-making on data inside the CPU."
              },
              {
                label: "3. Outputting",
                text: "Generating and presenting the final processed results to the user via output devices (e.g., monitor, printer)."
              }
            ]
          },
          {
            question: "Why is a computer known as a 'Data Processing Device'?",
            marks: "2 Marks",
            examBadge: "Concept Question",
            answerParts: [
              {
                label: "Reason",
                text: "Raw data by itself has no inherent meaning. A computer ingests raw facts, executes algorithmic operations, and outputs organized, meaningful information following the Input-Process-Output (I-P-O) cycle."
              }
            ]
          }
        ],
        keyTerms: [
          {
            term: "Computer",
            def: "An electronic device capable of accepting input data, processing it systematically, and producing meaningful output."
          },
          {
            term: "I-P-O Cycle",
            def: "Input -> Process -> Output: the core functional cycle of all computational machines."
          }
        ]
      },
      {
        topicId: "1.1",
        topicTitle: "1.1 Objectives of Studying Unit 1",
        topicDescription: "Key learning goals defined by IGNOU for this introductory unit.",
        coreNotes: [
          {
            pointTitle: "Primary Learning Objectives",
            pointText: "After studying this unit, students should understand: (1) The fundamental functions of computers, (2) The role and current applications of computers across different fields, and (3) The inherent limitations of computer systems."
          }
        ]
      },
      {
        topicId: "1.2",
        topicTitle: "1.2 Origin of Computers & Systems of Numeration",
        topicDescription: "How mankind's need to count large numbers led to modern computing.",
        coreNotes: [
          {
            pointTitle: "Need for Counting Systems",
            pointText: "The origin of computers began with human efforts to count large quantities. This spurred diverse ancient numeration systems: Babylonian, Greek, Roman, and Indian."
          },
          {
            pointTitle: "The Indian Numeration System (0-9)",
            pointText: "Out of all ancient systems, the Indian system of numeration was universally accepted worldwide. It introduced zero and forms the foundation of the modern decimal system of numeration (digits 0 through 9) used in computing today."
          }
        ],
        examQuestions: [
          {
            question: "Which ancient system of numeration forms the basis of the modern decimal system?",
            marks: "1-2 Marks",
            examBadge: "Short Question",
            answerParts: [
              {
                label: "Answer",
                text: "The Indian system of numeration (which introduced the concept of zero and positional notation 0-9) was universally adopted and forms the foundation of the modern decimal numeration system."
              }
            ]
          }
        ]
      },
      {
        topicId: "1.2.1",
        topicTitle: "1.2.1 Abacus (Introduction)",
        topicDescription: "First historical calculating board used across ancient civilizations.",
        coreNotes: [
          {
            pointTitle: "Meaning of Abacus",
            pointText: "The term 'Abacus' literally means a 'calculating board'. It has been used since antiquity across multiple civilizations for fundamental arithmetical calculations."
          }
        ]
      }
    ]
  },
  {
    pageNumber: 3,
    pageHeader: "Sections 1.2.1, 1.2.2, 1.2.3 & 1.2.4",
    pageOverview:
      "Page 3 details the physical structure of the Abacus, John Napier's Bones, William Oughtred/E. Gunter's Slide Rule, and the introduction of Blaise Pascal's mechanical calculator.",
    topics: [
      {
        topicId: "1.2.1 (Cont.)",
        topicTitle: "1.2.1 Abacus: Structure & Working Principle",
        topicDescription: "Mechanical counting frame with Heaven and Earth beads.",
        coreNotes: [
          {
            pointTitle: "Structure of the Chinese Abacus",
            pointText: "Known as a counting frame with vertical wires holding beads. Each wire holds seven beads separated by a horizontal divider into two decks: top (Heaven) and bottom (Earth)."
          },
          {
            pointTitle: "Heaven Beads vs Earth Beads",
            pointText: "Upper Deck contains 2 'Heaven Beads' (each with a positional weight of 5). Lower Deck contains 5 'Earth Beads' (each with a positional weight of 1)."
          },
          {
            pointTitle: "Calculation Principle",
            pointText: "Arithmetic is performed by sliding beads toward the central horizontal divider using positional weight values. A skilled operator can calculate as fast as an electronic calculator."
          }
        ],
        examQuestions: [
          {
            question: "Describe the structure and working principle of the Abacus. What are Heaven and Earth beads?",
            marks: "3 Marks",
            examBadge: "Repeated Term-End Question",
            answerParts: [
              {
                label: "Structure",
                text: "The Abacus is a wooden or metal counting frame with parallel vertical wires and beads, divided into an upper deck and a lower deck by a horizontal beam."
              },
              {
                label: "Heaven Beads (Upper)",
                text: "2 beads per wire. Each bead has a positional value of 5."
              },
              {
                label: "Earth Beads (Lower)",
                text: "5 beads per wire. Each bead has a positional value of 1."
              },
              {
                label: "Principle",
                text: "Numbers are represented and calculated by manipulating beads toward the center beam using positional notation."
              }
            ]
          }
        ],
        keyTerms: [
          {
            term: "Heaven Beads",
            def: "Upper beads on an abacus wire carrying a positional value of 5 each."
          },
          {
            term: "Earth Beads",
            def: "Lower beads on an abacus wire carrying a positional value of 1 each."
          }
        ]
      },
      {
        topicId: "1.2.2",
        topicTitle: "1.2.2 Napier's Bones (1617 A.D.)",
        topicDescription: "Logarithmic calculation rods invented by John Napier.",
        coreNotes: [
          {
            pointTitle: "Invention of Logarithms",
            pointText: "Scottish mathematician John Napier invented logarithms ('logs'), which converted complex multiplication of large numbers into simple addition."
          },
          {
            pointTitle: "Physical Device (1617 A.D.)",
            pointText: "Napier created a mechanical multiplying device consisting of rectangular rods made of bone or ivory, hence named 'Napier's Bones'. By placing rods side by side, large product tables could be read easily."
          }
        ],
        examQuestions: [
          {
            question: "Who invented Napier's Bones and what principle did it use?",
            marks: "2 Marks",
            examBadge: "2-Mark Short Note",
            answerParts: [
              {
                label: "Inventor & Date",
                text: "Invented by Scottish mathematician John Napier in 1617 A.D."
              },
              {
                label: "Principle",
                text: "Used the principle of logarithms to reduce tedious multiplication and division of large numbers to simple mechanical additions of numbered ivory/bone rods."
              }
            ]
          }
        ],
        keyTerms: [
          {
            term: "Napier's Bones",
            def: "A set of numbered rods invented by John Napier in 1617 to perform multiplication and division using logarithmic tables."
          }
        ]
      },
      {
        topicId: "1.2.3",
        topicTitle: "1.2.3 Slide Rule",
        topicDescription: "Analog calculating instrument with logarithmic scales.",
        coreNotes: [
          {
            pointTitle: "Developer & Construction",
            pointText: "Developed by English mathematician E. Gunter during the seventeenth century. Consists of two movable rulers placed side by side."
          },
          {
            pointTitle: "Working Principle",
            pointText: "Each ruler is marked off such that the distance from the beginning of the ruler is proportional to the logarithm of the numbers printed on it. By sliding one ruler against the other, one can quickly perform multiplication, division, and square roots without electricity."
          }
        ],
        examQuestions: [
          {
            question: "Write a short note on the Slide Rule.",
            marks: "2 Marks",
            examBadge: "Short Question",
            answerParts: [
              {
                label: "Overview",
                text: "Developed by E. Gunter in the 17th century. Consists of two sliding rulers with logarithmic markings. By sliding the scales, multiplication and division can be performed rapidly based on logarithmic additions."
              }
            ]
          }
        ],
        keyTerms: [
          {
            term: "Slide Rule",
            def: "A mechanical analog computing instrument with sliding logarithmic scales for performing multiplication, division, and roots."
          }
        ]
      },
      {
        topicId: "1.2.4",
        topicTitle: "1.2.4 Pascal's Calculator (Pascaline)",
        topicDescription: "First mechanical gear-driven calculating machine.",
        coreNotes: [
          {
            pointTitle: "Developer (Blaise Pascal)",
            pointText: "French mathematician and scientist Blaise Pascal developed this machine at the age of 19 to help his father in tax calculations."
          },
          {
            pointTitle: "Working Mechanism",
            pointText: "Operated by dialing a series of wheels, gears, and cylinders. It was capable of adding and subtracting numbers automatically through a carry mechanism."
          }
        ],
        examQuestions: [
          {
            question: "What is Pascal's Calculator and how did it operate?",
            marks: "2 Marks",
            examBadge: "Short Note",
            answerParts: [
              {
                label: "Description",
                text: "Developed by French mathematician Blaise Pascal at age 19. It was a mechanical calculator capable of adding and subtracting numbers using a series of interlinked toothed wheels, gears, and dialing cylinders."
              }
            ]
          }
        ],
        keyTerms: [
          {
            term: "Pascal's Calculator (Pascaline)",
            def: "A mechanical calculating machine invented by Blaise Pascal in 1642 that performed addition and subtraction via interlinked toothed gear wheels."
          }
        ]
      }
    ]
  }
];

export default function Unit1PageByPageNotes() {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const totalPages = 22; // Unit 1 total length
  const activePageData = unit1PagesData.find((p) => p.pageNumber === currentPage);

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const pdfUrl = `/BCA_NEW_Books/1st Semester/BCS-011 Computer Basics and PC Software/Block 1 Basics of Computer Hardware/UNIT 1.pdf#page=${currentPage}`;

  return (
    <div className="min-h-screen bg-[#06080d] flex flex-col font-sans text-slate-100 antialiased selection:bg-rose-500 selection:text-white">
      {/* HEADER */}
      <BcaHeaderNav />

      {/* SUB-HEADER / CONTROLS BAR */}
      <div className="border-b border-white/[0.08] bg-[#0a0e17]/95 backdrop-blur-md px-3 sm:px-5 py-2.5 sticky top-0 z-40">
        <div className="w-full flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/december-2026-last-moment-revision"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-bold text-slate-300 hover:text-white border border-white/10 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Revision Hub</span>
            </Link>
            <div className="hidden md:flex items-center gap-2">
              <span className="text-xs font-black px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                BCS-011 Block 1
              </span>
              <span className="text-xs font-bold text-slate-300">
                Unit 1: Computer Origin and Applications
              </span>
            </div>
          </div>

          {/* PAGE SWITCHER CONTROLS */}
          <div className="flex items-center gap-2 bg-[#0d131f] p-1.5 rounded-xl border border-white/10 shadow-lg">
            <button
              onClick={goToPrevPage}
              disabled={currentPage === 1}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-black bg-white/5 hover:bg-white/10 text-white disabled:opacity-25 disabled:hover:bg-white/5 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev</span>
            </button>

            <div className="px-3 py-1 rounded-md bg-black/40 border border-white/5 text-xs font-black">
              <span className="text-rose-400">Page {currentPage}</span>{" "}
              <span className="text-slate-500 font-normal">/ {totalPages}</span>
            </div>

            <button
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-black bg-gradient-to-r from-rose-600 to-orange-500 hover:from-rose-500 hover:to-orange-400 text-white disabled:opacity-25 transition-all shadow-md shadow-rose-950/50"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* FULL-WIDTH SPLIT VIEW WORKSPACE */}
      <main className="w-full px-2 sm:px-4 py-3 flex-1 grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 items-stretch">
        
        {/* LEFT COLUMN: LIVE OFFICIAL PDF VIEWER */}
        <div className="flex flex-col rounded-xl border border-white/10 bg-[#0d121c] overflow-hidden shadow-2xl h-[calc(100vh-140px)] min-h-[650px]">
          <div className="px-4 py-2.5 bg-[#0a0e17] border-b border-white/[0.08] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-md bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <FileText className="w-3.5 h-3.5" />
              </div>
              <span className="text-xs font-black text-slate-200 uppercase tracking-wider">
                Official Textbook • Page {currentPage}
              </span>
            </div>
            <Link
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition-colors"
            >
              <span>Full Screen</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex-1 w-full bg-slate-900 relative">
            <iframe
              key={`pdf-page-${currentPage}`}
              src={pdfUrl}
              title={`Unit 1 PDF Page ${currentPage}`}
              className="w-full h-full border-0"
            />
          </div>
        </div>

        {/* RIGHT COLUMN: SYNCED EXAM NOTES FOR CURRENT PAGE */}
        <div className="flex flex-col rounded-xl border border-white/10 bg-[#0c101a] overflow-hidden shadow-2xl h-[calc(100vh-140px)] min-h-[650px]">
          {/* SYNCED NOTES TOP BAR */}
          <div className="p-3 sm:p-4 bg-gradient-to-r from-[#121929] via-[#0e1422] to-[#0a0e17] border-b border-white/[0.08] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-black text-white uppercase tracking-wider block">
                  Study Notes for Page {currentPage}
                </span>
                <span className="text-[11px] text-slate-400">
                  Topic-by-topic notes directly extracted from this PDF page
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-lg border border-white/5">
              <button
                onClick={goToPrevPage}
                disabled={currentPage === 1}
                className="p-1.5 rounded-md hover:bg-white/10 text-slate-300 disabled:opacity-20 transition-colors"
                title="Previous Page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-black px-2 text-rose-300">
                P.{currentPage}
              </span>
              <button
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                className="p-1.5 rounded-md bg-rose-600 hover:bg-rose-500 text-white disabled:opacity-20 transition-colors"
                title="Next Page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* SCROLLABLE NOTES BODY */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 custom-scrollbar">
            {activePageData ? (
              <>
                {/* PAGE OVERVIEW BANNER */}
                <div className="space-y-2 pb-5 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black px-2.5 py-0.5 rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/30">
                      {activePageData.pageHeader}
                    </span>
                    <span className="text-xs font-bold text-slate-400">
                      Page {activePageData.pageNumber} High-Yield Map
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    {activePageData.pageOverview}
                  </p>
                </div>

                {/* TOPIC-BY-TOPIC SECTIONS */}
                <div className="space-y-6">
                  {activePageData.topics.map((topic, tIdx) => (
                    <div
                      key={tIdx}
                      className="rounded-2xl border border-white/10 bg-[#0f1422] p-5 sm:p-6 space-y-4 shadow-md shadow-black/40"
                    >
                      {/* TOPIC HEADER */}
                      <div className="border-b border-white/[0.08] pb-3 space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black px-2.5 py-0.5 rounded-md bg-blue-500/20 text-blue-300 border border-blue-500/30">
                            {topic.topicId}
                          </span>
                          <h3 className="text-base sm:text-lg font-black text-white">
                            {topic.topicTitle}
                          </h3>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed pl-1">
                          {topic.topicDescription}
                        </p>
                      </div>

                      {/* CORE NOTES UNDER THIS TOPIC */}
                      <div className="space-y-3">
                        <span className="text-[11px] font-black uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Core Notes from this Section:</span>
                        </span>
                        <div className="space-y-2.5">
                          {topic.coreNotes.map((note, nIdx) => (
                            <div
                              key={nIdx}
                              className="p-3.5 rounded-xl bg-black/40 border border-white/[0.06] space-y-1"
                            >
                              <span className="text-xs sm:text-sm font-black text-white block">
                                • {note.pointTitle}
                              </span>
                              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-3 border-l-2 border-rose-500/30">
                                {note.pointText}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* EXAM QUESTIONS UNDER THIS TOPIC (IF APPLICABLE) */}
                      {topic.examQuestions && topic.examQuestions.length > 0 && (
                        <div className="pt-2 space-y-3">
                          <span className="text-[11px] font-black uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                            <Flame className="w-3.5 h-3.5 text-amber-400" />
                            <span>Solved Term-End Exam Questions:</span>
                          </span>
                          <div className="space-y-3">
                            {topic.examQuestions.map((q, qIdx) => (
                              <div
                                key={qIdx}
                                className="rounded-xl bg-[#090d15] border border-amber-500/20 p-4 space-y-3"
                              >
                                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-b border-white/[0.06] pb-2">
                                  <h4 className="text-xs sm:text-sm font-black text-amber-300 leading-snug">
                                    Q. {q.question}
                                  </h4>
                                  <div className="flex items-center gap-1.5 shrink-0">
                                    {q.marks && (
                                      <span className="text-[10px] font-black px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">
                                        {q.marks}
                                      </span>
                                    )}
                                    {q.examBadge && (
                                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-slate-300">
                                        {q.examBadge}
                                      </span>
                                    )}
                                  </div>
                                </div>

                                <div className="space-y-2 text-xs sm:text-sm">
                                  {q.answerParts.map((part, pIdx) => (
                                    <div key={pIdx} className="leading-relaxed">
                                      {part.label && (
                                        <strong className="text-white block font-bold text-xs mb-0.5">
                                          {part.label}:
                                        </strong>
                                      )}
                                      <p className="text-slate-300 pl-3 border-l-2 border-emerald-500/40">
                                        {part.text}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* KEY TERMS UNDER THIS TOPIC (IF APPLICABLE) */}
                      {topic.keyTerms && topic.keyTerms.length > 0 && (
                        <div className="pt-2 space-y-2">
                          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                            <Tag className="w-3 h-3 text-slate-400" />
                            <span>Important Terminology:</span>
                          </span>
                          <div className="grid grid-cols-1 gap-2">
                            {topic.keyTerms.map((k, kIdx) => (
                              <div
                                key={kIdx}
                                className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04] space-y-0.5"
                              >
                                <span className="text-xs font-black text-white">{k.term}:</span>{" "}
                                <span className="text-xs text-slate-300">{k.def}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </>
            ) : (
              /* PLACEHOLDER FOR UPCOMING PAGES */
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4 my-auto">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400">
                  <FileText className="w-7 h-7" />
                </div>
                <div className="space-y-1 max-w-sm">
                  <h3 className="text-lg font-black text-white">
                    Page {currentPage} In Progress
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400">
                    Pages 1 to 3 are completed and live.
                  </p>
                </div>
                <button
                  onClick={() => setCurrentPage(1)}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all"
                >
                  Return to Page 1
                </button>
              </div>
            )}
          </div>
        </div>

      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
