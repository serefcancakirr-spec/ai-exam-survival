// Stage 36A: makes public/og-image.png (1200×630), the picture shown when the site's link is shared (WhatsApp, etc.).
// Menti's face from public/favicon.svg on the deep teal of the home hero. Run from the repository root:
//   node scripts/menti/make-share-image.cjs
// Needs the internet once for the Plus Jakarta Sans font (Google Fonts).
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const APP = path.join(__dirname, '../../artifacts/ai-exam-survival/public');
const face = fs.readFileSync(path.join(APP, 'favicon.svg'), 'utf8');
const html = `<html><head><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800&display=swap" rel="stylesheet">
<style>
body{margin:0;width:1200px;height:630px;background:#1d4748;font-family:'Plus Jakarta Sans',sans-serif;color:#fff;display:flex;align-items:center;gap:56px;padding:0 80px;box-sizing:border-box}
.face{width:300px;height:300px;flex:none;background:#2a5c5d;border-radius:48px;display:flex;align-items:center;justify-content:center}
.face img{width:240px}
h1{font-size:68px;margin:0;font-weight:800;letter-spacing:-.01em}
h1 span{color:#7fd4ce}
p{font-size:34px;margin:18px 0 0;line-height:1.3;font-weight:700;color:#e6f2f0}
.tags{margin-top:30px;display:flex;flex-wrap:wrap;gap:12px}
.tags b{font-size:22px;font-weight:700;background:#f59e42;color:#1d2a2b;padding:8px 18px;border-radius:999px}
.url{margin-top:28px;font-size:24px;color:#b8d8d4;font-weight:500}
</style></head><body>
<div class="face"><img src="data:image/svg+xml;base64,${Buffer.from(face).toString('base64')}" alt=""></div>
<div><h1>AI Exam <span>Survival</span></h1>
<p>Sınavlara adım adım hazırlan.</p>
<div class="tags"><b>8–12. sınıf</b><b>LGS</b><b>YKS</b><b>Ücretsiz</b></div>
<div class="url">aiexamsurvival.com.tr</div></div>
</body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(APP, 'og-image.png') });
  await browser.close();
  console.log('wrote public/og-image.png');
})();
