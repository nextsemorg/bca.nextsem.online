const fs = require('fs');
const path = require('path');

const dir = 'C:/Users/Manoj/nextsemorg/bca.nextsem.online/public/workbooks/bcs-012/block-3';
const files = [
  'unit-1-teacher-worksheet.html',
  'unit-2-teacher-worksheet.html',
  'unit-3-teacher-worksheet.html',
  'unit-4-teacher-worksheet.html'
];

// 1. EXACT 3-LINE HORIZONTAL SLIT (approx 58px clear aperture for 3 text lines)
const exact3LinesCss = `background: linear-gradient(
        to bottom,
        #000000 0%,
        #000000 calc(var(--spot-y, -300px) - 34px),
        rgba(0, 0, 0, 0.25) calc(var(--spot-y, -300px) - 30px),
        transparent calc(var(--spot-y, -300px) - 26px),
        transparent calc(var(--spot-y, -300px) + 26px),
        rgba(0, 0, 0, 0.25) calc(var(--spot-y, -300px) + 30px),
        #000000 calc(var(--spot-y, -300px) + 34px),
        #000000 100%
      );`;

// 2. BLOCKED RED POPUP OVERLAY
const blockedOverlayHtml = `
  <!-- INSTANT BLOCKED INTRUSION OVERLAY -->
  <div id="intrusion-blocked-curtain" style="position:fixed; inset:0; background:#000000; z-index:9999999; display:none; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:20px; font-family:'Plus Jakarta Sans',sans-serif;">
    <div style="width:110px; height:110px; border-radius:50%; background:rgba(239, 68, 68, 0.15); border:3px solid #ef4444; display:flex; align-items:center; justify-content:center; margin-bottom:20px; animation:strobeRed 0.8s infinite;">
      <span style="font-size:52px;">🚫</span>
    </div>
    <h1 style="font-size:42px; font-weight:900; color:#ef4444; letter-spacing:3px; text-transform:uppercase; margin-bottom:8px; text-shadow:0 0 20px rgba(239,68,68,0.7);">
      BLOCKED !
    </h1>
    <h2 style="font-size:18px; font-weight:800; color:#ffffff; margin-bottom:12px; letter-spacing:1px;">
      SECONDARY DEVICE OR INTRUSION DETECTED
    </h2>
    <p style="font-size:13.5px; color:#cbd5e1; max-width:460px; line-height:1.5;">
      Security Warning: Another camera lens, smartphone screen, or external device was detected attempting to capture this worksheet. Remove the secondary device immediately.
    </p>
    <button onclick="dismissIntrusionBlock()" style="margin-top:24px; background:#ef4444; color:#ffffff; font-weight:900; font-size:14px; padding:12px 30px; border:none; border-radius:8px; cursor:pointer; text-transform:uppercase; letter-spacing:1px; box-shadow:0 4px 20px rgba(239,68,68,0.4);">
      Resume Authorized View
    </button>
  </div>
  <style>
    @keyframes strobeRed {
      0% { box-shadow: 0 0 10px rgba(239,68,68,0.3); transform: scale(0.98); }
      50% { box-shadow: 0 0 35px rgba(239,68,68,0.9); transform: scale(1.02); }
      100% { box-shadow: 0 0 10px rgba(239,68,68,0.3); transform: scale(0.98); }
    }
  </style>
`;

const intrusionDetectionJs = `
  <script>
    (function() {
      var blockedCurtain = document.getElementById('intrusion-blocked-curtain');
      var isBlocked = false;
      var lastIntrusionAlert = 0;

      window.triggerIntrusionBlocked = function(reason) {
        isBlocked = true;
        if (blockedCurtain) blockedCurtain.style.display = 'flex';
        var hudText = document.getElementById('bio-text');
        if (hudText) hudText.innerText = 'STATUS: BLOCKED (INTRUSION)';
      };

      window.dismissIntrusionBlock = function() {
        isBlocked = false;
        if (blockedCurtain) blockedCurtain.style.display = 'none';
        var hudText = document.getElementById('bio-text');
        if (hudText) hudText.innerText = 'STATUS: AUTHORIZED 3-LINE VIEW';
      };

      // 1. External Display / Device Detection via Screen Orientation & Media Queries
      if (window.screen && window.screen.isExtended) {
        triggerIntrusionBlocked('SECONDARY MONITOR DETECTED');
      }

      // 2. High-Frequency Optical Camera Analysis for Secondary Lenses & Sudden Reflections
      // Analyzes contrast ratio & specular high-glare reflections characteristic of camera lenses/screens
      window.detectSecondaryDeviceFrames = function(canvas, ctx, video) {
        if (isBlocked) return;
        try {
          ctx.drawImage(video, 0, 0, 64, 48);
          var img = ctx.getImageData(0, 0, 64, 48);
          var d = img.data;
          var highSpecularPoints = 0;
          var edgeChanges = 0;
          var skinCount = 0;

          for (var i = 0; i < d.length; i += 4) {
            var r = d[i], g = d[i+1], b = d[i+2];
            // High brightness specular reflection from a glass lens or phone screen:
            if (r > 240 && g > 240 && b > 240) {
              highSpecularPoints++;
            }
            if (r > 60 && g > 40 && b > 20 && (r - g) > 10 && r > b) {
              skinCount++;
            }
          }

          var totalPixels = d.length / 4;
          // Specular Glare of glass camera lens/second phone held up in field of view
          if (highSpecularPoints > (totalPixels * 0.08)) {
            triggerIntrusionBlocked('CAMERA FLASH / SECOND SCREEN DETECTED');
            return;
          }

          // Sudden obstruction by secondary device (holding phone in front of face)
          if (skinCount < (totalPixels * 0.02) && highSpecularPoints > (totalPixels * 0.03)) {
            triggerIntrusionBlocked('DEVICE OBSTRUCTION DETECTED');
            return;
          }
        } catch(e) {}
      };

      // 3. Detect Bluetooth / External capture media if supported
      if (navigator.mediaDevices && navigator.mediaDevices.ondevicechange !== undefined) {
        navigator.mediaDevices.ondevicechange = function() {
          triggerIntrusionBlocked('HARDWARE DEVICE CHANGE DETECTED');
        };
      }
    })();
  </script>
`;

for (const file of files) {
  const filePath = path.join(dir, file);
  let html = fs.readFileSync(filePath, 'utf8');

  // Replace background in #optical-blackout-curtain with exact 3-line slot
  html = html.replace(/background:\s*linear-gradient\(\s*to bottom[^;]+;/g, exact3LinesCss);
  html = html.replace(/TOUCH & DRAG TO READ[^\<]+/g, 'EXACT 3-LINE SLIT MODE • ANTI-INTRUSION ACTIVE');
  html = html.replace(/2-LINE SLIT READING MODE[^\<]+/g, 'EXACT 3-LINE SLIT MODE • ANTI-INTRUSION ACTIVE');

  // Insert intrusion blocked curtain if not present
  if (!html.includes('intrusion-blocked-curtain')) {
    html = html.replace('</body>', `${blockedOverlayHtml}\n${intrusionDetectionJs}\n</body>`);
  }

  // Hook detectSecondaryDeviceFrames inside startContinuousFaceMonitoring
  if (html.includes('startContinuousFaceMonitoring') && !html.includes('detectSecondaryDeviceFrames(analysisCanvas')) {
    html = html.replace(
      'prevBrightness = avgBrightness;',
      'prevBrightness = avgBrightness;\n            if (window.detectSecondaryDeviceFrames) { window.detectSecondaryDeviceFrames(analysisCanvas, ctx, video); }'
    );
  }

  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`Updated 3-line slot & BLOCKED intrusion shield in ${file}`);
}

console.log('Done upgrading all teacher worksheets.');
