// Browser tests for Stage 33A: "Yazılıya hazırlık" – grade 8 written exam prep in Quiz Center (units, test, open-ended round, print).
// Clock fixed at 5 Nov 2026, Istanbul. Usage: node stage33a-test.cjs <baseUrl>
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
  await openQuizTab(page, 'yazili');
};
const snapshot = (page) => page.evaluate(() => JSON.stringify(Object.keys(localStorage).sort().map((k) => [k, localStorage.getItem(k)])));


(async () => {
  const browser = await chromium.launch();

  await check('[tr] grade 8: the card is shown for grade 8 subjects (Türkçe 11 unit chips), not for grade 12 or 11 English; viewing writes nothing', async () => {
    const { context, page } = await open(browser);
    const before = await snapshot(page);
    await pick(page, '8', 'Turkish');
    await openQuizTab(page, 'yazili');
    await tid(page, 'exam-prep').waitFor();
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-title').innerText()).includes('Yazılıya hazırlık · Türkçe'), 'title');
    await openQuizTab(page, 'yazili');
    assert((await page.locator('[data-testid^="button-prep-unit-"]').count()) === 11, 'Türkçe chips');
    await openQuizTab(page, 'yazili');
    assert(await tid(page, 'exam-prep-pick').isVisible(), 'pick note');
    // Stage 33B added grades 9, 10 and 11 (Maarif themes, see stage33b1/b2/b3-test); grade 11 has no English.
    await pick(page, '11', 'English');
    await page.waitForTimeout(200);
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep').count()) === 0, 'grade 11 English');
    await pick(page, '12', 'Mathematics');
    await page.waitForTimeout(200);
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep').count()) === 0, 'grade 12');
    assert((await snapshot(page)) === before, 'localStorage changed');
    await context.close();
  });

  await check('[tr] choosing units: one unit → 10-question test and 3 open-ended questions; "Hepsini seç" → 20 and 36 (Matematik)', async () => {
    const { context, page } = await open(browser);
    await pick(page, '8', 'Mathematics');
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-unit-2').click();
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'button-prep-unit-2').getAttribute('aria-pressed')) === 'true', 'pressed');
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep').innerText()).includes('10 soruluk'), 'test count');
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-open-count').innerText()).startsWith('3 açık uçlu'), 'open count');
    await tid(page, 'button-prep-all').click();
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep').innerText()).includes('20 soruluk'), 'test count all');
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-open-count').innerText()).startsWith('36 açık uçlu'), 'open count all');
    await tid(page, 'button-prep-clear').click();
    await openQuizTab(page, 'yazili');
    assert(await tid(page, 'exam-prep-pick').isVisible(), 'cleared');
    await context.close();
  });

  await check('[tr] test provası: two units → a 20-question quiz from those units, saved like any quiz', async () => {
    const { context, page } = await open(browser);
    await pick(page, '8', 'Science');
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-unit-3').click();
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-unit-5').click();
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-test').click();
    await tid(page, 'button-submit-quiz').waitFor({ state: 'attached' }).catch(() => {});
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep').count()) === 0, 'card shown during the quiz');
    for (let i = 0; i < 20; i += 1) {
      await page.locator('[data-testid^="button-quiz-answer-"]').first().click();
      if (i < 19) await tid(page, 'button-quiz-next').click();
    }
    await tid(page, 'button-submit-quiz').click();
    await page.waitForTimeout(300);
    const saved = JSON.parse(await page.evaluate((k) => localStorage.getItem(k), QUIZ_KEY));
    assert(saved.length === 1 && saved[0].review.length === 20, 'saved attempt');
    const topics = new Set(saved[0].review.map((r) => r.question.topic));
    assert(topics.size === 2 && topics.has('Basınç') && topics.has('Basit Makineler'), [...topics].join(','));
    assert(saved[0].grade === '8' && saved[0].subject === 'Science', 'grade/subject');
    // Stage 41A: the Test provası has its own questions, never the Quiz Center ones
    assert(saved[0].review.every((r) => /^8-science-prep-\d+$/.test(r.question.id)), 'own prep questions');
    await context.close();
  });

  await check('[tr] open-ended round: write, show the model answer, tick the key, score adds up; nothing is written', async () => {
    const { context, page } = await open(browser);
    const before = await snapshot(page);
    await pick(page, '8', 'Religion');
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-unit-1').click();
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-open').click();
    await openQuizTab(page, 'yazili');
    await tid(page, 'exam-prep-round').waitFor();
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-progress').innerText()) === 'Soru 1 / 3', 'progress');
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-prompt').innerText()).includes('(15 puan)'), 'points');
    await openQuizTab(page, 'test');
    assert((await page.locator('#quiz-grade').count()) === 0, 'quiz card visible');
    await openQuizTab(page, 'karne');
    assert((await tid(page, 'unit-report').count()) === 0, 'unit report visible');
    await openQuizTab(page, 'yazili');
    await tid(page, 'exam-prep-answer').fill('Fiziksel, biyolojik, toplumsal.');
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-model').count()) === 0, 'model shown early');
    await tid(page, 'button-prep-show').click();
    await openQuizTab(page, 'yazili');
    await tid(page, 'exam-prep-model').waitFor();
    await tid(page, 'prep-rubric-1').click();
    await tid(page, 'prep-rubric-2').click();
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-question-score').innerText()) === '6 / 15 puan', await tid(page, 'exam-prep-question-score').innerText());
    await tid(page, 'button-prep-next').click();
    await tid(page, 'button-prep-show').click();
    await tid(page, 'prep-rubric-1').click();
    await tid(page, 'button-prep-next').click();
    await tid(page, 'button-prep-show').click();
    await tid(page, 'button-prep-next').click();
    await openQuizTab(page, 'yazili');
    await tid(page, 'exam-prep-summary').waitFor();
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-score').innerText()) === 'Kendi puanın: 9 / 35', await tid(page, 'exam-prep-score').innerText());
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-score-3').innerText()) === '0 / 10 puan', 'third');
    await tid(page, 'button-prep-back').click();
    await openQuizTab(page, 'yazili');
    await tid(page, 'exam-prep').waitFor();
    assert((await snapshot(page)) === before, 'localStorage changed');
    await context.close();
  });

  await check('[tr] print: the sheet has the name line, chosen units, every question with points; the answer key only when ticked', async () => {
    const { context, page } = await open(browser);
    await page.evaluate(() => { window.__printed = 0; window.print = () => { window.__printed += 1; }; });
    await pick(page, '8', 'Science');
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-unit-3').click();
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-unit-5').click();
    await openQuizTab(page, 'yazili');
    const sheet = tid(page, 'exam-prep-sheet');
    assert(!(await sheet.isVisible()), 'sheet visible on screen');
    await openQuizTab(page, 'yazili');
    assert((await page.locator('[data-testid="exam-prep-sheet-question"]').count()) === 6, 'questions');
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-sheet-total').textContent()) === '6 soru · Toplam 60 puan', await tid(page, 'exam-prep-sheet-total').textContent());
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-sheet-key').count()) === 0, 'key without tick');
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-print').click();
    assert((await page.evaluate(() => window.__printed)) === 1, 'print not called');
    await tid(page, 'prep-print-key').check();
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-sheet-key').count()) === 1, 'key missing');
    await page.emulateMedia({ media: 'print' });
    await page.evaluate(() => document.documentElement.classList.add('prep-printing'));
    assert(await sheet.isVisible(), 'sheet hidden in print');
    assert(!(await page.locator('#root').isVisible()), 'app visible in print');
    const text = await sheet.innerText();
    assert(text.includes('8. sınıf Fen Bilimleri · Yazılı provası') && text.includes('Adı Soyadı:') && text.includes('Üniteler: Basınç, Basit Makineler'), text.slice(0, 200));
    assert(text.includes('Cevap anahtarı ve puanlama') && text.includes('Pascal'), 'key text');
    const pdf = await page.pdf({ format: 'A4' });
    assert(pdf.length > 10000, 'pdf');
    await context.close();
  });

  await check('[en] English mode: English texts on the card; English questions stay in English', async () => {
    const { context, page } = await open(browser, { lang: 'en' });
    await pick(page, '8', 'English');
    await openQuizTab(page, 'yazili');
    await tid(page, 'exam-prep').waitFor();
    await openQuizTab(page, 'yazili');
    const text = await tid(page, 'exam-prep').innerText();
    assert(text.includes('Units in my written exam') || text.includes('written exam'), text.slice(0, 200));
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-unit-1').click();
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-open').click();
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-prompt').innerText()).includes('Refuse politely'), 'prompt');
    await context.close();
  });

  await check('[tr] phone: the card and the open round fit the screen (no sideways scrolling)', async () => {
    const { context, page } = await open(browser, { viewport: { width: 390, height: 844 } });
    await pick(page, '8', 'Revolution History');
    await tid(page, 'button-prep-all').click();
    let wide = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert(!wide, 'card scrolls sideways');
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-open').click();
    await tid(page, 'button-prep-show').click();
    wide = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert(!wide, 'round scrolls sideways');
    await context.close();
  });

  const contrastProblems = (page) => page.evaluate(() => {
    const parse = (c) => { const m = c.match(/[\d.]+/g); return m ? m.map(Number) : [0, 0, 0, 0]; };
    const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
    const bgOf = (el) => { for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c.length < 4 || c[3] > 0.5) return c; } return [255, 255, 255]; };
    const bad = [];
    for (const el of document.querySelectorAll('[data-testid="exam-prep"] *, [data-testid="exam-prep-round"] *')) {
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
    await check(`[tr] ${theme}: every text on the card and in the open round meets WCAG AA`, async () => {
      const { context, page } = await open(browser, { seed: { 'ai-exam-survival:theme:v1': theme } });
      await pick(page, '8', 'Mathematics');
      await openQuizTab(page, 'yazili');
      await tid(page, 'button-prep-unit-1').click();
      const dark = await page.evaluate(() => document.documentElement.classList.contains('theme-dark'));
      assert(dark === (theme === 'dark'), `theme-dark class: ${dark}`);
      let bad = await contrastProblems(page);
      assert(bad.length === 0, 'card: ' + bad.join('; '));
      await openQuizTab(page, 'yazili');
      await tid(page, 'button-prep-open').click();
      await tid(page, 'button-prep-show').click();
      await tid(page, 'prep-rubric-1').click();
      bad = await contrastProblems(page);
      assert(bad.length === 0, 'round: ' + bad.join('; '));
      await context.close();
    });
  }

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  if (errors.length) console.log(`page errors:\n  ${errors.join('\n  ')}`);
  console.log(`\nstage33a-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length || errors.length ? 1 : 0);
})();
