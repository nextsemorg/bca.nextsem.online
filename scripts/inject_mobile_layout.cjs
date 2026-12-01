const fs = require('fs');
const path = require('path');

const files = [
  'unit-1-teacher-worksheet.html',
  'unit-2-teacher-worksheet.html',
  'unit-3-teacher-worksheet.html',
  'unit-4-teacher-worksheet.html'
];

const mobileCSS = `
    /* ==========================================================================
       MOBILE & RESPONSIVE PERFECTION (320px - 768px)
       With proper left margin, breathing space & centered layout
       ========================================================================== */
    @media screen and (max-width: 768px) {
      body {
        font-size: 13.5px;
        line-height: 1.5;
        background: #0f172a;
        padding: 0;
        margin: 0;
        overflow-x: hidden;
      }
      
      /* Mobile App-Bar Header */
      .screen-toolbar {
        position: sticky;
        top: 0;
        z-index: 1000;
        padding: 10px 16px;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        background: rgba(15, 23, 42, 0.96);
        backdrop-filter: blur(10px);
        border-bottom: 1px solid #1e293b;
      }
      .screen-toolbar h1 {
        font-size: 13px !important;
        font-weight: 800;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 65vw;
        display: flex;
        align-items: center;
        gap: 6px;
        margin: 0;
      }
      .screen-toolbar .btn {
        font-size: 11px !important;
        padding: 6px 12px !important;
        white-space: nowrap;
        border-radius: 6px;
      }

      /* Compact Biometric HUD Pill */
      .biometric-hud {
        top: auto;
        bottom: 12px;
        left: 16px;
        padding: 5px 12px;
        font-size: 10.5px;
        border-radius: 20px;
      }
      .anti-cam-indicator {
        display: none !important;
      }

      /* Wrapper & Fluid Card Layout with Left/Right Margins */
      .sheets-wrapper {
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        padding: 16px 16px 60px 16px !important;
        gap: 16px !important;
        width: 100% !important;
        max-width: 100vw !important;
        box-sizing: border-box !important;
      }

      .a4-page {
        width: 100% !important;
        max-width: 580px !important;
        margin: 0 auto !important;
        min-height: auto !important;
        box-shadow: 0 8px 30px rgba(0,0,0,0.45) !important;
        padding: 18px 16px !important;
        border-radius: 12px !important;
        border: 1px solid #334155;
        background: #ffffff;
        box-sizing: border-box !important;
        overflow: hidden;
      }

      /* Header Card */
      .master-header {
        padding: 12px 14px !important;
        margin-bottom: 14px !important;
        border-radius: 8px !important;
        background: #f8fafc !important;
        border: 1.8px solid #0f172a !important;
      }
      .top-meta {
        font-size: 10px !important;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 8px !important;
      }
      .course-badge {
        font-size: 9.5px !important;
        padding: 2px 7px !important;
      }
      .block-title {
        font-size: 16px !important;
        line-height: 1.3 !important;
        margin-top: 4px;
        margin-bottom: 2px;
      }

      /* Question Switcher Toolbar */
      .q-nav-toolbar {
        padding: 10px 12px !important;
        gap: 8px !important;
        margin-bottom: 14px !important;
        border-radius: 8px !important;
        display: flex !important;
        flex-wrap: wrap !important;
      }
      .q-nav-label {
        font-size: 10.5px !important;
        width: 100%;
        margin-bottom: 4px;
      }
      .q-btn {
        flex: 1 1 calc(33.333% - 8px);
        min-width: 75px;
        text-align: center;
        padding: 8px 10px !important;
        font-size: 12.5px !important;
        border-radius: 6px !important;
      }

      /* Interactive Question Card */
      .worksheet-item {
        padding: 16px 14px !important;
        border-radius: 10px !important;
        margin-bottom: 14px !important;
        border: 2px solid #0f172a !important;
      }
      .q-header {
        font-size: 14px !important;
        line-height: 1.5 !important;
        padding-bottom: 8px !important;
        margin-bottom: 12px !important;
      }

      /* Reveal Button */
      .reveal-btn {
        padding: 12px 16px !important;
        font-size: 13.5px !important;
        width: 100% !important;
        justify-content: center !important;
        border-radius: 8px !important;
        margin-top: 10px !important;
      }

      /* Solution Box with Left Margin and Proper Spacing */
      .solution-box {
        padding: 14px 14px !important;
        font-size: 13px !important;
        line-height: 1.6 !important;
        border-radius: 8px !important;
        margin-top: 12px !important;
        border: 1.8px solid #16a34a !important;
      }
      .solution-box ol, .solution-box ul {
        padding-left: 20px !important;
        margin: 8px 0 !important;
      }
      .solution-box li {
        margin-bottom: 8px !important;
      }
      .frac {
        font-size: 0.9em !important;
        padding: 0 2px !important;
      }

      /* Footer */
      .master-footer {
        flex-direction: column;
        align-items: center;
        gap: 6px;
        text-align: center;
        font-size: 10px !important;
        padding-top: 10px !important;
        margin-top: 14px !important;
        border-top: 1.5px solid #0f172a !important;
      }
    }
`;

const dirs = [
  'c:/Users/Manoj/nextsemorg/bca.nextsem.online/public/workbooks/bcs-012/block-3',
  'c:/Users/Manoj/nextsemorg/bca.nextsem.online/out/workbooks/bcs-012/block-3'
];

dirs.forEach(d => {
  if (!fs.existsSync(d)) return;
  files.forEach(f => {
    const fullPath = path.join(d, f);
    if (!fs.existsSync(fullPath)) return;
    let content = fs.readFileSync(fullPath, 'utf8');

    // Clean any prior MOBILE & RESPONSIVE block
    content = content.replace(/\/\* ==========================================================================\s*MOBILE & RESPONSIVE PERFECTION[\s\S]*?\}\s*\}\s*/g, '');

    // Inject before </style>
    const styleCloseIdx = content.indexOf('</style>');
    if (styleCloseIdx !== -1) {
      content = content.slice(0, styleCloseIdx) + mobileCSS + '\n  ' + content.slice(styleCloseIdx);
      fs.writeFileSync(fullPath, content, 'utf8');
      console.log('Injected mobile CSS into:', fullPath);
    }
  });
});
