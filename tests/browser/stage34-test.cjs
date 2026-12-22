// Browser tests for Stage 34: "Yazılı takvimini fotoğraftan ekle" on the Exam Calendar (photo read on the device with Tesseract,
// check screen, class picker, add to the calendar, optional Study Planner plan). The test photos are in tests/data/stage34
// (made for the tests; no real school). Date fixed at 5 Nov 2026, Istanbul (timers keep running so the reader can work).
// Usage: node stage34-test.cjs <baseUrl>
const path = require('path');
const { chromium } = require('playwright');

const BASE = (process.argv[2] || 'http://127.0.0.1:4180').replace(/\/$/, '');
const ORIGIN = new URL(BASE).origin;
const PHOTOS = path.join(__dirname, '../data/stage34');
const LANG_KEY = 'ai-exam-survival:language:v1';
const CAL_KEY = 'ai-exam-survival:exam-calendar:v1';
const PLAN_KEY = 'ai-exam-survival:study-planner:v1';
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

async function open(browser, { lang = 'tr', viewport = { width: 800, height: 1280 }, seed = {}, path: where = '/exam-calendar', device } = {}) {
  const context = await browser.newContext(device || { viewport, timezoneId: 'Europe/Istanbul', locale: 'tr-TR', reducedMotion: 'reduce' });
  await context.clock.setFixedTime(new Date('2026-11-05T10:00:00+03:00'));
  await context.addInitScript((entries) => {
    if (!sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', '1');
      for (const [k, v] of entries) localStorage.setItem(k, v);
    }
  }, [[LANG_KEY, lang], ...Object.entries(seed)]);
  const page = await context.newPage();
  const outside = [];
  const seen = [];
  context.on('request', (r) => {
    seen.push(r.url());
    const u = r.url();
    if (!u.startsWith(ORIGIN) && !u.startsWith('blob:') && !u.startsWith('data:') && !/fonts\.(googleapis|gstatic)\.com/.test(u)) outside.push(u);
  });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  await page.goto(BASE + where);
  await page.waitForSelector('#root *');
  await page.waitForTimeout(300);
  return { context, page, outside, seen };
}
const snapshot = (page) => page.evaluate(() => JSON.stringify(Object.keys(localStorage).sort().map((k) => [k, localStorage.getItem(k)])));
const read = (page, key) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) || 'null'), key);
const rows = (page) =>
  page.$$eval('[data-testid^="scan-row-"]', (els) => els.map((e) => [...e.querySelectorAll('input,select')].map((i) => i.value).join(' | ')));
async function readPhoto(page, file) {
  await tid(page, 'input-scan-photo').setInputFiles(path.join(PHOTOS, file));
  await page.waitForSelector('[data-testid="exam-scan"][data-step="check"]', { timeout: 90000 });
}
const PLAN = JSON.stringify({
  version: 1, grade: '9', dailyMinutes: 90,
  subjects: [{ id: 's1', name: 'Biology', examDate: '2026-11-20', topics: 'Hücre', difficulty: 'hard' }],
  tasks: [], weekStart: null, generatedAt: null, inputSnapshot: null,
});

(async () => {
  const browser = await chromium.launch();

  await check('[tr] the photo box is on the Exam Calendar; opening the page writes nothing; the Study Planner link opens the box', async () => {
    const { context, page } = await open(browser, { path: '/study-planner' });
    assert(await tid(page, 'planner-scan-link').isVisible(), 'planner link box');
    await tid(page, 'link-planner-scan').click();
    await page.waitForURL(/exam-calendar#scan$/);
    await tid(page, 'exam-scan').waitFor();
    await page.waitForTimeout(300);
    const before = await snapshot(page);
    assert((await tid(page, 'exam-scan-title').innerText()) === 'Yazılı takvimini fotoğraftan ekle', 'title');
    assert(await tid(page, 'button-scan-photo').isVisible(), 'photo button');
    assert((await tid(page, 'input-scan-photo').getAttribute('accept')) === 'image/*', 'images only (camera or gallery)');
    assert((await tid(page, 'exam-scan').innerText()).includes('yalnızca bu cihazda okunur'), 'privacy sentence');
    const box = await tid(page, 'exam-scan').boundingBox();
    assert(box && box.y < 1280 && box.y + 40 > 0, `box scrolled into view (y ${box && box.y})`);
    await tid(page, 'button-scan-type').click();
    await tid(page, 'button-scan-cancel').click();
    assert((await snapshot(page)) === before, 'nothing written by the box');
    await context.close();
  });

  await check('[tr] one-class photo is read on the device: 6 rows right, grade 8 found, no outside request, nothing saved before "Takvime ekle"', async () => {
    const { context, page, outside, seen } = await open(browser);
    const before = await snapshot(page);
    await readPhoto(page, 'one-class.jpg');
    const got = await rows(page);
    assert(JSON.stringify(got) === JSON.stringify([
      '2027-01-05 | Turkish | 2. ders',
      '2027-01-06 | Mathematics | 3. ders',
      '2027-01-07 | Science | 2. ders',
      '2027-01-08 | Revolution History | 4. ders',
      '2027-01-11 | English | 10:30',
      '2027-01-12 | Religion | 1. ders',
    ]), 'rows: ' + got.join(' / '));
    assert((await tid(page, 'select-scan-grade').inputValue()) === '8', 'grade');
    assert((await tid(page, 'exam-scan-found').innerText()) === 'Eklenmeye hazır 6 sınav', 'found title');
    assert((await snapshot(page)) === before, 'nothing written yet');
    assert(outside.length === 0, 'outside requests: ' + outside.join(', '));
    const files = seen.filter((n) => n.startsWith(ORIGIN) && n.includes('/ocr/')).map((n) => n.split('/ocr/')[1]);
    assert(files.includes('tur.traineddata.gz') && files.includes('worker.min.js'), 'site’s own reading files: ' + files.join(', '));
    await context.close();
  });

  await check('[tr] add to the calendar (normal exams, same saved shape), then the plan is made with the planner rule', async () => {
    const { context, page } = await open(browser);
    await readPhoto(page, 'one-class.jpg');
    await tid(page, 'button-scan-save').click();
    assert((await tid(page, 'exam-scan-added').innerText()).includes('6 sınav takvimine eklendi'), 'added note');
    const cal = await read(page, CAL_KEY);
    assert(cal.version === 1 && cal.exams.length === 6, 'six exams');
    const tr = cal.exams.find((e) => e.subject === 'Turkish');
    assert(tr.grade === '8' && tr.date === '2027-01-05' && tr.time === '' && tr.notes === '2. ders' && tr.title === 'Türkçe 2. yazılı', JSON.stringify(tr));
    assert(cal.exams.find((e) => e.subject === 'English').time === '10:30', 'time kept');
    assert(Object.keys(tr).sort().join() === 'createdAt,date,grade,id,notes,subject,time,title', 'same exam shape');
    assert((await read(page, PLAN_KEY)) === null, 'no plan before yes');
    assert(!(await tid(page, 'exam-scan-replace').count()), 'no replace warning without a plan');
    await tid(page, 'select-scan-minutes').selectOption('90');
    await tid(page, 'button-scan-plan').click();
    await tid(page, 'exam-scan-planned').waitFor();
    const plan = await read(page, PLAN_KEY);
    assert(plan.version === 1 && plan.grade === '8' && plan.dailyMinutes === 90 && plan.subjects.length === 6, 'plan');
    assert(plan.weekStart === '2026-11-05' && plan.tasks.some((t) => t.kind === 'study') && plan.inputSnapshot, 'tasks made');
    assert(await tid(page, 'list-upcoming').isVisible(), 'exams listed');
    await tid(page, 'link-scan-planner').click();
    await page.waitForURL(/study-planner$/);
    await page.waitForTimeout(300);
    assert((await page.locator('body').innerText()).includes('Türkçe'), 'plan shown in the Study Planner');
    await context.close();
  });

  await check('[tr] tilted photo with 7th and 8th grade columns (3A): choose the class first; 8 gives its 5 exams', async () => {
    const { context, page } = await open(browser);
    await readPhoto(page, 'two-classes-tilted.jpg');
    assert(await tid(page, 'exam-scan-groups').isVisible(), 'class picker');
    assert((await tid(page, 'button-scan-group-1').innerText()) === '7. sınıf' && (await tid(page, 'button-scan-group-2').innerText()) === '8. sınıf', 'classes');
    await tid(page, 'button-scan-save').click();
    assert((await tid(page, 'exam-scan-error').innerText()).includes('sınıfını seç'), 'asks for the class');
    assert((await read(page, CAL_KEY)) === null || (await read(page, CAL_KEY)).exams.length === 0, 'nothing saved');
    await tid(page, 'button-scan-group-2').click();
    const got = await rows(page);
    assert(JSON.stringify(got) === JSON.stringify([
      '2027-01-04 | Turkish | ',
      '2027-01-05 | Science | ',
      '2027-01-06 | Mathematics | ',
      '2027-01-07 | English | ',
      '2027-01-08 | Religion | ',
    ]), 'rows: ' + got.join(' / '));
    assert((await tid(page, 'select-scan-grade').inputValue()) === '8', 'grade from the class');
    await tid(page, 'button-scan-group-1').click();
    assert((await rows(page))[0] === '2027-01-04 | Other | ', '7th grade social studies as "Other"');
    await context.close();
  });

  await check('[tr] a school schedule like the teacher\'s photo ("5.Oca.26", year 26, electives, 8A–8D): 10 exams, year fixed to 2027 with a note', async () => {
    const { context, page } = await open(browser);
    await readPhoto(page, 'school-real-layout.jpg');
    const got = await rows(page);
    assert(got.length === 10, 'ten rows: ' + got.join(' / '));
    assert(got[1] === '2027-01-05 | Turkish | ' && got[9] === '2027-01-15 | Religion | ', 'rows: ' + got.join(' / '));
    assert(got.filter((r) => r.includes('| Other |')).length === 5, 'electives and other lessons as Other');
    assert((await tid(page, 'exam-scan-year-fixed').innerText()).includes('2026') , 'year note');
    assert(!(await tid(page, 'exam-scan-groups').count()), 'no class picker: every row is for all classes');
    await tid(page, 'button-scan-save').click();
    const cal = await read(page, CAL_KEY);
    assert(cal.exams.length === 10, 'ten exams saved: ' + cal.exams.length);
    const titles = cal.exams.map((e) => e.title);
    assert(titles.includes('Teknoloji ve Tasarım 2. yazılı') && titles.includes('Seç. Yabancı Dil 2. yazılı') && titles.includes('İngilizce 2. yazılı'), titles.join(', '));
    await context.close();
  });

  await check('[tr] typed by hand: empty fields are orange, a row can be removed, the same exams are not added twice', async () => {
    const { context, page } = await open(browser, { seed: { [CAL_KEY]: JSON.stringify({ version: 1, exams: [{ id: 'e1', subject: 'Mathematics', grade: '10', title: 'Matematik', date: '2027-01-06', time: '', notes: '', createdAt: '2026-11-01T00:00:00.000Z' }] }) } });
    await tid(page, 'button-scan-type').click();
    await tid(page, 'exam-scan').locator('[data-step="check"]').or(page.locator('[data-step="check"]')).first().waitFor();
    assert((await tid(page, 'scan-date-1').getAttribute('class')).includes('fff8f1'), 'empty date is orange');
    await tid(page, 'button-scan-save').click();
    assert((await tid(page, 'exam-scan-error').innerText()).includes('sınıfını seç'), 'grade first');
    await tid(page, 'select-scan-grade').selectOption('10');
    await tid(page, 'button-scan-save').click();
    assert((await tid(page, 'exam-scan-error').innerText()).includes('En az bir satıra'), 'needs a row');
    await tid(page, 'scan-date-1').fill('2027-01-06');
    await tid(page, 'scan-subject-1').selectOption('Mathematics');
    await tid(page, 'button-scan-add-row').click();
    await tid(page, 'scan-date-2').fill('2027-01-07');
    await tid(page, 'scan-subject-2').selectOption('Physics');
    await tid(page, 'scan-slot-2').fill('9.40');
    await tid(page, 'button-scan-add-row').click();
    await tid(page, 'button-scan-remove-3').click();
    assert((await rows(page)).length === 2, 'row removed');
    assert(!(await tid(page, 'scan-date-1').getAttribute('class')).includes('fff8f1'), 'filled date not orange');
    await tid(page, 'button-scan-save').click();
    const note = await tid(page, 'exam-scan-added').innerText();
    assert(note.includes('1 sınav takvimine eklendi') && note.includes('1 sınav zaten takviminde'), note);
    const cal = await read(page, CAL_KEY);
    assert(cal.exams.length === 2 && cal.exams[1].subject === 'Physics' && cal.exams[1].time === '09:40' && cal.exams[1].title === 'Fizik yazılısı', JSON.stringify(cal.exams[1]));
    await context.close();
  });

  await check('[tr] an existing plan: warning first; "Hayır" keeps it; an unreadable plan is never written over', async () => {
    const { context, page } = await open(browser, { seed: { [PLAN_KEY]: PLAN } });
    await readPhoto(page, 'one-class.jpg');
    await tid(page, 'button-scan-save').click();
    assert((await tid(page, 'exam-scan-replace').innerText()).includes('Yeni plan onun yerine geçer'), 'replace warning');
    assert((await tid(page, 'select-scan-minutes').inputValue()) === '90', 'daily minutes taken from the plan');
    assert((await tid(page, 'button-scan-plan').innerText()) === 'Evet, eski planımın yerine geçsin', 'replace button');
    await tid(page, 'button-scan-no-plan').click();
    assert((await page.evaluate((k) => localStorage.getItem(k), PLAN_KEY)) === PLAN, 'plan unchanged');
    await context.close();

    const second = await open(browser, { seed: { [PLAN_KEY]: '{broken' } });
    await readPhoto(second.page, 'one-class.jpg');
    await tid(second.page, 'button-scan-save').click();
    assert(await tid(second.page, 'exam-scan-planner-unreadable').isVisible(), 'unreadable note');
    assert(!(await tid(second.page, 'button-scan-plan').count()), 'no plan button');
    assert((await second.page.evaluate((k) => localStorage.getItem(k), PLAN_KEY)) === '{broken', 'unreadable plan untouched');
    await second.context.close();
  });

  await check('[en] English texts; phone: no sideways scroll on every step; About names the photo privacy', async () => {
    const { context, page } = await open(browser, { lang: 'en', device: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, timezoneId: 'Europe/Istanbul', locale: 'en-GB' } });
    assert((await tid(page, 'exam-scan-title').innerText()) === 'Add your written exam schedule from a photo', 'en title');
    const wide = () => page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert(!(await wide()), 'idle');
    await readPhoto(page, 'two-classes-tilted.jpg');
    assert((await tid(page, 'button-scan-group-2').innerText()) === 'Grade 8', 'en class');
    await tid(page, 'button-scan-group-2').click();
    assert(!(await wide()), 'check screen');
    await tid(page, 'button-scan-save').click();
    assert((await tid(page, 'exam-scan-added').innerText()).includes('5 exams were added'), 'en added');
    assert(!(await wide()), 'plan step');
    const cal = await read(page, CAL_KEY);
    assert(cal.exams[0].title === 'Turkish 2. written exam', 'title in the language in use: ' + cal.exams[0].title);
    await page.goto(BASE + '/about');
    await page.waitForTimeout(300);
    assert((await page.locator('body').innerText()).includes('the photo is read only on this device'), 'about privacy');
    await context.close();
  });

  const contrastProblems = (page) => page.evaluate(() => {
    const parse = (c) => { const m = c.match(/[\d.]+/g); return m ? m.map(Number) : [0, 0, 0, 0]; };
    const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
    const bgOf = (el) => { for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c.length < 4 || c[3] > 0.5) return c; } return [255, 255, 255]; };
    const bad = [];
    for (const el of document.querySelectorAll('[data-testid="exam-scan"] *, [data-testid="planner-scan-link"] *')) {
      const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      if (!own || !el.getClientRects().length || el.tagName === 'OPTION') continue;
      const st = getComputedStyle(el);
      const a = lum(parse(st.color)); const b = lum(bgOf(el));
      const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      const large = parseFloat(st.fontSize) >= 24 || (parseFloat(st.fontSize) >= 18.66 && Number(st.fontWeight) >= 700);
      if (ratio < (large ? 3 : 4.5)) bad.push(`${el.textContent.trim().slice(0, 30)} ${ratio.toFixed(2)}`);
    }
    return bad;
  });

  for (const theme of ['light', 'dark']) {
    await check(`[tr] ${theme}: every text of the box (idle, check screen, plan step, done) and the planner link meets WCAG AA`, async () => {
      const { context, page } = await open(browser, { seed: { 'ai-exam-survival:theme:v1': theme, [PLAN_KEY]: PLAN } });
      const dark = await page.evaluate(() => document.documentElement.classList.contains('theme-dark'));
      assert(dark === (theme === 'dark'), `theme-dark class: ${dark}`);
      const bad = [];
      bad.push(...(await contrastProblems(page)).map((b) => 'idle: ' + b));
      await tid(page, 'button-scan-type').click();
      await tid(page, 'button-scan-save').click();
      bad.push(...(await contrastProblems(page)).map((b) => 'check: ' + b));
      await tid(page, 'select-scan-grade').selectOption('8');
      await tid(page, 'scan-date-1').fill('2027-01-06');
      await tid(page, 'scan-subject-1').selectOption('Mathematics');
      await tid(page, 'button-scan-save').click();
      bad.push(...(await contrastProblems(page)).map((b) => 'plan: ' + b));
      await tid(page, 'button-scan-plan').click();
      bad.push(...(await contrastProblems(page)).map((b) => 'done: ' + b));
      await page.goto(BASE + '/study-planner');
      await page.waitForTimeout(300);
      bad.push(...(await contrastProblems(page)).map((b) => 'planner: ' + b));
      assert(bad.length === 0, bad.join('; '));
      await context.close();
    });
  }

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  if (errors.length) console.log(`page errors:\n  ${errors.join('\n  ')}`);
  console.log(`\nstage34-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length || errors.length ? 1 : 0);
})();
