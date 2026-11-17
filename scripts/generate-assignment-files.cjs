const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');
const PptxGenJS = require('pptxgenjs');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, HeadingLevel, BorderStyle } = require('docx');

const outputDir = path.join(__dirname, '../public/downloads/bcsl-013');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// ==========================================
// 1. GENERATE EXCEL FILE (.xlsx) FOR Q4
// ==========================================
function generateExcel() {
  const data = [
    ["Student Name", "Marks in Hindi out of 200", "Marks in Maths out of 200", "Marks in Finance out of 400", "Total (out of 800) (T)", "Percentage of Marks (P)", "Division (D)"],
    ["Arvind", 150, 150, 300, { f: "SUM(B2:D2)" }, { f: "(E2/800)*100" }, { f: 'IF(F2>=75, "1st with Distinction", IF(F2>=60, "1st Division", IF(F2>=50, "2nd Division", IF(F2>=35, "3rd Division", "Fail"))))' }],
    ["Ajay", 165, 145, 320, { f: "SUM(B3:D3)" }, { f: "(E3/800)*100" }, { f: 'IF(F3>=75, "1st with Distinction", IF(F3>=60, "1st Division", IF(F3>=50, "2nd Division", IF(F3>=35, "3rd Division", "Fail"))))' }],
    ["Rehman", 160, 136, 250, { f: "SUM(B4:D4)" }, { f: "(E4/800)*100" }, { f: 'IF(F4>=75, "1st with Distinction", IF(F4>=60, "1st Division", IF(F4>=50, "2nd Division", IF(F4>=35, "3rd Division", "Fail"))))' }],
    ["Roger", 145, 149, 190, { f: "SUM(B5:D5)" }, { f: "(E5/800)*100" }, { f: 'IF(F5>=75, "1st with Distinction", IF(F5>=60, "1st Division", IF(F5>=50, "2nd Division", IF(F5>=35, "3rd Division", "Fail"))))' }],
    ["Samay", 135, 154, 250, { f: "SUM(B6:D6)" }, { f: "(E6/800)*100" }, { f: 'IF(F6>=75, "1st with Distinction", IF(F6>=60, "1st Division", IF(F6>=50, "2nd Division", IF(F6>=35, "3rd Division", "Fail"))))' }],
    ["Baljeet", 130, 165, 350, { f: "SUM(B7:D7)" }, { f: "(E7/800)*100" }, { f: 'IF(F7>=75, "1st with Distinction", IF(F7>=60, "1st Division", IF(F7>=50, "2nd Division", IF(F7>=35, "3rd Division", "Fail"))))' }],
  ];

  const ws = XLSX.utils.aoa_to_sheet(data);
  ws['!cols'] = [{ wch: 16 }, { wch: 25 }, { wch: 25 }, { wch: 26 }, { wch: 22 }, { wch: 24 }, { wch: 24 }];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Student_Marks_List");
  
  const filePath = path.join(outputDir, "BCSL013_Q4_Student_Mark_List.xlsx");
  XLSX.writeFile(wb, filePath);
  console.log("Excel generated:", filePath);
}

// ==========================================
// 2. GENERATE POWERPOINT FILE (.pptx) FOR Q2
// ==========================================
async function generatePowerPoint() {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_16x9';

  // Common Theme Master Colors
  const bgColor = '0F172A';
  const textColor = 'F8FAFC';
  const accentColor = '38BDF8';
  const cardColor = '1E293B';

  const slidesData = [
    {
      title: "Advantages and Disadvantages of Using AI",
      sub: "BCSL-013 Computer Basics & PC Software Lab | Assignment 2026-27",
      bullets: [
        "Course Code: BCSL-013 (Semester-I)",
        "Topic: Critical Evaluation of Artificial Intelligence in Society",
        "Author: BCA Student (Demo Submission)"
      ],
      notes: "Welcome everyone. In this presentation, we explore both the transformative benefits and the operational risks associated with modern Artificial Intelligence."
    },
    {
      title: "1. Introduction to Artificial Intelligence",
      sub: "Foundations & Evolution",
      bullets: [
        "AI refers to computer systems engineered to simulate human intelligence and problem-solving.",
        "Major Domains: Machine Learning, Natural Language Processing, Computer Vision, and Robotics.",
        "Transitioned from rule-based algorithms to generative and autonomous foundation models."
      ],
      notes: "Artificial Intelligence combines computer science, robust datasets, and neural networks to enable cognitive decision-making."
    },
    {
      title: "2. Key Advantages: 24/7 Availability & Speed",
      sub: "Eliminating Human Cognitive Fatigue",
      bullets: [
        "Continuous 24x7 Operations: AI programs run uninterrupted without physical or mental exhaustion.",
        "High-Speed Processing: Analyzes massive gigabytes of structured data within milliseconds.",
        "Reduces Human Error: Ensures mathematical consistency across repetitive workflows."
      ],
      notes: "Unlike human teams requiring shift rotations, AI microservices provide continuous global coverage."
    },
    {
      title: "3. Key Advantages: Medicine & Precision",
      sub: "Transforming Healthcare and Scientific Discovery",
      bullets: [
        "Diagnostic Accuracy: AI image models detect radiographic anomalies in MRI/CT scans with high precision.",
        "Accelerated Drug Discovery: Simulates protein folding and molecular bonding in days rather than decades.",
        "Personalized Patient Treatments: Recommends therapies mapped to individual genetic markers."
      ],
      notes: "AI in healthcare assists doctors with diagnostic cross-checks, significantly reducing diagnostic turnaround times."
    },
    {
      title: "4. Disadvantages: High Capital Cost",
      sub: "Compute and Financial Entry Barriers",
      bullets: [
        "High Development Cost: Building foundation models requires millions in cloud GPUs and compute clusters.",
        "Maintenance & Upgrades: Demands ongoing software engineering to prevent data drift and model rot.",
        "Energy Consumption: Massive data centers consume immense electricity and cooling resources."
      ],
      notes: "The economic barrier limits high-end AI development to a small group of multinational technology corporations."
    },
    {
      title: "5. Disadvantages: Job Displacement & Bias",
      sub: "Socio-Economic & Algorithmic Concerns",
      bullets: [
        "Workforce Displacement: Routine data processing, customer support, and clerical jobs face automation.",
        "Data Hallucination: Language models can generate fabricated citations with absolute certainty.",
        "Algorithmic Bias: Models can amplify historical biases present in historical training datasets."
      ],
      notes: "Technological displacement demands proactive workforce reskilling and government policy protections."
    },
    {
      title: "6. Balancing Human Intuition with AI",
      sub: "The Human-in-the-Loop Framework",
      bullets: [
        "AI as an Assistant: Augmenting human intellect rather than completely replacing critical decision-makers.",
        "Ethical Guardrails: Mandating transparency, explainable AI (XAI), and strict data privacy regulations.",
        "Focus on Creative Synthesis: Humans provide empathy, ethical judgment, and contextual common sense."
      ],
      notes: "The future belongs to individuals and institutions that effectively collaborate with AI as cognitive assistants."
    },
    {
      title: "7. Conclusion & Summary",
      sub: "Final Verdict on AI Adoption",
      bullets: [
        "AI is an unprecedented technological leap offering immense productivity gains.",
        "Risks must be mitigated through thoughtful policy, ethical standards, and safety verification.",
        "Thank you! Session open for queries and evaluator discussion."
      ],
      notes: "Thank you for reviewing this presentation. I look forward to any questions on our findings."
    }
  ];

  slidesData.forEach((s, idx) => {
    const slide = pptx.addSlide();
    slide.background = { color: bgColor };

    // Slide Header
    slide.addText(s.title, {
      x: 0.8, y: 0.5, w: '85%', h: 0.8,
      fontSize: 22, bold: true, color: accentColor, fontFace: 'Arial'
    });

    slide.addText(s.sub, {
      x: 0.8, y: 1.1, w: '85%', h: 0.4,
      fontSize: 12, italic: true, color: '94A3B8', fontFace: 'Arial'
    });

    // Content Card
    slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: 0.8, y: 1.6, w: 11.5, h: 4.8,
      fill: { color: cardColor }, line: { color: '334155', width: 1.5 }
    });

    slide.addText(s.bullets.map(b => ({ text: b + "\n\n", options: { bullet: true, fontSize: 14, color: textColor } })), {
      x: 1.2, y: 1.9, w: 10.7, h: 4.2,
      fontFace: 'Arial'
    });

    // Speaker Notes
    slide.addNotes(s.notes);
  });

  const filePath = path.join(outputDir, "BCSL013_Q2_Advantages_Disadvantages_AI.pptx");
  await pptx.writeFile({ fileName: filePath });
  console.log("PowerPoint generated:", filePath);
}

// ==========================================
// 3. GENERATE WORD FILE (.docx) FOR Q3
// ==========================================
async function generateWordDoc() {
  const doc = new Document({
    sections: [{
      properties: {},
      children: [
        new Paragraph({
          text: "IGNOU BCA (Semester-I) — BCSL-013 Lab Assignment",
          heading: HeadingLevel.TITLE,
        }),
        new Paragraph({
          text: "Question 3: Comprehensive Report on 'Use of AI in Learning'",
          heading: HeadingLevel.HEADING_1,
        }),
        new Paragraph({
          children: [
            new TextRun({ text: "Academic Session: 2026 - 2027\n", bold: true }),
            new TextRun({ text: "Document Structure: Multi-level feature list, Tool Comparison Table, and Analytical Essay.\n\n" }),
          ]
        }),

        // 1. Multi-level List
        new Paragraph({
          text: "1. Multi-Level List of AI Features in Education",
          heading: HeadingLevel.HEADING_2,
        }),
        new Paragraph({ text: "1. Adaptive & Personalized Learning Systems", bullet: { level: 0 } }),
        new Paragraph({ text: "1.1 Dynamic Pace & Difficulty Adjustment", bullet: { level: 1 } }),
        new Paragraph({ text: "1.1.1 Diagnostic quizzes identifying student skill gaps", bullet: { level: 2 } }),
        new Paragraph({ text: "1.1.2 Automatic generation of remedial practice problem sets", bullet: { level: 2 } }),
        new Paragraph({ text: "1.2 Multimodal Content Generation", bullet: { level: 1 } }),
        new Paragraph({ text: "1.2.1 Audio text-to-speech for accessibility", bullet: { level: 2 } }),
        new Paragraph({ text: "1.2.2 Automatic conceptual diagram generation", bullet: { level: 2 } }),
        new Paragraph({ text: "2. Automated Assessment & Immediate Evaluation", bullet: { level: 0 } }),
        new Paragraph({ text: "2.1 Real-time code execution syntax and logic checking", bullet: { level: 1 } }),
        new Paragraph({ text: "2.2 Grammatical, structural, and stylistic scoring for essays", bullet: { level: 1 } }),

        // 2. Table of Tools
        new Paragraph({ text: "\n2. Educational AI Tools & Practical Applications", heading: HeadingLevel.HEADING_2 }),
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "AI Tool", bold: true })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Primary Educational Use Case", bold: true })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Target Beneficiaries", bold: true })] })] }),
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph("Google Gemini / ChatGPT")] }),
                new TableCell({ children: [new Paragraph("24/7 personal tutor, summarizing textbooks, explaining complex math theorems")] }),
                new TableCell({ children: [new Paragraph("Self-paced Distance Learners")] }),
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph("Khanmigo (Khan Academy)")] }),
                new TableCell({ children: [new Paragraph("Socratic tutoring guide that prompts students with hints instead of direct answers")] }),
                new TableCell({ children: [new Paragraph("K-12 & Undergraduate Scholars")] }),
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph("GitHub Copilot")] }),
                new TableCell({ children: [new Paragraph("Assisting computer science students in debugging syntax and understanding algorithms")] }),
                new TableCell({ children: [new Paragraph("BCA / MCA Coding Labs")] }),
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph("Grammarly AI")] }),
                new TableCell({ children: [new Paragraph("Tone checking, vocabulary enhancement, academic citation formatting")] }),
                new TableCell({ children: [new Paragraph("Thesis & Project Authors")] }),
              ]
            }),
          ]
        }),

        // 3. Analytical Paragraph
        new Paragraph({ text: "\n3. Analytical Perspective: Learning Without AI Tools", heading: HeadingLevel.HEADING_2 }),
        new Paragraph({
          text: "Learning without AI tools cultivates profound cognitive stamina, critical thinking, and unfiltered problem-solving resilience. When students interact directly with physical library textbooks, handwritten mathematical derivations, and collaborative peer discussions, they engage in deep reading and memory encoding that automated answer-generators often bypass. The friction of struggling through a complex algorithm or hunting through multiple encyclopedias develops patience, analytical synthesis, and original research methodology—virtues that prevent students from becoming passively dependent on algorithmic shortcuts."
        }),

        // 4. Flyer Section
        new Paragraph({ text: "\n4. Flyer Content: 'Learning Through Open University System'", heading: HeadingLevel.HEADING_2 }),
        new Paragraph({
          children: [
            new TextRun({ text: "LEARNING THROUGH OPEN UNIVERSITY SYSTEM\n", bold: true, size: 28 }),
            new TextRun({ text: "Break Boundaries • Learn at Your Own Pace • Earn Recognized UGC-DEB Accredited Degrees\n\n" }),
            new TextRun({ text: "• 100% Flexible Scheduling: Study while maintaining full-time professional commitments.\n" }),
            new TextRun({ text: "• Affordable Quality Education: Nominal semester fees with digital study resources.\n" }),
            new TextRun({ text: "• Pan-India Network: Hundreds of examination and regional study support centers.\n\n" }),
            new TextRun({ text: "Admissions Open for July & January Academic Cycles.\nVisit: https://ignou.ac.in\n" }),
          ]
        })
      ]
    }]
  });

  const buffer = await Packer.toBuffer(doc);
  const filePath = path.join(outputDir, "BCSL013_Q3_Use_of_AI_in_Learning.docx");
  fs.writeFileSync(filePath, buffer);
  console.log("Word doc generated:", filePath);
}

(async () => {
  generateExcel();
  await generatePowerPoint();
  await generateWordDoc();
  console.log("All assignment files generated successfully in public/downloads/bcsl-013!");
})();
