// Browser tests for Stage 33B-2: "Yazılıya hazırlık" for grade 10 (Maarif themes incl. Felsefe, one open-ended question per
// learning outcome, the 7-question paper, print). Clock fixed at 5 Nov 2026, Istanbul.
// Usage: node stage33b2-test.cjs <baseUrl>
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

  await check('[tr] grade 10: the card shows the Maarif themes of every subject (Felsefe 9, Matematik 7, Biyoloji 2, İngilizce 8 …); grade 12 none; viewing writes nothing', async () => {
    const { context, page } = await open(browser);
    const before = await snapshot(page);
    await pick(page, '10', 'Philosophy');
    await openQuizTab(page, 'yazili');
    await tid(page, 'exam-prep').waitFor();
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-title').innerText()).includes('Yazılıya hazırlık · Felsefe'), 'title');
    await openQuizTab(page, 'yazili');
    const chips = page.locator('[data-testid^="button-prep-unit-"]');
    assert((await chips.count()) === 9, 'Felsefe chips ' + (await chips.count()));
    assert((await chips.first().innerText()).includes('Felsefenin Doğası'), 'first theme');
    for (const [subject, n, first] of [
      ['Mathematics', 7, 'Geometrik Şekiller'], ['Physics', 4, 'Kuvvet ve Hareket'], ['Chemistry', 3, 'Etkileşim'], ['Biology', 2, 'Enerji'],
      ['History', 3, 'Türkistan'], ['Geography', 7, 'Coğrafyanın Doğası'], ['Religion', 5, 'İslam’da Varlık'], ['Literature', 4, 'Sözün Ezgisi'],
      ['English', 8, 'Okul Hayatı ve Eğitim'],
    ]) {
      await openQuizTab(page, 'test');
      await page.selectOption('#quiz-subject', subject);
      await openQuizTab(page, 'yazili');
      await page.waitForTimeout(100);
      assert((await chips.count()) === n, `${subject}: ${await chips.count()}`);
      assert((await chips.first().innerText()).includes(first), `${subject} first theme: ${await chips.first().innerText()}`);
    }
    await pick(page, '12', 'Physics');
    await page.waitForTimeout(200);
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep').count()) === 0, 'grade 12');
    assert((await snapshot(page)) === before, 'localStorage changed');
    await context.close();
  });

  await check('[tr] open round: Fizik "Kuvvet ve Hareket" has the approved bicycle question (FİZ.10.1.3, 15 points); nothing saved', async () => {
    const { context, page } = await open(browser);
    await pick(page, '10', 'Physics');
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-unit-1').click();
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-open-count').innerText()).startsWith('3 açık uçlu'), 'open count');
    const before = await snapshot(page);
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-open').click();
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-outcome').innerText()) === 'Öğrenme çıktısı: FİZ.10.1.1', 'first outcome');
    for (let i = 0; i < 2; i += 1) {
      await tid(page, 'button-prep-show').click();
      await tid(page, 'button-prep-next').click();
    }
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-outcome').innerText()) === 'Öğrenme çıktısı: FİZ.10.1.3', 'third outcome');
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-prompt').innerText()).includes('(15 puan)'), 'points');
    await tid(page, 'button-prep-show').click();
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-round').innerText()).includes('96 m'), 'model answer');
    assert((await snapshot(page)) === before, 'round wrote something');
    await context.close();
  });

  await check('[tr] ortak yazılı provası (Felsefe, all themes): 7 questions, 10 + 6 × 15 = 100 points, FEL.10 codes; "Başka kâğıt" changes it', async () => {
    const { context, page } = await open(browser);
    await pick(page, '10', 'Philosophy');
    await tid(page, 'button-prep-all').click();
    await openQuizTab(page, 'yazili');
    await tid(page, 'exam-prep-paper').waitFor();
    const points = await paperPoints(page);
    assert(JSON.stringify(points) === JSON.stringify([10, 15, 15, 15, 15, 15, 15]), 'points ' + points);
    await openQuizTab(page, 'yazili');
    const list = await page.locator('[data-testid="exam-prep-paper-item"]').allInnerTexts();
    assert(list.every((x) => /FEL\.10\.\d+\.\d+/.test(x)), 'outcome codes in the list');
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-paper-other').click();
    await openQuizTab(page, 'yazili');
    const other = await page.locator('[data-testid="exam-prep-paper-item"]').allInnerTexts();
    assert(JSON.stringify(other) !== JSON.stringify(list), 'other paper');
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-paper').click();
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-timer').innerText()).includes('Kalan süre: 40:00'), 'timer start');
    await context.close();
  });

  await check('[tr] test provası for grade 10: Biyoloji theme → its own prep questions (Stage 41C) saved as grade 10; İngilizce → the own questions of the theme', async () => {
    const { context, page } = await open(browser);
    await pick(page, '10', 'Biology');
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-unit-2').click(); // Ekoloji
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-test').click();
    await page.waitForTimeout(200);
    const n = await page.locator('[data-testid^="button-quiz-answer-"]').count();
    assert(n > 0, 'quiz started');
    for (let i = 0; i < 10; i += 1) {
      await page.locator('[data-testid^="button-quiz-answer-"]').first().click();
      if (i < 9) await tid(page, 'button-quiz-next').click();
    }
    await tid(page, 'button-submit-quiz').click();
    await page.waitForTimeout(300);
    const saved = JSON.parse(await page.evaluate((k) => localStorage.getItem(k), QUIZ_KEY));
    assert(saved.length === 1 && saved[0].grade === '10' && saved[0].topic === 'Ekoloji', 'saved ' + JSON.stringify([saved[0].grade, saved[0].topic]));
    assert(saved[0].review.length === 10 && saved[0].review.every((r) => r.question.id.startsWith('10-biology-prep-')), 'own prep questions (Stage 41C)');
    await context.close();

    const second = await open(browser);
    await pick(second.page, '10', 'English');
    await openQuizTab(second.page, 'yazili');
    await tid(second.page, 'button-prep-unit-1').click();
    await openQuizTab(second.page, 'yazili');
    assert((await tid(second.page, 'exam-prep-test-text').innerText()).includes('yazılmış 10 soruluk'), 'English test text (Stage 41C: own theme questions)');
    await second.context.close();
  });

  await check('[tr] print: "Bu kâğıdı yazdır" prints the grade 10 paper with outcomes and 100 points', async () => {
    const { context, page } = await open(browser);
    await pick(page, '10', 'Religion');
    await tid(page, 'button-prep-all').click();
    await page.evaluate(() => { window.__printed = 0; window.print = () => { window.__printed += 1; }; });
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-paper-print').click();
    assert((await page.evaluate(() => window.__printed)) === 1, 'print not called');
    await openQuizTab(page, 'yazili');
    const text = await tid(page, 'exam-prep-sheet').textContent();
    assert(text.includes('10. sınıf Din Kültürü'), 'sheet title: ' + text.slice(0, 80));
    await openQuizTab(page, 'yazili');
    assert((await page.locator('[data-testid="exam-prep-sheet-question"]').count()) === 7, 'seven questions');
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-sheet-total').textContent()).includes('Toplam 100 puan'), 'total 100');
    assert(text.includes('Öğrenme çıktısı: DKAB.10.'), 'outcomes on the sheet');
    await context.close();
  });

  await check('[en] English texts; phone: grade 10 card and timed round fit the screen', async () => {
    const { context, page } = await open(browser, { lang: 'en' });
    await pick(page, '10', 'Geography');
    await tid(page, 'button-prep-all').click();
    await openQuizTab(page, 'yazili');
    const card = await tid(page, 'exam-prep').innerText();
    assert(card.includes('Themes of my coming exam') && card.includes('Common written exam practice'), 'English card');
    await context.close();
    const phone = await open(browser, { viewport: { width: 360, height: 760 } });
    await pick(phone.page, '10', 'English');
    await tid(phone.page, 'button-prep-all').click();
    let wide = await phone.page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert(!wide, 'card wider than the phone');
    await openQuizTab(phone.page, 'yazili');
    await tid(phone.page, 'button-prep-paper').click();
    await tid(phone.page, 'button-prep-show').click();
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
      await pick(page, '10', 'Literature');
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
  console.log(`\nstage33b2-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length || errors.length ? 1 : 0);
})();
