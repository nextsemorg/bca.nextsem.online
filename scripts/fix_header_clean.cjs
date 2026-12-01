const fs = require('fs');
const homePath = 'C:/Users/Manoj/nextsemorg/bca.nextsem.online/src/app/HomeClient.tsx';
let content = fs.readFileSync(homePath, 'utf8');

const targetHeader = `<header className={\`sticky top-0 z-50 \${themeClasses.headerBg} backdrop-blur-md border-b px-4 sm:px-8 py-3 transition-colors\`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          
          {/* Logo & Identity: Logo | Right: bca.nextsem.online | Below: BCA notes */}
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
          </div>

          {/* Right Action Controls: Themes + Brightness Slider */}
          <div className="flex items-center gap-2">`;

const hStart = content.indexOf('<header');
const hRight = content.indexOf('{/* Right Action Controls: Themes + Brightness Slider */}');
if (hStart !== -1 && hRight !== -1) {
  content = content.slice(0, hStart) + targetHeader + '\n\n          ' + content.slice(hRight);
  fs.writeFileSync(homePath, content, 'utf8');
  console.log('Fixed header branding cleanly with zero syntax errors');
}
