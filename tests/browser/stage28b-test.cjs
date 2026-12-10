// Browser tests for Stage 28B: GoatCounter visitor counter (counts only on the real site; total at the bottom of the home page).
// GoatCounter itself is never reached: its addresses are answered inside the test. The real site name is pointed at the local
// server with a host resolver rule. Clock fixed at 5 Nov 2026, Istanbul. Usage: node stage28b-test.cjs <baseUrl>
const { chromium } = require('playwright');

const BASE = (process.argv[2] || 'http://127.0.0.1:4180').replace(/\/$/, '');
const PORT = new URL(BASE).port || '80';
const REAL = `http://aiexamsurvival.com.tr:${PORT}`;
const GC = 'https://aiexamsurvival.goatcounter.com';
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
const GIF = Buffer.from('R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==', 'base64');

async function open(browser, { base = BASE, lang = 'tr', total = '{"count_unique":"1,234", "count":"1,234"}', automated = false, viewport = { width: 800, height: 1280 } } = {}) {
  const context = await browser.newContext({ viewport, timezoneId: 'Europe/Istanbul', locale: 'tr-TR', reducedMotion: 'reduce', serviceWorkers: 'block' });
  await context.clock.install({ time: new Date('2026-11-05T10:00:00+03:00') });
  await context.addInitScript(([lang, automated]) => {
    if (lang === 'en' && !sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', '1');
      localStorage.setItem('ai-exam-survival:language:v1', 'en');
    }
    // Playwright marks its browser as automated; a student's browser is not.
    if (!automated) Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false });
  }, [lang, automated]);
  const counts = [];
  const asked = [];
  await context.route(`${GC}/**`, (route) => {
    const url = new URL(route.request().url());
    asked.push(url.pathname);
    if (url.pathname === '/count') {
      counts.push(url);
      return route.fulfill({ status: 200, contentType: 'image/gif', body: GIF });
    }
    if (url.pathname === '/counter/TOTAL.json' && total !== null) {
      return route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: total });
    }
    return route.fulfill({ status: 404, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"error":"not found"}' });
  });
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`${base}/`);
  await page.waitForTimeout(900);
  return { context, page, counts, asked };
}
const storage = (page) => page.evaluate(() => Object.keys(localStorage).sort().join(','));

(async () => {
  const browser = await chromium.launch({ args: ['--host-resolver-rules=MAP aiexamsurvival.com.tr 127.0.0.1'] });

  await check('[tr] real site: home shows the site total "1.234"; outside the real site GoatCounter is never asked; nothing saved', async () => {
    const real = await open(browser, { base: REAL });
    assert((await tid(real.page, 'visit-total').innerText()) === 'Bu site şimdiye kadar 1.234 kez ziyaret edildi.', await tid(real.page, 'visit-total').innerText());
    assert((await storage(real.page)) === '', `wrote: ${await storage(real.page)}`);
    await real.context.close();
    const local = await open(browser);
    assert(local.asked.length === 0, `asked on ${BASE}: ${local.asked.join(',')}`);
    assert((await tid(local.page, 'visit-total').count()) === 0, 'total shown outside the real site');
    assert((await storage(local.page)) === '', `wrote: ${await storage(local.page)}`);
    await local.context.close();
  });

  await check('real site: one count per opened page (path, title, screen; no saved data); total still shown', async () => {
    const { context, page, counts } = await open(browser, { base: REAL });
    assert(counts.length === 1, `first page: ${counts.length}`);
    const first = counts[0];
    assert(first.searchParams.get('p') === '/' && first.searchParams.get('t') && /^\d+,\d+,[\d.]+$/.test(first.searchParams.get('s')), first.href);
    assert(!first.searchParams.has('r'), 'no referrer for a direct visit');
    assert((await storage(page)) === '', `wrote: ${await storage(page)}`);
    assert([...first.searchParams.keys()].every((k) => ['p', 't', 's', 'rnd', 'r'].includes(k)), first.href);
    await page.locator('a[href="/quiz-center"]:visible').first().click();
    await page.waitForURL(/\/quiz-center$/);
    await page.waitForTimeout(800);
    assert(counts.length === 2 && counts[1].searchParams.get('p') === '/quiz-center', counts.map((u) => u.searchParams.get('p')).join(','));
    // Quiz Center saves its own (empty) history on a visit, as before; none of it is sent.
    assert(!counts.some((u) => /ai-exam-survival|%5B|\[/.test(u.search)), 'saved data sent');
    await context.close();
  });

  await check('real site in an automated browser: GoatCounter is never asked', async () => {
    const { context, asked } = await open(browser, { base: REAL, automated: true });
    await context.close();
    assert(asked.length === 0, asked.join(','));
  });

  await check('no total from GoatCounter (not found / broken answer): the line is hidden, no error', async () => {
    for (const total of [null, 'not json', '{"count":"0"}']) {
      const { context, page } = await open(browser, { base: REAL, total });
      const n = await tid(page, 'visit-total').count();
      await context.close();
      assert(n === 0, `shown for ${total}`);
    }
  });

  await check('[en] total line and the privacy text', async () => {
    const { context, page } = await open(browser, { base: REAL, lang: 'en' });
    assert((await tid(page, 'visit-total').innerText()) === 'This site has been visited 1,234 times so far.', await tid(page, 'visit-total').innerText());
    await page.goto(`${BASE}/about`);
    const text = await page.locator('main').innerText();
    assert(text.includes('To count how often the site is visited we use GoatCounter') && text.includes('Last updated: December 2026'), 'en privacy');
    await context.close();
  });

  await check('[tr] About: privacy text names GoatCounter; phone: no sideways scrolling', async () => {
    const { context, page } = await open(browser, { viewport: { width: 390, height: 844 } });
    const wide = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert(!wide, 'scrolls sideways');
    await page.goto(`${BASE}/about`);
    const text = await page.locator('main').innerText();
    assert(text.includes('Siteye kaç kez girildiğini saymak için GoatCounter kullanıyoruz') && !text.includes('kullanım takibi (analiz aracı)'), 'tr privacy');
    assert(text.includes('Son güncelleme: Aralık 2026'), 'date');
    await context.close();
  });

  await check('no page errors', async () => {
    assert(errors.length === 0, errors.slice(0, 3).join(' | '));
  });

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  console.log(`\nstage28b-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length ? 1 : 0);
})();
