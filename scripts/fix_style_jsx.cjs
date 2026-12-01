const fs = require('fs');
const homePath = 'C:/Users/Manoj/nextsemorg/bca.nextsem.online/src/app/HomeClient.tsx';
let content = fs.readFileSync(homePath, 'utf8');

// Replace standard <style> with JSX dangerouslySetInnerHTML or standard link tag
const badStyle = `<style>
        @import url('https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700;800;900&family=Inter:wght@400;500;600;700;800&display=swap');
        body { font-family: 'Lexend', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif !important; }
      </style>`;

const goodHead = `<style dangerouslySetInnerHTML={{ __html: \`
        @import url('https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700;800;900&family=Inter:wght@400;500;600;700;800&display=swap');
        body, button, input, h1, h2, h3, h4, span, p { font-family: 'Lexend', 'Inter', system-ui, sans-serif !important; }
      \` }} />`;

content = content.replace(badStyle, goodHead);
fs.writeFileSync(homePath, content, 'utf8');
console.log('Fixed JSX style element for Next.js dev server');
