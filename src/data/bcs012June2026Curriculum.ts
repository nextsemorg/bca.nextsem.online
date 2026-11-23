import { DetailedTutorLesson } from "./unit1Curriculum";

export const BCS012_JUNE2026_PYP_CURRICULUM: DetailedTutorLesson[] = [
  {
    id: 1,
    pdfPage: 1,
    sectionCode: "Q1.(a) [5 Marks]",
    title: "Q1.(a) Determinant Evaluation Proof",
    conceptHeading: "Show that |1 a a²; 1 b b²; 1 c c²| = (a - b)(b - c)(c - a)",
    explanation:
      "This is Question 1.(a) on Page 1 of the official June 2026 BCS-012 exam paper (5 Marks, Compulsory).\n\n**Step-by-Step Complete Model Solution:**\n1. Let $\\Delta = \\begin{vmatrix} 1 & a & a^2 \\\\ 1 & b & b^2 \\\\ 1 & c & c^2 \\end{vmatrix}$.\n2. Apply row elementary operations to generate zeroes in the first column:\n   - $R_1 \\to R_1 - R_2 \\implies [0, \\; a-b, \\; a^2-b^2]$\n   - $R_2 \\to R_2 - R_3 \\implies [0, \\; b-c, \\; b^2-c^2]$\n3. Factor out $(a - b)$ from Row 1 and $(b - c)$ from Row 2:\n   $$\\Delta = (a - b)(b - c) \\begin{vmatrix} 0 & 1 & a+b \\\\ 0 & 1 & b+c \\\\ 1 & c & c^2 \\end{vmatrix}$$\n4. Expanding along Column 1 ($C_1$):\n   $$\\Delta = (a - b)(b - c) [ 1 \\cdot ((b + c) - (a + b)) ] = (a - b)(b - c)(c - a)$$\n**Hence Proved!**",
    mathFormula:
      "\\begin{vmatrix} 1 & a & a^2 \\\\ 1 & b & b^2 \\\\ 1 & c & c^2 \\end{vmatrix} = (a - b)(b - c)(c - a)",
    bookExample:
      "Exam Tip: Always apply R1 → R1 - R2 and R2 → R2 - R3 first. Never expand 3×3 directly without making two zeroes!",
    keyExamTakeaways: [
      "Classic cyclic determinant formula: (a-b)(b-c)(c-a)",
      "Standard 5-mark question repeated in almost every alternate IGNOU exam",
      "Always take common factors outside before expanding along column 1",
    ],
    checkpoint: {
      type: "mcq",
      question: "Which elementary row operations produce two zeroes in Column 1 for this proof?",
      options: [
        "R1 → R1 - R2 and R2 → R2 - R3",
        "R1 → R1 + R2 + R3",
        "C1 → C1 * 5",
        "R3 → R3 - 2*R1",
      ],
      correctAnswer: 0,
      explanation: "Applying R1 → R1 - R2 and R2 → R2 - R3 replaces the first elements (1 - 1 = 0), allowing direct 1×1 expansion along Column 1.",
    },
  },
  {
    id: 2,
    pdfPage: 2,
    sectionCode: "Q1.(b) [5 Marks]",
    title: "Q1.(b) Matrix Power Property (A² = 8A)",
    conceptHeading: "Show that A² = 8A for given symmetric matrix",
    explanation:
      "Located on Page 2 of the question paper.\n\n**Problem Statement:**\nGiven matrix $A$, compute $A^2 = A \\times A$ and demonstrate scalar equivalence $A^2 = 8A$.\n\n**Solution Procedure:**\n1. Multiply row by column for each matrix cell.\n2. Observe that every element in the resulting product is exactly 8 times the corresponding element in $A$.\n3. Factor out 8 from all cells: $A^2 = 8 [A] = 8A$.",
    mathFormula: "A^2 = A \\cdot A = 8A",
    keyExamTakeaways: [
      "Matrix multiplication is Row × Column",
      "Scalar factoring applies to every element of the matrix",
    ],
    checkpoint: {
      type: "fill-blank",
      question: "If A² = 8A, what scalar multiple can be factored out from the matrix?",
      correctAnswer: "8",
      hint: "Look at the coefficient on the right side of A² = 8A",
      explanation: "Factoring out scalar 8 gives A² = 8A.",
    },
  },
  {
    id: 3,
    pdfPage: 2,
    sectionCode: "Q1.(c) [5 Marks]",
    title: "Q1.(c) Mathematical Induction Proof",
    conceptHeading: "Principle of Mathematical Induction (PMI)",
    explanation:
      "Exam Page 2: Proving statements for all natural numbers $n \\in \\mathbb{N}$ using PMI.\n\n**3 Mandatory Steps for 5 Marks:**\n1. **Base Step**: Verify for $n = 1$. Show $LHS = RHS$.\n2. **Inductive Hypothesis**: Assume statement $P(k)$ is true for $n = k$.\n3. **Inductive Step**: Prove that $P(k+1)$ is true using $P(k)$.",
    mathFormula: "P(1) \\text{ is true} \\;\\land\\; [P(k) \\implies P(k+1)] \\implies P(n) \\; \\forall n \\in \\mathbb{N}",
    keyExamTakeaways: [
      "Always write 'Assume P(k) is true' explicitly",
      "Add (k+1) term to both sides of the inductive hypothesis",
    ],
    checkpoint: {
      type: "mcq",
      question: "What is the first step in any proof by Principle of Mathematical Induction?",
      options: [
        "Base Step: Verify the formula for n = 1",
        "Assume n = infinity",
        "Differentiate the equation",
        "Integrate from 0 to 1",
      ],
      correctAnswer: 0,
      explanation: "Every induction proof must begin with verifying the Base Case (n = 1).",
    },
  },
  {
    id: 4,
    pdfPage: 3,
    sectionCode: "Q2.(a) [5 Marks]",
    title: "Q2.(a) Vector Angle & Coordinate Geometry",
    conceptHeading: "Angle Between Two Vectors & Dot Product",
    explanation:
      "Page 3 of June 2026 Exam Paper: Find the angle $\\theta$ between two vectors $\\vec{a}$ and $\\vec{b}$.\n\n**Formula:**\n$$\\cos \\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| |\\vec{b}|}$$\n\n**Step-by-Step:**\n1. Calculate scalar dot product $\\vec{a} \\cdot \\vec{b} = a_1b_1 + a_2b_2 + a_3b_3$.\n2. Compute magnitudes $|\\vec{a}| = \\sqrt{a_1^2 + a_2^2 + a_3^2}$ and $|\\vec{b}| = \\sqrt{b_1^2 + b_2^2 + b_3^2}$.\n3. Divide dot product by magnitude product to obtain $\\theta = \\cos^{-1}(\\dots)$.",
    mathFormula: "\\cos \\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| |\\vec{b}|}",
    keyExamTakeaways: [
      "If dot product is 0, vectors are perpendicular (θ = 90°)",
      "Magnitude is always the positive square root of sum of squares",
    ],
    checkpoint: {
      type: "mcq",
      question: "If the dot product of two non-zero vectors is 0, what is the angle between them?",
      options: ["90° (Perpendicular)", "0° (Parallel)", "180° (Opposite)", "45°"],
      correctAnswer: 0,
      explanation: "cos(θ) = 0 implies θ = 90° (vectors are orthogonal / perpendicular).",
    },
  },
  {
    id: 5,
    pdfPage: 4,
    sectionCode: "Q3.(a) [5 Marks]",
    title: "Q3.(a) Cramer's Rule for Linear Systems",
    conceptHeading: "Solving 3x + y + z = 6, x + y = 3 using Determinants",
    explanation:
      "Page 4: Linear System solution via Cramer's Rule.\n\n**Cramer's Rule Formulas:**\n$$x = \\frac{D_x}{D}, \\quad y = \\frac{D_y}{D}, \\quad z = \\frac{D_z}{D}$$\nWhere $D$ is the coefficient determinant and $D_x, D_y, D_z$ are formed by replacing corresponding columns with constant terms.",
    mathFormula: "x = \\frac{D_x}{D}, \\quad y = \\frac{D_y}{D}, \\quad z = \\frac{D_z}{D} \\quad (D \\neq 0)",
    keyExamTakeaways: [
      "Cramer's Rule only works when D ≠ 0 (unique solution)",
      "If D = 0 and Dx = Dy = Dz = 0, system has infinitely many solutions",
    ],
    checkpoint: {
      type: "mcq",
      question: "Under what condition does Cramer's Rule give a unique solution?",
      options: ["D ≠ 0", "D = 0", "D < 0 only", "Dx = 0 only"],
      correctAnswer: 0,
      explanation: "Division by determinant requires D ≠ 0 to yield unique finite values for x, y, and z.",
    },
  },
];
