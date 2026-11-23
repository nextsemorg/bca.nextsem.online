export interface TutorCheckpoint {
  type: "mcq" | "fill-blank" | "guided-answer";
  question: string;
  options?: string[];
  correctAnswer?: string | number;
  explanation: string;
  hint?: string;
  targetWordCount?: 30 | 50 | 120 | 150 | 300;
  starterText?: string;
  keyPhrasesToInclude?: string[];
}

export interface DetailedTutorLesson {
  id: number;
  pdfPage: number;
  sectionCode: string;
  title: string;
  conceptHeading: string;
  explanation: string;
  mathFormula?: string;
  bookExample?: string;
  keyExamTakeaways: string[];
  checkpoint: TutorCheckpoint;
}

export const UNIT1_FULL_CURRICULUM: DetailedTutorLesson[] = [
  {
    id: 1,
    pdfPage: 1,
    sectionCode: "1.0 & 1.1",
    title: "1.0 Introduction & Objectives",
    conceptHeading: "What is a Determinant & Why Do We Need It?",
    explanation:
      "A determinant is a square array of numbers symbolizing the sum of certain products of these numbers. In modern computer science and mathematics, determinants arise directly in connection with systems of linear equations.\n\nA determinant of order $n$ contains strictly $n$ rows and $n$ columns ($n \\times n$). If a matrix is rectangular (e.g. $2 \\times 3$), its determinant CANNOT exist.",
    mathFormula: "A_{n \\times n} \\implies \\det(A) \\text{ or } |A|",
    bookExample:
      "For linear equations $a_1x + b_1 = 0$ and $a_2x + b_2 = 0$ to have a common solution, the condition $a_1b_2 - a_2b_1 = 0$ must hold, which is written as $|a_1\\;b_1;\\;a_2\\;b_2| = 0$.",
    keyExamTakeaways: [
      "Determinants only exist for square matrices ($n \\times n$)",
      "It represents a unique scalar value, not a table or matrix",
      "Essential for solving $n$ simultaneous equations in $n$ unknowns",
    ],
    checkpoint: {
      type: "mcq",
      question: "Which of the following matrices can have a valid determinant?",
      options: [
        "A square matrix of order 3×3",
        "A rectangular matrix of size 2×3",
        "A single row vector of size 1×4",
        "Any matrix of arbitrary dimensions",
      ],
      correctAnswer: 0,
      explanation: "By definition in Section 1.0, determinants are strictly defined only for square matrices (n = number of rows = number of columns).",
    },
  },
  {
    id: 2,
    pdfPage: 2,
    sectionCode: "1.2",
    title: "1.2 Determinants of Order 2",
    conceptHeading: "Cross-Multiplication Rule (2×2)",
    explanation:
      "A determinant of order 2 has 2 horizontal rows ($R_1, R_2$) and 2 vertical columns ($C_1, C_2$). Its evaluation is calculated by multiplying the primary diagonal elements ($a_{11} \\times a_{22}$) and subtracting the product of the secondary diagonal elements ($a_{12} \\times a_{21}$).",
    mathFormula: "|A| = \\begin{vmatrix} a_{11} & a_{12} \\\\ a_{21} & a_{22} \\end{vmatrix} = a_{11}a_{22} - a_{12}a_{21}",
    bookExample:
      "Example: Evaluate $\\begin{vmatrix} 4 & -2 \\\\ 3 & 5 \\end{vmatrix}$.\nSolution: $(4 \\times 5) - (-2 \\times 3) = 20 - (-6) = 20 + 6 = 26$.",
    keyExamTakeaways: [
      "Primary diagonal is positive (+), secondary diagonal is negative (-)",
      "Be careful with negative signs when subtracting",
    ],
    checkpoint: {
      type: "fill-blank",
      question: "Evaluate the order-2 determinant: $$\\begin{vmatrix} 5 & 2 \\\\ 3 & 4 \\end{vmatrix}$$ What is its value?",
      correctAnswer: "14",
      hint: "Multiply (5 * 4) and subtract (2 * 3)",
      explanation: "(5 * 4) - (2 * 3) = 20 - 6 = 14.",
    },
  },
  {
    id: 3,
    pdfPage: 3,
    sectionCode: "1.3",
    title: "1.3 Determinants of Order 3",
    conceptHeading: "Expanding 3×3 Determinants along Row 1 (R1)",
    explanation:
      "An order 3 determinant consists of 9 elements arranged in 3 rows and 3 columns. To evaluate it along Row 1 ($R_1$), each element is multiplied by its 2×2 sub-determinant (minor) with alternating signs $(+ - +)$.",
    mathFormula:
      "\\Delta = a_{11} \\begin{vmatrix} a_{22} & a_{23} \\\\ a_{32} & a_{33} \\end{vmatrix} - a_{12} \\begin{vmatrix} a_{21} & a_{23} \\\\ a_{31} & a_{33} \\end{vmatrix} + a_{13} \\begin{vmatrix} a_{21} & a_{22} \\\\ a_{31} & a_{32} \\end{vmatrix}",
    bookExample:
      "Evaluate $\\begin{vmatrix} 1 & 2 & 4 \\\\ -1 & 3 & 0 \\\\ 4 & 1 & 0 \\end{vmatrix}$. Expanding along Column 3 ($C_3$): $4(-1 - 12) - 0 + 0 = 4(-13) = -52$.",
    keyExamTakeaways: [
      "Alternating signs pattern for Row 1: (+, -, +)",
      "You can expand along ANY row or column; the result is identical",
      "Always choose the row or column with the maximum number of zeroes to minimize arithmetic!",
    ],
    checkpoint: {
      type: "mcq",
      question: "Why is expanding along a row containing zeroes preferred in exams?",
      options: [
        "Terms containing 0 vanish (0 * minor = 0), reducing calculation time",
        "It changes the determinant value to a positive integer",
        "It eliminates the need for matrix inversion",
        "Zeroes alter the sign convention to (+ + +)",
      ],
      correctAnswer: 0,
      explanation: "Since 0 multiplied by any minor equals 0, choosing a row/column with zeroes reduces the number of 2×2 calculations.",
    },
  },
  {
    id: 4,
    pdfPage: 6,
    sectionCode: "1.4",
    title: "1.4 Minors & Cofactors",
    conceptHeading: "Sub-determinants ($M_{ij}$) & Signed Cofactors ($C_{ij}$)",
    explanation:
      "1. **Minor ($M_{ij}$)**: The determinant of the submatrix obtained by deleting the $i^{\\text{th}}$ row and $j^{\\text{th}}$ column containing element $a_{ij}$.\n2. **Cofactor ($C_{ij}$)**: The minor multiplied by the positional sign factor $(-1)^{i+j}$.",
    mathFormula: "C_{ij} = (-1)^{i+j} M_{ij}",
    bookExample:
      "If element $a_{12}$ has minor $M_{12} = 7$, then its cofactor $C_{12} = (-1)^{1+2}(7) = (-1)^3(7) = -7$.",
    keyExamTakeaways: [
      "If $(i + j)$ is even $\\implies C_{ij} = +M_{ij}$",
      "If $(i + j)$ is odd $\\implies C_{ij} = -M_{ij}$",
      "The matrix of cofactors $[C_{ij}]$ transposed gives the Adjoint matrix: $\\operatorname{adj}(A) = [C_{ij}]^T$",
    ],
    checkpoint: {
      type: "guided-answer",
      question: "Exam Question (Short Definition - ~30 Words): Define the mathematical difference between a Minor and a Cofactor. Complete the guided answer:",
      targetWordCount: 30,
      starterText: "A minor M_ij is the sub-determinant formed by deleting row i and column j, while the cofactor C_ij incorporates the sign factor ",
      keyPhrasesToInclude: ["(-1)", "sign", "row"],
      explanation: "A minor is simply the sub-determinant, while a cofactor incorporates the sign factor (-1)^(i+j).",
      hint: "Explain how positional signs (-1)^(i+j) convert a minor into a cofactor (~30 words total).",
    },
  },
  {
    id: 5,
    pdfPage: 7,
    sectionCode: "1.4 (P1-P3)",
    title: "Properties of Determinants (P1, P2, P3)",
    conceptHeading: "Transpose, Row Swap & Zero Properties",
    explanation:
      "• **Property 1 (Invariance)**: The value of a determinant remains unchanged if its rows and columns are interchanged: $|A^T| = |A|$.\n• **Property 2 (Sign Reversal)**: If any two rows (or columns) are interchanged, the sign of the determinant changes: $|A'| = -|A|$.\n• **Property 3 (Zero Property)**: If any two rows (or columns) are identical, the determinant value vanishes to zero: $|A| = 0$.",
    mathFormula: "|A^T| = |A|, \\quad R_i \\leftrightarrow R_j \\implies -|A|, \\quad R_i = R_j \\implies |A| = 0",
    bookExample:
      "$$\\begin{vmatrix} 2 & 3 & 4 \\\\ 2 & 3 & 4 \\\\ 1 & 5 & 7 \\end{vmatrix} = 0 \\quad (\\text{Since } R_1 = R_2)$$",
    keyExamTakeaways: [
      "Spotting identical rows instantly solves 5-mark determinant questions without expanding!",
      "Row interchange multiplies determinant by $-1$",
    ],
    checkpoint: {
      type: "mcq",
      question: "If we swap Row 1 and Row 3 in a determinant with value 15, what will be the new value?",
      options: ["-15", "+15", "0", "1/15"],
      correctAnswer: 0,
      explanation: "By Property 2, interchanging any two rows or columns reverses the sign: 15 becomes -15.",
    },
  },
  {
    id: 6,
    pdfPage: 8,
    sectionCode: "1.4 (P4-P6)",
    title: "Properties of Determinants (P4, P5, P6)",
    conceptHeading: "Scalar Factoring & Elementary Operations",
    explanation:
      "• **Property 4 (Scalar Multiplier)**: Multiplying every element of a single row or column by a scalar $k$ multiplies the whole determinant by $k$.\n• **Property 5 (Additive Decomposition)**: A determinant whose elements in any row are sums of two terms can be expressed as the sum of two determinants.\n• **Property 6 (Invariance under Operations)**: The determinant value remains completely unchanged if to any row/column we add a scalar multiple of another row/column: $R_i \\to R_i + k R_j$.",
    mathFormula: "R_i \\to R_i + k R_j \\implies |A'| = |A|",
    bookExample:
      "Applying $C_1 \\to C_1 + C_2 + C_3$ allows factoring out $(a + b + c)$ from the entire first column, simplifying the remaining determinant to zeroes.",
    keyExamTakeaways: [
      "Property 6 ($R_i \\to R_i + k R_j$) is the most frequently used operation in exam proofs",
      "You can factor common numbers from a SINGLE row without dividing other rows",
    ],
    checkpoint: {
      type: "mcq",
      question: "Does applying the operation R2 → R2 - 3*R1 change the final value of the determinant?",
      options: [
        "No, the value remains exactly the same (Property 6)",
        "Yes, it multiplies the value by -3",
        "Yes, it divides the value by 3",
        "It forces the determinant to 0",
      ],
      correctAnswer: 0,
      explanation: "Property 6 guarantees that adding or subtracting scalar multiples of one row to another preserves the determinant value completely.",
    },
  },
  {
    id: 7,
    pdfPage: 12,
    sectionCode: "1.5 (Area)",
    title: "1.5 Application: Area of a Triangle",
    conceptHeading: "Evaluating Geometric Area & Collinear Points",
    explanation:
      "The area of a triangle whose vertices are $A(x_1, y_1)$, $B(x_2, y_2)$, and $C(x_3, y_3)$ is evaluated using an order 3 determinant enclosed in absolute value bars.",
    mathFormula: "\\text{Area} = \\frac{1}{2} \\left| \\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix} \\right|",
    bookExample:
      "Find area with vertices $(2, 7), (1, 1), (10, 8)$:\n$\\Delta = \\frac{1}{2} [ 2(1 - 8) - 7(1 - 10) + 1(8 - 10) ] = \\frac{1}{2} [-14 + 63 - 2] = \\frac{47}{2} = 23.5 \\text{ sq units}$.",
    keyExamTakeaways: [
      "Collinear condition: Three points lie on a straight line if and only if $\\text{Area} = 0$",
      "Always take the positive absolute value since geometric area cannot be negative",
    ],
    checkpoint: {
      type: "mcq",
      question: "What is the determinant condition for three points A, B, and C to be collinear?",
      options: [
        "The determinant with coordinates and column of 1s must equal 0",
        "The determinant must equal 1/2",
        "The determinant must be an imaginary number",
        "The determinant must equal the perimeter",
      ],
      correctAnswer: 0,
      explanation: "Three points are collinear if the triangle formed by them has zero area, meaning the determinant evaluates strictly to 0.",
    },
  },
  {
    id: 8,
    pdfPage: 16,
    sectionCode: "1.5 (Linear)",
    title: "1.5 Systems of Linear Equations",
    conceptHeading: "Matrix Representation: AX = B",
    explanation:
      "A system of three linear equations in three variables ($x, y, z$):\n$$\\begin{cases} a_1x + b_1y + c_1z = d_1 \\\\ a_2x + b_2y + c_2z = d_2 \\\\ a_3x + b_3y + c_3z = d_3 \\end{cases}$$\ncan be written in matrix notation as $AX = B$, where $A$ is the coefficient matrix, $X$ is the variable column vector, and $B$ is the constants vector.",
    mathFormula: "AX = B \\implies \\begin{bmatrix} a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\\\ a_3 & b_3 & c_3 \\end{bmatrix} \\begin{bmatrix} x \\\\ y \\\\ z \\end{bmatrix} = \\begin{bmatrix} d_1 \\\\ d_2 \\\\ d_3 \\end{bmatrix}",
    bookExample:
      "The determinant of matrix $A$ is denoted by $D = \\det(A)$. The system has a unique solution if and only if $D \\neq 0$.",
    keyExamTakeaways: [
      "Non-singular condition: $D \\neq 0$ guarantees a unique solution",
      "Homogeneous system: If $B = [0, 0, 0]^T$, $x=0, y=0, z=0$ is always a trivial solution",
    ],
    checkpoint: {
      type: "mcq",
      question: "When does the system of equations AX = B have a unique solution?",
      options: [
        "When det(A) ≠ 0 (determinant is non-zero)",
        "When det(A) = 0",
        "When B contains only negative values",
        "When order of A is 1×1",
      ],
      correctAnswer: 0,
      explanation: "A unique solution exists if and only if the coefficient matrix A is non-singular, meaning det(A) ≠ 0.",
    },
  },
  {
    id: 9,
    pdfPage: 17,
    sectionCode: "1.5 (Cramer)",
    title: "1.5 Cramer's Rule",
    conceptHeading: "Solving Linear Equations using Determinant Ratios",
    explanation:
      "Cramer's Rule computes each variable directly using determinant ratios:\n• $D$: Determinant of coefficient matrix $A$\n• $D_1$: Formed by replacing column 1 (x-coefficients) with constants $B$\n• $D_2$: Formed by replacing column 2 (y-coefficients) with constants $B$\n• $D_3$: Formed by replacing column 3 (z-coefficients) with constants $B$",
    mathFormula: "x = \\frac{D_1}{D}, \\quad y = \\frac{D_2}{D}, \\quad z = \\frac{D_3}{D} \\quad (D \\neq 0)",
    bookExample:
      "If $D = 5$, $D_1 = 10$, $D_2 = -5$, $D_3 = 20$:\nThen $x = 10/5 = 2$, $y = -5/5 = -1$, $z = 20/5 = 4$.",
    keyExamTakeaways: [
      "Direct 10-mark question in IGNOU Term End Exam (TEE)",
      "If $D = 0$ and any $D_i \\neq 0 \\implies$ Inconsistent (No solution)",
      "If $D = 0$ and all $D_i = 0 \\implies$ Infinitely many solutions",
    ],
    checkpoint: {
      type: "fill-blank",
      question: "In Cramer's Rule, if D = 4 and D1 = 12, what is the value of x = D1 / D?",
      correctAnswer: "3",
      hint: "Divide 12 by 4",
      explanation: "x = D1 / D = 12 / 4 = 3.",
    },
  },
  {
    id: 10,
    pdfPage: 24,
    sectionCode: "1.7",
    title: "1.7 Summary & Complete Exam Review",
    conceptHeading: "Unit-1 Determinants Master Review",
    explanation:
      "In this unit, we mastered:\n1. Determinant definition for square matrices ($2 \\times 2$ and $3 \\times 3$).\n2. Evaluation by minors $M_{ij}$ and cofactors $C_{ij} = (-1)^{i+j} M_{ij}$.\n3. The 6 fundamental invariant properties ($|A^T| = |A|$, row swap sign changes, identical rows $= 0$).\n4. Applications: Area of triangle and collinearity testing.\n5. Cramer's Rule for solving systems of linear equations.",
    mathFormula: "|A| = ad - bc, \\quad C_{ij} = (-1)^{i+j} M_{ij}, \\quad x = \\frac{D_1}{D}",
    keyExamTakeaways: [
      "Always simplify determinants with row operations before expanding",
      "Check that $D \\neq 0$ before applying Cramer's rule",
      "Full 24-page syllabus of BCS-012 Unit-1 completed!",
    ],
    checkpoint: {
      type: "mcq",
      question: "Which formula correctly represents the area of a triangle with vertices (x1, y1), (x2, y2), and (x3, y3)?",
      options: [
        "1/2 * |det with vertices and 1s column|",
        "det with vertices multiplied by 2",
        "ad - bc only",
        "x1*y1 + x2*y2 + x3*y3",
      ],
      correctAnswer: 0,
      explanation: "Area = 1/2 * | [x1 y1 1; x2 y2 1; x3 y3 1] |.",
    },
  },
];
