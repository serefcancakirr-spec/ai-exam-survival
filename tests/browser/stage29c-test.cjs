// Browser tests for Stage 29C: dark mode (teacher chose 1A + palette A "Gece turkuazı").
// Moon/sun button next to TR/EN; the first visit follows the device setting; a tap is remembered in ai-exam-survival:theme:v1.
// Every page is checked for readable text (WCAG AA) in dark mode, like stage20 does for the light look. Clock fixed at 5 Nov 2026.
// Usage: node stage29c-test.cjs <baseUrl>
const { chromium } = require('playwright');
const { openQuizTab } = require('./quiz-tab.cjs');
const F = require('./fixtures.cjs');

const BASE = (process.argv[2] || 'http://127.0.0.1:4180').replace(/\/$/, '');
const LANG_KEY = 'ai-exam-survival:language:v1';
const THEME_KEY = 'ai-exam-survival:theme:v1';
const results = [];
const errors = [];
async function check(name, fn) {
  try {
    await fn();
    results.push({ name, ok: true });
  } catch (e) {
    results.push({ name, ok: false, detail: String(e.message || e).split('\n').slice(0, 8).join(' | ') });
  }
}
const assert = (c, m) => {
  if (!c) throw new Error(m);
};
const VIEWPORTS = { phone: { width: 390, height: 844 }, 'tablet portrait': { width: 800, height: 1280 } };
const PAGES = ['/', '/study-planner', '/quiz-center', '/smart-flashcards', '/exam-calendar', '/ai-study-coach', '/progress-tracker', '/about', '/dictionary', '/not-a-page'];
const fullData = () => Object.entries(F.realisticRaw()).map(([k, v]) => [F.KEYS[k], v]);

async function open(browser, { viewport = VIEWPORTS['tablet portrait'], lang = 'tr', items = fullData(), path = '/', scheme = 'dark', theme = null } = {}) {
  const context = await browser.newContext({ viewport, timezoneId: 'Europe/Istanbul', locale: 'tr-TR', reducedMotion: 'reduce', colorScheme: scheme });
  await context.clock.install({ time: new Date('2026-11-05T10:00:00+03:00') });
  const seed = [[LANG_KEY, lang], ...items];
  if (theme) seed.push([THEME_KEY, theme]);
  await context.addInitScript((list) => {
    if (!sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', '1');
      for (const [k, v] of list) localStorage.setItem(k, v);
    }
  }, seed);
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  await page.goto(BASE + path);
  await page.waitForTimeout(300);
  return { context, page };
}
const isDark = (page) => page.evaluate(() => document.documentElement.classList.contains('theme-dark'));
const savedTheme = (page) => page.evaluate((k) => localStorage.getItem(k), THEME_KEY);

// Every visible piece of text must reach WCAG AA contrast against the colour behind it:
// 4.5:1 for normal text, 3:1 for large text (24px+, or 18.66px+ bold). Text on pictures or gradients is skipped.
function lowContrast(page) {
  return page.evaluate(() => {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 1;
    const cx = cv.getContext('2d', { willReadFrequently: true });
    const cache = new Map();
    const parse = (c) => {
      if (!c || c === 'transparent' || c === 'rgba(0, 0, 0, 0)') return [0, 0, 0, 0];
      if (cache.has(c)) return cache.get(c);
      cx.clearRect(0, 0, 1, 1);
      cx.fillStyle = '#000';
      cx.fillStyle = c;
      cx.fillRect(0, 0, 1, 1);
      const d = cx.getImageData(0, 0, 1, 1).data;
      const v = d[3] === 0 ? [0, 0, 0, 0] : [d[0], d[1], d[2], d[3] / 255];
      cache.set(c, v);
      return v;
    };
    const over = (top, under) => top.slice(0, 3).map((v, i) => v * top[3] + under[i] * (1 - top[3])).concat(1);
    const lum = ([r, g, b]) => {
      const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
    const bgOf = (el) => {
      const chain = [];
      for (let x = el; x; x = x.parentElement) chain.push(x);
      let color = [255, 255, 255, 1];
      for (const x of chain.reverse()) {
        const s = getComputedStyle(x);
        if (s.backgroundImage && s.backgroundImage !== 'none') return null;
        const c = parse(s.backgroundColor);
        if (c && c[3] > 0) color = over(c, color);
      }
      return color;
    };
    const bad = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const seen = new Set();
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const el = n.parentElement;
      if (!el || seen.has(el) || !n.textContent.trim() || el.closest('svg, [aria-hidden="true"], script, style, option')) continue;
      seen.add(el);
      const rect = el.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) continue;
      const s = getComputedStyle(el);
      if (s.visibility === 'hidden' || el.closest('[disabled]')) continue;
      let opacity = 1;
      for (let x = el; x; x = x.parentElement) opacity *= parseFloat(getComputedStyle(x).opacity);
      if (opacity < 0.05) continue;
      const fg = parse(s.color);
      const bg = bgOf(el);
      if (!fg || !bg) continue;
      const text = over([fg[0], fg[1], fg[2], fg[3] * opacity], bg);
      const size = parseFloat(s.fontSize);
      const large = size >= 24 || (size >= 18.66 && parseInt(s.fontWeight, 10) >= 700);
      const r = ratio(text, bg);
      if (r < (large ? 3 : 4.5)) bad.push(`${r.toFixed(2)} "${n.textContent.trim().slice(0, 40)}" ${s.color} on rgb(${bg.slice(0, 3).map(Math.round)}) ${size}px`);
    }
    return bad;
  });
}

(async () => {
  const browser = await chromium.launch();

  await check('first visit follows the device: dark device = dark look, light device = light look; nothing is saved', async () => {
    let { context, page } = await open(browser, { scheme: 'dark' });
    assert(await isDark(page), 'dark device: html has theme-dark');
    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    assert(bg !== 'rgb(245, 250, 249)', `dark page background, got ${bg}`);
    assert((await savedTheme(page)) === null, 'nothing saved by a visit');
    await context.close();
    ({ context, page } = await open(browser, { scheme: 'light' }));
    assert(!(await isDark(page)), 'light device: no theme-dark');
    assert((await page.evaluate(() => getComputedStyle(document.body).backgroundColor)) === 'rgb(245, 250, 249)', 'light background unchanged');
    assert((await savedTheme(page)) === null, 'nothing saved by a visit');
    await context.close();
  });

  await check('the moon/sun button switches the look, is remembered after refresh and beats the device setting', async () => {
    const items = fullData();
    const { context, page } = await open(browser, { scheme: 'light', items });
    const btn = page.locator('[data-testid="button-theme"]');
    assert((await btn.getAttribute('aria-label')) === 'Karanlık moda geç', await btn.getAttribute('aria-label'));
    await btn.click();
    await page.waitForTimeout(100);
    assert(await isDark(page), 'dark after tap');
    assert((await savedTheme(page)) === 'dark', 'saved dark');
    assert((await btn.getAttribute('aria-label')) === 'Açık moda geç', 'label changes');
    await page.reload();
    await page.waitForTimeout(200);
    assert(await isDark(page), 'still dark after refresh');
    await page.goto(BASE + '/quiz-center');
    await page.waitForTimeout(200);
    assert(await isDark(page), 'dark on another page');
    await page.locator('[data-testid="button-theme"]').click();
    await page.waitForTimeout(100);
    assert(!(await isDark(page)) && (await savedTheme(page)) === 'light', 'back to light and saved');
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.reload();
    await page.waitForTimeout(200);
    assert(!(await isDark(page)), 'a saved "light" wins over a dark device');
    const saved = await page.evaluate(() => Object.fromEntries(Object.keys(localStorage).map((k) => [k, localStorage.getItem(k)])));
    await context.close();
    for (const [k, v] of items) assert(saved[k] === v, `${k} changed`);
  });

  await check('while nothing is saved, the look follows the device when its setting changes', async () => {
    const { context, page } = await open(browser, { scheme: 'light' });
    assert(!(await isDark(page)), 'light first');
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.waitForTimeout(200);
    const dark = await isDark(page);
    await context.close();
    assert(dark, 'follows the device to dark');
  });

  await check('English button labels', async () => {
    const { context, page } = await open(browser, { lang: 'en', scheme: 'light' });
    const label = await page.locator('[data-testid="button-theme"]').getAttribute('aria-label');
    await context.close();
    assert(label === 'Switch to dark mode', label);
  });

  for (const [vpName, viewport] of Object.entries(VIEWPORTS)) {
    await check(`[tr] ${vpName}: every page is easy to read in dark mode (WCAG AA contrast)`, async () => {
      const fails = [];
      for (const path of PAGES) {
        const { context, page } = await open(browser, { viewport, path });
        assert(await isDark(page), `${path} dark`);
        const bad = await lowContrast(page);
        await context.close();
        if (bad.length) fails.push(`${path}: ${bad.slice(0, 4).join(' || ')}`);
      }
      assert(fails.length === 0, fails.join(' ### '));
    });
  }

  await check('[en + empty pages] easy to read in dark mode', async () => {
    const fails = [];
    for (const path of ['/', '/quiz-center', '/ai-study-coach']) {
      const { context, page } = await open(browser, { lang: 'en', path });
      const bad = await lowContrast(page);
      await context.close();
      if (bad.length) fails.push(`en ${path}: ${bad.slice(0, 4).join(' || ')}`);
    }
    for (const path of ['/study-planner', '/exam-calendar', '/progress-tracker', '/smart-flashcards']) {
      const { context, page } = await open(browser, { items: [], path });
      const bad = await lowContrast(page);
      await context.close();
      if (bad.length) fails.push(`empty ${path}: ${bad.slice(0, 4).join(' || ')}`);
    }
    assert(fails.length === 0, fails.join(' ### '));
  });

  await check('[tr] a quiz, its results and the Menti chat are easy to read in dark mode', async () => {
    let { context, page } = await open(browser, { items: [], path: '/quiz-center' });
    await openQuizTab(page, 'test');
    await page.locator('[data-testid="button-start-quiz"]').click();
    await page.waitForTimeout(200);
    await page.locator('[data-testid^="button-quiz-answer-"]').first().click();
    await page.waitForTimeout(100);
    let bad = await lowContrast(page);
    assert(bad.length === 0, `question: ${bad.slice(0, 4).join(' || ')}`);
    for (let i = 0; i < 6; i += 1) {
      const next = page.locator('[data-testid="button-quiz-next"]:not([disabled]), [data-testid="button-submit-quiz"]:not([disabled])').first();
      if (!(await next.count())) break;
      await next.click();
      await page.waitForTimeout(120);
      const ans = page.locator('[data-testid^="button-quiz-answer-"]');
      if (await ans.count()) { await ans.nth(1).click(); await page.waitForTimeout(80); }
    }
    await openQuizTab(page, 'test');
    assert(await page.locator('[data-testid="button-retry-quiz"]').count() === 1, 'results page reached');
    bad = await lowContrast(page);
    assert(bad.length === 0, `results: ${bad.slice(0, 4).join(' || ')}`);
    await context.close();
    ({ context, page } = await open(browser, { path: '/' }));
    await page.locator('[data-testid="menti-chat-button"]').click();
    await page.waitForTimeout(300);
    bad = await lowContrast(page);
    await context.close();
    assert(bad.length === 0, `chat: ${bad.slice(0, 4).join(' || ')}`);
  });

  await check('[tr] a practice exam, its result, a notebook round, a flipped card and the guide are easy to read in dark mode', async () => {
    const fails = [];
    const note = async (page, what) => { const bad = await lowContrast(page); if (bad.length) fails.push(`${what}: ${bad.slice(0, 4).join(' || ')}`); };
    let { context, page } = await open(browser, { items: [], path: '/quiz-center' });
    await openQuizTab(page, 'deneme');
    await page.locator('[data-testid="button-exam-start-mini"]').first().click();
    await page.locator('[data-testid="exam-question"]').waitFor();
    await page.locator('[data-testid="exam-option-B"]').click();
    await page.waitForTimeout(100);
    await note(page, 'exam question');
    await page.locator('[data-testid="button-exam-finish"]').click();
    await page.locator('[data-testid="exam-finish-confirm"]').waitFor();
    await note(page, 'exam finish confirm');
    await page.locator('[data-testid="button-exam-finish-confirm"]').click();
    await page.locator('[data-testid="exam-total-net"]').waitFor();
    await page.waitForTimeout(150);
    await note(page, 'exam result');
    await context.close();
    ({ context, page } = await open(browser, { path: '/quiz-center' }));
    await openQuizTab(page, 'defter');
    await page.locator('[data-testid^="button-mistakes-start-"]').first().click();
    await page.locator('[data-testid="mistakes-question"]').waitFor();
    await page.locator('[data-testid^="button-mistakes-answer-"]').first().click();
    await page.waitForTimeout(100);
    await note(page, 'notebook round');
    await context.close();
    ({ context, page } = await open(browser, { items: [], path: '/smart-flashcards' }));
    await page.locator('[data-testid="button-flashcard-flip"]').first().click();
    await page.waitForTimeout(200);
    await note(page, 'flipped card');
    await context.close();
    ({ context, page } = await open(browser, { items: [], path: '/' }));
    await page.locator('[data-testid="button-open-guide"]').click();
    await page.locator('[data-testid="guide-title"]').waitFor();
    await page.waitForTimeout(200);
    await note(page, 'guide');
    await context.close();
    assert(fails.length === 0, fails.join(' ### '));
  });

  await check('the readability check itself catches dark text on a dark card', async () => {
    const { context, page } = await open(browser, { path: '/' });
    await page.evaluate(() => {
      const p = document.createElement('p');
      p.textContent = 'Okunmayan deneme yazısı';
      p.style.cssText = 'color:#2b3a3b;font-size:14px';
      document.querySelector('main, body').prepend(p);
    });
    const bad = await lowContrast(page);
    await context.close();
    assert(bad.some((b) => b.includes('Okunmayan deneme')), 'planted low-contrast text was found');
  });

  await check('no page errors', async () => {
    assert(errors.length === 0, errors.slice(0, 3).join(' | '));
  });

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  console.log(`\nstage29c-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length ? 1 : 0);
})();
