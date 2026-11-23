const https = require("https");
const fs = require("fs");
const path = require("path");

const sem1Urls = [
  { code: "BCS-011", url: "https://www.ignou.ac.in/viewFile/ldd/qpdec2025/BCS-011.pdf" },
  { code: "BCS-012", url: "https://www.ignou.ac.in/viewFile/ldd/qpdec2025/BCS-012.pdf" },
  { code: "BEGLA-136", url: "https://www.ignou.ac.in/viewFile/ldd/qpdec2025/BEGLA-136.pdf" },
  { code: "BEVAE-181", url: "https://www.ignou.ac.in/viewFile/ldd/qpdec2025/BEVAE-181.pdf" },
];

const destDir = path.join(__dirname, "../public/BCA_NEW_PYP_with_Solutions/Semester-1/December-2025");
if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });

function download(item) {
  return new Promise((resolve, reject) => {
    const dest = path.join(destDir, `${item.code}-Dec-2025.pdf`);
    const file = fs.createWriteStream(dest);
    https.get(item.url, (res) => {
      if (res.statusCode === 200) {
        res.pipe(file);
        file.on("finish", () => {
          file.close();
          const stats = fs.statSync(dest);
          console.log(`✅ Downloaded ${item.code} (${stats.size} bytes)`);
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
  for (const item of sem1Urls) {
    await download(item);
  }
  console.log("All Sem 1 Dec 2025 downloads complete!");
})();
