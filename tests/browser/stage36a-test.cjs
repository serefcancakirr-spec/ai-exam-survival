// Browser tests for Stage 36A: zoom allowed, Turkish description, share picture, sitemap, tab titles per page,
// asking the browser to keep the saved data and the note on Progress Tracker. Clock fixed at 5 Nov 2026, Istanbul.
// Usage: node stage36a-test.cjs <baseUrl>
const { chromium } = require('playwright');

const BASE = (process.argv[2] || 'http://127.0.0.1:4180').replace(/\/$/, '');
const LANG_KEY = 'ai-exam-survival:language:v1';
const QUIZ_KEY = 'ai-exam-survival:quiz-center:v1';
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

async function open(browser, { lang = 'tr', path = '/', kept = false, seed = {} } = {}) {
  const context = await browser.newContext({ viewport: { width: 800, height: 1280 }, timezoneId: 'Europe/Istanbul', locale: 'tr-TR' });
  await context.clock.install({ time: new Date('2026-11-05T10:00:00+03:00') });
  await context.addInitScript(([langKey, lang, seed, kept]) => {
    if (!sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', '1');
      localStorage.setItem(langKey, lang);
      for (const [k, v] of Object.entries(seed)) localStorage.setItem(k, v);
    }
    window.__persistAsks = 0;
    Object.defineProperty(navigator, 'storage', {
      configurable: true,
      value: { persisted: async () => kept, persist: async () => { window.__persistAsks += 1; return false; } },
    });
  }, [LANG_KEY, lang, seed, kept]);
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  await page.goto(BASE + path);
  await page.waitForSelector('#root *');
  await page.waitForTimeout(300);
  return { context, page };
}
// In-app navigation (like tapping a link), without reloading the page.
const go = (page, path) => page.evaluate((p) => { history.pushState(null, '', p); dispatchEvent(new PopStateEvent('popstate')); }, path);
const quizData = JSON.stringify({ version: 1, attempts: [] });

(async () => {
  const browser = await chromium.launch();

  await check('zoom allowed; Turkish description; share picture, sitemap and robots are served', async () => {
    const { context, page } = await open(browser);
    const viewport = await page.getAttribute('meta[name="viewport"]', 'content');
    assert(!/maximum-scale|user-scalable/.test(viewport), viewport);
    assert((await page.getAttribute('meta[name="description"]', 'content')).startsWith('8–12. sınıflar için ücretsiz çalışma sitesi'), 'description');
    const image = await page.getAttribute('meta[property="og:image"]', 'content');
    assert(image === 'https://aiexamsurvival.com.tr/og-image.png', image);
    const png = await page.request.get(BASE + '/og-image.png');
    assert(png.status() === 200 && png.headers()['content-type'].includes('png'), `og-image ${png.status()}`);
    const sitemap = await page.request.get(BASE + '/sitemap.xml');
    assert(sitemap.status() === 200 && ((await sitemap.text()).match(/<loc>/g) || []).length === 9, 'sitemap');
    assert((await (await page.request.get(BASE + '/robots.txt')).text()).includes('Sitemap: https://aiexamsurvival.com.tr/sitemap.xml'), 'robots');
    await context.close();
  });

  await check('[tr] every page has its own tab title; it follows the menu and the language switch', async () => {
    const { context, page } = await open(browser);
    assert((await page.title()) === 'AI Exam Survival', await page.title());
    const want = {
      '/study-planner': 'Çalışma Planlayıcı', '/quiz-center': 'Test Merkezi', '/smart-flashcards': 'Akıllı Bilgi Kartları',
      '/exam-calendar': 'Sınav Takvimi', '/ai-study-coach': 'Yapay Zekâ Çalışma Koçu', '/progress-tracker': 'İlerleme Takibi',
      '/dictionary': 'Sözlük', '/about': 'Hakkında ve gizlilik', '/nowhere': 'Sayfa bulunamadı',
    };
    for (const [path, name] of Object.entries(want)) {
      await page.goto(BASE + path);
      await page.waitForTimeout(200);
      assert((await page.title()) === `${name} – AI Exam Survival`, `${path}: ${await page.title()}`);
    }
    await page.goto(BASE + '/dictionary');
    await page.waitForTimeout(200);
    await tid(page, 'button-lang-en').click();
    await page.waitForTimeout(200);
    assert((await page.title()) === 'Dictionary – AI Exam Survival', await page.title());
    await go(page, '/quiz-center');
    await page.waitForTimeout(200);
    assert((await page.title()) === 'Quiz Center – AI Exam Survival', await page.title());
    await context.close();
  });

  await check('keeping the data: not asked for a new student; asked once when there is saved data; nothing written', async () => {
    const fresh = await open(browser, { path: '/' });
    await fresh.page.goto(BASE + '/about');
    await fresh.page.waitForTimeout(200);
    assert((await fresh.page.evaluate(() => window.__persistAsks)) === 0, 'asked without data');
    await fresh.context.close();
    const { context, page } = await open(browser, { seed: { [QUIZ_KEY]: quizData } });
    const before = await page.evaluate(() => JSON.stringify(Object.entries(localStorage).sort()));
    await page.waitForTimeout(200);
    assert((await page.evaluate(() => window.__persistAsks)) === 1, 'asked once');
    await go(page, '/quiz-center');
    await page.waitForTimeout(200);
    assert((await page.evaluate(() => window.__persistAsks)) === 1, 'not asked again in the same visit');
    assert((await page.evaluate(() => JSON.stringify(Object.entries(localStorage).sort()))) === before, 'nothing written');
    await context.close();
    const kept = await open(browser, { seed: { [QUIZ_KEY]: quizData }, kept: true });
    assert((await kept.page.evaluate(() => window.__persistAsks)) === 0, 'already kept: not asked');
    await kept.context.close();
  });

  await check('[tr/en] Progress Tracker backup box says whether the browser keeps the data', async () => {
    const no = await open(browser, { path: '/progress-tracker', seed: { [QUIZ_KEY]: quizData } });
    assert((await tid(no.page, 'progress-storage-not-kept').innerText()).includes('Düzenli olarak yedek almanı öneririz'), 'not kept');
    assert((await tid(no.page, 'progress-storage-kept').count()) === 0, 'only one note');
    await no.context.close();
    const yes = await open(browser, { path: '/progress-tracker', lang: 'en', kept: true, seed: { [QUIZ_KEY]: quizData } });
    assert((await tid(yes.page, 'progress-storage-kept').innerText()).includes('This browser keeps your saved data'), 'kept');
    await yes.context.close();
  });

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  if (errors.length) console.log(`page errors:\n  ${errors.join('\n  ')}`);
  console.log(`\nstage36a-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length || errors.length ? 1 : 0);
})();
