// Stage 40: makes the promotion materials in promo/out from a built copy of the site.
//   node promo/make-promo.cjs http://127.0.0.1:4180      (see promo/README.md)
// Writes: gonderi-1…5.png (1080×1080), hikaye-1…2.png (1080×1920), sunum.pdf (8 slides, 16:9), mesajlar.md, facts.json.
// Screenshots are taken from the site with no saved student data (only the planner's own example plan), at a fixed date
// outside the New Year season, in the light theme.
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const QRCode = require('qrcode');
const { openQuizTab } = require('../tests/browser/quiz-tab.cjs');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(__dirname, 'out');
const BASE = (process.argv[2] || 'http://127.0.0.1:4180').replace(/\/$/, '');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'promo-'));

function loadContent() {
  const esbuild = fs.readdirSync(path.join(ROOT, 'node_modules/.pnpm')).find((d) => /^esbuild@/.test(d));
  const bin = path.join(ROOT, 'node_modules/.pnpm', esbuild, 'node_modules/esbuild/bin/esbuild');
  const file = path.join(TMP, 'promo-content.cjs');
  execFileSync(bin, [path.join(__dirname, 'promo-content.ts'), '--bundle', '--platform=node', '--format=cjs', `--outfile=${file}`, '--log-level=error'], {
    cwd: path.join(ROOT, 'artifacts/ai-exam-survival'),
  });
  return require(file);
}

// ------------------------------------------------------------------ screenshots of the site (phone, 390 px wide)
async function takeShots(browser) {
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true,
    locale: 'tr-TR', timezoneId: 'Europe/Istanbul', colorScheme: 'light',
  });
  await ctx.addInitScript(() => { try { localStorage.setItem('ai-exam-survival:guide:v1', '{"version":1,"seen":true}'); } catch {} });
  const page = await ctx.newPage();
  await page.clock.setFixedTime(new Date('2027-01-12T15:00:00+03:00'));
  const ready = async (hideChat = true) => {
    await page.waitForLoadState('networkidle');
    await page.waitForFunction(() => !document.body.innerText.includes('Yükleniyor…'));
    if (hideChat) await page.addStyleTag({ content: '[data-testid="menti-chat-button"]{display:none!important}' });
    await page.waitForTimeout(700);
  };
  const tid = (id) => page.getByTestId(id);
  /** Scrolls so that the element starts just under the sticky header, then takes the screen (up to `height` px). */
  const shot = async (name, locator, height = 640) => {
    await locator.first().evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 84));
    await page.waitForTimeout(400);
    const file = path.join(TMP, `${name}.png`);
    await page.screenshot({ path: file, clip: { x: 0, y: 0, width: 390, height } });
    return file;
  };
  const shots = {};

  await page.goto(`${BASE}/`); await ready();
  const menti = await tid('menti-home').locator('svg').first().evaluate((el) => el.outerHTML);

  await page.goto(`${BASE}/quiz-center`); await ready();
  await page.selectOption('#quiz-grade', '8'); await page.selectOption('#quiz-subject', 'Mathematics');
  await tid('button-start-quiz').click(); await page.waitForTimeout(600);
  await tid('button-quiz-answer-B').click(); await page.waitForTimeout(300);
  shots.quiz = await shot('quiz', tid('quiz-progress'));

  await page.goto(`${BASE}/quiz-center`); await ready();
  await page.selectOption('#quiz-grade', '8'); await page.selectOption('#quiz-subject', 'Science');
  await openQuizTab(page, 'yazili');
  await tid('button-prep-unit-1').click();
  await tid('button-prep-open').click();
  await tid('exam-prep-round').waitFor();
  await tid('button-prep-show').click(); await page.waitForTimeout(300);
  shots.prep = await shot('prep', tid('exam-prep-progress'));

  await page.goto(`${BASE}/dictionary`); await ready();
  await tid('input-dictionary-search').fill('başar'); await page.waitForTimeout(500);
  shots.dict = await shot('dict', tid('dict-search'));

  await page.goto(`${BASE}/study-planner`); await ready();
  await tid('button-load-sample').click(); await page.waitForTimeout(600);
  if (!(await tid('weekly-timetable').count())) { await tid('button-generate-plan').click(); await page.waitForTimeout(600); }
  shots.planner = await shot('planner', tid('weekly-timetable'));

  await page.goto(`${BASE}/`); await ready(false);
  await tid('menti-chat-button').click();
  await tid('menti-chip-howto').click(); await page.waitForTimeout(800);
  const file = path.join(TMP, 'chat.png');
  const sheet = await tid('menti-chat').boundingBox();
  const y = Math.max(0, Math.min(sheet.y, 844 - 640));
  await page.screenshot({ path: file, clip: { x: 0, y, width: 390, height: 640 } });
  shots.chat = file;

  await ctx.close();
  return { shots, menti: menti.replace(/class="[^"]*overflow-visible"/, 'width="100%" height="100%"') };
}

// ------------------------------------------------------------------ pages drawn as HTML (Stage 26 "Sakin turkuaz" colours)
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Plus Jakarta Sans',system-ui,sans-serif;word-spacing:.05em;color:#1e3a3a}
.menti-season-hat{display:none}
.frame{position:relative;overflow:hidden}
.teal{color:#7fd6cc}.orange{color:#b45d2c}.ink{color:#1d4748}.soft{color:#3b5555}
.phone{background:#0f2b2c;border-radius:56px;padding:16px;box-shadow:0 30px 60px rgba(13,148,136,.22)}
.phone img{display:block;border-radius:42px;width:100%}
.chip{display:inline-block;border-radius:999px;font-weight:700}
.addr{font-weight:800;letter-spacing:-.01em}
.slide{width:1920px;height:1080px;page-break-after:always;break-after:page}
.slide:last-child{page-break-after:auto;break-after:auto}
`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const dataUri = (file) => `data:image/png;base64,${fs.readFileSync(file).toString('base64')}`;

function postHtml(post, ctx) {
  return `<div class="frame" style="width:1080px;height:1080px;background:#f5faf9">
  <div style="position:absolute;left:72px;top:76px;width:500px">
    <div style="font-size:30px;font-weight:700" class="orange">${esc(post.label)}</div>
    <div style="font-size:74px;font-weight:800;line-height:1.05;margin-top:18px" class="ink">${esc(post.title)}<br><span style="color:#0d9488">${esc(post.highlight)}</span></div>
    <div style="font-size:30px;line-height:1.45;margin-top:30px" class="soft">${esc(post.text)}</div>
    <div style="margin-top:34px;display:flex;flex-wrap:wrap;gap:14px">
      ${post.chips.map((c) => `<span class="chip" style="font-size:27px;padding:12px 24px;background:#d9f1ed;color:#155e58">${esc(c)}</span>`).join('')}
    </div>
  </div>
  <div class="phone" style="position:absolute;right:60px;top:80px;width:420px"><img src="${dataUri(ctx.shots[post.shot])}"></div>
  <div style="position:absolute;left:0;right:0;bottom:0;height:150px;background:#1d4748;display:flex;align-items:center;justify-content:space-between;padding:0 72px">
    <div><div class="addr" style="font-size:44px;color:#fff">${esc(ctx.c.SITE_ADDRESS)}</div>
    <div style="font-size:24px;color:#b9e6df;margin-top:6px">${esc(ctx.c.FOOTER_TR)}</div></div>
    <div style="width:120px;height:150px;margin-top:-40px">${ctx.menti}</div>
  </div>
</div>`;
}

function storyHtml(story, ctx) {
  const top = story.kind === 'overview'
    ? `<span class="chip" style="font-size:30px;padding:14px 30px;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.18);color:#f3c9a8">Ortaokul ve lise öğrencilerine ücretsiz</span>
    <div style="font-size:112px;font-weight:800;line-height:1;margin-top:50px">Sınavlara<br><span class="teal">adım adım<br>hazırlan.</span></div>`
    : `<span class="chip" style="font-size:30px;padding:14px 30px;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.18);color:#f3c9a8">Nasıl başlanır?</span>
    <div style="font-size:112px;font-weight:800;line-height:1;margin-top:50px">Üç adımda<br><span class="teal">başla.</span></div>`;
  const body = story.kind === 'overview'
    ? `${ctx.c.storyStats(ctx.facts).map(([a, b]) => `
    <div style="background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.14);border-radius:24px;padding:20px 32px;display:flex;align-items:baseline;gap:22px">
      <div style="font-size:60px;font-weight:800" class="teal">${esc(a)}</div><div style="font-size:32px;color:#dbeeea">${esc(b)}</div></div>`).join('')}
    <div style="font-size:34px;line-height:1.45;color:#dbeeea;margin-top:20px">LGS, TYT, AYT ve YDT denemeleri, çalışma planı, sınav takvimi ve Menti.</div>`
    : `${ctx.c.START_STEPS.map(([a, b], i) => `
    <div style="background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.14);border-radius:24px;padding:30px 34px;display:flex;gap:28px;align-items:flex-start">
      <div style="flex:none;width:76px;height:76px;border-radius:999px;background:#b45d2c;color:#fff;font-size:42px;font-weight:800;display:flex;align-items:center;justify-content:center">${i + 1}</div>
      <div style="font-size:38px;line-height:1.35;color:#dbeeea"><b style="color:#fff">${esc(a)}</b> ${esc(b)}</div></div>`).join('')}
    <div style="font-size:32px;line-height:1.45;color:#dbeeea;margin-top:20px">İlk açılışta “Nasıl kullanılır?” rehberi her aracı tanıtır.</div>`;
  return `<div class="frame" style="width:1080px;height:1920px;background:#1d4748;color:#fff">
  <div style="position:absolute;left:80px;top:150px;right:80px">${top}
    <div style="height:12px;width:560px;background:#b45d2c;border-radius:6px;margin-top:22px"></div>
  </div>
  <div style="position:absolute;right:50px;top:230px;width:340px;height:425px">${ctx.menti}</div>
  <div style="position:absolute;left:80px;right:80px;top:740px;display:grid;gap:20px">${body}</div>
  <div style="position:absolute;left:0;right:0;bottom:0;padding:56px 80px 120px;background:#f5faf9;color:#1d4748">
    <div class="addr" style="font-size:62px">${esc(ctx.c.SITE_ADDRESS)}</div>
    <div style="font-size:30px;margin-top:12px" class="soft">Üyelik yok · Reklam yok · Kayıtların kendi cihazında kalır</div>
    <div style="font-size:26px;margin-top:10px;color:#5b7070">Bir okulun AI Kulübü hazırladı</div>
  </div>
</div>`;
}

function slideHtml(slide, i, total, ctx) {
  const num = (dark) => `<div style="position:absolute;right:140px;bottom:56px;font-size:28px;color:${dark ? '#9cc9c2' : '#5b7070'}">${i + 1} / ${total}</div>`;
  const foot = `<div style="position:absolute;left:140px;bottom:56px;font-size:28px;color:#5b7070">${esc(ctx.c.SITE_ADDRESS)} · Ücretsiz · Üyelik yok · Reklam yok</div>`;
  const light = (inner) => `<div class="slide frame" style="background:#f5faf9"><div style="position:absolute;left:0;top:0;bottom:0;width:18px;background:#2a7f7a"></div>${inner}${foot}${num(false)}</div>`;
  const head = (eyebrow, title, width = 1640) => `<div style="position:absolute;left:140px;top:100px;width:${width}px">
    <div style="font-size:34px;font-weight:700" class="orange">${esc(eyebrow)}</div>
    <div style="font-size:72px;font-weight:800;line-height:1.1;margin-top:12px;text-wrap:balance" class="ink">${esc(title)}</div></div>`;
  if (slide.kind === 'cover') {
    return `<div class="slide frame" style="background:#1d4748;color:#fff">
  <div style="position:absolute;left:140px;top:170px;width:1050px">
    <div style="font-size:36px;font-weight:700;color:#f3c9a8">${esc(slide.eyebrow)}</div>
    <div style="font-size:150px;font-weight:800;line-height:1;margin-top:30px">${esc(slide.title)}<br><span class="teal">${esc(slide.highlight)}</span></div>
    <div style="height:12px;width:620px;background:#b45d2c;border-radius:6px;margin-top:26px"></div>
    <div style="font-size:46px;line-height:1.35;margin-top:44px;color:#dbeeea">${slide.text.map(esc).join('<br>')}</div>
  </div>
  <div style="position:absolute;right:150px;top:150px;width:560px;height:700px">${ctx.menti}</div>
  <div style="position:absolute;left:140px;bottom:80px;font-size:44px;font-weight:800">${esc(ctx.c.SITE_ADDRESS)}</div>
  ${num(true)}</div>`;
  }
  if (slide.kind === 'grid') {
    return light(`${head(slide.eyebrow, slide.title)}
  <div style="position:absolute;left:140px;right:140px;top:310px;display:grid;grid-template-columns:repeat(3,1fr);gap:32px">
    ${slide.cards.map(([a, b]) => `<div style="background:#fff;border:2px solid #dee8e5;border-radius:24px;padding:34px 40px;min-height:250px;box-shadow:0 10px 30px rgba(13,148,136,.08)">
      <div style="font-size:40px;font-weight:800" class="ink">${esc(a)}</div><div style="font-size:30px;line-height:1.45;margin-top:16px" class="soft">${esc(b)}</div></div>`).join('')}
  </div>`);
  }
  if (slide.kind === 'list') {
    const side = slide.shot
      ? `<div class="phone" style="position:absolute;right:150px;top:110px;width:440px"><img src="${dataUri(ctx.shots[slide.shot])}"></div>`
      : slide.menti ? `<div style="position:absolute;right:170px;top:250px;width:420px;height:525px">${ctx.menti}</div>` : '';
    const width = side ? 1040 : 1640;
    return light(`${head(slide.eyebrow, slide.title, width)}
  <div style="position:absolute;left:140px;top:330px;width:${width}px;display:grid;gap:26px">
    ${slide.items.map((item) => `<div style="display:flex;gap:26px;align-items:flex-start;font-size:38px;line-height:1.4" class="soft">
      <span style="flex:none;width:18px;height:18px;border-radius:6px;background:#0d9488;margin-top:18px"></span><span>${esc(item)}</span></div>`).join('')}
  </div>${side}`);
  }
  if (slide.kind === 'steps') {
    return light(`${head(slide.eyebrow, slide.title)}
  <div style="position:absolute;left:140px;right:140px;top:320px;display:grid;grid-template-columns:repeat(3,1fr);gap:36px">
    ${slide.steps.map(([a, b], n) => `<div style="background:#fff;border:2px solid #dee8e5;border-radius:24px;padding:40px;min-height:330px;box-shadow:0 10px 30px rgba(13,148,136,.08)">
      <div style="width:84px;height:84px;border-radius:999px;background:#b45d2c;color:#fff;font-size:46px;font-weight:800;display:flex;align-items:center;justify-content:center">${n + 1}</div>
      <div style="font-size:34px;font-weight:800;margin-top:28px;white-space:nowrap" class="ink">${esc(a)}</div>
      <div style="font-size:32px;line-height:1.4;margin-top:12px" class="soft">${esc(b)}</div></div>`).join('')}
  </div>
  <div style="position:absolute;left:140px;right:140px;top:780px;font-size:34px;line-height:1.45" class="soft">${esc(slide.note)}</div>`);
  }
  // qr
  return `<div class="slide frame" style="background:#1d4748;color:#fff">
  <div style="position:absolute;left:140px;top:220px;width:960px">
    <div style="font-size:36px;font-weight:700;color:#f3c9a8">${esc(slide.eyebrow)}</div>
    <div class="addr" style="font-size:72px;line-height:1.1;margin-top:24px">${esc(slide.title)}</div>
    <div style="height:12px;width:620px;background:#b45d2c;border-radius:6px;margin-top:26px"></div>
    <div style="font-size:44px;line-height:1.4;margin-top:44px;color:#dbeeea">${esc(slide.text)}</div>
    <div style="font-size:36px;line-height:1.4;margin-top:60px;color:#dbeeea">Bize yaz: <b style="color:#fff">${esc(slide.contact)}</b></div>
    <div style="font-size:32px;margin-top:14px;color:#9cc9c2">Bir okulun AI Kulübü hazırladı · Teşekkürler!</div>
  </div>
  <div style="position:absolute;right:150px;top:200px;width:580px;height:580px;background:#fff;border-radius:32px;padding:28px" data-testid="qr">${ctx.qr}</div>
  ${num(true)}</div>`;
}

async function render(browser, html, width, height, file) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.setContent(`<!doctype html><html lang="tr"><head><meta charset="utf-8"><style>${CSS}</style></head><body>${html}</body></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  if (!(await page.evaluate(() => document.fonts.check('800 40px "Plus Jakarta Sans"')))) throw new Error('Plus Jakarta Sans did not load');
  await page.screenshot({ path: file });
  return page;
}

(async () => {
  const c = loadContent();
  const facts = c.promoFacts();
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const { shots, menti } = await takeShots(browser);
  const qr = (await QRCode.toString(c.SITE_URL, { type: 'svg', margin: 1, errorCorrectionLevel: 'M', color: { dark: '#1d4748', light: '#ffffff' } }))
    .replace('<svg ', '<svg width="100%" height="100%" ');
  const ctx = { c, facts, shots, menti, qr };

  for (const post of c.posts(facts)) await (await render(browser, postHtml(post, ctx), 1080, 1080, path.join(OUT, `${post.file}.png`))).close();
  for (const story of c.STORIES) await (await render(browser, storyHtml(story, ctx), 1080, 1920, path.join(OUT, `${story.file}.png`))).close();

  const list = c.slides(facts);
  const preview = process.env.PROMO_PREVIEW; // optional folder for one PNG per slide (to look at them)
  if (preview) {
    fs.mkdirSync(preview, { recursive: true });
    for (const [i, slide] of list.entries()) await (await render(browser, slideHtml(slide, i, list.length, ctx), 1920, 1080, path.join(preview, `sunum-${i + 1}.png`))).close();
  }
  const page = await render(browser, list.map((slide, i) => slideHtml(slide, i, list.length, ctx)).join(''), 1920, 1080, path.join(TMP, 'all.png'));
  await page.pdf({ path: path.join(OUT, 'sunum.pdf'), width: '1920px', height: '1080px', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  await page.close();

  fs.writeFileSync(path.join(OUT, 'mesajlar.md'), c.messagesMarkdown(facts));
  fs.writeFileSync(path.join(OUT, 'facts.json'), `${JSON.stringify(facts, null, 2)}\n`);
  await browser.close();
  fs.rmSync(TMP, { recursive: true, force: true });
  console.log('promo/out written:', JSON.stringify(facts));
})().catch((error) => { console.error(error); process.exit(1); });
