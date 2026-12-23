// Browser tests for Stage 36B: faster first load. The home page downloads only the app shell; each page and the Menti chat
// are downloaded when opened; "Yükleniyor…" shows while a page loads for the first time. Clock fixed at 5 Nov 2026, Istanbul.
// Usage: node stage36b-test.cjs <baseUrl>
const { chromium } = require('playwright');

const BASE = (process.argv[2] || 'http://127.0.0.1:4180').replace(/\/$/, '');
const LANG_KEY = 'ai-exam-survival:language:v1';
const results = [];
const errors = [];
async function check(name, fn) {
  try {
    await fn();
    results.push({ name, ok: true });
  } catch (e) {
    results.push({ name, ok: false, detail: String(e.message || e).split('\n').slice(0, 6).join(' | ') });
  }
}
const assert = (c, m) => {
  if (!c) throw new Error(m);
};
const tid = (page, id) => page.locator(`[data-testid="${id}"]`);
const PAGES = {
  '/study-planner': 'Çalışma Planlayıcı', '/quiz-center': 'Test Merkezi', '/smart-flashcards': 'Akıllı Bilgi Kartları',
  '/exam-calendar': 'Sınav Takvimi', '/ai-study-coach': 'Yapay Zekâ Çalışma Koçu', '/progress-tracker': 'İlerleme Takibi',
  '/dictionary': 'Sözlük', '/about': 'Hakkında ve gizlilik',
};

async function open(browser, { lang = 'tr', path = '/', viewport = { width: 800, height: 1280 } } = {}) {
  const context = await browser.newContext({ viewport, timezoneId: 'Europe/Istanbul', locale: 'tr-TR', serviceWorkers: 'block' });
  await context.clock.install({ time: new Date('2026-11-05T10:00:00+03:00') });
  await context.addInitScript(([k, v]) => {
    if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem(k, v); }
  }, [LANG_KEY, lang]);
  const page = await context.newPage();
  const scripts = [];
  page.on('request', (r) => { if (r.url().endsWith('.js')) scripts.push(r.url()); });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  await page.goto(BASE + path);
  await page.waitForSelector('#root *');
  await page.waitForTimeout(300);
  return { context, page, scripts };
}
// In-app navigation (like tapping a link), without reloading the page.
const go = (page, path) => page.evaluate((p) => { history.pushState(null, '', p); dispatchEvent(new PopStateEvent('popstate')); }, path);
const jsBytes = (page) => page.evaluate(() => performance.getEntriesByType('resource').filter((r) => r.name.endsWith('.js')).reduce((s, r) => s + (r.encodedBodySize || 0), 0));

(async () => {
  const browser = await chromium.launch();

  await check('home page downloads only the app shell (no page, question or chat files) and writes nothing', async () => {
    const { context, page, scripts } = await open(browser);
    assert((await page.locator('h1').count()) > 0, 'home shown');
    const names = scripts.map((u) => u.split('/').pop()).join(' ');
    for (const part of ['quiz-center-page', 'smart-flashcards-page', 'menti-chat-', 'dictionary-page', 'about-page']) assert(!names.includes(part), `${part} loaded: ${names}`);
    const bytes = await jsBytes(page);
    assert(bytes < 1024 * 1024, `home JavaScript ${Math.round(bytes / 1024)} KB (was 3,1 MB)`);
    assert(await tid(page, 'home-streak').isVisible(), 'streak card');
    assert(await tid(page, 'home-countdown').isVisible(), 'countdown card');
    assert(JSON.stringify(await page.evaluate(() => Object.keys(localStorage).sort())) === JSON.stringify([LANG_KEY]), 'nothing written');
    await context.close();
  });

  await check('[tr] "Yükleniyor…" while a page loads for the first time, then the page', async () => {
    const { context, page } = await open(browser);
    await page.route(/quiz-center-page-.*\.js$/, async (route) => { await new Promise((r) => setTimeout(r, 1500)); await route.continue(); });
    await go(page, '/quiz-center');
    await tid(page, 'page-loading').waitFor({ timeout: 1000 });
    assert((await tid(page, 'page-loading').innerText()).includes('Yükleniyor…'), 'loading text');
    assert((await tid(page, 'page-loading').getAttribute('role')) === 'status', 'role status');
    await page.locator('h1', { hasText: 'Test Merkezi' }).waitFor({ timeout: 10000 });
    assert((await tid(page, 'page-loading').count()) === 0, 'loading gone');
    await context.close();
  });

  await check('[en] "Loading…" in English', async () => {
    const { context, page } = await open(browser, { lang: 'en' });
    await page.route(/dictionary-page-.*\.js$/, async (route) => { await new Promise((r) => setTimeout(r, 1500)); await route.continue(); });
    await go(page, '/dictionary');
    await tid(page, 'page-loading').waitFor({ timeout: 1000 });
    assert((await tid(page, 'page-loading').innerText()).includes('Loading…'), 'loading text');
    await page.locator('h1', { hasText: 'Dictionary' }).waitFor({ timeout: 10000 });
    await context.close();
  });

  await check('every page opens from the menu (in the app) and from its own address', async () => {
    const { context, page } = await open(browser);
    for (const [path, title] of Object.entries(PAGES)) {
      await go(page, path);
      await page.locator('h1', { hasText: title }).first().waitFor({ timeout: 10000 });
    }
    for (const [path, title] of Object.entries(PAGES)) {
      await page.goto(BASE + path);
      await page.locator('h1', { hasText: title }).first().waitFor({ timeout: 10000 });
    }
    await context.close();
  });

  await check('Menti chat: downloaded on the first tap, opens with one greeting, keeps the talk after closing', async () => {
    const { context, page, scripts } = await open(browser, { viewport: { width: 390, height: 844 } });
    assert(!scripts.some((u) => u.includes('menti-chat-')), 'chat not loaded before the tap');
    await tid(page, 'menti-chat-button').click();
    await tid(page, 'menti-chat').waitFor({ timeout: 10000 });
    assert(scripts.some((u) => u.includes('menti-chat-')), 'chat loaded after the tap');
    assert((await tid(page, 'menti-chat-reply').count()) === 1, 'one greeting');
    await tid(page, 'menti-chip-today').click();
    const replies = await tid(page, 'menti-chat-reply').count();
    await tid(page, 'menti-chat-close').click();
    await tid(page, 'menti-chat-button').click();
    assert((await tid(page, 'menti-chat-reply').count()) === replies, 'talk kept');
    await context.close();
  });

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  if (errors.length) console.log(`page errors:\n  ${errors.join('\n  ')}`);
  console.log(`\nstage36b-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length || errors.length ? 1 : 0);
})();
