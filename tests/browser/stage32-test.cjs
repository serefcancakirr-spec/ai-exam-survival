// Browser tests for Stage 32: "Ünite karnem" – grade 8 unit report in Quiz Center (quiz answers + LGS practice exams, read only).
// Clock fixed at 5 Nov 2026, Istanbul. Usage: node stage32-test.cjs <baseUrl>
const { chromium } = require('playwright');
const { openQuizTab } = require('./quiz-tab.cjs');

const BASE = (process.argv[2] || 'http://127.0.0.1:4180').replace(/\/$/, '');
const LANG_KEY = 'ai-exam-survival:language:v1';
const QUIZ_KEY = 'ai-exam-survival:quiz-center:v1';
const EXAM_KEY = 'ai-exam-survival:exam-mode:v1';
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
const MATH_UNITS = 12;

async function open(browser, { lang = 'tr', viewport = { width: 800, height: 1280 }, seed = {} } = {}) {
  const context = await browser.newContext({ viewport, timezoneId: 'Europe/Istanbul', locale: 'tr-TR', reducedMotion: 'reduce' });
  await context.clock.install({ time: new Date('2026-11-05T10:00:00+03:00') });
  await context.addInitScript((entries) => {
    if (!sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', '1');
      for (const [k, v] of entries) localStorage.setItem(k, v);
    }
  }, [[LANG_KEY, lang], ...Object.entries(seed)]);
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  await page.goto(BASE + '/quiz-center');
  await page.waitForSelector('#root *');
  await page.waitForTimeout(300);
  return { context, page };
}
const pick = async (page, grade, subject) => {
  await openQuizTab(page, 'test');
  await page.selectOption('#quiz-grade', grade);
  await openQuizTab(page, 'test');
  await page.selectOption('#quiz-subject', subject);
};
const snapshot = (page) => page.evaluate(() => JSON.stringify(Object.keys(localStorage).sort().map((k) => [k, localStorage.getItem(k)])));
const rows = (page) => page.locator('[data-testid^="unit-report-row-"]');
const totals = async (page) => {
  let total = 0;
  let correct = 0;
  for (const text of await page.locator('[data-testid^="unit-report-counts-"]').allInnerTexts()) {
    const m = text.match(/(\d+) sorudan (\d+) doğru/);
    if (m) { total += Number(m[1]); correct += Number(m[2]); }
  }
  return { total, correct };
};

// A blank LGS Sayısal mini exam: the 20 Matematik questions of set 1, nothing marked.
const MATH_IDS = Array.from({ length: 20 }, (_, i) => `lgs-1-matematik-${i + 1}`);
const blankExam = JSON.stringify({
  version: 1,
  current: null,
  results: [{
    id: 'exam-test-1', kind: 'lgs-say-mini', questionIds: MATH_IDS, answers: {},
    startedAt: '2026-11-03T10:00:00.000Z', finishedAt: '2026-11-03T10:40:00.000Z', timedOut: true,
    sections: [{ section: 'lgsmatematik', total: 20, correct: 0, wrong: 0, blank: 20, net: 0 }], totalNet: 0,
  }],
});

(async () => {
  const browser = await chromium.launch();

  await check('[tr] grade 8 Matematik with no data: the card shows the 12 units, all "Henüz çözülmedi", and the empty note; viewing writes nothing', async () => {
    const { context, page } = await open(browser);
    const before = await snapshot(page);
    await pick(page, '8', 'Mathematics');
    await openQuizTab(page, 'karne');
    await tid(page, 'unit-report').waitFor();
    await openQuizTab(page, 'karne');
    assert((await tid(page, 'unit-report-title').innerText()).includes('Ünite karnem'), 'title');
    await openQuizTab(page, 'karne');
    assert(await tid(page, 'unit-report-empty').isVisible(), 'empty note missing');
    assert((await rows(page).count()) === MATH_UNITS, `rows: ${await rows(page).count()}`);
    for (let i = 1; i <= MATH_UNITS; i += 1) {
      await openQuizTab(page, 'karne');
      assert((await tid(page, `unit-report-row-${i}`).getAttribute('data-status')) === 'none', `row ${i} status`);
      await openQuizTab(page, 'karne');
      assert((await tid(page, `unit-report-counts-${i}`).innerText()).includes('Henüz çözülmedi'), `row ${i} text`);
    }
    await openQuizTab(page, 'karne');
    const first = await tid(page, 'unit-report-row-1').innerText();
    assert(first.includes('Çarpanlar ve Katlar'), first);
    assert((await snapshot(page)) === before, 'localStorage changed');
    await context.close();
  });

  await check('[tr] a finished 10-question unit quiz fills its row (score from the saved attempt); all right → Güçlü', async () => {
    const { context, page } = await open(browser);
    await pick(page, '8', 'Mathematics');
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-topic', 'Üslü İfadeler');
    await openQuizTab(page, 'test');
    await tid(page, 'radio-quiz-count-10').check();
    await openQuizTab(page, 'test');
    await tid(page, 'button-start-quiz').click();
    await openQuizTab(page, 'karne');
    assert((await tid(page, 'unit-report').count()) === 0, 'card shown during the quiz');
    for (let i = 0; i < 10; i += 1) {
      await page.locator('[data-testid^="button-quiz-answer-"]').first().click();
      if (i < 9) await tid(page, 'button-quiz-next').click();
    }
    await tid(page, 'button-submit-quiz').click();
    await page.waitForTimeout(300);
    const saved = JSON.parse(await page.evaluate((k) => localStorage.getItem(k), QUIZ_KEY));
    const score = saved[0].score;
    await page.reload();
    await page.waitForSelector('#root *');
    await pick(page, '8', 'Mathematics');
    await openQuizTab(page, 'karne');
    await tid(page, 'unit-report').waitFor();
    const index = (await rows(page).allInnerTexts()).findIndex((t) => t.includes('Üslü İfadeler')) + 1;
    assert(index > 0, 'Üslü row missing');
    await openQuizTab(page, 'karne');
    const counts = await tid(page, `unit-report-counts-${index}`).innerText();
    assert(counts.includes(`10 sorudan ${score} doğru`), `${counts} (score ${score})`);
    await openQuizTab(page, 'karne');
    assert((await tid(page, 'unit-report-empty').count()) === 0, 'empty note still shown');
    // Make every answer right, as if the student had answered them all correctly.
    await page.evaluate((k) => {
      const list = JSON.parse(localStorage.getItem(k));
      list[0].review = list[0].review.map((r) => ({ ...r, selectedOptionId: r.question.correctOptionId }));
      list[0].score = 10;
      list[0].percentage = 100;
      localStorage.setItem(k, JSON.stringify(list));
    }, QUIZ_KEY);
    await page.reload();
    await page.waitForSelector('#root *');
    await pick(page, '8', 'Mathematics');
    await openQuizTab(page, 'karne');
    await tid(page, 'unit-report').waitFor();
    await openQuizTab(page, 'karne');
    assert((await tid(page, `unit-report-row-${index}`).getAttribute('data-status')) === 'strong', 'not strong');
    await openQuizTab(page, 'karne');
    assert((await tid(page, `unit-report-status-${index}`).innerText()).includes('Güçlü'), 'chip');
    await openQuizTab(page, 'karne');
    assert((await tid(page, `unit-report-counts-${index}`).innerText()).includes('10 sorudan 10 doğru · %100'), 'counts 10/10');
    await context.close();
  });

  await check('[tr] a blank LGS practice exam counts: 20 Matematik questions answered, 0 right', async () => {
    const { context, page } = await open(browser, { seed: { [EXAM_KEY]: blankExam } });
    await pick(page, '8', 'Mathematics');
    await openQuizTab(page, 'karne');
    await tid(page, 'unit-report').waitFor();
    const sum = await totals(page);
    assert(sum.total === 20 && sum.correct === 0, JSON.stringify(sum));
    const statuses = await rows(page).evaluateAll((els) => els.map((e) => e.getAttribute('data-status')));
    assert(statuses.some((s) => s === 'needs-work' || s === 'not-enough'), statuses.join(','));
    assert(!statuses.includes('strong'), statuses.join(','));
    await context.close();
  });

  await check('[tr] "Bu üniteyi çalış" selects the unit in the topic list (English also selects level A2); nothing is written', async () => {
    const { context, page } = await open(browser);
    const before = await snapshot(page);
    await pick(page, '8', 'Science');
    await openQuizTab(page, 'karne');
    await tid(page, 'unit-report').waitFor();
    await openQuizTab(page, 'karne');
    const name = (await tid(page, 'unit-report-row-3').innerText()).split('\n')[0];
    await openQuizTab(page, 'karne');
    await tid(page, 'button-unit-report-study-3').click();
    await page.waitForTimeout(200);
    await openQuizTab(page, 'test');
    const chosen = await page.locator('#quiz-topic').inputValue();
    assert(chosen && name.includes(chosen), `${chosen} vs ${name}`);
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-subject', 'English');
    await openQuizTab(page, 'test');
    await tid(page, 'button-quiz-level-b1').click();
    await openQuizTab(page, 'karne');
    await tid(page, 'unit-report').waitFor();
    assert((await rows(page).count()) === 10, 'English rows');
    await openQuizTab(page, 'karne');
    await tid(page, 'button-unit-report-study-4').click();
    await page.waitForTimeout(200);
    await openQuizTab(page, 'test');
    assert((await tid(page, 'button-quiz-level-a2').getAttribute('aria-pressed')) === 'true', 'A2 not chosen');
    await openQuizTab(page, 'test');
    assert((await page.locator('#quiz-topic').inputValue()) === 'A2 · LGS · On the Phone', await page.locator('#quiz-topic').inputValue());
    assert((await snapshot(page)) === before, 'localStorage changed');
    await context.close();
  });

  await check('[tr] only grade 8 has the card (grade 9 Matematik and grade 12 have none)', async () => {
    const { context, page } = await open(browser);
    await pick(page, '9', 'Mathematics');
    await page.waitForTimeout(200);
    await openQuizTab(page, 'karne');
    assert((await tid(page, 'unit-report').count()) === 0, 'grade 9');
    await pick(page, '12', 'Mathematics');
    await page.waitForTimeout(200);
    await openQuizTab(page, 'karne');
    assert((await tid(page, 'unit-report').count()) === 0, 'grade 12');
    await pick(page, '8', 'Turkish');
    await openQuizTab(page, 'karne');
    await tid(page, 'unit-report').waitFor();
    assert((await rows(page).count()) === 11, 'Türkçe rows');
    await context.close();
  });

  await check('[en] English mode: English title, status and rule texts', async () => {
    const { context, page } = await open(browser, { lang: 'en', seed: { [EXAM_KEY]: blankExam } });
    await pick(page, '8', 'Mathematics');
    await openQuizTab(page, 'karne');
    await tid(page, 'unit-report').waitFor();
    await openQuizTab(page, 'karne');
    const text = await tid(page, 'unit-report').innerText();
    assert(text.includes('My unit report') && text.includes('Study this unit'), text.slice(0, 300));
    assert(/\d+ of \d+ correct/.test(text), 'counts');
    assert(text.includes('Strong: 80% or more'), 'rule');
    await context.close();
  });

  await check('[tr] phone: the card fits the screen (no sideways scrolling)', async () => {
    const { context, page } = await open(browser, { viewport: { width: 390, height: 844 }, seed: { [EXAM_KEY]: blankExam } });
    await pick(page, '8', 'Mathematics');
    await openQuizTab(page, 'karne');
    await tid(page, 'unit-report').waitFor();
    const wide = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert(!wide, 'scrolls sideways');
    await context.close();
  });

  const contrastProblems = (page) => page.evaluate(() => {
    const parse = (c) => { const m = c.match(/[\d.]+/g); return m ? m.map(Number) : [0, 0, 0, 0]; };
    const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
    const bgOf = (el) => { for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c.length < 4 || c[3] > 0.5) return c; } return [255, 255, 255]; };
    const bad = [];
    for (const el of document.querySelectorAll('[data-testid="unit-report"] *')) {
      const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      if (!own || !el.getClientRects().length) continue;
      const st = getComputedStyle(el);
      const a = lum(parse(st.color)); const b = lum(bgOf(el));
      const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      const large = parseFloat(st.fontSize) >= 24 || (parseFloat(st.fontSize) >= 18.66 && Number(st.fontWeight) >= 700);
      if (ratio < (large ? 3 : 4.5)) bad.push(`${el.textContent.trim().slice(0, 30)} ${ratio.toFixed(2)}`);
    }
    return bad;
  });

  for (const theme of ['light', 'dark']) {
    await check(`[tr] ${theme}: every text on the card meets WCAG AA (rows with exam data)`, async () => {
      const { context, page } = await open(browser, { seed: { 'ai-exam-survival:theme:v1': theme, [EXAM_KEY]: blankExam } });
      await pick(page, '8', 'Mathematics');
      await openQuizTab(page, 'karne');
      await tid(page, 'unit-report').waitFor();
      const dark = await page.evaluate(() => document.documentElement.classList.contains('theme-dark'));
      assert(dark === (theme === 'dark'), `theme-dark class: ${dark}`);
      const bad = await contrastProblems(page);
      assert(bad.length === 0, bad.join('; '));
      await context.close();
    });
  }

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  if (errors.length) console.log(`page errors:\n  ${errors.join('\n  ')}`);
  console.log(`\nstage32-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length || errors.length ? 1 : 0);
})();
