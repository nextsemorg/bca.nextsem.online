const https = require("https");
const fs = require("fs");
const path = require("path");

const june2026Urls = [
  { code: "BCS-011", url: "https://www.ignou.ac.in/viewFile/ldd/qpjune2026/BCS-011.pdf" },
  { code: "BCS-012", url: "https://www.ignou.ac.in/viewFile/ldd/qpjune2026/BCS-012.pdf" },
  { code: "BEGLA-136", url: "https://www.ignou.ac.in/viewFile/ldd/qpjune2026/BEGLA-136.pdf" },
  { code: "BEVAE-181", url: "https://www.ignou.ac.in/viewFile/ldd/qpjune2026/BEVAE-181.pdf" },
];

const destDir = path.join(__dirname, "../public/BCA_NEW_PYP_with_Solutions/Semester-1/June-2026");
if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });

function download(item) {
  return new Promise((resolve) => {
    const dest = path.join(destDir, `${item.code}-June-2026.pdf`);
    const file = fs.createWriteStream(dest);
    https.get(item.url, (res) => {
      if (res.statusCode === 200) {
        res.pipe(file);
        file.on("finish", () => {
          file.close();
          const stats = fs.statSync(dest);
          console.log(`✅ Downloaded June 2026: ${item.code} (${stats.size} bytes)`);
          resolve();
        });
      } else {
        console.error(`Failed ${item.code}: Status ${res.statusCode}`);
        resolve();
      }
    }).on("error", (e) => {
      console.error(`Error ${item.code}:`, e.message);
      resolve();
    });
  });
}

(async () => {
  for (const item of june2026Urls) {
    await download(item);
  }
  console.log("All Sem 1 June 2026 downloads complete!");
})();
