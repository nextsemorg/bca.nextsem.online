const fs = require('fs');
const path = require('path');

const dir = 'C:/Users/Manoj/nextsemorg/bca.nextsem.online/public/workbooks/bcs-012/block-3';
const files = [
  'unit-1-teacher-worksheet.html',
  'unit-2-teacher-worksheet.html',
  'unit-3-teacher-worksheet.html',
  'unit-4-teacher-worksheet.html'
];

// In CSS: Replace radial circle with horizontal slot mask showing exactly 2 text lines (~52px height)
const oldGradientRegex = /background:\s*radial-gradient\(circle[^;]+;/g;
const newHorizontalSlotCss = `background: linear-gradient(
        to bottom,
        #05070d 0%,
        #05070d calc(var(--spot-y, -200px) - 28px),
        rgba(5, 7, 13, 0.15) calc(var(--spot-y, -200px) - 22px),
        transparent calc(var(--spot-y, -200px) - 18px),
        transparent calc(var(--spot-y, -200px) + 18px),
        rgba(5, 7, 13, 0.15) calc(var(--spot-y, -200px) + 22px),
        #05070d calc(var(--spot-y, -200px) + 28px),
        #05070d 100%
      );`;

for (const file of files) {
  const filePath = path.join(dir, file);
  let html = fs.readFileSync(filePath, 'utf8');

  // Replace background in #optical-blackout-curtain
  if (html.includes('radial-gradient(circle')) {
    html = html.replace(oldGradientRegex, newHorizontalSlotCss);
    html = html.replace('TOUCH & DRAG TO READ • ANTI-CAMERA DEFENSE ACTIVE', '2-LINE SLIT READING MODE • ANTI-CAMERA DEFENSE ACTIVE');
    fs.writeFileSync(filePath, html, 'utf8');
    console.log(`Updated 2 horizontal lines slit view in ${file}`);
  }
}

console.log('All teacher worksheets updated with 2-line horizontal slit view.');
