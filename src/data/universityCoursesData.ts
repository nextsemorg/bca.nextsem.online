import { bcaSemesters, BcaSemester } from './bcaCoursesData';

export interface UniversitySubjectUnit {
  unitNumber: number;
  title: string;
  topics: string[];
  isInteractive?: boolean;
}

export interface UniversitySubject {
  code: string;
  name: string;
  credits: number;
  type: 'Discipline A (Core)' | 'DSC (Core)' | 'DSE (Elective)' | 'Practical Lab' | 'Core Theory';
  isLab: boolean;
  theoryCredits?: number;
  practicalCredits?: number;
  description: string;
  pdfUrl?: string;
  targetUrl?: string;
  units: UniversitySubjectUnit[];
}

export interface UniversitySemester {
  id: number;
  name: string;
  exitAward?: string;
  totalCredits: number;
  subjects: UniversitySubject[];
}

export interface UniversityProgram {
  id: 'du-bsc' | 'ignou-bca';
  universityName: string;
  shortName: string;
  degreeName: string;
  regulation: string;
  badge: string;
  officialSyllabusPdf: string;
  officialSourceUrl: string;
  description: string;
  semesters: UniversitySemester[];
}

/* ══════════════════════════════════════════════════════════════════════════
   1. DELHI UNIVERSITY (DU) — B.SC. (PROGRAM) WITH COMPUTER SCIENCE (NEP 2024)
   Source: https://cs.du.ac.in/uploads/syllabus/NEP/bscprog2024.html
   ══════════════════════════════════════════════════════════════════════════ */
export const duBscProgSemesters: UniversitySemester[] = [
  {
    id: 1,
    name: "Semester I",
    totalCredits: 22,
    subjects: [
      {
        code: "Discipline A1",
        name: "Programming using C++",
        credits: 4,
        type: "Discipline A (Core)",
        isLab: true,
        theoryCredits: 3,
        practicalCredits: 1,
        description: "Official DU syllabus covering C++ fundamental syntax, structured programming, OOP concepts, classes, inheritance, operator overloading, and pointers.",
        pdfUrl: "/syllabus/DU_BSc_Prog_CS_Sem1_Programming_using_C++.pdf",
        targetUrl: "/cli",
        units: [
          {
            unitNumber: 1,
            title: "Introduction to C++ & Structured Programming",
            topics: [
              "History, features and structure of a C++ program",
              "Data types, operators, expressions and operator precedence",
              "Decision making: if, if-else, nested if, switch statement",
              "Iterative statements: while, do-while, for loops, break and continue"
            ],
            isInteractive: true
          },
          {
            unitNumber: 2,
            title: "Functions, Arrays & Strings",
            topics: [
              "Function declaration, definition and calling conventions",
              "Parameter passing: pass by value, pass by reference, pass by pointer",
              "One-dimensional and multidimensional arrays",
              "String handling functions and character arrays"
            ],
            isInteractive: true
          },
          {
            unitNumber: 3,
            title: "Object Oriented Programming (OOP) & Classes",
            topics: [
              "Class concept, data abstraction, encapsulation",
              "Constructors: default, parameterized, copy constructors, destructors",
              "Friend functions, inline functions, static data members and methods"
            ]
          },
          {
            unitNumber: 4,
            title: "Inheritance, Polymorphism & Dynamic Memory",
            topics: [
              "Types of inheritance: single, multilevel, multiple, hierarchical",
              "Virtual functions, pure virtual functions and abstract classes",
              "Pointers, references, new and delete operators for dynamic allocation"
            ]
          }
        ]
      }
    ]
  },
  {
    id: 2,
    name: "Semester II",
    exitAward: "Undergraduate Certificate in Multidisciplinary Study (44 Credits)",
    totalCredits: 22,
    subjects: [
      {
        code: "Discipline A2",
        name: "Data Structures",
        credits: 4,
        type: "Discipline A (Core)",
        isLab: true,
        theoryCredits: 3,
        practicalCredits: 1,
        description: "Core linear and non-linear data structures: Arrays, Linked Lists, Stacks, Queues, Binary Trees, BSTs, Searching, and Sorting algorithms.",
        pdfUrl: "/syllabus/DU_BSc_Prog_CS_Sem2_Data_Structures.pdf",
        units: [
          {
            unitNumber: 1,
            title: "Linear Data Structures (Lists, Stacks, Queues)",
            topics: [
              "Singly, Doubly, and Circular Linked Lists: insertion, deletion, traversal",
              "Stack ADT: array and linked implementation, infix-to-postfix conversion",
              "Queue ADT: linear queues, circular queues, double-ended queues (deque)"
            ]
          },
          {
            unitNumber: 2,
            title: "Non-Linear Structures (Trees & Graphs)",
            topics: [
              "Binary trees, tree traversals (pre-order, in-order, post-order)",
              "Binary Search Trees (BST): insertion, deletion, searching, height",
              "Heaps: Max-heap, Min-heap, heap sort",
              "Graph basics: adjacency matrix, adjacency list, BFS and DFS"
            ]
          }
        ]
      }
    ]
  },
  {
    id: 3,
    name: "Semester III",
    totalCredits: 22,
    subjects: [
      {
        code: "Discipline A3",
        name: "Design and Analysis of Algorithms",
        credits: 4,
        type: "Discipline A (Core)",
        isLab: true,
        theoryCredits: 3,
        practicalCredits: 1,
        description: "Asymptotic notation, Divide-and-Conquer, Greedy approaches, Dynamic Programming, and Graph algorithms.",
        pdfUrl: "/syllabus/DU_BSc_Prog_CS_Sem3_Design_and_Analysis_of_Algorithms.pdf",
        units: [
          {
            unitNumber: 1,
            title: "Algorithm Analysis & Divide and Conquer",
            topics: [
              "Big-O, Omega, and Theta notations",
              "Merge Sort, Quick Sort, Recurrence relations (Master Theorem)"
            ]
          },
          {
            unitNumber: 2,
            title: "Greedy Strategy & Dynamic Programming",
            topics: [
              "Fractional Knapsack, Huffman coding, Prim & Kruskal MST",
              "0/1 Knapsack, Longest Common Subsequence (LCS)"
            ]
          }
        ]
      }
    ]
  },
  {
    id: 4,
    name: "Semester IV",
    exitAward: "Undergraduate Diploma in Multidisciplinary Study (88 Credits)",
    totalCredits: 22,
    subjects: [
      {
        code: "Discipline A4",
        name: "Operating Systems",
        credits: 4,
        type: "Discipline A (Core)",
        isLab: true,
        theoryCredits: 3,
        practicalCredits: 1,
        description: "Process management, CPU scheduling, synchronization, deadlocks, memory management, virtual memory, and file systems.",
        pdfUrl: "/syllabus/DU_BSc_Prog_CS_Sem4_Operating_Systems.pdf",
        units: [
          {
            unitNumber: 1,
            title: "Processes, Threads & CPU Scheduling",
            topics: [
              "Process states, PCB, Context switching, Multithreading",
              "Scheduling: FCFS, SJF, Priority, Round Robin"
            ]
          },
          {
            unitNumber: 2,
            title: "Synchronization & Memory Management",
            topics: [
              "Critical Section, Semaphores, Deadlocks (Banker's Algorithm)",
              "Paging, Segmentation, Virtual Memory, Page Replacement (FIFO, LRU)"
            ]
          }
        ]
      }
    ]
  },
  {
    id: 5,
    name: "Semester V",
    totalCredits: 22,
    subjects: [
      {
        code: "Discipline A5",
        name: "Database Management Systems",
        credits: 4,
        type: "Discipline A (Core)",
        isLab: true,
        theoryCredits: 3,
        practicalCredits: 1,
        description: "ER modeling, relational algebra, SQL (DDL, DML, DCL), functional dependencies, normalization (1NF to BCNF), and transactions.",
        pdfUrl: "/syllabus/DU_BSc_Prog_CS_Sem5_Database_Management_Systems.pdf",
        units: [
          {
            unitNumber: 1,
            title: "Data Modeling & Relational Model",
            topics: ["ER modeling, Relational constraints, Relational algebra"]
          },
          {
            unitNumber: 2,
            title: "SQL & Normalization",
            topics: ["SQL queries, Aggregation, Subqueries, Normal forms (1NF to BCNF)"]
          }
        ]
      }
    ]
  },
  {
    id: 6,
    name: "Semester VI",
    exitAward: "Bachelor of Science Degree (132 Credits)",
    totalCredits: 22,
    subjects: [
      {
        code: "Discipline A6",
        name: "Computer Networks",
        credits: 4,
        type: "Discipline A (Core)",
        isLab: true,
        theoryCredits: 3,
        practicalCredits: 1,
        description: "OSI and TCP/IP protocol architectures, physical layer, data link layer, IP routing, TCP/UDP transport, and DNS/HTTP applications.",
        pdfUrl: "/syllabus/DU_BSc_Prog_CS_Sem6_Computer_Networks.pdf",
        units: [
          {
            unitNumber: 1,
            title: "Protocol Stacks & Data Link Layer",
            topics: ["OSI 7-layer vs TCP/IP, Framing, Error detection, Sliding Window"]
          },
          {
            unitNumber: 2,
            title: "Network & Transport Layers",
            topics: ["IPv4 vs IPv6, Subnetting, Routing algorithms, TCP 3-way handshake"]
          }
        ]
      }
    ]
  },
  {
    id: 7,
    name: "Semester VII",
    totalCredits: 22,
    subjects: [
      {
        code: "DSC - 07",
        name: "Software Engineering",
        credits: 4,
        type: "DSC (Core)",
        isLab: true,
        theoryCredits: 3,
        practicalCredits: 1,
        description: "Software process models (Agile, Scrum, Waterfall), requirements analysis, UML modeling, software testing, and quality assurance.",
        pdfUrl: "/syllabus/DU_BSc_Prog_CS_Sem7_Software_Engineering.pdf",
        units: [
          {
            unitNumber: 1,
            title: "Software Process Models & Requirements",
            topics: ["Agile methodologies, Scrum, Waterfall, SRS documentation"]
          },
          {
            unitNumber: 2,
            title: "Design & Quality Testing",
            topics: ["UML diagrams, Black-box & White-box testing, Unit & Integration testing"]
          }
        ]
      }
    ]
  },
  {
    id: 8,
    name: "Semester VIII",
    exitAward: "Bachelor of Science with Honours / Research (176 Credits)",
    totalCredits: 22,
    subjects: [
      {
        code: "DSC - 08",
        name: "Information Security",
        credits: 4,
        type: "DSC (Core)",
        isLab: true,
        theoryCredits: 3,
        practicalCredits: 1,
        description: "Cryptography principles (symmetric & asymmetric), hashing (SHA, MD5), network security protocols, firewalls, and cyber laws.",
        pdfUrl: "/syllabus/DU_BSc_Prog_CS_Sem8_Information_Security.pdf",
        units: [
          {
            unitNumber: 1,
            title: "Cryptography & Encryption",
            topics: ["Classical ciphers, AES, DES, RSA public key cryptography"]
          },
          {
            unitNumber: 2,
            title: "System & Network Security",
            topics: ["Digital signatures, Authentication, Firewalls, Malware analysis"]
          }
        ]
      }
    ]
  }
];

export const duCsSemesters: UniversitySemester[] = duBscProgSemesters;

/* ══════════════════════════════════════════════════════════════════════════
   2. IGNOU BCA (BACHELOR OF COMPUTER APPLICATIONS — REVISED)
   Source: https://www.ignou.ac.in/viewFile/SOCIS/programmeguide/BCA_NEW-May-2026.pdf
   ══════════════════════════════════════════════════════════════════════════ */
export const ignouBcaSemesters: UniversitySemester[] = bcaSemesters.map((sem: BcaSemester) => ({
  id: sem.id,
  name: sem.name,
  totalCredits: sem.id === 1 ? 19 : 16,
  subjects: sem.subjects.map(sub => ({
    code: sub.code,
    name: sub.name,
    credits: sub.code.startsWith("BCS-012") ? 4 : sub.code.startsWith("BEGLA") ? 6 : sub.code.startsWith("BEVAE") ? 4 : 3,
    type: sub.isLab ? "Practical Lab" : "DSC (Core)",
    isLab: sub.isLab,
    description: `Complete textbook notes and curriculum for ${sub.name} (${sub.code}).`,
    pdfUrl: "/syllabus/IGNOU_BCA_Programme_Guide_Syllabus.pdf",
    targetUrl: sub.code === "BCS-111" || sub.code === "BCS-011" 
      ? "/bca/semester-1/bcs-011-computer-basics" 
      : `/bca/${sem.id}/${sub.code.toLowerCase()}`,
    units: sub.blocks.flatMap(block => 
      block.units.map((unit, idx) => ({
        unitNumber: idx + 1,
        title: unit.displayName,
        topics: [block.name],
        isInteractive: unit.isInteractive
      }))
    )
  }))
}));

/* ══════════════════════════════════════════════════════════════════════════
   3. IGNOU MCA (MASTER OF COMPUTER APPLICATIONS — NEW 2-YEAR SYLLABUS)
   Source: https://www.ignou.ac.in/viewFile/SOCIS/programmeguide/MCA-New-July-2025.pdf
   ══════════════════════════════════════════════════════════════════════════ */
/* ══════════════════════════════════════════════════════════════════════════
   4. UNIFIED UNIVERSITY & PROGRAM REGISTRY
   ══════════════════════════════════════════════════════════════════════════ */
export const UNIVERSITY_PROGRAMS: UniversityProgram[] = [
  {
    id: "du-bsc",
    universityName: "University of Delhi (DU)",
    shortName: "Delhi University (DU)",
    degreeName: "B.Sc. (P) with Computer Science",
    regulation: "NEP 2024 / UGCF Framework",
    badge: "🏛️ Central University",
    officialSyllabusPdf: "/syllabus/DU_BSc_Prog_CS_Sem1_Programming_using_C++.pdf",
    officialSourceUrl: "https://cs.du.ac.in/uploads/syllabus/NEP/bscprog2024.html",
    description: "Official Department of Computer Science, University of Delhi curriculum covering Programming using C++, Data Structures, Algorithms, Operating Systems, DBMS, Networks, and Information Security.",
    semesters: duBscProgSemesters
  },
  {
    id: "ignou-bca",
    universityName: "Indira Gandhi National Open University (IGNOU)",
    shortName: "IGNOU BCA (UG)",
    degreeName: "Bachelor of Computer Applications (BCA)",
    regulation: "Revised CBCS & National Education Policy",
    badge: "🎓 National Open University",
    officialSyllabusPdf: "/syllabus/IGNOU_BCA_Programme_Guide_Syllabus.pdf",
    officialSourceUrl: "https://www.ignou.ac.in/viewFile/SOCIS/programmeguide/BCA_NEW-May-2026.pdf",
    description: "Official School of Computer and Information Sciences (SOCIS) IGNOU BCA 6-semester undergraduate degree program with complete textbook notes and practical labs.",
    semesters: ignouBcaSemesters
  },
];
