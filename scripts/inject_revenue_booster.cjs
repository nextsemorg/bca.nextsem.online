const fs = require('fs');
const homePath = 'C:/Users/Manoj/nextsemorg/bca.nextsem.online/src/app/HomeClient.tsx';
let content = fs.readFileSync(homePath, 'utf8');

// Ensure Gift, Award, TrendingUp, HelpCircle are imported
if (!content.includes('TrendingUp')) {
  content = content.replace("import {", "import { \n  TrendingUp,\n  Award,\n  HelpCircle,");
}

const boosterSection = `
        {/* ── 3X REVENUE BOOSTER: HIGH-CPC EXAM & SOLVED ASSIGNMENT HUB ── */}
        {!searchQuery && (
          <section className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            <div className={\`p-4 rounded-2xl border flex items-center justify-between gap-3 \${themeClasses.cardBg} hover:border-amber-500/60 transition-all shadow-sm\`}>
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500 shrink-0">
                  <Award size={20} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-amber-500 uppercase tracking-wider">High-Value Solved</span>
                  <h4 className="text-xs sm:text-sm font-bold">BCS-012 Solved Assignments</h4>
                  <p className={\`text-[11px] \${themeClasses.subtext}\`}>Verified Step-by-Step Marking</p>
                </div>
              </div>
              <Link 
                href="/workbooks/bcs-012/block-3/unit-2-teacher-worksheet.html"
                className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs font-mono shrink-0 shadow-sm"
              >
                Explore »
              </Link>
            </div>

            <div className={\`p-4 rounded-2xl border flex items-center justify-between gap-3 \${themeClasses.cardBg} hover:border-blue-500/60 transition-all shadow-sm\`}>
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500 shrink-0">
                  <TrendingUp size={20} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-blue-500 uppercase tracking-wider">Exam Booster 2026</span>
                  <h4 className="text-xs sm:text-sm font-bold">Previous 5-Year Question Papers</h4>
                  <p className={\`text-[11px] \${themeClasses.subtext}\`}>Solved Model Answer Sheets</p>
                </div>
              </div>
              <Link 
                href="/assignments"
                className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs font-mono shrink-0 shadow-sm"
              >
                View »
              </Link>
            </div>

            <div className={\`p-4 rounded-2xl border flex items-center justify-between gap-3 \${themeClasses.cardBg} hover:border-emerald-500/60 transition-all shadow-sm\`}>
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500 shrink-0">
                  <HelpCircle size={20} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-emerald-500 uppercase tracking-wider">AI Doubt Solver</span>
                  <h4 className="text-xs sm:text-sm font-bold">NextSem AI Study Companion</h4>
                  <p className={\`text-[11px] \${themeClasses.subtext}\`}>Instant Doubt Clearing & Quizzes</p>
                </div>
              </div>
              <Link 
                href="/ai"
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs font-mono shrink-0 shadow-sm"
              >
                Ask AI »
              </Link>
            </div>
          </section>
        )}
`;

if (!content.includes('3X REVENUE BOOSTER')) {
  content = content.replace('{/* ── FEATURED: QUICK ACCESS WORKBOOKS HUB ── */}', boosterSection + '\n        {/* ── FEATURED: QUICK ACCESS WORKBOOKS HUB ── */}');
  fs.writeFileSync(homePath, content, 'utf8');
  console.log('Successfully injected 3x Revenue Booster Hub into HomeClient.tsx');
} else {
  console.log('Already contains 3X REVENUE BOOSTER');
}
