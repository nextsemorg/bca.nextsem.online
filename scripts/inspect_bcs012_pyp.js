const fs = require("fs");
const zlib = require("zlib");

const buf = fs.readFileSync("public/BCA_NEW_PYP_with_Solutions/Semester-1/June-2026/BCS-012-June-2026.pdf");
console.log("PDF size:", buf.length);

let pos = 0;
let streams = [];
while ((pos = buf.indexOf("stream", pos)) !== -1) {
  const start = pos + 6 + (buf[pos + 6] === 0x0d ? (buf[pos + 7] === 0x0a ? 2 : 1) : buf[pos + 6] === 0x0a ? 1 : 0);
  const end = buf.indexOf("endstream", start);
  if (end !== -1) {
    const chunk = buf.slice(start, end);
    try {
      const inf = zlib.inflateSync(chunk).toString("latin1");
      streams.push(inf);
    } catch (e) {}
    pos = end + 9;
  } else break;
}

console.log("Extracted streams:", streams.length);
streams.forEach((s, i) => {
  const text = (s.match(/\(([^\)]+)\)/g) || []).map((x) => x.slice(1, -1)).join(" ");
  if (text.length > 50) {
    console.log(`Stream ${i}:`, text.slice(0, 150));
  }
});
