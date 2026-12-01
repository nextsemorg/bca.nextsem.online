const fs = require('fs');
const path = require('path');

const dir = 'C:/Users/Manoj/nextsemorg/bca.nextsem.online/public/workbooks/bcs-012/block-3';
const files = [
  'unit-1-teacher-worksheet.html',
  'unit-2-teacher-worksheet.html',
  'unit-3-teacher-worksheet.html',
  'unit-4-teacher-worksheet.html'
];

const questionInteractiveStyles = `
    /* ==========================================================================
       ONE-QUESTION-AT-A-TIME + 5-SECOND EPHEMERAL ANSWER REVEAL
       ========================================================================== */
    .q-nav-toolbar {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 16px;
      background: #0f172a;
      border: 1.5px solid #334155;
      border-radius: 10px;
      padding: 10px 14px;
      flex-wrap: wrap;
    }
    .q-nav-label {
      font-size: 11px;
      font-weight: 800;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-right: 4px;
    }
    .q-btn {
      background: #1e293b;
      color: #f1f5f9;
      border: 1.5px solid #475569;
      padding: 6px 14px;
      border-radius: 6px;
      font-size: 13px;
      font-weight: 800;
      cursor: pointer;
      transition: all 0.2s;
    }
    .q-btn:hover {
      background: #334155;
      border-color: #38bdf8;
    }
    .q-btn.active {
      background: #2563eb;
      border-color: #38bdf8;
      color: #ffffff;
      box-shadow: 0 0 12px rgba(37,99,235,0.6);
    }
    
    /* Interactive Card: Only Active Question is visible! */
    .worksheet-item {
      display: none; /* hidden by default */
      border: 2px solid #000;
      border-radius: 8px;
      padding: 16px;
      margin-bottom: 14px;
      background: #ffffff;
      box-shadow: 0 4px 15px rgba(0,0,0,0.08);
    }
    .worksheet-item.active-q {
      display: block !important;
      animation: fadeInQ 0.25s ease;
    }
    @keyframes fadeInQ {
      from { opacity: 0; transform: translateY(4px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .q-header {
      font-size: 15px !important;
      line-height: 1.5 !important;
      padding-bottom: 8px !important;
      margin-bottom: 12px !important;
      border-bottom: 2px solid #000 !important;
    }

    /* Secret Solution Box: Hidden until 5s button clicked */
    .solution-box {
      display: none;
      background: #fafafa;
      border: 2px solid #16a34a;
      border-radius: 6px;
      padding: 12px;
      margin-top: 12px;
      font-size: 13.5px;
      position: relative;
    }
    .solution-box.revealed-5s {
      display: block !important;
      animation: flashIn 0.3s ease;
    }
    @keyframes flashIn {
      0% { opacity: 0.2; }
      100% { opacity: 1; }
    }

    /* 5-Second Reveal Control Button */
    .reveal-btn {
      background: #16a34a;
      color: #ffffff;
      border: none;
      padding: 9px 18px;
      border-radius: 6px;
      font-size: 13px;
      font-weight: 800;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin-top: 8px;
      transition: background 0.2s;
    }
    .reveal-btn:hover {
      background: #15803d;
    }
    .reveal-btn.active {
      background: #dc2626;
    }

    /* Countdown Bar in Solution Box */
    .countdown-bar-wrap {
      width: 100%;
      height: 4px;
      background: #e2e8f0;
      border-radius: 2px;
      margin-bottom: 10px;
      overflow: hidden;
    }
    .countdown-bar {
      height: 100%;
      background: #dc2626;
      width: 100%;
    }
`;

function transformHtml(html) {
  // 1. Remove old optical blackout curtain if replacing with clean 1-question model
  // We keep the blackout curtain but allow full question visibility
  html = html.replace(/#optical-blackout-curtain\s*\{[^}]+\}/g, `#optical-blackout-curtain { display: none !important; }`);

  // 2. Insert Question Styles inside <style>
  if (!html.includes('q-nav-toolbar')) {
    html = html.replace('</style>', `${questionInteractiveStyles}\n  </style>`);
  }

  // 3. Transform Worksheet Items: give them IDs and inject Reveal Button
  let qIndex = 1;
  const qItemRegex = /<div class="worksheet-item">([\s\S]+?)<\/div>\s*<\/div>/g;

  // Let's replace each worksheet item with an interactive one
  const itemParts = html.split('<div class="worksheet-item">');
  if (itemParts.length > 1) {
    let newBody = itemParts[0];
    
    // Inject Question Navigation Toolbar right above the first item
    const navButtons = [];
    for (let i = 1; i < itemParts.length; i++) {
      navButtons.push(`<button class="q-btn ${i === 1 ? 'active' : ''}" onclick="selectQuestion(${i})">Question ${i}</button>`);
    }
    const navToolbarHtml = `
      <div class="q-nav-toolbar">
        <span class="q-nav-label">Select Question:</span>
        ${navButtons.join('\n        ')}
      </div>
    `;

    newBody += navToolbarHtml;

    for (let i = 1; i < itemParts.length; i++) {
      let part = itemParts[i];
      const solBoxIndex = part.indexOf('<div class="solution-box">');
      
      if (solBoxIndex !== -1) {
        const preSol = part.slice(0, solBoxIndex);
        const postSol = part.slice(solBoxIndex + '<div class="solution-box">'.length);

        const revealBtnHtml = `
          <div style="margin-top: 10px;">
            <button id="reveal-btn-${i}" class="reveal-btn" onclick="revealAnswerFor5Seconds(${i})">
              <span>👁️ Reveal Answer (5 Seconds)</span>
            </button>
          </div>
          <div id="solution-box-${i}" class="solution-box">
            <div class="countdown-bar-wrap">
              <div id="countdown-bar-${i}" class="countdown-bar"></div>
            </div>
        `;

        newBody += `<div id="q-card-${i}" class="worksheet-item ${i === 1 ? 'active-q' : ''}">` + preSol + revealBtnHtml + postSol;
      } else {
        newBody += `<div id="q-card-${i}" class="worksheet-item ${i === 1 ? 'active-q' : ''}">` + part;
      }
    }
    html = newBody;
  }

  // 4. Inject Interactive Control Script
  const qControlScript = `
  <script>
    var currentActiveQ = 1;
    var revealTimer = null;
    var progressInterval = null;

    function selectQuestion(qNum) {
      currentActiveQ = qNum;
      // Close any active 5s reveals
      hideAllSolutions();

      // Update Question Card
      document.querySelectorAll('.worksheet-item').forEach(function(card) {
        card.classList.remove('active-q');
      });
      var target = document.getElementById('q-card-' + qNum);
      if (target) target.classList.add('active-q');

      // Update Nav Buttons
      document.querySelectorAll('.q-btn').forEach(function(btn, idx) {
        if ((idx + 1) === qNum) btn.classList.add('active');
        else btn.classList.remove('active');
      });
    }

    function hideAllSolutions() {
      clearTimeout(revealTimer);
      clearInterval(progressInterval);
      document.querySelectorAll('.solution-box').forEach(function(box) {
        box.classList.remove('revealed-5s');
      });
      document.querySelectorAll('.reveal-btn').forEach(function(btn) {
        btn.classList.remove('active');
        btn.innerHTML = '<span>👁️ Reveal Answer (5 Seconds)</span>';
      });
    }

    function revealAnswerFor5Seconds(qNum) {
      hideAllSolutions();

      var solBox = document.getElementById('solution-box-' + qNum);
      var btn = document.getElementById('reveal-btn-' + qNum);
      var bar = document.getElementById('countdown-bar-' + qNum);
      if (!solBox || !btn) return;

      solBox.classList.add('revealed-5s');
      btn.classList.add('active');

      var timeLeftMs = 5000;
      var totalMs = 5000;
      if (bar) bar.style.width = '100%';

      btn.innerHTML = '<span>⏳ Hiding in 5.0s...</span>';

      progressInterval = setInterval(function() {
        timeLeftMs -= 100;
        var pct = Math.max(0, (timeLeftMs / totalMs) * 100);
        if (bar) bar.style.width = pct + '%';
        btn.innerHTML = '<span>⏳ Hiding in ' + Math.max(0, (timeLeftMs / 1000).toFixed(1)) + 's...</span>';
      }, 100);

      // Auto blackout / hide strictly at 5 seconds
      revealTimer = setTimeout(function() {
        hideAllSolutions();
      }, 5000);
    }
  </script>
  `;

  if (!html.includes('selectQuestion(qNum)')) {
    html = html.replace('</body>', `${qControlScript}\n</body>`);
  }

  return html;
}

for (const file of files) {
  const filePath = path.join(dir, file);
  let html = fs.readFileSync(filePath, 'utf8');
  html = transformHtml(html);
  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`Updated ${file} with 1-Question focus & 5s Ephemeral Reveal.`);
}

console.log('All files converted to 1-question + 5-sec reveal mode.');
