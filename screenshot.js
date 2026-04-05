const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const screens = [
  { id: 'home-standby-light',    label: '01_Home_Standby_Light' },
  { id: 'home-standby-dark',     label: '01_Home_Standby_Dark' },
  { id: 'home-recording-light',  label: '02_Home_Recording_Light' },
  { id: 'home-recording-dark',   label: '02_Home_Recording_Dark' },
  { id: 'audio-light',           label: '03_Audio_Light' },
  { id: 'audio-dark',            label: '03_Audio_Dark' },
  { id: 'audio-select-light',    label: '04_Audio_Select_Light' },
  { id: 'audio-select-dark',     label: '04_Audio_Select_Dark' },
  { id: 'photo-light',           label: '05_Photo_Light' },
  { id: 'photo-dark',            label: '05_Photo_Dark' },
  { id: 'photo-select-light',    label: '06_Photo_Select_Light' },
  { id: 'photo-select-dark',     label: '06_Photo_Select_Dark' },
  { id: 'photo-detail-light',    label: '07_Photo_Detail_Light' },
  { id: 'photo-detail-dark',     label: '07_Photo_Detail_Dark' },
  { id: 'more-light',            label: '08_More_Menu_Light' },
  { id: 'more-dark',             label: '08_More_Menu_Dark' },
  { id: 'settings-light',        label: '09_Settings_Light' },
  { id: 'settings-dark',         label: '09_Settings_Dark' },
];

const outDir = path.join(__dirname, 'screens');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // Load Google Fonts first to ensure they render
  await page.setViewportSize({ width: 1600, height: 900 });
  const filePath = 'file://' + path.join(__dirname, 'bwc-screens.html');
  await page.goto(filePath, { waitUntil: 'networkidle' });

  // Wait for fonts to load
  await page.waitForTimeout(2000);

  for (const screen of screens) {
    const el = await page.$(`#${screen.id}`);
    if (!el) {
      console.log(`⚠ Not found: ${screen.id}`);
      continue;
    }
    const outPath = path.join(outDir, `${screen.label}.png`);
    await el.screenshot({ path: outPath, scale: 'device' });
    console.log(`✓ ${screen.label}`);
  }

  await browser.close();
  console.log('\nAll screenshots saved to /screens/');
})();
