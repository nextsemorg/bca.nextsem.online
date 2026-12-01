const fs = require('fs');
const homePath = 'C:/Users/Manoj/nextsemorg/bca.nextsem.online/src/app/HomeClient.tsx';
let content = fs.readFileSync(homePath, 'utf8');

// Replacement for Logo & Identity
const oldLogoSection = `{/* Logo & Identity */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 shadow-md flex items-center justify-center">
              <div className="w-full h-full bg-[#0d1222] rounded-[10px] flex items-center justify-center">
                <GraduationCap className="text-emerald-400 w-5 h-5" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold tracking-wider text-emerald-600 dark:text-emerald-400 uppercase">
                  NextSem BCA
                </span>
                <span className="text-[9.5px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 font-mono font-bold">
                  Official Books
                </span>
              </div>
              <h1 className="text-sm sm:text-base font-black tracking-tight leading-tight truncate max-w-[200px] sm:max-w-none">
                BCA Degree Library &amp; Workbooks
              </h1>
            </div>
          </div>`;

const newLogoSection = `{/* Logo & Identity: Logo | Right: bca.nextsem.online | Below: BCA notes */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 shadow-md flex items-center justify-center shrink-0">
              <div className="w-full h-full bg-[#0d1222] rounded-[10px] flex items-center justify-center">
                <GraduationCap className="text-emerald-400 w-5 h-5" />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-sm sm:text-base font-black tracking-tight text-emerald-600 dark:text-emerald-400 font-mono">
                  bca.nextsem.online
                </span>
              </div>
              <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                BCA notes
              </span>
            </div>
          </div>`;

if (content.includes('{/* Logo & Identity */}')) {
  // Use regex to replace the old logo block cleanly
  content = content.replace(/\{\/\* Logo & Identity \*\/\}[\s\S]*?<\/div>\s*<\/div>/, newLogoSection);
  console.log('Replaced logo section with user specification');
} else {
  console.log('Could not find exact oldLogoSection');
}

fs.writeFileSync(homePath, content, 'utf8');
console.log('HomeClient.tsx written successfully');
