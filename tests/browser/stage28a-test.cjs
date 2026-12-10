// Browser tests for Stage 28A: days left to LGS / YKS and the study streak on the home page (read only).
// Clock fixed at 5 Nov 2026, Istanbul. Usage: node stage28a-test.cjs <baseUrl>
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
const iso = (day, hour = 15) => new Date(`${day}T${String(hour).padStart(2, '0')}:00:00+03:00`).toISOString();

// Five days in a row with a finished prep step (1–5 Nov) and one school exam on 10 Nov.
const PREP = JSON.stringify({
  version: 1,
  steps: ['2026-11-01', '2026-11-02', '2026-11-03', '2026-11-04', '2026-11-05'].map((d, i) => ({
    id: `s${i}`, examId: 'e1', text: 'Konu tekrarı', dueDate: '', done: true, source: 'own', createdAt: iso('2026-10-30'), completedAt: iso(d, 9),
  })),
});
const CALENDAR = JSON.stringify({
  version: 1,
  exams: [{ id: 'e1', subject: 'Mathematics', grade: '8', title: 'Matematik 1. yazılı', date: '2026-11-10', time: '10:00', notes: '', createdAt: iso('2026-10-30') }],
});

async function open(browser, { lang = 'tr', data = false, viewport = { width: 800, height: 1280 }, path = '/' } = {}) {
  const context = await browser.newContext({ viewport, timezoneId: 'Europe/Istanbul', locale: 'tr-TR', reducedMotion: 'reduce' });
  await context.clock.install({ time: new Date('2026-11-05T19:00:00+03:00') });
  await context.addInitScript(([langKey, lang, data, prep, calendar]) => {
    if (!sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', '1');
      if (lang === 'en') localStorage.setItem(langKey, 'en');
      if (data) {
        localStorage.setItem('ai-exam-survival:exam-prep:v1', prep);
        localStorage.setItem('ai-exam-survival:exam-calendar:v1', calendar);
      }
    }
  }, [LANG_KEY, lang, data, PREP, CALENDAR]);
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(`${path}: ${e.message}`));
  await page.goto(`${BASE}${path}`);
  return { context, page };
}
const storageSnapshot = (page) => page.evaluate(() => JSON.stringify(Object.keys(localStorage).sort().map((k) => [k, localStorage.getItem(k)])));

(async () => {
  const browser = await chromium.launch();

  await check('[tr] new student: LGS 220 gün, YKS 226 gün, start message, nothing saved', async () => {
    const { context, page } = await open(browser);
    await tid(page, 'home-today').waitFor();
    assert((await tid(page, 'countdown-lgs-days').innerText()) === '220 gün', await tid(page, 'countdown-lgs-days').innerText());
    assert((await tid(page, 'countdown-yks-days').innerText()) === '226 gün', await tid(page, 'countdown-yks-days').innerText());
    const count = await tid(page, 'home-countdown').innerText();
    assert(count.includes('13 Haziran 2027 Pazar') && count.includes('TYT 19 Haziran, AYT ve YDT 20 Haziran 2027'), count);
    assert(count.includes('MEB (LGS) ve ÖSYM (YKS) 2027'), 'source note');
    assert(count.includes('Yazılı tarihlerini Sınav Takvimi’ne ekle'), 'add exam hint');
    assert((await tid(page, 'home-streak-value').innerText()) === '0 günlük seri', 'streak 0');
    assert((await tid(page, 'home-streak-best').count()) === 0, 'no best line at 0');
    assert((await tid(page, 'home-streak-message').innerText()).includes('serin başlasın'), 'start message');
    assert((await page.locator('[data-testid="home-streak-week"] li').count()) === 7, '7 days');
    assert((await storageSnapshot(page)) === '[]', `wrote: ${await storageSnapshot(page)}`);
    await context.close();
  });

  await check('[tr] 5 days in a row: streak, week row, nearest calendar exam; read only', async () => {
    const { context, page } = await open(browser, { data: true });
    await tid(page, 'home-today').waitFor();
    const before = await storageSnapshot(page);
    assert((await tid(page, 'home-streak-value').innerText()) === '5 günlük seri', await tid(page, 'home-streak-value').innerText());
    assert((await tid(page, 'home-streak-best').innerText()) === 'En iyi: 5 gün', 'best');
    const active = await page.locator('[data-testid="home-streak-week"] [data-active]').evaluateAll((els) => els.map((e) => e.getAttribute('data-active')));
    assert(JSON.stringify(active) === JSON.stringify(['false', 'false', 'true', 'true', 'true', 'true', 'true']), JSON.stringify(active));
    assert((await tid(page, 'home-streak-message').innerText()).includes('Harika, bugün de çalıştın!'), 'today message');
    assert((await tid(page, 'countdown-calendar').innerText()).includes('Matematik 1. yazılı · 5 gün'), await tid(page, 'countdown-calendar').innerText());
    await page.waitForTimeout(300);
    assert((await storageSnapshot(page)) === before, 'storage changed');
    await tid(page, 'countdown-calendar-link').click();
    await page.waitForURL(/\/exam-calendar$/);
    await context.close();
  });

  await check('[tr] Progress Tracker shows the same streak', async () => {
    const { context, page } = await open(browser, { data: true, path: '/progress-tracker' });
    await tid(page, 'streak-current-value').waitFor();
    assert((await tid(page, 'streak-current-value').innerText()).trim() === '5 gün', await tid(page, 'streak-current-value').innerText());
    await context.close();
  });

  await check('[en] texts in English', async () => {
    const { context, page } = await open(browser, { lang: 'en', data: true });
    await tid(page, 'home-today').waitFor();
    assert((await tid(page, 'countdown-lgs-days').innerText()) === '220 days', 'lgs');
    assert((await tid(page, 'home-countdown').innerText()).includes('Days left'), 'title');
    assert((await tid(page, 'home-streak-value').innerText()) === '5-day streak', 'streak');
    assert((await tid(page, 'home-streak-best').innerText()) === 'Best: 5 days', 'best');
    assert((await tid(page, 'countdown-calendar').innerText()).includes('Matematik 1. yazılı · 5 days'), 'calendar');
    await context.close();
  });

  await check('[tr] phone: cards fit the screen (no sideways scrolling)', async () => {
    const { context, page } = await open(browser, { data: true, viewport: { width: 390, height: 844 } });
    await tid(page, 'home-today').waitFor();
    const wide = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    const box = await tid(page, 'home-streak').boundingBox();
    await context.close();
    assert(!wide, 'scrolls sideways');
    assert(box && box.x >= 16 && box.x + box.width <= 390 - 16, JSON.stringify(box));
  });

  await check('no page errors', async () => {
    assert(errors.length === 0, errors.slice(0, 3).join(' | '));
  });

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  console.log(`\nstage28a-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length ? 1 : 0);
})();
