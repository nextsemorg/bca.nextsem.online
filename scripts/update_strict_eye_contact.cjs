const fs = require('fs');
const path = require('path');

const dir = 'C:/Users/Manoj/nextsemorg/bca.nextsem.online/public/workbooks/bcs-012/block-3';
const files = [
  'unit-1-teacher-worksheet.html',
  'unit-2-teacher-worksheet.html',
  'unit-3-teacher-worksheet.html',
  'unit-4-teacher-worksheet.html'
];

// Upgraded Eye Gaze Tracker with strict centered gaze & fast 1.8s timer
const upgradedFaceMonitorScript = `
      // High-Speed Biometric Frame Diff & Optical Eye-Gaze Sensor
      function startContinuousFaceMonitoring() {
        var prevBrightness = null;
        var eyeCheckInterval = setInterval(function() {
          if (!isStreaming || video.paused || video.ended) return;

          try {
            ctx.drawImage(video, 0, 0, 64, 48);
            var frame = ctx.getImageData(0, 0, 64, 48);
            var data = frame.data;
            var totalBrightness = 0;
            var skinToneCount = 0;
            var leftSkinCount = 0;
            var rightSkinCount = 0;
            var centerSkinCount = 0;

            for (var y = 0; y < 48; y++) {
              for (var x = 0; x < 64; x++) {
                var idx = (y * 64 + x) * 4;
                var r = data[idx];
                var g = data[idx+1];
                var b = data[idx+2];
                var lum = 0.299*r + 0.587*g + 0.114*b;
                totalBrightness += lum;

                // Skin tone range in RGB
                if (r > 60 && g > 40 && b > 20 && (r - g) > 10 && r > b) {
                  skinToneCount++;
                  if (x < 22) leftSkinCount++;
                  else if (x > 42) rightSkinCount++;
                  else centerSkinCount++;
                }
              }
            }

            var totalPixels = 64 * 48;
            var avgBrightness = totalBrightness / totalPixels;

            // 1. Camera Obscuration / Tape / Covered Hand Check
            if (avgBrightness < 10 || avgBrightness > 250) {
              triggerBlackout('CAMERA OBSTRUCTED');
              return;
            }

            var faceRatio = skinToneCount / totalPixels;

            // 2. Head Rotation / Side Look Detection (Yaw Asymmetry):
            // When turning face to side or turning phone to someone else:
            var isLookingAway = false;
            if (skinToneCount > 40) {
              var asymmetry = Math.abs(leftSkinCount - rightSkinCount) / (skinToneCount + 1);
              // If face is heavily turned to one side (asymmetry > 0.65) or center face missing:
              if (asymmetry > 0.65 || centerSkinCount < (skinToneCount * 0.15)) {
                isLookingAway = true;
              }
            } else {
              isLookingAway = true; // Face not in front of camera
            }

            if (isLookingAway || faceRatio < 0.05) {
              var elapsed = Date.now() - lastFaceSeenTime;
              if (elapsed >= 1800) {
                triggerBlackout('EYE CONTACT LOST • 100% JET BLACK SHIELD');
              } else {
                if (hudText) {
                  var remaining = Math.max(0, ((1800 - elapsed) / 1000).toFixed(1));
                  hudText.innerText = 'EYE-GAZE LOST: LOCK IN ' + remaining + 's';
                }
              }
            } else {
              // Direct Face & Eye Contact confirmed
              lastFaceSeenTime = Date.now();
              resumeFromBlackout();
            }

            prevBrightness = avgBrightness;
            if (window.detectSecondaryDeviceFrames) { 
              window.detectSecondaryDeviceFrames(analysisCanvas, ctx, video); 
            }
          } catch(e) {}
        }, 120); // Fast 120ms sampling rate
      }
`;

for (const file of files) {
  const filePath = path.join(dir, file);
  let html = fs.readFileSync(filePath, 'utf8');

  // Replace startContinuousFaceMonitoring implementation
  const funcStartRegex = /function startContinuousFaceMonitoring\(\)[\s\S]+?function bindFallbackGazeTracking/g;
  html = html.replace(funcStartRegex, `${upgradedFaceMonitorScript.trim()}\n\n      function bindFallbackGazeTracking`);

  // Ensure prompt on blackout modal is prominent
  html = html.replace(
    '<h2>EYE CONTACT LOST • 100% JET BLACK SHIELD</h2>',
    '<h2 style="font-size:32px; font-weight:900; color:#ef4444; letter-spacing:2px; text-shadow:0 0 25px rgba(239,68,68,0.8);">EYE CONTACT LOST • 100% JET BLACK SHIELD</h2>'
  );

  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`Updated strict 1.8s eye contact lock in ${file}`);
}

console.log('All files updated successfully.');
