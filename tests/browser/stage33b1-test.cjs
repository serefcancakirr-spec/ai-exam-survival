// Browser tests for Stage 33B-1: "Yazılıya hazırlık" for grade 9 (Maarif themes, one open-ended question per learning outcome,
// "Ortak yazılı provası" with 7 questions / 40 minutes / 100 points, print). Clock fixed at 5 Nov 2026, Istanbul.
// Usage: node stage33b1-test.cjs <baseUrl>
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
const paperPoints = async (page) =>
  (await page.locator('[data-testid="exam-prep-paper-item"]').allInnerTexts()).map((x) => Number(x.match(/(\d+) puan/)[1]));

(async () => {
  const browser = await chromium.launch();

  await check('[tr] grade 9: the card shows the Maarif themes of every subject (Fizik 4, Biyoloji 2, Edebiyat 4, İngilizce 8); grade 12 none; viewing writes nothing', async () => {
    const { context, page } = await open(browser);
    const before = await snapshot(page);
    await pick(page, '9', 'Physics');
    await openQuizTab(page, 'yazili');
    await tid(page, 'exam-prep').waitFor();
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-title').innerText()).includes('Yazılıya hazırlık · Fizik'), 'title');
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep').innerText()).includes('Yazılıya girecek temalarım'), 'themes heading');
    await openQuizTab(page, 'yazili');
    const chips = page.locator('[data-testid^="button-prep-unit-"]');
    assert((await chips.count()) === 4, 'Fizik chips');
    assert((await chips.first().innerText()).includes('Fizik Bilimi ve Kariyer Keşfi'), 'first theme');
    for (const [subject, n] of [['Biology', 2], ['Literature', 4], ['English', 8], ['Religion', 5], ['Geography', 7]]) {
      await openQuizTab(page, 'test');
      await page.selectOption('#quiz-subject', subject);
      await openQuizTab(page, 'yazili');
      await page.waitForTimeout(100);
      assert((await chips.count()) === n, `${subject}: ${await chips.count()}`);
      if (subject === 'Religion') assert((await chips.first().innerText()).includes('Allah-İnsan'), 'religion theme');
    }
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-subject', 'English');
    await openQuizTab(page, 'yazili');
    assert((await chips.first().innerText()).includes('Okul Hayatı'), 'English theme in Turkish');
    await pick(page, '12', 'Physics');
    await page.waitForTimeout(200);
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep').count()) === 0, 'grade 12');
    assert((await snapshot(page)) === before, 'localStorage changed');
    await context.close();
  });

  await check('[tr] one theme: Quiz Center test of that theme and its open-ended questions with the learning outcome; nothing saved in the round', async () => {
    const { context, page } = await open(browser);
    await pick(page, '9', 'Physics');
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-unit-3').click(); // Akışkanlar: 7 outcomes
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-open-count').innerText()).startsWith('7 açık uçlu'), 'open count');
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-test-text').innerText()).includes('yalnızca yazılıya hazırlık için yazılmış'), 'test text');
    const before = await snapshot(page);
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-open').click();
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-outcome').innerText()) === 'Öğrenme çıktısı: FİZ.9.3.1', 'outcome');
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-prompt').innerText()).includes('(15 puan)'), 'points');
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-timer').count()) === 0, 'no timer in the normal round');
    await openQuizTab(page, 'yazili');
    await tid(page, 'exam-prep-answer').fill('P = F / A');
    await tid(page, 'button-prep-show').click();
    await tid(page, 'prep-rubric-1').click();
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-question-score').innerText()) === '3 / 15 puan', 'score');
    assert((await snapshot(page)) === before, 'round wrote something');
    await context.close();
  });

  await check('[tr] ortak yazılı provası: 7 questions from all themes, 10 + 6 × 15 = 100 points; "Başka kâğıt" changes it', async () => {
    const { context, page } = await open(browser);
    await pick(page, '9', 'Chemistry');
    await tid(page, 'button-prep-all').click();
    await openQuizTab(page, 'yazili');
    await tid(page, 'exam-prep-paper').waitFor();
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-paper-text').innerText()).includes('7 açık uçlu soru, 40 dakika'), 'paper text');
    const points = await paperPoints(page);
    assert(JSON.stringify(points) === JSON.stringify([10, 15, 15, 15, 15, 15, 15]), 'points ' + points);
    await openQuizTab(page, 'yazili');
    const list = await page.locator('[data-testid="exam-prep-paper-item"]').allInnerTexts();
    for (const theme of ['Etkileşim', 'Çeşitlilik', 'Sürdürülebilirlik']) assert(list.some((x) => x.includes(theme)), `theme ${theme}`);
    assert(list.every((x) => /KİM\.9\.\d+\.\d+/.test(x)), 'outcome codes in the list');
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-paper-other').click();
    await openQuizTab(page, 'yazili');
    const other = await page.locator('[data-testid="exam-prep-paper-item"]').allInnerTexts();
    assert(JSON.stringify(other) !== JSON.stringify(list), 'other paper');
    await context.close();
  });

  await check('[tr] timed paper: 40:00 counts down, "Süre doldu" after 40 minutes, own score out of 100 at the end; nothing saved', async () => {
    const { context, page } = await open(browser);
    await pick(page, '9', 'Mathematics');
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-unit-1').click();
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-unit-4').click();
    const before = await snapshot(page);
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-paper').click();
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-progress').innerText()).includes('Ortak yazılı provası · 40 dakika'), 'round title');
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-timer').innerText()).includes('Kalan süre: 40:00'), 'timer start');
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-prompt').innerText()).includes('(10 puan)'), 'first question 10 points');
    await page.clock.runFor(61_000);
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-timer').innerText()).includes('38:59'), 'timer runs: ' + (await tid(page, 'exam-prep-timer').innerText()));
    await page.clock.runFor(40 * 60_000);
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-timer').innerText()).includes('Süre doldu'), 'time up');
    for (let i = 0; i < 7; i += 1) {
      await tid(page, 'button-prep-show').click();
      await page.locator('[data-testid^="prep-rubric-"]').first().click();
      await tid(page, 'button-prep-next').click();
    }
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-score').innerText()).includes('/ 100'), 'score out of 100');
    assert((await snapshot(page)) === before, 'paper wrote something');
    await context.close();
  });

  await check('[tr] test provası for grade 9: Kimya theme → its Quiz Center questions; İngilizce → a level A2 test, saved like any quiz', async () => {
    const { context, page } = await open(browser);
    await pick(page, '9', 'Chemistry');
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-unit-2').click(); // Çeşitlilik: 13 questions
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-test-text').innerText()).includes('10 soruluk'), 'test count');
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-test').click();
    await page.waitForTimeout(200);
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep').count()) === 0, 'card hidden during the quiz');
    for (let i = 0; i < 10; i += 1) {
      await page.locator('[data-testid^="button-quiz-answer-"]').first().click();
      if (i < 9) await tid(page, 'button-quiz-next').click();
    }
    await tid(page, 'button-submit-quiz').click();
    await page.waitForTimeout(300);
    const saved = JSON.parse(await page.evaluate((k) => localStorage.getItem(k), QUIZ_KEY));
    assert(saved.length === 1 && saved[0].grade === '9' && saved[0].topic === 'Çeşitlilik', 'saved ' + JSON.stringify([saved[0].grade, saved[0].topic]));
    assert(saved[0].review.every((r) => r.question.topic === 'Çeşitlilik' && r.question.id.startsWith('9-chemistry-prep-')), 'theme prep questions (Stage 41B)');
    await context.close();

    const second = await open(browser);
    await pick(second.page, '9', 'English');
    await openQuizTab(second.page, 'yazili');
    await tid(second.page, 'button-prep-unit-1').click();
    await openQuizTab(second.page, 'yazili');
    assert((await tid(second.page, 'exam-prep-test-text').innerText()).includes('yazılmış 10 soruluk'), 'English test text (Stage 41B: own theme questions)');
    await openQuizTab(second.page, 'yazili');
    await tid(second.page, 'button-prep-test').click();
    await second.page.waitForTimeout(200);
    assert((await second.page.locator('[data-testid^="button-quiz-answer-"]').count()) > 0, 'quiz started');
    await second.context.close();
  });

  await check('[tr] print: "Bu kâğıdı yazdır" prints only the 7-question paper with grade, outcomes and 100 points; the full sheet prints all', async () => {
    const { context, page } = await open(browser);
    await pick(page, '9', 'History');
    await tid(page, 'button-prep-all').click();
    await page.evaluate(() => { window.__printed = 0; window.print = () => { window.__printed += 1; }; });
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-paper-print').click();
    assert((await page.evaluate(() => window.__printed)) === 1, 'print not called');
    await openQuizTab(page, 'yazili');
    const sheet = tid(page, 'exam-prep-sheet');
    const text = await sheet.textContent();
    assert(text.includes('9. sınıf Tarih · Yazılı provası'), 'sheet title');
    assert(text.includes('Temalar:'), 'themes line');
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-sheet-paper').textContent()).includes('40 dakika · 100 puan'), 'paper line');
    await openQuizTab(page, 'yazili');
    assert((await page.locator('[data-testid="exam-prep-sheet-question"]').count()) === 7, 'seven questions');
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-sheet-total').textContent()).includes('Toplam 100 puan'), 'total 100');
    assert(text.includes('Öğrenme çıktısı: TAR.9.'), 'outcomes on the sheet');
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-print').click();
    await openQuizTab(page, 'yazili');
    assert((await page.locator('[data-testid="exam-prep-sheet-question"]').count()) === 13, 'all 13 questions');
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-sheet-paper').count()) === 0, 'no paper line on the full sheet');
    await context.close();
  });

  await check('[en] English texts; phone: the card, the paper box and the timed round fit the screen', async () => {
    const { context, page } = await open(browser, { lang: 'en' });
    await pick(page, '9', 'Geography');
    await tid(page, 'button-prep-all').click();
    await openQuizTab(page, 'yazili');
    const card = await tid(page, 'exam-prep').innerText();
    assert(card.includes('Themes of my coming exam') && card.includes('Common written exam practice'), 'English card');
    await context.close();
    const phone = await open(browser, { viewport: { width: 360, height: 760 } });
    await pick(phone.page, '9', 'Literature');
    await tid(phone.page, 'button-prep-all').click();
    let wide = await phone.page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert(!wide, 'card wider than the phone');
    await openQuizTab(phone.page, 'yazili');
    await tid(phone.page, 'button-prep-paper').click();
    wide = await phone.page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert(!wide, 'round wider than the phone');
    await phone.context.close();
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
    await check(`[tr] ${theme}: card, paper box and timed round (also "Süre doldu") meet WCAG AA`, async () => {
      const { context, page } = await open(browser, { seed: { 'ai-exam-survival:theme:v1': theme } });
      await pick(page, '9', 'Biology');
      await tid(page, 'button-prep-all').click();
      let bad = await contrastProblems(page);
      assert(bad.length === 0, 'card: ' + bad.join('; '));
      await openQuizTab(page, 'yazili');
      await tid(page, 'button-prep-paper').click();
      await tid(page, 'button-prep-show').click();
      await tid(page, 'prep-rubric-1').click();
      bad = await contrastProblems(page);
      assert(bad.length === 0, 'round: ' + bad.join('; '));
      await page.clock.runFor(41 * 60_000);
      bad = await contrastProblems(page);
      assert(bad.length === 0, 'time up: ' + bad.join('; '));
      await context.close();
    });
  }

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  if (errors.length) console.log(`page errors:\n  ${errors.join('\n  ')}`);
  console.log(`\nstage33b1-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length || errors.length ? 1 : 0);
})();
