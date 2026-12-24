// Browser tests for Stage 38: study reminders (box on Study Planner, card on the home page, summary for the service worker).
// Clock: Thursday 5 Nov 2026, 19:00 Istanbul. Usage: node stage38-test.cjs <baseUrl>
const { chromium } = require('playwright');

const BASE = (process.argv[2] || 'http://127.0.0.1:4180').replace(/\/$/, '');
const KEY = 'ai-exam-survival:reminders:v1';
const CACHE = 'ai-exam-survival-reminders-v1';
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
const iso = (day, hour = 15) => new Date(`${day}T${String(hour).padStart(2, '0')}:00:00+03:00`).toISOString();

const prep = (days) => JSON.stringify({
  version: 1,
  steps: days.map((d, i) => ({ id: `s${i}`, examId: 'e1', text: 'Konu tekrarı', dueDate: '', done: true, source: 'own', createdAt: iso('2026-10-30'), completedAt: iso(d, 9) })),
});
const calendar = (date, grade = '8') => JSON.stringify({
  version: 1,
  exams: [{ id: 'e1', subject: 'Mathematics', grade, title: 'Matematik 1. yazılı', date, time: '10:00', notes: '', createdAt: iso('2026-10-30') }],
});
const settings = (hour = 18, on = true, hiddenDay = null) => JSON.stringify({ version: 1, on, hour, hiddenDay });

async function open(browser, { lang = 'tr', seed = {}, path = '/', viewport = { width: 820, height: 1180 }, time = '2026-11-05T19:00:00+03:00' } = {}) {
  const context = await browser.newContext({ viewport, timezoneId: 'Europe/Istanbul', locale: 'tr-TR', reducedMotion: 'reduce' });
  await context.grantPermissions(['notifications'], { origin: BASE });
  await context.clock.install({ time: new Date(time) });
  // Headless Chromium answers "denied" even with the permission granted: a stand-in records what would be shown.
  await context.addInitScript(() => {
    const shown = (window.__shown = []);
    class FakeNotification { constructor(title, o) { shown.push([title, o && o.body]); } }
    FakeNotification.permission = 'granted';
    FakeNotification.requestPermission = () => Promise.resolve('granted');
    window.Notification = FakeNotification;
    if (window.ServiceWorkerRegistration) ServiceWorkerRegistration.prototype.showNotification = function (title, o) { shown.push([title, o && o.body]); return Promise.resolve(); };
  });
  await context.addInitScript(([lang, seed]) => {
    if (!sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', '1');
      if (lang === 'en') localStorage.setItem('ai-exam-survival:language:v1', 'en');
      Object.entries(seed).forEach(([k, v]) => localStorage.setItem(k, v));
    }
  }, [lang, seed]);
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(`${path}: ${e.message}`));
  await page.goto(`${BASE}${path}`);
  await page.waitForSelector('header');
  return { context, page };
}
const saved = (page) => page.evaluate((k) => localStorage.getItem(k), KEY);
const summary = (page) => page.evaluate(async (name) => {
  if (!(await caches.has(name))) return null;
  const r = await (await caches.open(name)).match(new URL('__reminders/summary.json', location.origin + '/').href);
  return r ? r.json() : null;
}, CACHE);
async function waitFor(fn, ms = 5000) {
  const end = Date.now() + ms;
  for (;;) {
    const v = await fn();
    if (v || Date.now() > end) return v;
    await new Promise((r) => setTimeout(r, 150));
  }
}
const noOverflow = (page) => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);

(async () => {
  const browser = await chromium.launch();

  await check('[tr] Study Planner: box off, 18:00 chosen, nothing saved or cached on a visit; turning on saves the hour and writes the summary', async () => {
    const { context, page } = await open(browser, { path: '/study-planner' });
    const box = tid(page, 'reminder-box');
    await box.waitFor();
    assert((await box.getAttribute('data-on')) === 'false', 'off');
    assert((await box.innerText()).includes('Akşamları, o gün henüz çalışmadıysan'), 'intro');
    assert((await tid(page, 'button-reminder-hour-18').getAttribute('aria-pressed')) === 'true', '18 default');
    const placed = await page.evaluate(() => {
      const f = document.querySelector('[data-testid="focus-timer"]');
      return Boolean(f && f.compareDocumentPosition(document.querySelector('[data-testid="reminder-box"]')) & Node.DOCUMENT_POSITION_FOLLOWING);
    });
    assert(placed, 'under the focus timer');
    await tid(page, 'button-reminder-hour-19').click();
    assert((await saved(page)) === null, 'an hour tap while off saved something');
    assert((await summary(page)) === null, 'summary while off');
    await tid(page, 'button-reminder-on').click();
    await page.waitForFunction(() => document.querySelector('[data-testid="reminder-box"]').dataset.on === 'true');
    assert((await saved(page)) === JSON.stringify({ version: 1, on: true, hour: 19, hiddenDay: null }), await saved(page));
    assert((await tid(page, 'reminder-on').innerText()) === 'Açık · 19:00’dan sonra', await tid(page, 'reminder-on').innerText());
    assert((await tid(page, 'reminder-when').locator('li').count()) === 4, 'four kinds');
    const s = await waitFor(() => summary(page));
    assert(s && s.version === 1 && s.hour === 19 && Object.keys(s.days).length === 14, JSON.stringify(s));
    assert(s.days['2026-11-05'].kind === 'today' && s.days['2026-11-05'].body === '10 dakikalık kısa bir test çözelim mi?', JSON.stringify(s.days['2026-11-05']));
    const support = await box.getAttribute('data-support');
    assert(support === 'install', `support ${support} (Chromium, not installed)`);
    assert((await tid(page, 'reminder-note').innerText()).includes('uygulama olarak yüklüyse'), 'install note');
    if (support === 'none') assert((await tid(page, 'button-reminder-test').count()) === 0, 'test button without support');
    else {
      await tid(page, 'button-reminder-test').click();
      await tid(page, 'reminder-test-sent').waitFor();
      const shown = await page.evaluate(() => window.__shown);
      assert(JSON.stringify(shown) === JSON.stringify([['Hatırlatmalar çalışıyor', 'Bildirimler böyle görünecek. O gün çalıştıysan hiç gelmez.']]), JSON.stringify(shown));
    }
    await tid(page, 'button-reminder-hour-20').click();
    assert(JSON.parse(await saved(page)).hour === 20, 'hour change saved while on');
    await tid(page, 'button-reminder-off').click();
    assert(JSON.parse(await saved(page)).on === false, 'off saved');
    assert((await waitFor(async () => (await summary(page)) === null)) === true, 'summary removed when off');
    await context.close();
  });

  await check('[tr] home card: a 4-day streak that ends today; "Bugün gizle" hides it for today only', async () => {
    const seed = { [KEY]: settings(18), 'ai-exam-survival:exam-prep:v1': prep(['2026-11-01', '2026-11-02', '2026-11-03', '2026-11-04']) };
    const { context, page } = await open(browser, { seed });
    const card = tid(page, 'home-reminder');
    await card.waitFor();
    assert((await card.getAttribute('data-kind')) === 'streak', await card.getAttribute('data-kind'));
    assert((await tid(page, 'home-reminder-title').innerText()) === 'Çalışma serin 4 gün!', await tid(page, 'home-reminder-title').innerText());
    assert((await tid(page, 'home-reminder-body').innerText()) === 'Bugün de çalışırsan 5 olur. Seriyi bozmayalım.', 'body');
    assert((await tid(page, 'home-reminder-go').getAttribute('href')).endsWith('/quiz-center'), 'link');
    const above = await page.evaluate(() => document.querySelector('[data-testid="home-reminder"]').compareDocumentPosition(document.querySelector('[data-testid="home-countdown"]')) & Node.DOCUMENT_POSITION_FOLLOWING);
    assert(above, 'card above the countdown');
    await tid(page, 'button-home-reminder-hide').click();
    assert((await card.count()) === 0, 'still shown');
    assert(JSON.parse(await saved(page)).hiddenDay === '2026-11-05', await saved(page));
    await page.reload();
    await tid(page, 'home-today').waitFor();
    assert((await tid(page, 'home-reminder').count()) === 0, 'shown again today');
    await context.close();
    const next = await open(browser, { seed: { ...seed, [KEY]: settings(18, true, '2026-11-05') }, time: '2026-11-06T19:00:00+03:00' });
    await tid(next.page, 'home-reminder').waitFor();
    assert((await tid(next.page, 'home-reminder').getAttribute('data-kind')) === 'today', 'next day: the streak ended yesterday');
    await next.context.close();
  });

  await check('[tr] exam tomorrow wins and links to Yazılıya hazırlık; grade 8 gets the LGS countdown; before the hour or after studying: no card', async () => {
    let { context, page } = await open(browser, { seed: { [KEY]: settings(18), 'ai-exam-survival:exam-calendar:v1': calendar('2026-11-06') } });
    await tid(page, 'home-reminder').waitFor();
    assert((await tid(page, 'home-reminder-title').innerText()) === 'Yarın Matematik yazılın var', await tid(page, 'home-reminder-title').innerText());
    assert((await tid(page, 'home-reminder-go').getAttribute('href')).endsWith('/quiz-center#yazili'), 'exam link');
    assert((await tid(page, 'home-reminder-go').innerText()).includes('Yazılıya hazırlan'), 'exam button');
    await context.close();
    ({ context, page } = await open(browser, { seed: { [KEY]: settings(18), 'ai-exam-survival:exam-calendar:v1': calendar('2026-11-10') } }));
    await tid(page, 'home-reminder').waitFor();
    assert((await tid(page, 'home-reminder-body').innerText()) === 'LGS’ye 220 gün kaldı. 10 dakikalık kısa bir test çözelim mi?', await tid(page, 'home-reminder-body').innerText());
    await context.close();
    ({ context, page } = await open(browser, { seed: { [KEY]: settings(20) } }));
    await tid(page, 'home-today').waitFor();
    await page.waitForTimeout(300);
    assert((await tid(page, 'home-reminder').count()) === 0, 'before the chosen hour');
    await context.close();
    ({ context, page } = await open(browser, { seed: { [KEY]: settings(18), 'ai-exam-survival:exam-prep:v1': prep(['2026-11-05']) } }));
    await tid(page, 'home-today').waitFor();
    await page.waitForTimeout(300);
    assert((await tid(page, 'home-reminder').count()) === 0, 'studied today');
    const s = await waitFor(() => summary(page));
    assert(s && s.days['2026-11-05'] === null && s.days['2026-11-06'].kind === 'today', 'summary: nothing today, tomorrow again');
    await context.close();
  });

  await check('[en] card and box in English', async () => {
    const { context, page } = await open(browser, { lang: 'en', seed: { [KEY]: settings(18) } });
    await tid(page, 'home-reminder').waitFor();
    assert((await tid(page, 'home-reminder-title').innerText()) === 'You haven’t studied yet today', 'title');
    assert((await tid(page, 'button-home-reminder-hide').innerText()) === 'Hide today', 'hide');
    await page.goto(`${BASE}/study-planner`);
    await tid(page, 'reminder-box').waitFor();
    assert((await tid(page, 'reminder-on').innerText()) === 'On · after 18:00', await tid(page, 'reminder-on').innerText());
    assert((await tid(page, 'button-reminder-off').innerText()) === 'Turn off reminders', 'off');
    await context.close();
  });

  await check('an unreadable reminder setting is shown as a note, never overwritten, and gives no card or summary', async () => {
    const { context, page } = await open(browser, { seed: { [KEY]: '{oops' }, path: '/study-planner' });
    await tid(page, 'reminder-cannot-read').waitFor();
    assert((await tid(page, 'button-reminder-on').count()) === 0 && (await tid(page, 'button-reminder-hour-18').count()) === 0, 'buttons shown');
    await page.goto(`${BASE}/`);
    await tid(page, 'home-today').waitFor();
    await page.waitForTimeout(300);
    assert((await tid(page, 'home-reminder').count()) === 0, 'card');
    assert((await summary(page)) === null, 'summary');
    assert((await saved(page)) === '{oops', 'overwritten');
    await context.close();
  });

  await check('phone 390 px: box and card fit (no sideways scrolling)', async () => {
    const { context, page } = await open(browser, { seed: { [KEY]: settings(18) }, viewport: { width: 390, height: 844 } });
    await tid(page, 'home-reminder').waitFor();
    assert(await noOverflow(page), 'home overflow');
    await page.goto(`${BASE}/study-planner`);
    await tid(page, 'reminder-box').waitFor();
    assert(await noOverflow(page), 'planner overflow');
    await context.close();
  });

  await browser.close();
  const passed = results.filter((r) => r.ok).length;
  results.forEach((r) => console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `  -> ${r.detail}`}`));
  if (errors.length) console.log(`page errors: ${errors.join(' | ')}`);
  console.log(`=== STAGE 38 (Çalışma hatırlatmaları): ${passed}/${results.length} passed ===`);
  process.exit(passed === results.length && errors.length === 0 ? 0 : 1);
})();
