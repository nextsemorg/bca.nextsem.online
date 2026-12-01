const fs = require('fs');
const path = require('path');

const files = [
  'unit-1-teacher-worksheet.html',
  'unit-2-teacher-worksheet.html',
  'unit-3-teacher-worksheet.html',
  'unit-4-teacher-worksheet.html'
];

const dirs = [
  'C:/Users/Manoj/nextsemorg/bca.nextsem.online/public/workbooks/bcs-012/block-3',
  'C:/Users/Manoj/nextsemorg/bca.nextsem.online/out/workbooks/bcs-012/block-3'
];

dirs.forEach(d => {
  if (!fs.existsSync(d)) return;
  files.forEach(f => {
    const fullPath = path.join(d, f);
    if (!fs.existsSync(fullPath)) return;
    let content = fs.readFileSync(fullPath, 'utf8');

    // 1. Update button labels
    content = content.replace(/Reveal Answer \(5 Seconds\)/g, 'Reveal Answer (10 Seconds)');
    content = content.replace(/Reveal Answer \(5s\)/g, 'Reveal Answer (10s)');
    content = content.replace(/revealAnswerFor5Seconds/g, 'revealAnswerFor10Seconds');
    content = content.replace(/revealed-5s/g, 'revealed-10s');

    // 2. Update CSS class name for reveal
    content = content.replace(/\.solution-box\.revealed-5s/g, '.solution-box.revealed-10s');

    // 3. Update JavaScript logic for 10000ms duration
    content = content.replace(/var timeLeftMs = 5000;/g, 'var timeLeftMs = 10000;');
    content = content.replace(/var totalMs = 5000;/g, 'var totalMs = 10000;');
    content = content.replace(/revealTimer = setTimeout\(function\(\) \{\s*hideAllSolutions\(\);\s*\}, 5000\);/g, 'revealTimer = setTimeout(function() {\n        hideAllSolutions();\n      }, 10000);');

    // In hideAllSolutions function
    content = content.replace(/btn\.innerHTML = '<span>👁️ Reveal Answer \(5 Seconds\)<\/span>';/g, "btn.innerHTML = '<span>👁️ Reveal Answer (10 Seconds)</span>';");

    // Save
    fs.writeFileSync(fullPath, content, 'utf8');
    console.log('Updated timer to 10s in:', fullPath);
  });
});
