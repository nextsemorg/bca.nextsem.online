const fs = require("fs");
const html = fs.readFileSync("c:/Users/Manoj/.gemini/antigravity/brain/4ffb9970-bf86-40bf-b98e-141112f899df/.system_generated/steps/1799/output.txt", "utf8");

const filenames = [
  "BCS-012-BCA-2026-27.pdf",
  "BCS-111-BCA-NEW-2026-27.pdf",
  "BCSL-013-BCA-2026-27.pdf",
  "BEGLA-136-BCA-NEW-2026-27.pdf",
  "BEVAE-181-26-27-E.pdf"
];

for (const fn of filenames) {
  let pos = 0;
  while ((pos = html.indexOf(fn, pos)) !== -1) {
    const start = Math.max(0, pos - 1500);
    const end = Math.min(html.length, pos + 500);
    const snippet = html.substring(start, end);
    const ids = [...snippet.matchAll(/\[\[null,"([a-zA-Z0-9_-]{20,})"/g)].map(m => m[1]);
    console.log(fn, "around position", pos, "IDs found:", ids);
    pos += fn.length;
  }
}
