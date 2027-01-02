// Browser tests for Stage 46A: grade 9 "1. dönem 2. yazılı çalışma kâğıdı" in Yazılıya hazırlık (two original papers per subject
// in the MEB booklet layout, timed solving, printing with the key, Test provası of the same outcomes, MEB booklet link).
// Clock fixed at 5 Nov 2026, Istanbul. Usage: node stage46a-test.cjs <baseUrl>
const { chromium } = require('playwright');
const { openQuizTab } = require('./quiz-tab.cjs');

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

async function open(browser, { lang = 'tr', viewport = { width: 800, height: 1280 } } = {}) {
  const context = await browser.newContext({ viewport, timezoneId: 'Europe/Istanbul', locale: 'tr-TR', reducedMotion: 'reduce' });
  await context.clock.install({ time: new Date('2026-11-05T10:00:00+03:00') });
  await context.addInitScript((entries) => {
    if (!sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', '1');
      for (const [k, v] of entries) localStorage.setItem(k, v);
    }
  }, [[LANG_KEY, lang]]);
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
  await page.waitForTimeout(100);
};
const snapshot = (page) => page.evaluate(() => JSON.stringify(Object.keys(localStorage).sort().map((k) => [k, localStorage.getItem(k)])));

(async () => {
  const browser = await chromium.launch();

  await check('[tr] grade 9 Tarih: the box shows the exam topics, two papers (6 questions · 40 minutes · 100 points) and the MEB link; other grades and Din none; viewing writes nothing', async () => {
    const { context, page } = await open(browser);
    const before = await snapshot(page);
    await pick(page, '9', 'History');
    const box = tid(page, 'exam-prep-term');
    await box.waitFor();
    const text = await box.innerText();
    assert(text.includes('1. dönem 2. yazılı çalışma kâğıdı'), 'title');
    assert(text.includes('MEB’in soruları değildir'), 'not MEB questions');
    assert(!/onayl/i.test(text), 'never "onaylı"');
    const topics = await page.locator('[data-testid="exam-prep-term-topic"]').allInnerTexts();
    assert(topics.length === 4 && topics[0].includes('TAR.9.1.3') && topics[3].includes('TAR.9.2.2'), 'topics ' + topics.join(' / '));
    for (const n of [1, 2]) assert((await tid(page, `exam-prep-term-paper-${n}`).innerText()).includes('6 açık uçlu soru · 40 dakika · 100 puan'), `paper ${n}`);
    const link = tid(page, 'link-term-meb');
    assert((await link.getAttribute('href')) === 'https://ogmmateryal.eba.gov.tr/yaziliya-hazirlaniyorum', 'MEB link');
    assert((await link.getAttribute('target')) === '_blank', 'new tab');
    assert((await tid(page, 'button-term-test').innerText()).includes('test provası'), 'test button');
    for (const [grade, subject] of [['10', 'History'], ['11', 'History'], ['8', 'Mathematics'], ['9', 'Religion']]) {
      await pick(page, grade, subject);
      await tid(page, 'exam-prep').waitFor();
      assert((await tid(page, 'exam-prep-term').count()) === 0, `no box for ${grade} ${subject}`);
    }
    await pick(page, '9', 'Physics');
    assert((await page.locator('[data-testid="exam-prep-term-topic"]').count()) === 6, 'Fizik 6 outcomes');
    assert(before === (await snapshot(page)), 'nothing written');
    await context.close();
  });

  await check('[tr] solve paper 1 (Matematik): timed round "Çalışma kâğıdı 1", outcome under each question, own score 100 / 100; nothing saved', async () => {
    const { context, page } = await open(browser);
    await pick(page, '9', 'Mathematics');
    const before = await snapshot(page);
    await tid(page, 'button-term-solve-1').click();
    await tid(page, 'exam-prep-round').waitFor();
    assert((await tid(page, 'exam-prep-progress').innerText()).includes('Çalışma kâğıdı 1 · 40 dakika · Soru 1 / 8'), await tid(page, 'exam-prep-progress').innerText());
    assert((await tid(page, 'exam-prep-timer').innerText()).includes('40:00'), 'timer');
    assert((await tid(page, 'exam-prep-outcome').innerText()).includes('MAT.9.1.3'), 'outcome');
    assert((await page.locator('[data-testid="quiz-tabs"]').count()) === 0 || !(await tid(page, 'quiz-tabs').isVisible()), 'tabs hidden');
    for (let i = 0; i < 8; i += 1) {
      if (i === 2) assert((await tid(page, 'exam-prep-prompt').innerText()).includes('mum') || (await tid(page, 'exam-prep-context').innerText()).includes('mum'), 'Q3 = candle sample');
      await tid(page, 'button-prep-show').click();
      const items = page.locator('[data-testid^="prep-rubric-"] input');
      for (let k = 0; k < (await items.count()); k += 1) await items.nth(k).check();
      await tid(page, 'button-prep-next').click();
    }
    assert((await tid(page, 'exam-prep-score').innerText()).includes('100'), await tid(page, 'exam-prep-score').innerText());
    assert(before === (await snapshot(page)), 'nothing saved');
    await tid(page, 'button-prep-back').click();
    await tid(page, 'exam-prep-term').waitFor();
    await context.close();
  });

  await check('[tr] print paper 2 with the key: only that paper (100 points, term line, answer key); the theme print still prints the open questions', async () => {
    const { context, page } = await open(browser);
    await pick(page, '9', 'Chemistry');
    await page.evaluate(() => { window.__printed = 0; window.print = () => { window.__printed += 1; }; });
    await tid(page, 'term-print-key').check();
    await tid(page, 'button-term-print-2').click();
    assert((await page.evaluate(() => window.__printed)) === 1, 'print called');
    const sheet = tid(page, 'exam-prep-sheet');
    const text = await sheet.textContent();
    assert(text.includes('9. sınıf Kimya'), 'sheet title');
    assert((await tid(page, 'exam-prep-sheet-term').textContent()).includes('çalışma kâğıdı 2 · Süre 40 dakika · 100 puan'), 'term line');
    assert((await page.locator('[data-testid="exam-prep-sheet-question"]').count()) === 9, 'nine questions');
    assert((await tid(page, 'exam-prep-sheet-total').textContent()).includes('100 puan'), 'total');
    assert((await tid(page, 'exam-prep-sheet-key').count()) === 1, 'key');
    assert(text.includes('Öğrenme çıktısı: KİM.9.1.5'), 'outcome on sheet');
    await tid(page, 'button-prep-unit-1').click();
    await tid(page, 'button-prep-print').click();
    assert((await tid(page, 'exam-prep-sheet-term').count()) === 0, 'no term line on the theme sheet');
    assert((await page.locator('[data-testid="exam-prep-sheet-question"]').count()) < 9, 'open questions of the theme');
    await context.close();
  });

  await check('[tr] Test provası of the exam topics: starts a quiz of grade 9 prep questions and is saved like any quiz', async () => {
    const { context, page } = await open(browser);
    await pick(page, '9', 'Geography');
    const label = await tid(page, 'button-term-test').innerText();
    const count = Number(label.match(/\((\d+) soru\)/)[1]);
    assert(count >= 5 && count <= 20, label);
    await tid(page, 'button-term-test').click();
    await page.waitForTimeout(200);
    for (let i = 0; i < count; i += 1) {
      await page.locator('[data-testid^="button-quiz-answer-"]').first().click();
      if (i < count - 1) await tid(page, 'button-quiz-next').click();
    }
    await tid(page, 'button-submit-quiz').click();
    await page.waitForTimeout(300);
    const saved = JSON.parse(await page.evaluate((k) => localStorage.getItem(k), QUIZ_KEY));
    assert(saved.length === 1 && saved[0].grade === '9' && saved[0].review.length === count, 'saved');
    assert(saved[0].review.every((r) => r.question.id.startsWith('9-geography-prep-')), 'prep questions');
    await context.close();
  });

  await check('[en] English texts; the paper questions stay Turkish', async () => {
    const { context, page } = await open(browser, { lang: 'en' });
    await pick(page, '9', 'Biology');
    const text = await tid(page, 'exam-prep-term').innerText();
    assert(text.includes('Term 1, 2nd written exam worksheet') && text.includes('Topics of this exam') && text.includes('Go to the MEB booklets'), 'EN box');
    assert((await tid(page, 'exam-prep-term-paper-1').innerText()).includes('7 open-ended questions · 40 minutes · 100 points'), 'EN paper');
    await tid(page, 'button-term-solve-2').click();
    assert((await tid(page, 'exam-prep-progress').innerText()).includes('Worksheet 2 · 40 minutes'), 'EN round');
    assert((await tid(page, 'exam-prep-context').innerText()).includes('mikroskop'), 'Turkish question');
    await context.close();
  });

  await check('[tr] phone: the box and the round fit the screen (no sideways scrolling)', async () => {
    const { context, page } = await open(browser, { viewport: { width: 390, height: 844 } });
    await pick(page, '9', 'English');
    await tid(page, 'exam-prep-term').waitFor();
    let wide = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert(!wide, 'box too wide');
    await tid(page, 'button-term-solve-1').click();
    await tid(page, 'exam-prep-round').waitFor();
    wide = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert(!wide, 'round too wide');
    await context.close();
  });

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  if (errors.length) console.log(`page errors:\n  ${errors.join('\n  ')}`);
  console.log(`\nstage46a-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length || errors.length ? 1 : 0);
})();
