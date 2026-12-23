// Browser tests for Stage 37: New Year theme (on 20 Dec – 3 Jan, ❄ turns it off and is remembered, snow on the home page only).
// Each check fixes its own date (Istanbul). Usage: node stage37-test.cjs <baseUrl>
const { chromium } = require('playwright');

const BASE = (process.argv[2] || 'http://127.0.0.1:4180').replace(/\/$/, '');
const KEY = 'ai-exam-survival:season:v1';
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

async function open(browser, { date = '2026-12-23T15:00:00+03:00', lang = 'tr', path = '/', viewport = { width: 820, height: 1180 }, reduced = false } = {}) {
  const context = await browser.newContext({ viewport, timezoneId: 'Europe/Istanbul', locale: 'tr-TR', reducedMotion: reduced ? 'reduce' : 'no-preference' });
  await context.clock.install({ time: new Date(date) });
  await context.addInitScript((lang) => {
    if (lang === 'en' && !sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', '1');
      localStorage.setItem('ai-exam-survival:language:v1', 'en');
    }
  }, lang);
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`${BASE}${path}`);
  await page.waitForSelector('header');
  return { context, page };
}
const hasClass = (page) => page.evaluate(() => document.documentElement.classList.contains('season-newyear'));
const hatShown = (page, sel) => page.locator(`${sel} .menti-season-hat`).first().evaluate((g) => getComputedStyle(g).display !== 'none');
const greeting = (page) => tid(page, 'menti-home').innerText();
const saved = (page) => page.evaluate((k) => localStorage.getItem(k), KEY);

(async () => {
  const browser = await chromium.launch();

  await check('[tr] 23 Dec: theme on, hat and red scarf, snow behind the text, countdown "9 gün", ❄ pressed, nothing saved', async () => {
    const { context, page } = await open(browser);
    await tid(page, 'season-snow').waitFor();
    assert(await hasClass(page), 'class');
    assert(await hatShown(page, '[data-testid="menti-home"]'), 'hat on home Menti');
    const scarf = await page.locator('[data-testid="menti-home"] .menti-scarf').first().evaluate((p) => getComputedStyle(p).fill);
    assert(scarf === 'rgb(217, 83, 79)', scarf);
    assert((await greeting(page)).includes('Merhaba, ben Menti! Yeni yıla 9 gün kaldı; bugün kısa bir çalışma yapalım mı?'), await greeting(page));
    assert((await tid(page, 'season-snow').evaluate((e) => getComputedStyle(e).zIndex)) === '-10', 'snow behind');
    assert((await page.locator('.season-flake').count()) === 42, 'flakes');
    const top = await page.evaluate(() => { const h = document.querySelector('h1'); const r = h.getBoundingClientRect(); return document.elementFromPoint(r.left + 20, r.top + r.height / 2).closest('[data-testid="season-snow"]') === null; });
    assert(top, 'snow covers the title');
    const btn = tid(page, 'button-season');
    assert(await btn.isVisible(), 'button');
    assert((await btn.getAttribute('aria-pressed')) === 'true' && (await btn.getAttribute('aria-label')) === 'Yılbaşı temasını kapat', 'label');
    assert((await saved(page)) === null, 'saved on a visit');
    const hero = await page.locator('main section').first().evaluate((e) => getComputedStyle(e).backgroundColor);
    assert(hero === 'rgb(102, 41, 39)', `hero ${hero}`);
    assert((await page.locator('meta[name="theme-color"]').getAttribute('content')) === '#662927', 'phone bar colour');
    await context.close();
  });

  await check('[tr] other pages: no snow, Menti keeps the hat (chat button)', async () => {
    const { context, page } = await open(browser, { path: '/quiz-center' });
    await page.waitForSelector('#quiz-grade');
    assert((await tid(page, 'season-snow').count()) === 0, 'snow on quiz center');
    assert(await hasClass(page), 'class');
    assert(await hatShown(page, '[data-testid="menti-chat-button"]'), 'hat on the chat button');
    await context.close();
  });

  await check('[tr] ❄ turns it off (saved "off", stays off after reload) and on again (saved "on")', async () => {
    const { context, page } = await open(browser);
    await tid(page, 'button-season').click();
    assert(!(await hasClass(page)), 'still on');
    assert((await tid(page, 'season-snow').count()) === 0, 'snow');
    assert(!(await hatShown(page, '[data-testid="menti-home"]')), 'hat');
    assert(!(await greeting(page)).includes('Yeni yıla'), 'countdown greeting');
    assert((await saved(page)) === 'off', 'not saved');
    assert((await page.locator('main section').first().evaluate((e) => getComputedStyle(e).backgroundColor)) === 'rgb(29, 71, 72)', 'teal again');
    assert((await tid(page, 'button-season').getAttribute('aria-label')) === 'Yılbaşı temasını aç', 'label');
    await page.reload();
    await page.waitForSelector('header');
    await page.waitForTimeout(400);
    assert(!(await hasClass(page)), 'on after reload');
    await tid(page, 'button-season').click();
    await tid(page, 'season-snow').waitFor();
    assert((await saved(page)) === 'on', 'on not saved');
    await context.close();
  });

  await check('[tr] 31 Dec "Mutlu yıllar! 2027’de de …"; [en] 1 Jan "Happy New Year! … 2027."', async () => {
    let { context, page } = await open(browser, { date: '2026-12-31T12:00:00+03:00' });
    await tid(page, 'season-snow').waitFor();
    assert((await greeting(page)).includes('Mutlu yıllar! 2027’de de birlikte çalışalım.'), await greeting(page));
    await context.close();
    ({ context, page } = await open(browser, { date: '2027-01-01T12:00:00+03:00', lang: 'en' }));
    await tid(page, 'season-snow').waitFor();
    assert((await greeting(page)).includes('Happy New Year! Let’s keep studying together in 2027.'), await greeting(page));
    assert((await tid(page, 'button-season').getAttribute('aria-label')) === 'Turn off the New Year theme', 'en label');
    await context.close();
  });

  await check('outside the season (4 Jan, 5 Nov): no theme, no ❄ button, no snow, usual greeting', async () => {
    for (const date of ['2027-01-04T12:00:00+03:00', '2026-11-05T12:00:00+03:00']) {
      const { context, page } = await open(browser, { date });
      await tid(page, 'menti-home').waitFor();
      await page.waitForTimeout(300);
      assert(!(await hasClass(page)), `${date} class`);
      assert((await tid(page, 'button-season').count()) === 0, `${date} button`);
      assert((await tid(page, 'season-snow').count()) === 0, `${date} snow`);
      assert(!(await hatShown(page, '[data-testid="menti-home"]')), `${date} hat`);
      const hero = await page.locator('main section').first().evaluate((e) => getComputedStyle(e).backgroundColor);
      assert(hero === 'rgb(29, 71, 72)', `${date} hero ${hero}`);
      await context.close();
    }
  });

  await check('phone 390 px: ❄ is in the menu (header not squeezed), the menu row turns it off', async () => {
    const { context, page } = await open(browser, { viewport: { width: 390, height: 844 } });
    await tid(page, 'season-snow').waitFor();
    assert(!(await tid(page, 'button-season').isVisible()), 'header button on phone');
    const wide = await page.evaluate(() => document.documentElement.scrollWidth);
    assert(wide <= 390, `${wide}px`);
    await tid(page, 'button-mobile-menu').click();
    const row = tid(page, 'button-season-mobile');
    assert((await row.innerText()).includes('Yılbaşı teması') && (await row.innerText()).includes('Açık'), await row.innerText());
    await row.click();
    assert(!(await hasClass(page)), 'still on');
    assert((await row.innerText()).includes('Kapalı'), 'state');
    assert((await saved(page)) === 'off', 'saved');
    await context.close();
  });

  await check('reduced motion: the snow stands still', async () => {
    const { context, page } = await open(browser, { reduced: true });
    await tid(page, 'season-snow').waitFor();
    const anim = await page.locator('.season-flake').first().evaluate((e) => getComputedStyle(e).animationName);
    assert(anim === 'none', anim);
    await context.close();
  });

  await browser.close();
  const passed = results.filter((r) => r.ok).length;
  results.forEach((r) => console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `  -> ${r.detail}`}`));
  if (errors.length) console.log(`page errors: ${errors.join(' | ')}`);
  console.log(`=== STAGE 37 (Yılbaşı teması): ${passed}/${results.length} passed ===`);
  process.exit(passed === results.length && errors.length === 0 ? 0 : 1);
})();
