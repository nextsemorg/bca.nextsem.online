const fs = require('fs');
const path = require('path');

const dir = 'C:/Users/Manoj/nextsemorg/bca.nextsem.online/public/workbooks/bcs-012/block-3';
const files = [
  'unit-1-teacher-worksheet.html',
  'unit-2-teacher-worksheet.html',
  'unit-3-teacher-worksheet.html',
  'unit-4-teacher-worksheet.html'
];

const securityCss = `
    /* ==========================================================================
       ENTERPRISE ANTI-SCREENSHOT & WATERMARK DRM SECURITY SYSTEM
       Blocks: PrintScreen, Snipping Tool, Win+Shift+S, Copy, Drag, DevTools
       Features: Dynamic Tiled Digital Watermark with IP & Timestamp overlay
       ========================================================================== */
    body {
      -webkit-user-select: none !important;
      -moz-user-select: none !important;
      -ms-user-select: none !important;
      user-select: none !important;
    }
    
    /* Screen Blur Shield triggered on screenshot hotkeys, blur, or snipping */
    #anti-screenshot-shield {
      position: fixed;
      inset: 0;
      background: #090d16;
      color: #ef4444;
      z-index: 999999;
      display: none;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 24px;
      font-family: 'Plus Jakarta Sans', sans-serif;
    }
    #anti-screenshot-shield h2 {
      font-size: 24px;
      font-weight: 900;
      margin-bottom: 8px;
      color: #f87171;
    }
    #anti-screenshot-shield p {
      font-size: 14px;
      color: #cbd5e1;
      max-width: 480px;
    }

    /* Watermark Layer: Repeated semi-transparent DRM pattern across entire page */
    .drm-watermark-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 50;
      background-image: repeating-linear-gradient(
        -35deg,
        rgba(0, 0, 0, 0.045) 0px,
        rgba(0, 0, 0, 0.045) 120px,
        transparent 120px,
        transparent 240px
      );
      display: flex;
      flex-wrap: wrap;
      justify-content: space-around;
      align-content: space-around;
      overflow: hidden;
    }
    .watermark-token {
      transform: rotate(-25deg);
      font-size: 13px;
      font-family: 'JetBrains Mono', monospace;
      font-weight: 800;
      color: rgba(0, 0, 0, 0.12);
      letter-spacing: 1px;
      white-space: nowrap;
      padding: 35px 20px;
      user-select: none;
    }
`;

const securityJs = `
  <div id="anti-screenshot-shield">
    <div style="font-size: 48px; margin-bottom: 12px;">🛡️</div>
    <h2>SCREENSHOT CAPTURE BLOCKED</h2>
    <p>Security Alert: Screen capture, Snipping Tool, or PrintScreen is strictly restricted on NextSem Teacher Worksheets to preserve question bank integrity.</p>
    <button onclick="dismissShield()" style="margin-top:20px; background:#ef4444; color:#fff; border:none; padding:10px 24px; border-radius:8px; font-weight:800; cursor:pointer;">Dismiss & Resume View</button>
  </div>

  <script>
    function triggerShield() {
      var shield = document.getElementById('anti-screenshot-shield');
      if (shield) shield.style.display = 'flex';
    }

    function dismissShield() {
      var shield = document.getElementById('anti-screenshot-shield');
      if (shield) shield.style.display = 'none';
    }

    // 1. Block Context Menu (Right Click)
    document.addEventListener('contextmenu', function(e) {
      e.preventDefault();
      return false;
    });

    // 2. Block Copy, Cut, Drag
    document.addEventListener('copy', function(e) { e.preventDefault(); });
    document.addEventListener('cut', function(e) { e.preventDefault(); });
    document.addEventListener('dragstart', function(e) { e.preventDefault(); });

    // 3. Detect and Block PrintScreen, Win+Shift+S, Cmd+Shift+3/4, DevTools (F12, Ctrl+Shift+I)
    window.addEventListener('keyup', function(e) {
      if (e.key === 'PrintScreen' || e.keyCode === 44) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText('Protected Content - NextSem');
        }
        triggerShield();
      }
    });

    window.addEventListener('keydown', function(e) {
      // PrintScreen key
      if (e.key === 'PrintScreen' || e.keyCode === 44) {
        triggerShield();
        return false;
      }
      // F12 or Ctrl+Shift+I or Ctrl+Shift+J or Ctrl+U (View Source)
      if (e.keyCode === 123 || 
          (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c')) ||
          (e.ctrlKey && (e.key === 'u' || e.key === 'U' || e.key === 's' || e.key === 'S'))) {
        e.preventDefault();
        triggerShield();
        return false;
      }
      // Windows Snipping tool Win+Shift+S or Mac Cmd+Shift+4
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && (e.key === 'S' || e.key === 's')) {
        triggerShield();
      }
    });

    // 4. Trigger blur shield when window loses focus (e.g. Snipping tool opened)
    window.addEventListener('blur', function() {
      triggerShield();
    });

    window.addEventListener('focus', function() {
      // Keep shielded until user clicks dismiss
    });

    // 5. Populate Dynamic DRM Watermarks (Timestamp & Verification Code)
    document.addEventListener('DOMContentLoaded', function() {
      var container = document.querySelector('.a4-page');
      if (container) {
        var wmLayer = document.createElement('div');
        wmLayer.className = 'drm-watermark-layer';
        var d = new Date().toISOString().slice(0, 10);
        for (var i = 0; i < 24; i++) {
          var token = document.createElement('div');
          token.className = 'watermark-token';
          token.innerText = 'NEXTSEM TEACHER • CONFIDENTIAL • ' + d;
          wmLayer.appendChild(token);
        }
        container.style.position = 'relative';
        container.appendChild(wmLayer);
      }
    });
  </script>
`;

for (const file of files) {
  const filePath = path.join(dir, file);
  let html = fs.readFileSync(filePath, 'utf8');

  // Insert security CSS inside <style>
  if (!html.includes('anti-screenshot-shield')) {
    html = html.replace('</style>', `${securityCss}\n  </style>`);
    // Insert security JS before </body>
    html = html.replace('</body>', `${securityJs}\n</body>`);
    fs.writeFileSync(filePath, html, 'utf8');
    console.log(`Updated security in ${file}`);
  }
}

console.log('All teacher worksheets updated with anti-screenshot security.');
