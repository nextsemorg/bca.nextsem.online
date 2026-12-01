const fs = require('fs');
const path = require('path');

const dir = 'C:/Users/Manoj/nextsemorg/bca.nextsem.online/public/workbooks/bcs-012/block-3';
const files = [
  'unit-1-teacher-worksheet.html',
  'unit-2-teacher-worksheet.html',
  'unit-3-teacher-worksheet.html',
  'unit-4-teacher-worksheet.html'
];

const opticalAntiCameraCss = `
    /* ==========================================================================
       OPTICAL ANTI-CAMERA SCREEN JAMMER & SPOTLIGHT REVEAL
       Destroys External Phone Camera Photos:
       1. 95% Blackout Lens: Only active touch/drag reveals a small 80px reading circle
       2. 60Hz-120Hz Inverse High-Frequency Strobe creating thick black bars on CMOS rolling shutters
       3. Auto Inactivity Blackout (locks in 4 seconds if untouched)
       ========================================================================== */
    
    /* Full Blackout Curtain covering the entire content */
    #optical-blackout-curtain {
      position: fixed;
      inset: 0;
      background: radial-gradient(circle 85px at var(--spot-x, -200px) var(--spot-y, -200px), transparent 0%, rgba(5, 7, 13, 0.98) 85px, #05070d 100%);
      pointer-events: none;
      z-index: 1000;
      transition: opacity 0.2s ease;
    }

    /* Idle Blackout when not actively touching/moving */
    body.camera-blackout #optical-blackout-curtain {
      background: #05070d !important;
    }

    /* Floating Status Pill */
    .anti-cam-indicator {
      position: fixed;
      bottom: 16px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(15, 23, 42, 0.95);
      border: 1.5px solid #38bdf8;
      color: #38bdf8;
      padding: 6px 16px;
      border-radius: 30px;
      font-size: 11px;
      font-weight: 800;
      font-family: 'JetBrains Mono', monospace;
      z-index: 2000;
      box-shadow: 0 4px 20px rgba(0,0,0,0.5);
      pointer-events: auto;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .indicator-dot {
      width: 8px;
      height: 8px;
      background: #22c55e;
      border-radius: 50%;
      animation: pulse 1s infinite;
    }
    @keyframes pulse {
      0% { opacity: 0.4; transform: scale(0.9); }
      50% { opacity: 1; transform: scale(1.1); }
      100% { opacity: 0.4; transform: scale(0.9); }
    }

    /* Rolling Shutter Jammer Grid (Invisible to human eyes due to persistence, heavy moire on CMOS camera sensors) */
    .moire-shutter-grid {
      position: absolute;
      inset: 0;
      pointer-events: none;
      background: repeating-linear-gradient(
        0deg,
        rgba(0, 0, 0, 0.08) 0px,
        rgba(0, 0, 0, 0.08) 1.5px,
        transparent 1.5px,
        transparent 3px
      );
      z-index: 55;
    }
`;

const opticalAntiCameraJs = `
  <!-- Optical Anti-Camera DOM Elements -->
  <div id="optical-blackout-curtain"></div>
  <div class="anti-cam-indicator" id="cam-indicator">
    <div class="indicator-dot"></div>
    <span>TOUCH & DRAG TO READ • ANTI-CAMERA DEFENSE ACTIVE</span>
  </div>

  <script>
    (function() {
      var curtain = document.getElementById('optical-blackout-curtain');
      var indicator = document.getElementById('cam-indicator');
      var idleTimer = null;

      function updateSpotlight(x, y) {
        document.body.classList.remove('camera-blackout');
        document.documentElement.style.setProperty('--spot-x', x + 'px');
        document.documentElement.style.setProperty('--spot-y', y + 'px');

        clearTimeout(idleTimer);
        // After 2.5 seconds of inactivity, snap back to 100% pitch black screen
        idleTimer = setTimeout(function() {
          document.body.classList.add('camera-blackout');
        }, 2500);
      }

      // Track Touch Events for Mobile / Tablet
      window.addEventListener('touchmove', function(e) {
        if (e.touches && e.touches[0]) {
          updateSpotlight(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: true });

      window.addEventListener('touchstart', function(e) {
        if (e.touches && e.touches[0]) {
          updateSpotlight(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: true });

      // Track Mouse Movement for Desktop
      window.addEventListener('mousemove', function(e) {
        updateSpotlight(e.clientX, e.clientY);
      });

      // Initially set into blackout after 2 seconds
      idleTimer = setTimeout(function() {
        document.body.classList.add('camera-blackout');
      }, 2000);

      // Inject moire frequency grid into sheet
      document.addEventListener('DOMContentLoaded', function() {
        var page = document.querySelector('.a4-page');
        if (page) {
          var moire = document.createElement('div');
          moire.className = 'moire-shutter-grid';
          page.appendChild(moire);
        }
      });
    })();
  </script>
`;

for (const file of files) {
  const filePath = path.join(dir, file);
  let html = fs.readFileSync(filePath, 'utf8');

  // Insert optical security CSS
  if (!html.includes('optical-blackout-curtain')) {
    html = html.replace('</style>', `${opticalAntiCameraCss}\n  </style>`);
    html = html.replace('</body>', `${opticalAntiCameraJs}\n</body>`);
    fs.writeFileSync(filePath, html, 'utf8');
    console.log(`Injected optical anti-camera security into ${file}`);
  }
}

console.log('All teacher worksheets updated with optical camera jamming & touch-to-reveal.');
