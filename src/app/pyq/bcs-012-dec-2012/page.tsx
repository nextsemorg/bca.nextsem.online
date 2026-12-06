"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, CheckCircle2, ExternalLink, FileText, Sparkles } from "lucide-react";
import MathText from "@/components/MathText";

interface SolvedSubQuestion {
  label: string;
  marks: number;
  question: string;
  steps: string[];
  answer: string;
}

interface QuestionGroup {
  id: string;
  title: string;
  badge: string;
  marks: number;
  items: SolvedSubQuestion[];
}

const SOLVED_PAPER: QuestionGroup[] = [
  {
    id: "Q1",
    title: "Question 1 (Compulsory)",
    badge: "Compulsory • 8 × 5 = 40 Marks",
    marks: 40,
    items: [
      {
        label: "1(a)",
        marks: 5,
        question: "Evaluate: $$\\Delta = \\begin{vmatrix} 1 & a & a^2 \\\\ 1 & b & b^2 \\\\ 1 & c & c^2 \\end{vmatrix}$$",
        steps: [
          "Apply row operations $R_2 \\to R_2 - R_1$ and $R_3 \\to R_3 - R_1$:",
          "$$\\Delta = \\begin{vmatrix} 1 & a & a^2 \\\\ 0 & b - a & (b - a)(b + a) \\\\ 0 & c - a & (c - a)(c + a) \\end{vmatrix}$$",
          "Taking $(b - a)$ common from $R_2$ and $(c - a)$ common from $R_3$: $$\\Delta = (b - a)(c - a) \\begin{vmatrix} 1 & a & a^2 \\\\ 0 & 1 & b + a \\\\ 0 & 1 & c + a \\end{vmatrix}$$",
          "Expanding along $C_1$: $\\Delta = (b - a)(c - a)[(c + a) - (b + a)] = (b - a)(c - a)(c - b)$.",
        ],
        answer: "$\\Delta = (a - b)(b - c)(c - a)$",
      },
      {
        label: "1(b)",
        marks: 5,
        question: "For all $n \\ge 1$, prove by Mathematical Induction: $$1^2 + 2^2 + 3^2 + \\dots + n^2 = \\frac{n(n+1)(2n+1)}{6}$$",
        steps: [
          "**Base Case ($n = 1$):** $\\text{LHS} = 1^2 = 1$, $\\text{RHS} = \\frac{1(1+1)(2(1)+1)}{6} = 1$. Hence $P(1)$ is true.",
          "**Inductive Hypothesis:** Assume $P(k)$ holds: $1^2 + 2^2 + \\dots + k^2 = \\frac{k(k+1)(2k+1)}{6}$.",
          "**Inductive Step ($n = k+1$):** Add $(k+1)^2$ to both sides: $$\\frac{k(k+1)(2k+1)}{6} + (k+1)^2 = \\frac{(k+1)\\left[k(2k+1) + 6(k+1)\\right]}{6} = \\frac{(k+1)(2k^2 + 7k + 6)}{6}$$",
          "Factorizing $2k^2 + 7k + 6 = (k+2)(2k+3)$: $$= \\frac{(k+1)(k+2)(2k+3)}{6} = P(k+1)$$",
        ],
        answer: "$P(n)$ holds for all $n \\ge 1$ by Mathematical Induction.",
      },
      {
        label: "1(c)",
        marks: 5,
        question: "If the points $(2, -3)$, $(\\lambda, -1)$ and $(0, 4)$ are collinear, find the value of $\\lambda$.",
        steps: [
          "Three points are collinear iff the area determinant equals $0$: $$\\begin{vmatrix} 2 & -3 & 1 \\\\ \\lambda & -1 & 1 \\\\ 0 & 4 & 1 \\end{vmatrix} = 0$$",
          "Expanding along $R_1$: $2(-1 - 4) - (-3)(\\lambda - 0) + 1(4\\lambda - 0) = 0$.",
          "$-10 + 3\\lambda + 4\\lambda = 0 \\implies 7\\lambda = 10$.",
        ],
        answer: "$\\lambda = \\frac{10}{7}$",
      },
      {
        label: "1(d)",
        marks: 5,
        question: "The sum of $n$ terms of two different APs are in the ratio $(3n + 8) : (7n + 15)$. Find the ratio of their $12^{\\text{th}}$ terms.",
        steps: [
          "Ratio of sums: $$\\frac{S_n}{S'_n} = \\frac{\\frac{n}{2}[2a_1 + (n-1)d_1]}{\\frac{n}{2}[2a_2 + (n-1)d_2]} = \\frac{a_1 + \\left(\\frac{n-1}{2}\\right)d_1}{a_2 + \\left(\\frac{n-1}{2}\\right)d_2} = \\frac{3n + 8}{7n + 15}$$",
          "For $\\frac{T_{12}}{T'_{12}} = \\frac{a_1 + 11d_1}{a_2 + 11d_2}$, set $\\frac{n-1}{2} = 11 \\implies n = 23$.",
          "Substitute $n = 23$: $$\\frac{3(23) + 8}{7(23) + 15} = \\frac{77}{176} = \\frac{7}{16}$$",
        ],
        answer: "$7 : 16$",
      },
      {
        label: "1(e)",
        marks: 5,
        question: "Find $\\frac{dy}{dx}$ if $$y = \\log\\left[\\frac{\\sqrt{1+x} - \\sqrt{1-x}}{\\sqrt{1+x} + \\sqrt{1-x}}\\right]$$",
        steps: [
          "Rationalize inside the logarithm: $$\\frac{(\\sqrt{1+x} - \\sqrt{1-x})^2}{(1+x) - (1-x)} = \\frac{2 - 2\\sqrt{1-x^2}}{2x} = \\frac{1 - \\sqrt{1-x^2}}{x}$$",
          "Thus $y = \\log\\left(1 - \\sqrt{1-x^2}\\right) - \\log x$.",
          "Differentiating w.r.t. $x$: $$\\frac{dy}{dx} = \\frac{1}{1 - \\sqrt{1-x^2}} \\cdot \\frac{x}{\\sqrt{1-x^2}} - \\frac{1}{x} = \\frac{x^2 - \\sqrt{1-x^2}(1 - \\sqrt{1-x^2})}{x\\sqrt{1-x^2}(1 - \\sqrt{1-x^2})}$$",
          "Simplifying numerator: $\\frac{1 - \\sqrt{1-x^2}}{x\\sqrt{1-x^2}(1 - \\sqrt{1-x^2})} = \\frac{1}{x\\sqrt{1-x^2}}$.",
        ],
        answer: "$\\frac{dy}{dx} = \\frac{1}{x\\sqrt{1 - x^2}}$",
      },
      {
        label: "1(f)",
        marks: 5,
        question: "Evaluate: $$\\int \\frac{dx}{x^2 - 6x + 13}$$",
        steps: [
          "Complete the square in the denominator: $x^2 - 6x + 13 = (x - 3)^2 + 2^2$.",
          "Apply $\\int \\frac{du}{u^2 + a^2} = \\frac{1}{a}\\tan^{-1}\\left(\\frac{u}{a}\\right) + C$:",
        ],
        answer: "$\\frac{1}{2}\\tan^{-1}\\left(\\frac{x - 3}{2}\\right) + C$",
      },
      {
        label: "1(g)",
        marks: 5,
        question: "Find the unit vector in the direction of the sum of $\\vec{a} = 2\\hat{i} + 2\\hat{j} - 5\\hat{k}$ and $\\vec{b} = 2\\hat{i} + \\hat{j} + 3\\hat{k}$.",
        steps: [
          "$\\vec{c} = \\vec{a} + \\vec{b} = (2+2)\\hat{i} + (2+1)\\hat{j} + (-5+3)\\hat{k} = 4\\hat{i} + 3\\hat{j} - 2\\hat{k}$.",
          "Magnitude: $|\\vec{c}| = \\sqrt{4^2 + 3^2 + (-2)^2} = \\sqrt{16 + 9 + 4} = \\sqrt{29}$.",
        ],
        answer: "$\\hat{c} = \\frac{4\\hat{i} + 3\\hat{j} - 2\\hat{k}}{\\sqrt{29}}$",
      },
      {
        label: "1(h)",
        marks: 5,
        question: "Find the angle between vectors with direction ratios proportional to $(4, -3, 5)$ and $(3, 4, 5)$.",
        steps: [
          "Let $\\vec{u} = 4\\hat{i} - 3\\hat{j} + 5\\hat{k}$ and $\\vec{v} = 3\\hat{i} + 4\\hat{j} + 5\\hat{k}$.",
          "$\\vec{u} \\cdot \\vec{v} = (4)(3) + (-3)(4) + (5)(5) = 12 - 12 + 25 = 25$.",
          "$|\\vec{u}| = \\sqrt{16 + 9 + 25} = 5\\sqrt{2}$, $|\\vec{v}| = \\sqrt{9 + 16 + 25} = 5\\sqrt{2}$.",
          "$$\\cos\\theta = \\frac{\\vec{u} \\cdot \\vec{v}}{|\\vec{u}||\\vec{v}|} = \\frac{25}{5\\sqrt{2} \\cdot 5\\sqrt{2}} = \\frac{25}{50} = \\frac{1}{2}$$",
        ],
        answer: "$\\theta = 60^\\circ \\text{ (or } \\frac{\\pi}{3}\\text{)}$",
      },
    ],
  },
  {
    id: "Q2",
    title: "Question 2",
    badge: "Attempt 1 of 3 • 20 Marks",
    marks: 20,
    items: [
      {
        label: "2(a)",
        marks: 5,
        question: "Solve using Cramer's Rule: $x + 2y - z = -1,\\; 3x + 8y + 2z = 28,\\; 4x + 9y + z = 14$.",
        steps: [
          "$$\\Delta = \\begin{vmatrix} 1 & 2 & -1 \\\\ 3 & 8 & 2 \\\\ 4 & 9 & 1 \\end{vmatrix} = 1(8-18) - 2(3-8) - 1(27-32) = 5 \\ne 0$$",
          "$$\\Delta_x = \\begin{vmatrix} -1 & 2 & -1 \\\\ 28 & 8 & 2 \\\\ 14 & 9 & 1 \\end{vmatrix} = -130 \\implies x = \\frac{-130}{5} = -26$$",
          "$$\\Delta_y = \\begin{vmatrix} 1 & -1 & -1 \\\\ 3 & 28 & 2 \\\\ 4 & 14 & 1 \\end{vmatrix} = 65 \\implies y = \\frac{65}{5} = 13$$",
          "$$\\Delta_z = \\begin{vmatrix} 1 & 2 & -1 \\\\ 3 & 8 & 28 \\\\ 4 & 9 & 14 \\end{vmatrix} = 5 \\implies z = \\frac{5}{5} = 1$$",
        ],
        answer: "$x = -26,\\; y = 13,\\; z = 1$",
      },
      {
        label: "2(b)",
        marks: 5,
        question: "Construct a $(2 \\times 3)$ matrix whose elements are given by $a_{ij} = \\frac{(i + j)^2}{2}$.",
        steps: [
          "Row 1 ($i = 1$): $a_{11} = \\frac{(1+1)^2}{2} = 2$, $a_{12} = \\frac{(1+2)^2}{2} = \\frac{9}{2}$, $a_{13} = \\frac{(1+3)^2}{2} = 8$.",
          "Row 2 ($i = 2$): $a_{21} = \\frac{(2+1)^2}{2} = \\frac{9}{2}$, $a_{22} = \\frac{(2+2)^2}{2} = 8$, $a_{23} = \\frac{(2+3)^2}{2} = \\frac{25}{2}$.",
        ],
        answer: "$$A = \\begin{bmatrix} 2 & \\frac{9}{2} & 8 \\\\ \\frac{9}{2} & 8 & \\frac{25}{2} \\end{bmatrix}$$",
      },
      {
        label: "2(c)",
        marks: 10,
        question: "Find the inverse of $$A = \\begin{bmatrix} 1 & 2 & 5 \\\\ 2 & 3 & 1 \\\\ -1 & 1 & 1 \\end{bmatrix}$$ and verify that $A^{-1}A = I$.",
        steps: [
          "$|A| = 1(3 - 1) - 2(2 + 1) + 5(2 + 3) = 2 - 6 + 25 = 21 \\ne 0$.",
          "Cofactor Matrix $C = \\begin{bmatrix} 2 & -3 & 5 \\\\ 3 & 6 & -3 \\\\ -13 & 9 & -1 \\end{bmatrix}$ and $\\text{adj}(A) = C^T = \\begin{bmatrix} 2 & 3 & -13 \\\\ -3 & 6 & 9 \\\\ 5 & -3 & -1 \\end{bmatrix}$.",
          "Verification: $$A^{-1}A = \\frac{1}{21}\\begin{bmatrix} 2 & 3 & -13 \\\\ -3 & 6 & 9 \\\\ 5 & -3 & -1 \\end{bmatrix}\\begin{bmatrix} 1 & 2 & 5 \\\\ 2 & 3 & 1 \\\\ -1 & 1 & 1 \\end{bmatrix} = \\frac{1}{21}\\begin{bmatrix} 21 & 0 & 0 \\\\ 0 & 21 & 0 \\\\ 0 & 0 & 21 \\end{bmatrix} = I_3$$",
        ],
        answer: "$$A^{-1} = \\frac{1}{21}\\begin{bmatrix} 2 & 3 & -13 \\\\ -3 & 6 & 9 \\\\ 5 & -3 & -1 \\end{bmatrix}$$",
      },
    ],
  },
  {
    id: "Q3",
    title: "Question 3",
    badge: "Attempt 2 of 3 • 20 Marks",
    marks: 20,
    items: [
      {
        label: "3(a)",
        marks: 5,
        question: "Find the sum to $n$ terms of the series: $$1 + \\frac{4}{5} + \\frac{4}{5^2} + \\frac{4}{5^3} + \\dots$$",
        steps: [
          "Keep $1$ separate; the remaining $(n-1)$ terms form a GP with $a = \\frac{4}{5}$ and $r = \\frac{1}{5}$.",
          "$$S_n = 1 + \\frac{4}{5} \\cdot \\frac{1 - (1/5)^{n-1}}{1 - 1/5} = 1 + \\left(1 - \\frac{1}{5^{n-1}}\\right)$$",
        ],
        answer: "$S_n = 2 - \\frac{1}{5^{n-1}}$",
      },
      {
        label: "3(b)",
        marks: 5,
        question: "If $1, \\omega, \\omega^2$ are three cube roots of unity, show that: $$(2 - \\omega)(2 - \\omega^2)(2 - \\omega^{10})(2 - \\omega^{11}) = 49$$",
        steps: [
          "Since $\\omega^3 = 1$, we have $\\omega^{10} = (\\omega^3)^3\\omega = \\omega$ and $\\omega^{11} = (\\omega^3)^3\\omega^2 = \\omega^2$.",
          "$\\text{LHS} = \\left[(2 - \\omega)(2 - \\omega^2)\\right]^2$.",
          "Compute $(2 - \\omega)(2 - \\omega^2) = 4 - 2(\\omega + \\omega^2) + \\omega^3 = 4 - 2(-1) + 1 = 7$.",
          "Therefore, $\\text{LHS} = 7^2 = 49 = \\text{RHS}$.",
        ],
        answer: "$49 \\text{ (Hence Proved)}$",
      },
      {
        label: "3(c)",
        marks: 5,
        question: "If $\\alpha$ and $\\beta$ are the roots of $ax^2 + bx + c = 0$ ($a \\ne 0$), find the value of $\\alpha^6 + \\beta^6$.",
        steps: [
          "$\\alpha + \\beta = -\\frac{b}{a}$ and $\\alpha\\beta = \\frac{c}{a}$.",
          "$\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta = \\frac{b^2 - 2ac}{a^2}$.",
          "Using $A^3 + B^3 = (A + B)^3 - 3AB(A + B)$ with $A = \\alpha^2, B = \\beta^2$: $$\\alpha^6 + \\beta^6 = \\left(\\frac{b^2 - 2ac}{a^2}\\right)^3 - 3\\frac{c^2}{a^2}\\left(\\frac{b^2 - 2ac}{a^2}\\right)$$",
        ],
        answer: "$$\\alpha^6 + \\beta^6 = \\frac{(b^2 - 2ac)\\left[(b^2 - 2ac)^2 - 3a^2c^2\\right]}{a^6}$$",
      },
      {
        label: "3(d)",
        marks: 5,
        question: "Solve the inequality $-3 < 4 - 7x < 18$ and graph the solution set.",
        steps: [
          "Subtract $4$ from all parts: $-7 < -7x < 14$.",
          "Divide by $-7$ (reversing inequality signs): $1 > x > -2 \\implies -2 < x < 1$.",
          "Graph on number line: open circles at $-2$ and $1$ with the segment $(-2, 1)$ shaded.",
        ],
        answer: "$-2 < x < 1,\\; \\text{i.e., } (-2, 1)$",
      },
    ],
  },
  {
    id: "Q4",
    title: "Question 4",
    badge: "Attempt 3 of 3 • 20 Marks",
    marks: 20,
    items: [
      {
        label: "4(a)",
        marks: 5,
        question: "Evaluate: $$\\lim_{x \\to 0} \\frac{\\sqrt{1 + x} - 1}{x}$$",
        steps: [
          "Rationalize the numerator: $$\\lim_{x \\to 0} \\frac{\\sqrt{1+x} - 1}{x} \\cdot \\frac{\\sqrt{1+x} + 1}{\\sqrt{1+x} + 1} = \\lim_{x \\to 0} \\frac{(1 + x) - 1}{x(\\sqrt{1+x} + 1)}$$",
          "Cancel $x$: $\\lim_{x \\to 0} \\frac{1}{\\sqrt{1+x} + 1} = \\frac{1}{1 + 1} = \\frac{1}{2}$.",
        ],
        answer: "$\\frac{1}{2}$",
      },
      {
        label: "4(b)",
        marks: 5,
        question: "A rock is thrown into a lake producing a circular ripple whose radius increases at $3\\text{ m/s}$. How fast is the area increasing when $r = 10\\text{ m}$?",
        steps: [
          "Area $A = \\pi r^2$, given $\\frac{dr}{dt} = 3\\text{ m/s}$ and $r = 10\\text{ m}$.",
          "$$\\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt} = 2\\pi(10)(3) = 60\\pi\\text{ m}^2/\\text{s}$$",
        ],
        answer: "$60\\pi\\text{ m}^2/\\text{s} \\approx 188.5\\text{ m}^2/\\text{s}$",
      },
      {
        label: "4(c)",
        marks: 5,
        question: "Evaluate: $$\\int \\frac{dx}{1 + \\cos^2 x}$$",
        steps: [
          "Divide numerator and denominator by $\\cos^2 x$: $$\\int \\frac{\\sec^2 x\\,dx}{\\sec^2 x + 1} = \\int \\frac{\\sec^2 x\\,dx}{2 + \\tan^2 x}$$",
          "Substitute $t = \\tan x \\implies dt = \\sec^2 x\\,dx$: $$\\int \\frac{dt}{(\\sqrt{2})^2 + t^2} = \\frac{1}{\\sqrt{2}}\\tan^{-1}\\left(\\frac{t}{\\sqrt{2}}\\right) + C$$",
        ],
        answer: "$\\frac{1}{\\sqrt{2}}\\tan^{-1}\\left(\\frac{\\tan x}{\\sqrt{2}}\\right) + C$",
      },
      {
        label: "4(d)",
        marks: 5,
        question: "Find the area enclosed by the circle $x^2 + y^2 = a^2$.",
        steps: [
          "By symmetry across all 4 quadrants: $$\\text{Area} = 4 \\int_0^a \\sqrt{a^2 - x^2}\\,dx$$",
          "$$= 4\\left[\\frac{x}{2}\\sqrt{a^2 - x^2} + \\frac{a^2}{2}\\sin^{-1}\\left(\\frac{x}{a}\\right)\\right]_0^a = 4\\left[0 + \\frac{a^2}{2} \\cdot \\frac{\\pi}{2}\\right]$$",
        ],
        answer: "$\\pi a^2\\text{ sq. units}$",
      },
    ],
  },
];

export default function Bcs012Dec2012SolvedPage() {
  const [activeTab, setActiveTab] = useState<string>("ALL");

  const visibleGroups =
    activeTab === "ALL" ? SOLVED_PAPER : SOLVED_PAPER.filter((g) => g.id === activeTab);

  return (
    <div className="min-h-screen bg-[#060c18] text-slate-100 px-3 py-5 sm:px-6 lg:px-10">
      <div className="max-w-5xl mx-auto space-y-5">
        <header className="rounded-2xl border border-emerald-500/30 bg-slate-900/95 p-4 sm:p-6 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/bca/semester-1"
              className="inline-flex items-center gap-2 min-h-[44px] rounded-xl border border-slate-700 bg-slate-800/90 px-3.5 py-2 text-xs font-bold text-slate-200 hover:border-emerald-400"
            >
              <ArrowLeft className="w-4 h-4" />
              Semester 1 Hub
            </Link>
            <a
              href="https://webservices.ignou.ac.in/Pre-Question/Question%20Paper%20December%202012/SOCIS/BCA/BCS-012.PDF"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3.5 py-2 text-xs font-bold text-white"
            >
              <FileText className="w-4 h-4" />
              Official Question Paper PDF
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="mt-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-[11px] font-bold text-emerald-300">
              <Sparkles className="w-3.5 h-3.5" />
              IGNOU BCA • Dec 2012 Solved Paper • 100 Marks (KaTeX LaTeX)
            </span>
            <h1 className="mt-2.5 text-xl sm:text-3xl font-extrabold tracking-tight text-white">
              BCS-012: Basic Mathematics (December 2012 Solved)
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-400">
              Paper Requirement: Question 1 is compulsory (40 Marks) + Attempt any 3 from the rest (Q2, Q3, Q4 = 60 Marks).
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 pt-4 border-t border-slate-800">
            {["ALL", "Q1", "Q2", "Q3", "Q4"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`min-h-[44px] rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                  activeTab === tab
                    ? "bg-emerald-600 text-white"
                    : "border border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500"
                }`}
              >
                {tab === "ALL" ? "All Solved (100 Marks)" : tab}
              </button>
            ))}
          </div>
        </header>

        {visibleGroups.map((group) => (
          <section key={group.id} className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-900 border border-slate-800 px-4 py-3">
              <h2 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-400" />
                {group.title}
              </h2>
              <span className="rounded-full bg-cyan-500/15 border border-cyan-500/30 px-3 py-1 text-[11px] font-bold text-cyan-300">
                {group.badge}
              </span>
            </div>

            <div className="space-y-3">
              {group.items.map((item) => (
                <article
                  key={item.label}
                  className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4 sm:p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-slate-800 px-2.5 py-1 text-xs font-extrabold text-emerald-300">
                      {item.label}
                    </span>
                    <span className="text-xs font-bold text-slate-400">{item.marks} Marks</span>
                  </div>
                  <div className="text-sm sm:text-base font-bold text-white leading-relaxed">
                    <MathText text={item.question} />
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.steps.map((st, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-cyan-400 font-bold shrink-0 mt-0.5">{idx + 1}.</span>
                        <div className="min-w-0 flex-1">
                          <MathText text={st} />
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs sm:text-sm font-extrabold text-emerald-200 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div className="min-w-0 flex-1">
                      <span className="mr-1">Final Answer:</span>
                      <MathText text={item.answer} />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
