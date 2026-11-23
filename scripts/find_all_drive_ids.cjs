const fs = require("fs");
const html = fs.readFileSync("c:/Users/Manoj/.gemini/antigravity/brain/4ffb9970-bf86-40bf-b98e-141112f899df/.system_generated/steps/1799/output.txt", "utf8");

// Google drive embeds items as: [[null,"FILE_ID"],null,null,null,"application/pdf", ... "FILE_NAME.pdf"
const regex = /\[\[null,"([a-zA-Z0-9_-]+)"\],null,null,null,"application\/pdf"[^]*?\[\[\["([^"]+\.pdf)"/g;
let match;
while ((match = regex.exec(html)) !== null) {
  console.log(`FILE: ${match[2]} -> ID: ${match[1]}`);
}
