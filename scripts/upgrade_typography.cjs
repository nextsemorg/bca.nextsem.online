const fs = require('fs');
const homePath = 'C:/Users/Manoj/nextsemorg/bca.nextsem.online/src/app/HomeClient.tsx';
let content = fs.readFileSync(homePath, 'utf8');

// Inject Google Lexend & Inter font link directly inside HomeClient via standard CSS import
const fontImport = `@import url('https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600;700;800&display=swap');`;

// Update base styling in HomeClient:
// 1. Pure white background `#ffffff`
// 2. High contrast `#0f172a` and pure `#000000` text
// 3. Increased font sizes: body from 13px -> 15.5px, headings to 28px/32px
// 4. Font family: 'Lexend', 'Inter', sans-serif

content = content.replace("className=\"min-h-screen bg-[#f8fafc] text-slate-800 font-sans selection:bg-blue-100 selection:text-blue-900\"", "className=\"min-h-screen bg-[#fdfdfd] text-[#0f172a] selection:bg-blue-100 selection:text-blue-900\" style={{ fontFamily: \"'Lexend', 'Inter', sans-serif\" }}");

// Header logo text size increase
content = content.replace("text-base sm:text-lg font-black tracking-tight text-blue-900 font-sans leading-none", "text-lg sm:text-xl font-black tracking-tight text-blue-900 leading-none");
content = content.replace("text-[11px] font-bold text-slate-500 uppercase tracking-wide mt-1", "text-xs font-extrabold text-slate-600 uppercase tracking-wider mt-1");

// Main section title & text size increase
content = content.replace("text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1", "text-2xl sm:text-4xl font-black text-slate-950 mt-1.5 tracking-tight");
content = content.replace("text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed", "text-sm sm:text-base text-slate-800 mt-3 leading-relaxed font-normal");

// Key facts summary table font increase
content = content.replace(/text-\[11px\] text-slate-500 font-bold block/g, "text-xs text-slate-600 font-bold block");
content = content.replace(/text-sm font-black text-slate-900/g, "text-base font-black text-slate-950");
content = content.replace(/text-sm font-black text-blue-700/g, "text-base font-black text-blue-800");
content = content.replace(/text-sm font-black text-emerald-700/g, "text-base font-black text-emerald-800");

// Search bar input font increase
content = content.replace("text-sm text-slate-900 placeholder-slate-400", "text-base text-slate-950 placeholder-slate-400 font-medium py-3");

// Featured notice text font increase
content = content.replace("text-sm sm:text-base font-bold text-amber-950", "text-base sm:text-lg font-black text-amber-950");
content = content.replace("text-xs text-amber-900/80", "text-xs sm:text-sm text-amber-950 font-medium");
content = content.replace("text-xs shrink-0 transition-colors shadow-xs", "text-sm shrink-0 font-black transition-colors shadow-xs px-5 py-2.5");

// Subject title font increase
content = content.replace("text-sm sm:text-base font-bold text-slate-900", "text-base sm:text-lg font-black text-slate-950");
content = content.replace("text-xs text-slate-500", "text-xs sm:text-sm text-slate-600 font-medium");
content = content.replace("text-xs font-mono font-bold px-2.5 py-1", "text-xs sm:text-sm font-mono font-bold px-3 py-1.5");

// Unit item text increase
content = content.replace("text-xs sm:text-sm font-medium text-slate-800", "text-sm sm:text-base font-semibold text-slate-950");
content = content.replace(/px-3 py-1 text-xs font-bold rounded bg-blue-700/g, "px-3.5 py-1.5 text-xs sm:text-sm font-bold rounded bg-blue-700");
content = content.replace(/px-2.5 py-1 text-xs font-bold rounded bg-amber-100/g, "px-3 py-1.5 text-xs sm:text-sm font-bold rounded bg-amber-100");
content = content.replace(/px-2.5 py-1 text-xs font-bold rounded bg-purple-100/g, "px-3 py-1.5 text-xs sm:text-sm font-bold rounded bg-purple-100");

// Inject Google Fonts style tag
if (!content.includes('fonts.googleapis.com/css2?family=Lexend')) {
  const headInsert = `<style>
        @import url('https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700;800;900&family=Inter:wght@400;500;600;700;800&display=swap');
        body { font-family: 'Lexend', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif !important; }
      </style>
`;
  content = content.replace("return (\n    <div", "return (\n    <>\n      " + headInsert + "    <div");
  content = content.replace("</div>\n  );\n}", "</div>\n    </>\n  );\n}");
}

fs.writeFileSync(homePath, content, 'utf8');
console.log('Successfully applied Google Lexend typography with increased font sizes');
