const fs = require('fs');
const homePath = 'C:/Users/Manoj/nextsemorg/bca.nextsem.online/src/app/HomeClient.tsx';
let content = fs.readFileSync(homePath, 'utf8');

// Replace the naive searchResults useMemo with our intelligent multi-facet search engine
const oldSearchBlock = `  // Filtered items when search is active
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const q = searchQuery.toLowerCase().trim();
    const results: { file: CatalogItem; semName: string; subjectName: string }[] = [];

    const traverse = (node: CatalogItem, semName: string, subjectName: string) => {
      if (node.type === 'file' && node.name.toLowerCase().includes(q)) {
        results.push({ file: node, semName, subjectName });
      } else if (node.children) {
        node.children.forEach(child => {
          traverse(
            child, 
            semName || node.name, 
            subjectName || (semName ? node.name : '')
          );
        });
      }
    };

    (bcaPdfCatalog as CatalogItem[]).forEach(sem => traverse(sem, sem.name, ''));
    return results;
  }, [searchQuery]);`;

const newSearchBlock = `  // Universal Multi-Facet Intelligent Search Engine
  // Searches across Semester, Subject Code, Subject Name, Block, Unit, Topic & Keywords
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return null;
    // Split into individual token words (e.g. "sem 1 bcs 012 calculus unit 2")
    const rawTokens = searchQuery.toLowerCase().trim().split(/\\s+/).filter(t => t.length > 0);
    if (rawTokens.length === 0) return null;

    // Normalize query tokens (e.g. "bcs012" -> "bcs-012", "sem1" -> "1st semester")
    const tokens = rawTokens.map(t => {
      // normalize "bcs012" to "bcs-012"
      const codeMatch = t.match(/^([a-z]{3,4})(\\d{2,3})$/);
      if (codeMatch) return \`\${codeMatch[1]}-\${codeMatch[2]}\`;
      return t;
    });

    interface SearchMatchItem {
      file: CatalogItem;
      semName: string;
      subjectName: string;
      blockName: string;
      relevanceScore: number;
      matchedHighlights: string[];
    }

    const matchedList: SearchMatchItem[] = [];

    const traverse = (
      node: CatalogItem,
      semName: string,
      subjectName: string,
      blockName: string
    ) => {
      if (node.type === 'file') {
        const fullContext = \`\${semName} \${subjectName} \${blockName} \${node.name} \${node.path}\`.toLowerCase();
        
        let matchCount = 0;
        let score = 0;
        const highlights: string[] = [];

        // Check each search token
        tokens.forEach(tok => {
          // Special semester synonyms: "sem 1", "semester 1", "1st sem"
          const isSemToken = (tok === 'sem' || tok === 'semester' || tok === 'sem1' || tok === 'sem2' || tok === 'sem3' || tok === 'sem4' || tok === 'sem5' || tok === 'sem6');
          
          if (tok.match(/^\\d+$/)) {
            // Numeric token like "1", "2", "3"
            if (semName.toLowerCase().includes(tok) || node.name.toLowerCase().includes(\`unit \${tok}\`) || blockName.toLowerCase().includes(\`block-\${tok}\`)) {
              matchCount++;
              score += 15;
              highlights.push(\`#\${tok}\`);
            }
          } else if (fullContext.includes(tok)) {
            matchCount++;
            // Higher score if token matches subject code or unit name directly
            if (subjectName.toLowerCase().includes(tok)) score += 30;
            else if (node.name.toLowerCase().includes(tok)) score += 25;
            else if (blockName.toLowerCase().includes(tok)) score += 20;
            else if (semName.toLowerCase().includes(tok)) score += 15;
            else score += 10;
            highlights.push(tok);
          }
        });

        // Require ALL tokens or at least 70% of tokens to match
        const requiredMatches = Math.max(1, Math.ceil(tokens.length * 0.7));
        if (matchCount >= requiredMatches) {
          // Bonus for exact phrase
          if (fullContext.includes(searchQuery.toLowerCase().trim())) {
            score += 50;
          }
          matchedList.push({
            file: node,
            semName,
            subjectName,
            blockName,
            relevanceScore: score,
            matchedHighlights: Array.from(new Set(highlights))
          });
        }
      } else if (node.children) {
        node.children.forEach(child => {
          traverse(
            child,
            semName || node.name,
            semName ? (subjectName || node.name) : '',
            subjectName ? (blockName || node.name) : ''
          );
        });
      }
    };

    (bcaPdfCatalog as CatalogItem[]).forEach(sem => traverse(sem, sem.name, '', ''));

    // Sort by highest relevance score first
    matchedList.sort((a, b) => b.relevanceScore - a.relevanceScore);
    return matchedList;
  }, [searchQuery]);`;

if (content.includes(oldSearchBlock)) {
  content = content.replace(oldSearchBlock, newSearchBlock);
  console.log('Replaced search engine logic in HomeClient.tsx');
} else {
  console.log('Could not find exact oldSearchBlock, using regex replacement');
  content = content.replace(/\/\/ Filtered items when search is active[\s\S]*?return results;\s*\}, \[searchQuery\]\);/, newSearchBlock);
}

// Also update the Search Results View JSX to display breadcrumb tags (Semester > Subject > Block)
const oldSearchResultsJSX = `{/* ── Search Results Mode ── */}
        {searchResults && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base sm:text-lg font-bold">
                Search Results for &ldquo;{searchQuery}&rdquo; ({searchResults.length} books found)
              </h3>
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
              >
                Clear Search
              </button>
            </div>

            <div className="space-y-2">
              {searchResults.map(({ file, semName, subjectName }) => renderFileRow(file))}
            </div>
          </section>
        )}`;

const newSearchResultsJSX = `{/* ── Universal Intelligent Search Results ── */}
        {searchResults && (
          <section className="space-y-4 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                  Universal Intelligent Search
                </span>
                <h3 className="text-base sm:text-lg font-black">
                  Found {searchResults.length} Results for &ldquo;{searchQuery}&rdquo;
                </h3>
                <p className={\`text-xs \${themeClasses.subtext}\`}>
                  Matching Across Semesters, Subject Codes, Blocks, Units &amp; Keywords
                </p>
              </div>
              <button
                onClick={() => setSearchQuery('')}
                className="px-3 py-1.5 rounded-lg border text-xs font-bold font-mono hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors self-start sm:self-auto"
              >
                Clear Search ✕
              </button>
            </div>

            {searchResults.length === 0 ? (
              <div className={\`p-8 rounded-2xl border text-center \${themeClasses.cardBg}\`}>
                <p className="text-sm font-bold">No exact unit found matching &ldquo;{searchQuery}&rdquo;.</p>
                <p className={\`text-xs mt-1 \${themeClasses.subtext}\`}>Try searching by Subject code like <strong>BCS-012</strong>, topic like <strong>Calculus</strong>, or <strong>1st Semester</strong>.</p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {searchResults.map(({ file, semName, subjectName, blockName, matchedHighlights }) => (
                  <div key={file.path} className="space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono font-bold px-2 text-emerald-600 dark:text-emerald-400">
                      <span>{semName}</span>
                      {subjectName && <span>❯ {subjectName}</span>}
                      {blockName && <span>❯ {blockName}</span>}
                      {matchedHighlights.length > 0 && (
                        <span className="ml-auto px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                          Matched: {matchedHighlights.join(', ')}
                        </span>
                      )}
                    </div>
                    {renderFileRow(file)}
                  </div>
                ))}
              </div>
            )}
          </section>
        )}`;

if (content.includes('{/* ── Search Results Mode ── */}')) {
  content = content.replace(oldSearchResultsJSX, newSearchResultsJSX);
  console.log('Replaced Search Results JSX with rich breadcrumbs & match badges');
}

fs.writeFileSync(homePath, content, 'utf8');
console.log('HomeClient.tsx updated with universal search successfully');
