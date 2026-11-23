const fs = require("fs");

const s = fs.readFileSync("ignou_dec2025.html", "utf-8");
console.log("File length:", s.length);

const hrefs = [];
const r = /href=["']([^"']+)["']/gi;
let m;
while ((m = r.exec(s)) !== null) {
  const url = m[1];
  const urlLower = url.toLowerCase();
  if (
    urlLower.includes("bcs") ||
    urlLower.includes("bca") ||
    urlLower.includes("011") ||
    urlLower.includes("012") ||
    urlLower.includes("013") ||
    urlLower.includes("111") ||
    urlLower.includes("begla") ||
    urlLower.includes("bevae")
  ) {
    hrefs.push(url);
  }
}

console.log("Found matches in Dec 2025:", hrefs);
