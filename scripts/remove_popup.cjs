const fs = require('fs');
const homePath = 'C:/Users/Manoj/nextsemorg/bca.nextsem.online/src/app/HomeClient.tsx';
let content = fs.readFileSync(homePath, 'utf8');

// 1. Remove showOnboarding state variable and initialization
content = content.replace(/const \[showOnboarding, setShowOnboarding\] = useState<boolean>\(false\);/g, '// popup removed for clean seamless UX');

// 2. Remove the modal JSX block
const modalStart = '{/* ── FIRST-TIME VISITOR CONCIERGE MODAL (ENGLISH ONLY) ── */}';
const modalEnd = '{/* ── 3X REVENUE BOOSTER: HIGH-CPC EXAM & SOLVED ASSIGNMENT HUB ── */}';

const pStart = content.indexOf(modalStart);
if (pStart !== -1) {
  // Find where the modal block ends (it ends before 3X REVENUE BOOSTER or right before footer/end)
  const pEnd = content.indexOf(')}', pStart);
  if (pEnd !== -1) {
    content = content.slice(0, pStart) + content.slice(pEnd + 2);
    console.log('Removed modal JSX block successfully');
  }
} else {
  // Check if showOnboarding JSX exists
  const altStart = content.indexOf('{showOnboarding && (');
  if (altStart !== -1) {
    const altEnd = content.indexOf(')}', altStart);
    if (altEnd !== -1) {
      content = content.slice(0, altStart) + content.slice(altEnd + 2);
      console.log('Removed alt showOnboarding JSX block successfully');
    }
  }
}

// Ensure showOnboarding is never set to true in useEffect
content = content.replace(/setShowOnboarding\(true\);/g, '// setShowOnboarding(false);');

fs.writeFileSync(homePath, content, 'utf8');
console.log('HomeClient.tsx cleaned of all popup code');
