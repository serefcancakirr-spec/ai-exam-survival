// Browser tests for Stage 36E: the real "Çalışma haftan" card on the home hero (read only).
// Clock fixed at Thursday 5 Nov 2026, Istanbul. Usage: node stage36e-test.cjs <baseUrl>
const { chromium } = require('playwright');

const BASE = (process.argv[2] || 'http://127.0.0.1:4180').replace(/\/$/, '');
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

const PREP = JSON.stringify({
  version: 1,
  steps: ['2026-11-01', '2026-11-02', '2026-11-03', '2026-11-04', '2026-11-05'].map((d, i) => ({
    id: `s${i}`, examId: 'e1', text: 'Konu tekrarı', dueDate: '', done: true, source: 'own', createdAt: iso('2026-10-30'), completedAt: iso(d, 9),
  })),
});
const CALENDAR = JSON.stringify({
  version: 1,
  exams: [{ id: 'e1', subject: 'Mathematics', grade: '9', title: 'Matematik 1. yazılı', date: '2026-11-10', time: '10:00', notes: '', createdAt: iso('2026-10-30') }],
});
const task = (id, date, subject, completed) => ({ id, date, startTime: '17:00', duration: 30, kind: 'study', subject, activity: 'Topic review', topic: '', completed });
const PLANNER = JSON.stringify({
  version: 1, grade: '9', dailyMinutes: 60,
  subjects: [{ id: 'p1', name: 'Biology', examDate: '2026-11-12', topics: '', difficulty: 'medium' }],
  tasks: [task('t1', '2026-11-02', 'Biology', true), task('t2', '2026-11-03', 'Mathematics', true), task('t3', '2026-11-04', 'Mathematics', false),
    task('t4', '2026-11-06', 'Biology', false), task('t5', '2026-11-07', 'Mathematics', false)],
  weekStart: '2026-11-02', generatedAt: iso('2026-11-01'), inputSnapshot: null,
});

async function open(browser, { lang = 'tr', data = false, viewport = { width: 800, height: 1280 } } = {}) {
  const context = await browser.newContext({ viewport, timezoneId: 'Europe/Istanbul', locale: 'tr-TR', reducedMotion: 'reduce' });
  await context.clock.install({ time: new Date('2026-11-05T19:00:00+03:00') });
  await context.addInitScript(([lang, data, prep, calendar, planner]) => {
    if (!sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', '1');
      if (lang === 'en') localStorage.setItem('ai-exam-survival:language:v1', 'en');
      if (data) {
        localStorage.setItem('ai-exam-survival:exam-prep:v1', prep);
        localStorage.setItem('ai-exam-survival:exam-calendar:v1', calendar);
        localStorage.setItem('ai-exam-survival:study-planner:v1', planner);
      }
    }
  }, [lang, data, PREP, CALENDAR, PLANNER]);
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`${BASE}/`);
  await tid(page, 'home-week').waitFor();
  return { context, page };
}
const snapshot = (page) => page.evaluate(() => JSON.stringify(Object.keys(localStorage).sort().map((k) => [k, localStorage.getItem(k)])));

(async () => {
  const browser = await chromium.launch();

  await check('[tr] new student: real week (2–8 Kasım, today 5), empty state, no example texts, nothing saved', async () => {
    const { context, page } = await open(browser);
    const card = await tid(page, 'home-week').innerText();
    assert(!card.includes('Örnek') && !card.includes('Biyo · 20') && !card.includes('odak bloğu'), card);
    assert((await tid(page, 'home-week-date').innerText()) === '5 Kasım Perşembe', await tid(page, 'home-week-date').innerText());
    const days = await page.locator('[data-testid="home-week-days"] li').evaluateAll((ls) => ls.map((l) => [l.dataset.date, l.dataset.today]));
    assert(JSON.stringify(days.map((d) => d[0])) === JSON.stringify(['2026-11-02', '2026-11-03', '2026-11-04', '2026-11-05', '2026-11-06', '2026-11-07', '2026-11-08']), JSON.stringify(days));
    assert(days.filter((d) => d[1] === 'true').length === 1 && days[3][1] === 'true', 'today marked');
    assert((await tid(page, 'home-week-empty').innerText()).includes('Henüz çalışma kaydın yok.'), 'empty title');
    assert((await tid(page, 'home-week-bars').count()) === 0, 'no bars without data');
    assert((await tid(page, 'home-week-next').innerText()).includes('Henüz planın yok.'), 'no plan');
    assert((await snapshot(page)) === '[]', `wrote: ${await snapshot(page)}`);
    await tid(page, 'home-week-solve').click();
    await page.waitForURL('**/quiz-center');
    await context.close();
  });

  await check('[tr] with saved data: dots, bars, summary, plan line, next session and nearest exam; read only', async () => {
    const { context, page } = await open(browser, { data: true });
    const before = await snapshot(page);
    const active = await page.locator('[data-testid="home-week-days"] li').evaluateAll((ls) => ls.map((l) => l.dataset.active));
    assert(JSON.stringify(active) === JSON.stringify(['true', 'true', 'true', 'true', 'false', 'false', 'false']), JSON.stringify(active));
    const bars = await page.locator('[data-testid="home-week-bars"] li').evaluateAll((ls) => ls.map((l) => Number(l.dataset.total)));
    assert(JSON.stringify(bars) === '[0,0,1,2,2,1,1]', JSON.stringify(bars));
    assert((await tid(page, 'home-week-summary').innerText()) === '5 gün çalıştın · 7 etkinlik', await tid(page, 'home-week-summary').innerText());
    assert((await tid(page, 'home-week-plan').innerText()).includes('Planından 2 / 5 oturum bitti'), 'plan line');
    const session = await tid(page, 'home-week-session').innerText();
    assert(session.includes('Biyoloji · 30 dk') && session.includes('Yarın · 17:00'), session);
    const exam = await tid(page, 'home-week-exam').innerText();
    assert(exam.includes('Matematik 1. yazılı') && exam.includes('5 gün kaldı'), exam);
    assert((await tid(page, 'home-week-make-plan').count()) === 0, 'no plan link when a session is coming');
    await page.reload();
    await tid(page, 'home-week').waitFor();
    assert((await snapshot(page)) === before, 'saved data changed');
    await tid(page, 'home-week-progress').click();
    await page.waitForURL('**/progress-tracker');
    await context.close();
  });

  await check('[en] same card in English', async () => {
    const { context, page } = await open(browser, { lang: 'en', data: true });
    assert((await tid(page, 'home-week-date').innerText()).includes('5'), 'date');
    assert((await tid(page, 'home-week-summary').innerText()) === 'You studied on 5 days · 7 activities', await tid(page, 'home-week-summary').innerText());
    assert((await tid(page, 'home-week-session').innerText()).includes('Biology · 30 min'), 'session');
    assert((await tid(page, 'home-week-exam').innerText()).includes('5 days left'), 'exam');
    assert((await tid(page, 'home-week').innerText()).includes('All your progress is in Progress Tracker'), 'progress link');
    await context.close();
  });

  await check('phone 390 px: the card fits, no empty decoration box, the floating note is hidden', async () => {
    const { context, page } = await open(browser, { data: true, viewport: { width: 390, height: 844 } });
    const box = await tid(page, 'home-week').boundingBox();
    assert(box && box.x >= 0 && box.x + box.width <= 390, JSON.stringify(box));
    const wide = await page.evaluate(() => document.documentElement.scrollWidth);
    assert(wide <= 390, `page ${wide}px wide`);
    assert(!(await page.locator('.float-card-late').isVisible()), 'floating note shown on phone');
    const empty = await page.locator('.float-card').locator('xpath=..').locator('> div.absolute.top-10').count();
    assert(empty === 0, 'empty box still there');
    await context.close();
  });

  await check('tablet 800 px: floating note still shown, Menti and the card in place', async () => {
    const { context, page } = await open(browser, { data: true });
    assert(await page.locator('.float-card-late').isVisible(), 'floating note hidden on tablet');
    assert(await tid(page, 'menti-home').isVisible(), 'Menti');
    await context.close();
  });

  await browser.close();
  const passed = results.filter((r) => r.ok).length;
  results.forEach((r) => console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `  -> ${r.detail}`}`));
  if (errors.length) console.log(`page errors: ${errors.join(' | ')}`);
  console.log(`=== STAGE 36E (Çalışma haftan): ${passed}/${results.length} passed ===`);
  process.exit(passed === results.length && errors.length === 0 ? 0 : 1);
})();
