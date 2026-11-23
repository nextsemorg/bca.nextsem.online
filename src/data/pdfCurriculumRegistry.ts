import bcaPdfCatalog from "./bcaPdfCatalog.json";
import { UNIT1_FULL_CURRICULUM, DetailedTutorLesson } from "./unit1Curriculum";
import { unit1Lessons } from "./unit1LessonsData";
import { BCS012_JUNE2026_PYP_CURRICULUM } from "./bcs012June2026Curriculum";

export interface CatalogNode {
  type: string;
  name: string;
  path: string;
  sizeMb?: string;
  children?: CatalogNode[];
}

/**
 * Resolves the exact public URL for any BCA unit PDF given its subject code, block name, and unit filename.
 */
export function resolveBcaPdfUrl(
  subjectCode: string,
  blockName: string,
  unitFileName: string
): string {
  const catalog = bcaPdfCatalog as CatalogNode[];

  // 1. Direct match by traversing catalog
  for (const sem of catalog) {
    for (const sub of sem.children || []) {
      const subMatches =
        sub.name.toUpperCase().includes(subjectCode.toUpperCase()) ||
        subjectCode.toUpperCase().includes(sub.name.split(" ")[0].toUpperCase());

      if (subMatches) {
        for (const blk of sub.children || []) {
          const blkClean = blk.name.toLowerCase().replace(/[-_ ]/g, "");
          const reqBlkClean = blockName.toLowerCase().replace(/[-_ ]/g, "");

          if (blkClean.includes(reqBlkClean) || reqBlkClean.includes(blkClean)) {
            for (const u of blk.children || []) {
              const uClean = u.name.toLowerCase().replace(/[-_ ]/g, "");
              const reqUClean = unitFileName.toLowerCase().replace(/[-_ ]/g, "");

              if (uClean === reqUClean || uClean.includes(reqUClean) || reqUClean.includes(uClean)) {
                return encodeURI(u.path);
              }
            }
          }
        }

        // Fallback: search anywhere inside this subject for the unit
        for (const blk of sub.children || []) {
          for (const u of blk.children || []) {
            const uClean = u.name.toLowerCase().replace(/[-_ ]/g, "");
            const reqUClean = unitFileName.toLowerCase().replace(/[-_ ]/g, "");
            if (uClean === reqUClean) {
              return encodeURI(u.path);
            }
          }
        }
      }
    }
  }

  // 2. Global fallback across catalog if subject code had slight typo
  for (const sem of catalog) {
    for (const sub of sem.children || []) {
      for (const blk of sub.children || []) {
        for (const u of blk.children || []) {
          if (
            u.type === "file" &&
            u.name.toLowerCase().replace(/[-_ ]/g, "") === unitFileName.toLowerCase().replace(/[-_ ]/g, "")
          ) {
            return encodeURI(u.path);
          }
        }
      }
    }
  }

  // 3. Fallback to /Unit-1.pdf
  return "/Unit-1.pdf";
}

/**
 * Generate a clean, structured Auto-Tutor curriculum for any BCA unit.
 * If dedicated curriculum exists (e.g. BCS-012 Determinants or BCS-111 Computer Basics), it loads high-fidelity lessons.
 * Otherwise, it creates high-yield structured micro-lessons for that unit's topics.
 */
export function getCurriculumForUnit(
  subjectCode: string,
  blockName: string,
  unitFileName: string,
  unitDisplayName: string
): DetailedTutorLesson[] {
  // Case 0: Official Previous Year Question Paper (PYP)
  if (
    unitFileName.toLowerCase().includes("bcs-012") &&
    (unitFileName.toLowerCase().includes("june") || unitFileName.toLowerCase().includes("dec"))
  ) {
    return BCS012_JUNE2026_PYP_CURRICULUM;
  }

  // Case A: BCS-012 Unit 1 (Determinants) Textbook
  if (
    (subjectCode.includes("BCS-012") || subjectCode.includes("BCS012")) &&
    unitDisplayName.toLowerCase().includes("determinant")
  ) {
    return UNIT1_FULL_CURRICULUM;
  }

  // Case B: BCS-111 / BCS-011 Unit 1 (Computer Origin & Applications)
  if (
    (subjectCode.includes("BCS-111") || subjectCode.includes("BCS-011")) &&
    (unitDisplayName.toLowerCase().includes("origin") || unitFileName.toLowerCase().includes("unit-1"))
  ) {
    // Note: The physical PDF has 2 title/structure cover pages, so content begins at page 3.
    // Offset each lesson's target page (+2) so the PDF navigates to the exact topic section.
    return unit1Lessons.slice(0, 15).map((l, idx) => ({
      id: idx + 1,
      pdfPage: Math.min(22, l.pdfPage + 2),
      sectionCode: `1.${idx + 1}`,
      title: `${l.lessonNumber}. ${l.title}`,
      conceptHeading: l.hinglishTitle,
      explanation: `${l.content.english}\n\n**Hinglish Samajh:**\n${l.content.hinglish}`,
      keyExamTakeaways: l.keyPoints,
      checkpoint: {
        type: "mcq",
        question: l.mcq.english.question,
        options: l.mcq.english.options,
        correctAnswer: l.mcq.english.correctAnswer,
        explanation: l.mcq.english.explanation,
      },
    }));
  }

  // Case C: Dynamic high-yield curriculum synthesized for the chosen unit
  const baseTitle = unitDisplayName || unitFileName.replace(/\.pdf$/i, "");
  
  return [
    {
      id: 1,
      pdfPage: 1,
      sectionCode: "1.0",
      title: `${baseTitle}: Introduction & Objectives`,
      conceptHeading: `Overview of ${baseTitle}`,
      explanation: `Welcome to **${baseTitle}** under **${subjectCode}** (${blockName}).\n\nIn this unit, we will systematically study every core section outlined in the official IGNOU syllabus. The AI Tutor navigates the original study material page-by-page as you complete checkpoints.`,
      keyExamTakeaways: [
        `Understand foundational definitions of ${baseTitle}`,
        `Identify real-world computing & engineering applications`,
        `Directly aligns with IGNOU terminal examination question patterns`,
      ],
      checkpoint: {
        type: "mcq",
        question: `What is the primary objective of studying "${baseTitle}" in ${subjectCode}?`,
        options: [
          `To master foundational concepts and pass IGNOU semester evaluations`,
          `Only for optional non-credit reading`,
          `It is deprecated from the BCA syllabus`,
          `None of the above`,
        ],
        correctAnswer: 0,
        explanation: `By following the official IGNOU BCA syllabus, mastering these unit objectives guarantees core subject competence.`,
      },
    },
    {
      id: 2,
      pdfPage: 3,
      sectionCode: "1.1",
      title: `${baseTitle}: Core Principles & Structure`,
      conceptHeading: `Architectural & Theoretical Foundation`,
      explanation: `Here we dive into the theoretical framework of **${baseTitle}**.\n\nEvery concept in this section forms building blocks for downstream practicals, lab exercises, and terminal examination questions. Pay close attention to standard terminology and structural diagrams shown on PDF Page 3.`,
      keyExamTakeaways: [
        `Learn the essential building blocks and structural conventions`,
        `Relate system components with practical implementations`,
      ],
      checkpoint: {
        type: "mcq",
        question: `Why is understanding the structural architecture of ${baseTitle} essential?`,
        options: [
          `It enables problem solving, algorithm design, and conceptual clarity`,
          `It only applies to historical legacy mainframes`,
          `It has no relation to computer science`,
          `None of the above`,
        ],
        correctAnswer: 0,
        explanation: `Theoretical principles provide the foundation for practical computing, programming, and system design.`,
      },
    },
    {
      id: 3,
      pdfPage: 5,
      sectionCode: "1.2",
      title: `${baseTitle}: Detailed Analysis & Methodologies`,
      conceptHeading: `In-depth Methods & Step-by-Step Flow`,
      explanation: `In this section (referenced on PDF Page 5), we analyze standard procedures, methodologies, and case scenarios.\n\nMake sure to review the diagrams, flowcharts, or equations presented in this chapter.`,
      keyExamTakeaways: [
        `Memorize the stepwise procedure for solving unit problems`,
        `Note recurring exam themes from previous year question papers`,
      ],
      checkpoint: {
        type: "mcq",
        question: `When answering 10-mark questions in IGNOU exams on ${baseTitle}, what fetches maximum marks?`,
        options: [
          `Clear step-by-step methodology, proper diagrams, and accurate definitions`,
          `Writing vague one-word answers without explanations`,
          `Skipping theoretical definitions completely`,
          `Writing unrelated content`,
        ],
        correctAnswer: 0,
        explanation: `IGNOU evaluators look for structured answers with diagrams, definitions, and step-by-step methodologies.`,
      },
    },
    {
      id: 4,
      pdfPage: 8,
      sectionCode: "1.3",
      title: `${baseTitle}: Check Your Progress & Terminal Exercises`,
      conceptHeading: `Self-Assessment & Exam Question Review`,
      explanation: `This section consolidates all Self-Check / Check Your Progress exercises for **${baseTitle}**.\n\nPracticing these questions builds confidence for both assignments and term-end examinations.`,
      keyExamTakeaways: [
        `Always attempt "Check Your Progress" at the end of each section`,
        `Solutions provided at the end of the unit serve as model answers`,
      ],
      checkpoint: {
        type: "mcq",
        question: `Where are the official model answers for "Check Your Progress" questions found in the PDF?`,
        options: [
          `In the "Answers to Check Your Progress" section at the end of the unit`,
          `They are never provided in IGNOU materials`,
          `Only in external unauthorized guides`,
          `None of the above`,
        ],
        correctAnswer: 0,
        explanation: `IGNOU course materials always include complete model answers in Section 'Answers to Check Your Progress' towards the end of each unit.`,
      },
    },
  ];
}
