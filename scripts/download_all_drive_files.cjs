const https = require("https");
const fs = require("fs");
const path = require("path");

function downloadDriveFile(id, destPath) {
  return new Promise((resolve, reject) => {
    const url = `https://drive.google.com/uc?export=download&id=${id}&confirm=t`;
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        https.get(res.headers.location, (redirectRes) => {
          const fileStream = fs.createWriteStream(destPath);
          redirectRes.pipe(fileStream);
          fileStream.on("finish", () => {
            fileStream.close();
            const stats = fs.statSync(destPath);
            console.log(`✅ ${path.basename(destPath)} (${stats.size} bytes)`);
            resolve(stats.size);
          });
        }).on("error", reject);
      } else {
        const fileStream = fs.createWriteStream(destPath);
        res.pipe(fileStream);
        fileStream.on("finish", () => {
          fileStream.close();
          const stats = fs.statSync(destPath);
          console.log(`✅ ${path.basename(destPath)} (${stats.size} bytes)`);
          resolve(stats.size);
        });
      }
    }).on("error", reject);
  });
}

async function run() {
  const downloadDir = "c:\\Users\\Manoj\\nextsemorg\\NextSemBCA\\scripts\\drive_downloads";
  const map = [
    { name: "BCS-012-BCA-2026-27.pdf", id: "1QKqnbZvXQa3Y4lhjYlHgyt3dpgcsgXwv" },
    { name: "BCS-111-BCA-NEW-2026-27.pdf", id: "1D-BKCdtcTtPMcVhJWslkzx8nSf8Q_05m" },
    { name: "BCSL-013-BCA-2026-27.pdf", id: "1S6VbaPLzCsumRyh2Fv3SgK2NeRFcR2g5" },
    { name: "BEGLA-136-BCA-NEW-2026-27.pdf", id: "1jOQeFpT-pnHzjqW5XtgNqDKrW-e_AKae" },
    { name: "BEVAE-181-26-27-E.pdf", id: "11040ATkiNaBawpGiccsQoVcmA6tK-QOC" }
  ];

  for (const m of map) {
    await downloadDriveFile(m.id, path.join(downloadDir, m.name));
  }
}
run();
