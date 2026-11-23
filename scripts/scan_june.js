const https = require("https");
const fs = require("fs");

function fetchUrl(path, cb) {
  const full = path.startsWith("http") ? path : "https://www.ignou.ac.in" + path;
  https.get(full, (res) => {
    let d = "";
    res.on("data", (c) => (d += c));
    res.on("end", () => cb(d));
  }).on("error", (e) => console.error(e));
}

fetchUrl("/studentService/download/questionPapers/June2026", (html) => {
  console.log("June 2026 bytes:", html.length);
  const regex = /href=["']([^"']*(?:bcs|begla|bevae)[^"']*)["']/gi;
  let m;
  const matches = [];
  while ((m = regex.exec(html)) !== null) {
    matches.push(m[1]);
  }
  console.log("June 2026 matches:", matches.slice(0, 10));

  if (matches.length === 0) {
    // If June 2026 term end exam hasn't published papers yet, check June 2025
    fetchUrl("/studentService/download/questionPapers/June2025", (htmlJune) => {
      console.log("June 2025 bytes:", htmlJune.length);
      const r2 = /href=["']([^"']*(?:bcs-011|bcs-012|begla-136|bevae-181)[^"']*)["']/gi;
      let m2;
      const m2List = [];
      while ((m2 = r2.exec(htmlJune)) !== null) {
        m2List.push(m2[1]);
      }
      console.log("June 2025 matches:", m2List);
    });
  }
});
