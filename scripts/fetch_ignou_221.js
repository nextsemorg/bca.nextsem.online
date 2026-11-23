const https = require("https");
const fs = require("fs");

https.get("https://www.ignou.ac.in/pages/221", (res) => {
  let data = "";
  res.on("data", (chunk) => (data += chunk));
  res.on("end", () => {
    fs.writeFileSync("ignou_221.html", data);
    console.log("Saved ignou_221.html, bytes:", data.length);

    const regex = /<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
    let match;
    const items = [];
    while ((match = regex.exec(data)) !== null) {
      const url = match[1];
      const text = match[2].replace(/<[^>]+>/g, "").trim();
      if (text.toLowerCase().includes("june") || text.toLowerCase().includes("dec") || text.includes("202")) {
        items.push({ text, url });
      }
    }
    console.log("Found session links:", JSON.stringify(items, null, 2));
  });
}).on("error", (e) => {
  console.error(e);
});
