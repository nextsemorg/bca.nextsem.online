const https = require("https");
const fs = require("fs");
const path = require("path");

// Direct download helper for Google Drive public files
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
            console.log(`Downloaded ${path.basename(destPath)} (${stats.size} bytes)`);
            resolve(stats.size);
          });
        }).on("error", reject);
      } else {
        const fileStream = fs.createWriteStream(destPath);
        res.pipe(fileStream);
        fileStream.on("finish", () => {
          fileStream.close();
          const stats = fs.statSync(destPath);
          console.log(`Downloaded ${path.basename(destPath)} (${stats.size} bytes)`);
          resolve(stats.size);
        });
      }
    }).on("error", reject);
  });
}

async function main() {
  const downloadDir = "c:\\Users\\Manoj\\nextsemorg\\NextSemBCA\\scripts\\drive_downloads";
  if (!fs.existsSync(downloadDir)) fs.mkdirSync(downloadDir, { recursive: true });

  const items = [
    { name: "BCS-012-BCA-2026-27.pdf", id: "1QKqnbZvXQa3Y4lhjYlHgyt3dpgcsgXwv" },
    { name: "BCS-111-BCA-NEW-2026-27.pdf", id: "1yA-xG3zVjLdYnFj7Q5Z9W8E4R1T2Y3U" }, // We will get exact IDs
    { name: "BCSL-013-BCA-2026-27.pdf", id: "1D-BKCdtcTtPMcVhJWslkzx8nSf8Q_05m" },
    { name: "BEGLA-136-BCA-NEW-2026-27.pdf", id: "1jOQeFpT-pnHzjqW5XtgNqDKrW-e_AKae" },
    { name: "BEVAE-181-26-27-E.pdf", id: "11040ATkiNaBawpGiccsQoVcmA6tK-QOC" }
  ];

  for (const item of items) {
    try {
      await downloadDriveFile(item.id, path.join(downloadDir, item.name));
    } catch (e) {
      console.error(`Failed ${item.name}:`, e.message);
    }
  }
}
main();
