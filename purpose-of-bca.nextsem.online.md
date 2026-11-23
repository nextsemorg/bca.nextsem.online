# Purpose & Comprehensive Roadmap of bca.nextsem.online

Reference Sources:
- [eGyanKosh Bachelor's Degree Programmes (Handle 123456789/390)](https://egyankosh.ac.in/handle/123456789/390)
- Local Platform Database: `http://localhost:3003/` & `src/data/bcaCoursesData.ts`

---

## 1. Core Vision & Objective (Interactive Gemini-Style AI Tutor)

`bca.nextsem.online` ka student-centric model:
> **"User ko kuch search ya mehnat na karni pade — bas apni Semester, Subject aur PDF book select kare, aur AI khud ba khud First Topic se shuru karke step-by-step bilkul ek personal teacher (Gemini Tutor) ki tarah guide kare."**

### Guided Interactive Learning Flow:
1. **Topic-by-Topic Walkthrough**:
   - AI pehle section (e.g. *1.0 Introduction → 1.2 Determinants of Order 2*) ko clear, easy language me samjhata hai.
2. **Mid-Lesson Checkpoint Questions (Continuous Active Learning)**:
   - Topic khatam hote hi ruk kar student se poochta hai: *"Aage badhne se pehle bataiye: Agar determinant me do rows same ho jayein to value kya hogi?"*
   - Interactive formats:
     - 📝 **MCQs** (Single / Multi-choice)
     - ✏️ **Fill in the Blanks** (Formula inputs, missing terms)
     - ❓ **Doubt Resolution**: *"Koi doubt hai isme ya agle step par chalein?"*
3. **Adaptive Progression**:
   - Jaise hi student answer karta hai ya doubt clear hota hai, AI automatically PDF ke next page/topic par proceed kar deta hai.

---

## 2. All Tasks Completed in This Session (Ab Tak Ka Pura Kaam)

- [x] **A. Google AI Overviews Studio Layout Built** (`/ai-pdf-reader`):
  - Exact Google Search Generative Experience format with bold sentence leads, authoritative academic explanations, and pill citation badges (`eGyanKosh Unit-1 +1`, `IGNOU BCS-012 +2`).
- [x] **B. KaTeX High-Fidelity Mathematical Notation**:
  - `katex` package integrated for display math (`$$...$$`) and inline math (`$...$`).
  - True determinant matrices:
    $$\begin{vmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{vmatrix}$$
  - Algebraic formulas: $C_{ij} = (-1)^{i+j} M_{ij}$, $x = \frac{D_1}{D}$, $ad - bc$.
- [x] **C. Clean First-Time Welcome Screen**:
  - Default dummy state eliminated; students see a clean, welcoming launch screen guiding them on how to interact or start.
- [x] **D. Eliminating Ugly Browser Scrollbars**:
  - Removed native browser scrollbars from the syllabus navigation strip (`scrollbar-none`, `[scrollbar-width:none]`).
  - Added clean Left (`<`) and Right (`>`) navigation chevrons for smooth scrolling.
- [x] **E. Universal BCA Semester & Subject Selector Modal**:
  - **"Change Subject / Sem"** modal supporting **Semesters 1 through 5**.
  - All subjects mapped to blocks and units (`BCS-111`, `BCS-012`, `MCS-211`, etc.) from `src/data/bcaCoursesData.ts`.
- [x] **F. Google Lens Snip Tool**:
  - Transparent pointer-capture overlay layer (`z-50`) allowing rectangular drag selection across the PDF viewer.

---

## 3. /learn Learnings & Architecture Patterns (Persisted Knowledge)

1. **Passive vs Active Learning Principle**:
   - Sirf static notes dikhane se student passive ho jata hai. NextSem AI proactive teaching (Explanation → Interactive Question → Fill in the Blank → Doubt Check → Next Topic) maximum engagement aur retention deta hai.
2. **Strict PDF Topic Synchronization Rule (CRITICAL)**:
   - Topic aur PDF page ka 1-to-1 match hona strictly mandatory hai. E.g., IGNOU printed book ke cover page aur unit structure indexing ki wajah se content page offset (+2) hota hai. Har lesson ka `pdfPage` physical PDF page index se match hona chahiye taaki jab user "Lesson 9: 4th Generation Computers" par ho toh PDF strictly page 7 (Section 1.3.4 Fourth Generation) par open ho, na ki page 5 (Section 1.2 History) par.
3. **Brand Consistency**:
   - Platform par generic AI ya external naming ki jagah exclusively **NextSem AI Tutor** aur **NS Lens** with official NextSem logo branding use ki jati hai.
4. **KaTeX Integration Standard**:
   - `katex/dist/katex.min.css` component level par load honi chahiye taaki formula typography perfectly aligned rahe.
5. **Iframe Drag Capture Isolation**:
   - Iframe natively mouse drag events consume kar leta hai; NS Lens jaisa selection banane ke liye iframe ke upar conditionally transparent overlay mount karna zaroori hota hai jab lens active ho.
6. **Course Hierarchy Data**:
   - `src/data/bcaCoursesData.ts` and `src/data/bcaPdfCatalog.json` act as the single source of truth for BCA Semesters 1 to 5, mapping code, name, blocks and 296 unit PDF files.

---

## 4. Next Milestone: Proactive Gemini Tutor Mode (Agla Kaam)

- [ ] **1. Step-by-Step Guided Tutor Engine**:
  - "Start Auto-Tutor" mode button jo Unit ke Page 1 se shuru karke explanation + question loop chalaye.
- [ ] **2. Fill-in-the-Blanks Interactive Component**:
  - Mathematical equations me missing values fill karne ka widget (e.g., $|A| = ad - \underline{\hspace{1cm}}$).
- [ ] **3. Student Voice / Text Doubt Box**:
  - Beech-beech me student ka doubt sun kar specifically explain karna aur fir original topic flow me wapas aana.
- [ ] **4. Progress Tracker (0% to 100%)**:
  - Har unit ka completion percentage track karna jaise-jaise student topics aur questions solve karta jaye.
