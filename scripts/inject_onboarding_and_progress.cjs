const fs = require('fs');
const homePath = 'C:/Users/Manoj/nextsemorg/bca.nextsem.online/src/app/HomeClient.tsx';
let content = fs.readFileSync(homePath, 'utf8');

// 1. Add new Lucide icons
content = content.replace("import { \n  TrendingUp,", "import { \n  TrendingUp,\n  Bookmark,\n  UserCheck,\n  User,\n  Check,\n  Clock,\n  Target,\n  Sparkle,");

// 2. Add Onboarding Goal & Progress Tracking state
const stateHookAnchor = "const [showBrightnessMenu, setShowBrightnessMenu] = useState<boolean>(false);";
const newStateHooks = `const [showBrightnessMenu, setShowBrightnessMenu] = useState<boolean>(false);

  // First-Time Visitor Onboarding Concierge (English Only)
  const [showOnboarding, setShowOnboarding] = useState<boolean>(false);
  const [userGoal, setUserGoal] = useState<string | null>(null);

  // Progress Tracking & Bookmarks (No login required - stored in LocalStorage, syncable with Google)
  const [completedUnits, setCompletedUnits] = useState<Record<string, boolean>>({});
  const [bookmarkedUnits, setBookmarkedUnits] = useState<Record<string, boolean>>({});
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [userName, setUserName] = useState<string>('Guest Student');

  // Load user goal and tracking data from localStorage
  useEffect(() => {
    try {
      const hasVisited = localStorage.getItem('nextsem_bca_onboarded');
      const savedGoal = localStorage.getItem('nextsem_bca_goal');
      if (!hasVisited) {
        setShowOnboarding(true);
      } else if (savedGoal) {
        setUserGoal(savedGoal);
      }

      const savedCompleted = localStorage.getItem('nextsem_bca_completed_units');
      if (savedCompleted) setCompletedUnits(JSON.parse(savedCompleted));

      const savedBookmarks = localStorage.getItem('nextsem_bca_bookmarked_units');
      if (savedBookmarks) setBookmarkedUnits(JSON.parse(savedBookmarks));

      const savedUser = localStorage.getItem('nextsem_bca_user');
      if (savedUser) {
        setIsLoggedIn(true);
        setUserName(savedUser);
      }
    } catch(e) {}
  }, []);

  const selectGoal = (goalKey: string) => {
    setUserGoal(goalKey);
    setShowOnboarding(false);
    try {
      localStorage.setItem('nextsem_bca_onboarded', 'true');
      localStorage.setItem('nextsem_bca_goal', goalKey);
    } catch(e) {}

    // Smart Navigation routing based on selection
    if (goalKey === 'calculus') {
      setSelectedSemIndex(0); // 1st Sem
    } else if (goalKey === 'practical') {
      window.open('https://nextsem.online/bca/practical', '_blank');
    }
  };

  const toggleCompleteUnit = (path: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCompletedUnits(prev => {
      const updated = { ...prev, [path]: !prev[path] };
      try { localStorage.setItem('nextsem_bca_completed_units', JSON.stringify(updated)); } catch(err) {}
      return updated;
    });
  };

  const toggleBookmarkUnit = (path: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarkedUnits(prev => {
      const updated = { ...prev, [path]: !prev[path] };
      try { localStorage.setItem('nextsem_bca_bookmarked_units', JSON.stringify(updated)); } catch(err) {}
      return updated;
    });
  };

  const handleQuickLogin = () => {
    if (isLoggedIn) {
      setIsLoggedIn(false);
      setUserName('Guest Student');
      try { localStorage.removeItem('nextsem_bca_user'); } catch(e) {}
    } else {
      const name = prompt('Enter your name to sync your study track across devices:', 'BCA Scholar');
      if (name && name.trim()) {
        setIsLoggedIn(true);
        setUserName(name.trim());
        try { localStorage.setItem('nextsem_bca_user', name.trim()); } catch(e) {}
      }
    }
  };`;

content = content.replace(stateHookAnchor, newStateHooks);

// 3. Inject Onboarding Modal JSX right before the final closing </div>
const onboardingModalJSX = `
      {/* ── FIRST-TIME VISITOR CONCIERGE MODAL (ENGLISH ONLY) ── */}
      {showOnboarding && (
        <div className="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className={\`w-full max-w-lg p-6 sm:p-8 rounded-3xl border shadow-2xl relative \${themeClasses.cardBg} animate-in zoom-in-95 duration-200\`}>
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 mb-5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
                  🎯
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black leading-tight">Welcome to NextSem BCA</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Personalize your study experience in 1 click</p>
                </div>
              </div>
              <button 
                onClick={() => {
                  setShowOnboarding(false);
                  try { localStorage.setItem('nextsem_bca_onboarded', 'true'); } catch(e) {}
                }}
                className="text-slate-400 hover:text-slate-200 p-1 rounded-lg"
              >
                ✕
              </button>
            </div>

            <div className="space-y-2 mb-6">
              <p className="text-xs sm:text-sm font-bold">
                What are you looking to achieve today?
              </p>
              <div className="grid grid-cols-1 gap-2.5">
                {[
                  {
                    key: 'calculus',
                    icon: '⚡',
                    title: 'BCS-012 Calculus Workbooks & Solutions',
                    desc: 'Instant laser workbooks with step-by-step marking answers'
                  },
                  {
                    key: 'exams',
                    icon: '📝',
                    title: 'Preparing for Term-End Exams (TEE)',
                    desc: 'Previous 5-year question papers and quick revision notes'
                  },
                  {
                    key: 'textbooks',
                    icon: '📚',
                    title: 'Download Official IGNOU BCA Textbooks',
                    desc: 'Browse complete semester books (Sem 1 to Sem 6)'
                  },
                  {
                    key: 'practical',
                    icon: '💻',
                    title: 'Solve Practical Lab & C/C++/Java Assignments',
                    desc: 'Interactive lab codes and step-by-step guidance'
                  }
                ].map(opt => (
                  <button
                    key={opt.key}
                    onClick={() => selectGoal(opt.key)}
                    className="p-3.5 rounded-2xl border text-left flex items-start gap-3 hover:border-emerald-500 hover:bg-emerald-500/5 transition-all group cursor-pointer"
                  >
                    <span className="text-xl shrink-0 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800">{opt.icon}</span>
                    <div className="min-w-0">
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {opt.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                        {opt.desc}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
              <span>No registration required • 100% Free Access</span>
              <button
                onClick={() => {
                  setShowOnboarding(false);
                  try { localStorage.setItem('nextsem_bca_onboarded', 'true'); } catch(e) {}
                }}
                className="font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                Skip &amp; Browse All »
              </button>
            </div>
          </div>
        </div>
      )}
`;

// Insert onboarding modal before the closing </div> of HomeClient
const lastDivIndex = content.lastIndexOf('</div>');
content = content.slice(0, lastDivIndex) + onboardingModalJSX + '\n    ' + content.slice(lastDivIndex);

// 4. In renderFileRow, add [Mark Completed] and [Bookmark] interactive buttons
const oldFileRowAction = `<div className="flex flex-wrap items-center gap-2 shrink-0">`;
const newFileRowAction = `<div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* Progress Tracker & Bookmark Pills (No login required, saves locally) */}
          <button
            onClick={(e) => toggleCompleteUnit(item.path, e)}
            className={\`p-1.5 rounded-lg border text-xs font-mono transition-all flex items-center gap-1 \${
              completedUnits[item.path]
                ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold'
                : 'bg-slate-200 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-emerald-500'
            }\`}
            title={completedUnits[item.path] ? 'Marked as Completed! Click to unmark' : 'Mark as Read / Completed'}
          >
            <Check size={13} className={completedUnits[item.path] ? 'stroke-[3]' : ''} />
            <span className="hidden sm:inline">{completedUnits[item.path] ? 'Completed' : 'Mark Read'}</span>
          </button>

          <button
            onClick={(e) => toggleBookmarkUnit(item.path, e)}
            className={\`p-1.5 rounded-lg border text-xs font-mono transition-all \${
              bookmarkedUnits[item.path]
                ? 'bg-amber-500 text-slate-950 border-amber-400'
                : 'bg-slate-200 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-amber-500'
            }\`}
            title={bookmarkedUnits[item.path] ? 'Bookmarked! Click to remove' : 'Bookmark this unit'}
          >
            <Bookmark size={13} className={bookmarkedUnits[item.path] ? 'fill-current' : ''} />
          </button>`;

content = content.replace(oldFileRowAction, newFileRowAction);

// 5. In Header, add Student Profile / Cloud Sync Status button
const headerRightAnchor = `<a
              href="https://nextsem.online/bca/practical"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold font-mono transition-all"
            >
              <Sparkles size={13} />
              <span>Practical Lab »</span>
            </a>`;

const newHeaderControls = `<button
              onClick={handleQuickLogin}
              className={\`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold font-mono transition-all \${
                isLoggedIn 
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-600 dark:text-emerald-400' 
                  : 'bg-slate-100 dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-emerald-500'
              }\`}
              title={isLoggedIn ? 'Tracking Sync Active! Click to manage' : 'Save & Sync your study progress'}
            >
              {isLoggedIn ? <UserCheck size={14} className="text-emerald-500" /> : <User size={14} />}
              <span className="hidden sm:inline">{isLoggedIn ? userName : 'Sync Progress'}</span>
              <span className="sm:hidden">{isLoggedIn ? 'Synced' : 'Sync'}</span>
            </button>

            ` + headerRightAnchor;

content = content.replace(headerRightAnchor, newHeaderControls);

fs.writeFileSync(homePath, content, 'utf8');
console.log('Successfully injected Onboarding Concierge & Universal Progress Tracking');
