"use client";

import React from "react";
import katex from "katex";
import "katex/dist/katex.min.css";

function renderInlineBold(content: string) {
  if (!content) return null;
  const boldParts = content.split(/(\*\*[^*]+?\*\*)/g);
  return (
    <>
      {boldParts.map((sub, idx) =>
        sub.startsWith("**") && sub.endsWith("**") ? (
          <strong key={idx} className="text-white font-semibold">
            {sub.slice(2, -2)}
          </strong>
        ) : (
          <React.Fragment key={idx}>{sub}</React.Fragment>
        )
      )}
    </>
  );
}

/**
 * Renders mixed prose with inline ($...$) and display ($$...$$) LaTeX via KaTeX.
 */
export default function MathText({ text }: { text: string }) {
  if (!text) return null;
  const parts = text.split(/(\$\$[\s\S]*?\$\$|\$[^$\n]+?\$)/g);

  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("$$") && part.endsWith("$$")) {
          const math = part.slice(2, -2);
          const html = katex.renderToString(math, {
            displayMode: true,
            throwOnError: false,
          });
          return (
            <div
              key={index}
              className="my-2.5 py-2 px-3 rounded-xl bg-slate-950/90 border border-slate-800 overflow-x-auto text-center text-slate-100"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }
        if (part.startsWith("$") && part.endsWith("$")) {
          const math = part.slice(1, -1);
          const html = katex.renderToString(math, {
            displayMode: false,
            throwOnError: false,
          });
          return (
            <span
              key={index}
              className="px-0.5 align-middle"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }
        return <React.Fragment key={index}>{renderInlineBold(part)}</React.Fragment>;
      })}
    </>
  );
}
