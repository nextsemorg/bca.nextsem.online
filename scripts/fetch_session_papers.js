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

fetchUrl("/studentService/download/questionPapers/Dec2025", (html) => {
  fs.writeFileSync("ignou_dec2025.html", html);
  console.log("Dec 2025 bytes:", html.length);
  const regex = /<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  const bcaLinks = [];
  while ((m = regex.exec(html)) !== null) {
    const text = m[2].replace(/<[^>]+>/g, "").trim();
    const url = m[1];
    if (text.toLowerCase().includes("bca") || text.toLowerCase().includes("socis") || text.toLowerCase().includes("computer") || text.includes("BCS")) {
      bcaLinks.push({ text, url });
    }
  }
  console.log("Dec 2025 BCA matches:", JSON.stringify(bcaLinks, null, 2));
});
