// Browser tests for Stage 29A: "Yanlış defterim" (wrong-answer notebook) in Quiz Center.
// Clock fixed at 5 Nov 2026, Istanbul. Usage: node stage29a-test.cjs <baseUrl>
const { chromium } = require('playwright');
const { openQuizTab } = require('./quiz-tab.cjs');

const BASE = (process.argv[2] || 'http://127.0.0.1:4180').replace(/\/$/, '');
const KEY = 'ai-exam-survival:mistakes:v1';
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

async function open(browser, { lang = 'tr', mistakes = null, viewport = { width: 800, height: 1280 } } = {}) {
  const context = await browser.newContext({ viewport, timezoneId: 'Europe/Istanbul', locale: 'tr-TR', reducedMotion: 'reduce' });
  await context.clock.install({ time: new Date('2026-11-05T19:00:00+03:00') });
  await context.addInitScript(([lang, key, mistakes]) => {
    if (!sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', '1');
      if (lang === 'en') localStorage.setItem('ai-exam-survival:language:v1', 'en');
      if (mistakes !== null) localStorage.setItem(key, mistakes);
    }
  }, [lang, KEY, mistakes]);
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(`console: ${m.text()}`));
  await page.goto(`${BASE}/quiz-center`);
  await openQuizTab(page, 'defter');
  await tid(page, 'mistakes-notebook').waitFor();
  return { context, page };
}
const saved = (page, key = KEY) => page.evaluate((k) => localStorage.getItem(k), key);

/** Grade 9 Physics, 5 questions, always option A: returns how many were wrong. */
async function quizAllA(page) {
  await openQuizTab(page, 'test');
  await page.selectOption('#quiz-grade', '9');
  await openQuizTab(page, 'test');
  await page.selectOption('#quiz-subject', 'Physics');
  await openQuizTab(page, 'test');
  await tid(page, 'button-start-quiz').click();
  await openQuizTab(page, 'defter');
  await tid(page, 'mistakes-notebook').waitFor({ state: 'detached', timeout: 3000 }).catch(() => {});
  await openQuizTab(page, 'defter');
  assert((await tid(page, 'mistakes-notebook').count()) === 0, 'notebook hidden during a quiz');
  for (;;) {
    await tid(page, 'button-quiz-answer-A').click();
    if (await tid(page, 'button-submit-quiz').count()) {
      await tid(page, 'button-submit-quiz').click();
      break;
    }
    await tid(page, 'button-quiz-next').click();
  }
  await openQuizTab(page, 'test');
  await tid(page, 'button-new-quiz').click();
  const attempt = JSON.parse(await saved(page, QUIZ_KEY))[0];
  return attempt.review.filter((r) => r.selectedOptionId !== r.question.correctOptionId).length;
}

/** Clicks the right option of the shown quiz question (found in the saved attempt by its prompt). */
async function answerRight(page) {
  const prompt = (await tid(page, 'mistakes-question').locator('[data-content="quiz"]').first().innerText()).trim();
  const attempt = JSON.parse(await saved(page, QUIZ_KEY))[0];
  const item = attempt.review.find((r) => r.question.prompt.trim() === prompt);
  assert(item, `question not found: ${prompt}`);
  await tid(page, `button-mistakes-answer-${item.question.correctOptionId}`).click();
}
async function answerWrong(page) {
  const prompt = (await tid(page, 'mistakes-question').locator('[data-content="quiz"]').first().innerText()).trim();
  const attempt = JSON.parse(await saved(page, QUIZ_KEY))[0];
  const item = attempt.review.find((r) => r.question.prompt.trim() === prompt);
  await tid(page, `button-mistakes-answer-${item.question.correctOptionId === 'A' ? 'B' : 'A'}`).click();
}

(async () => {
  const browser = await chromium.launch();

  await check('[tr] new student: the notebook is empty and a visit writes nothing to it', async () => {
    const { context, page } = await open(browser);
    await openQuizTab(page, 'defter');
    assert((await tid(page, 'mistakes-empty').innerText()).includes('Defterin şimdilik boş'), 'empty text');
    assert((await page.locator('h2', { hasText: 'Yanlış defterim' }).count()) === 1, 'title');
    assert((await saved(page)) === null, 'nothing saved');
    await context.close();
  });

  await check('wrong quiz answers appear as "Fizik · 9. sınıf"; a round shows only the notebook; solving one right removes it', async () => {
    const { context, page } = await open(browser);
    const wrong = await quizAllA(page);
    assert(wrong >= 2, `need 2+ wrong answers, got ${wrong}`);
    await openQuizTab(page, 'defter');
    const group = tid(page, 'mistakes-group-quiz-9-physics');
    assert((await group.innerText()).includes('Fizik · 9. sınıf') && (await group.innerText()).includes(`${wrong} yanlış`), await group.innerText());
    await openQuizTab(page, 'defter');
    assert((await tid(page, 'mistakes-total').innerText()) === `Defterinde ${wrong} soru var.`, await tid(page, 'mistakes-total').innerText());
    await openQuizTab(page, 'defter');
    await tid(page, 'button-mistakes-start-quiz-9-physics').click();
    await openQuizTab(page, 'deneme');
    await tid(page, 'button-exam-start-mini').waitFor({ state: 'detached', timeout: 3000 }).catch(() => {});
    await openQuizTab(page, 'deneme');
    assert((await tid(page, 'button-exam-start-mini').count()) === 0, 'exam mode hidden during a round');
    await openQuizTab(page, 'test');
    assert((await tid(page, 'button-start-quiz').count()) === 0, 'quiz card hidden during a round');
    assert((await tid(page, 'mistakes-was').innerText()) === 'Bu soruyu daha önce yanlış yapmıştın', 'was wrong label');
    assert((await tid(page, 'mistakes-question-number').innerText()) === `Soru 1 / ${wrong}`, 'numbering');
    await answerRight(page);
    for (let i = 1; i < wrong; i += 1) {
      await tid(page, 'button-mistakes-next').click();
      await answerWrong(page);
    }
    await tid(page, 'button-mistakes-finish').click();
    const summary = await tid(page, 'mistakes-result-summary').innerText();
    assert(summary.includes(`${wrong} sorudan 1 tanesini doğru çözdün.`) && summary.includes(`1 soru defterden çıktı, ${wrong - 1} soru defterde kaldı.`), summary);
    assert((await tid(page, 'mistakes-review-item').count()) === wrong, 'review with explanations');
    assert((await tid(page, 'mistakes-review-item').first().innerText()).includes('Açıklama:'), 'explanation');
    const data = JSON.parse(await saved(page));
    assert(data.version === 1 && Object.keys(data.solved).length === 1 && Object.keys(data.solved)[0].startsWith('quiz:9-physics-'), JSON.stringify(data));
    await tid(page, 'button-mistakes-back').click();
    await openQuizTab(page, 'defter');
    assert((await tid(page, 'mistakes-count-quiz-9-physics').innerText()) === `${wrong - 1} yanlış`, 'one left the notebook');
    await openQuizTab(page, 'deneme');
    await tid(page, 'button-exam-start-mini').waitFor({ timeout: 3000 }).catch(() => {});
    await openQuizTab(page, 'deneme');
    assert((await tid(page, 'button-exam-start-mini').count()) === 1, 'exam mode back');
    await page.reload();
    await openQuizTab(page, 'defter');
    await tid(page, 'mistakes-notebook').waitFor();
    await openQuizTab(page, 'defter');
    assert((await tid(page, 'mistakes-count-quiz-9-physics').innerText()) === `${wrong - 1} yanlış`, 'kept after refresh');
    await context.close();
  });

  await check('"Deftere dön" during a round saves nothing; a round with no right answer saves nothing', async () => {
    const { context, page } = await open(browser);
    const wrong = await quizAllA(page);
    await openQuizTab(page, 'defter');
    await tid(page, 'button-mistakes-start-quiz-9-physics').click();
    await answerRight(page);
    await tid(page, 'button-mistakes-cancel').click();
    assert((await saved(page)) === null, 'cancel saved something');
    await openQuizTab(page, 'defter');
    await tid(page, 'button-mistakes-start-quiz-9-physics').click();
    for (let i = 0; i < wrong - 1; i += 1) await tid(page, 'button-mistakes-next').click();
    await tid(page, 'button-mistakes-finish').click();
    assert((await tid(page, 'mistakes-result-summary').innerText()).includes('Boş bıraktığın sorular defterde kalır.'), 'blank note');
    assert((await saved(page)) === null, 'no right answer, nothing saved');
    await context.close();
  });

  await check('a practice exam left blank: TYT tests appear with "boş"; the round says it was left blank', async () => {
    const { context, page } = await open(browser);
    await openQuizTab(page, 'deneme');
    await tid(page, 'button-exam-start-mini').click();
    await openQuizTab(page, 'defter');
    await tid(page, 'mistakes-notebook').waitFor({ state: 'detached', timeout: 3000 }).catch(() => {});
    await openQuizTab(page, 'defter');
    assert((await tid(page, 'mistakes-notebook').count()) === 0, 'notebook hidden during an exam');
    await tid(page, 'button-exam-finish').click();
    await tid(page, 'button-exam-finish-confirm').click();
    await tid(page, 'button-exam-new').click();
    await tid(page, 'quiz-tabs').waitFor(); // the tab row comes back after the result closes
    await openQuizTab(page, 'defter');
    await tid(page, 'mistakes-notebook').waitFor();
    await openQuizTab(page, 'defter');
    assert((await tid(page, 'mistakes-total').innerText()) === 'Defterinde 30 soru var.', await tid(page, 'mistakes-total').innerText());
    await openQuizTab(page, 'defter');
    assert((await tid(page, 'mistakes-count-exam-turkce').innerText()) === '10 boş', await tid(page, 'mistakes-count-exam-turkce').innerText());
    await openQuizTab(page, 'defter');
    assert((await tid(page, 'mistakes-group-exam-sosyal').innerText()).includes('TYT · Sosyal Bilimler'), 'group name');
    await openQuizTab(page, 'defter');
    await tid(page, 'button-mistakes-start-exam-turkce').click();
    assert((await tid(page, 'mistakes-was').innerText()) === 'Bu soruyu denemede boş bırakmıştın', 'was blank label');
    assert((await tid(page, 'button-mistakes-answer-E').count()) === 1, 'five options');
    await context.close();
  });

  await check('an unreadable notebook record is shown as a note and never overwritten', async () => {
    const { context, page } = await open(browser, { mistakes: '{oops' });
    await openQuizTab(page, 'defter');
    assert((await tid(page, 'mistakes-cannot-save').count()) === 1, 'note');
    await quizAllA(page);
    await openQuizTab(page, 'defter');
    await tid(page, 'button-mistakes-start-quiz-9-physics').click();
    await answerRight(page);
    while (await tid(page, 'button-mistakes-next').count()) await tid(page, 'button-mistakes-next').click();
    await tid(page, 'button-mistakes-finish').click();
    assert((await saved(page)) === '{oops', 'overwritten');
    await context.close();
  });

  await check('[en] notebook texts; phone: no sideways scrolling', async () => {
    const { context, page } = await open(browser, { lang: 'en', viewport: { width: 390, height: 844 } });
    assert((await page.locator('h2', { hasText: 'My mistakes notebook' }).count()) === 1, 'en title');
    await openQuizTab(page, 'defter');
    assert((await tid(page, 'mistakes-empty').innerText()).startsWith('Your notebook is empty for now.'), 'en empty');
    const wrong = await quizAllA(page);
    await openQuizTab(page, 'defter');
    assert((await tid(page, 'mistakes-count-quiz-9-physics').innerText()) === `${wrong} wrong`, 'en count');
    const wide = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert(!wide, 'scrolls sideways');
    await openQuizTab(page, 'defter');
    await tid(page, 'button-mistakes-start-quiz-9-physics').click();
    assert((await tid(page, 'mistakes-was').innerText()) === 'You got this wrong before', 'en label');
    assert(!(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)), 'round scrolls sideways');
    await context.close();
  });

  await check('no page errors', async () => {
    assert(errors.length === 0, errors.slice(0, 3).join(' | '));
  });

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  console.log(`\nstage29a-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length ? 1 : 0);
})();
