const https = require("https");
const fs = require("fs");

const url = "https://drive.google.com/drive/folders/1ZVPdeRgNjwf1fxlAYIaetYTrVIwlo4by";
https.get(url, { headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" } }, (res) => {
  let data = "";
  res.on("data", chunk => data += chunk);
  res.on("end", () => {
    // Match IDs and file names
    const fileIdMap = [];
    const idRegex = /\[\[null,"([a-zA-Z0-9_-]{25,})"\][^]*?application\/pdf[^]*?\[\[\["([^"]+\.pdf)"/g;
    let m;
    while ((m = idRegex.exec(data)) !== null) {
      if (!fileIdMap.find(x => x.name === m[2])) {
        fileIdMap.push({ id: m[1], name: m[2] });
      }
    }
    
    // Also scan all pdf occurrences
    const allPdfs = [...new Set(data.match(/([a-zA-Z0-9_\-\.]+\.pdf)/g) || [])];
    console.log("ALL_PDFS:", JSON.stringify(allPdfs));
    console.log("MATCHED_ITEMS:", JSON.stringify(fileIdMap, null, 2));
  });
});
