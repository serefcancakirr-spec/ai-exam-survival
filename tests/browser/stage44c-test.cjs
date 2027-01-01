// Browser tests for Stage 44C: grade 12 AYT Felsefe grubu (18 topics) and Din Kültürü (6 topics) by topic in Quiz Center, 10 questions each.
// Clock fixed at 5 Nov 2026, Istanbul. Usage: node stage44c-test.cjs <baseUrl>
const { chromium } = require('playwright');
const { openQuizTab } = require('./quiz-tab.cjs');

const BASE = (process.argv[2] || 'http://127.0.0.1:4180').replace(/\/$/, '');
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

async function open(browser, { lang = 'tr', items = [], viewport = { width: 800, height: 1280 } } = {}) {
  const context = await browser.newContext({ viewport, timezoneId: 'Europe/Istanbul', locale: 'tr-TR', reducedMotion: 'reduce' });
  await context.clock.install({ time: new Date('2026-11-05T19:00:00+03:00') });
  await context.addInitScript(([lang, items]) => {
    if (!sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', '1');
      if (lang === 'en') localStorage.setItem('ai-exam-survival:language:v1', 'en');
      for (const [k, v] of items) localStorage.setItem(k, v);
    }
  }, [lang, items]);
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(`console: ${m.text()}`));
  await page.goto(`${BASE}/quiz-center`);
  await openQuizTab(page, 'test');
  await tid(page, 'button-start-quiz').waitFor();
  return { context, page };
}
const options = (page, id) => page.locator(`#${id} option`).evaluateAll((els) => els.map((e) => e.value));

/** Answers every question with `letter`, finishes, and returns the saved attempt. */
async function solve(page, letter = 'A') {
  await openQuizTab(page, 'test');
  await tid(page, 'button-start-quiz').click();
  for (;;) {
    await tid(page, 'quiz-progress').waitFor();
    assert((await page.locator('[data-testid^="button-quiz-answer-"]').count()) === 4, 'four options');
    assert((await tid(page, 'quiz-yks-source').count()) === 1, 'source line under the question');
    await tid(page, `button-quiz-answer-${letter}`).click();
    if (await tid(page, 'button-submit-quiz').count()) {
      await tid(page, 'button-submit-quiz').click();
      break;
    }
    await tid(page, 'button-quiz-next').click();
  }
  await openQuizTab(page, 'test');
  await tid(page, 'button-new-quiz').waitFor();
  return JSON.parse(await page.evaluate((k) => localStorage.getItem(k), QUIZ_KEY))[0];
}

(async () => {
  const browser = await chromium.launch();

  await check('grade 12: Philosophy lists its 18 AYT topics after the 8 TYT topics; Religion its 6 AYT topics after the Maarif themes and TYT topics', async () => {
    const { context, page } = await open(browser);
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-grade', '12');
    const want = { Philosophy: [8, 8, 18, 'AYT · Klasik Mantık'], Religion: [11, 6, 6, 'AYT · Yahudilik ve Hristiyanlık'] };
    for (const [subject, [before, tyt, ayt, sample]] of Object.entries(want)) {
      await openQuizTab(page, 'test');
      await page.selectOption('#quiz-subject', subject);
      const topics = (await options(page, 'quiz-topic')).filter((t) => t !== '__all_topics__');
      assert(topics.length === before + ayt, `${subject}: ${topics.length}`);
      assert(topics.filter((t) => t.startsWith('TYT · ')).length === tyt, `${subject} TYT: ${topics.join()}`);
      assert(topics.slice(before).every((t) => t.startsWith('AYT · ')) && !topics.includes('AYT · Felsefe grubu'), topics.join());
      assert(topics.includes(sample), `${subject}: ${sample}`);
    }
    await context.close();
  });

  await check('an AYT Mantık topic quiz: 4 options, source line, saved with the topic in the same shape as before', async () => {
    const { context, page } = await open(browser);
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-grade', '12');
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-subject', 'Philosophy');
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-topic', 'AYT · Sembolik Mantık');
    const attempt = await solve(page, 'C');
    assert(attempt.grade === '12' && attempt.subject === 'Philosophy' && attempt.topic === 'AYT · Sembolik Mantık' && attempt.questionCount === 5, JSON.stringify(attempt).slice(0, 200));
    const keys = Object.keys(attempt).sort().join();
    assert(keys === 'completedAt,difficulty,grade,id,percentage,questionCount,review,score,subject,topic', keys);
    for (const r of attempt.review) {
      assert(/^12-philosophy-yks-ayt-mantik-(x)?\d+$/.test(r.question.id), r.question.id);
      assert(r.question.topic === 'AYT · Sembolik Mantık', r.question.topic);
      assert(r.question.options.map((o) => o.id).join('') === 'ABCD', 'option ids A–D');
    }
    const sources = await page.locator('[data-testid="quiz-review-question"] [data-testid="quiz-yks-source"]').allInnerTexts();
    assert(sources.length === 5 && sources.every((s) => s.includes('AYT · Mantık')), sources.join(' / '));
    await context.close();
  });

  await check('an AYT Din topic quiz in English mode: the topic name is shown, the question stays Turkish', async () => {
    const { context, page } = await open(browser, { lang: 'en' });
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-grade', '12');
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-subject', 'Religion');
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-topic', 'AYT · Hint ve Çin Dinleri');
    const attempt = await solve(page, 'A');
    assert(attempt.topic === 'AYT · Hint ve Çin Dinleri' && attempt.review.every((r) => /^12-religion-yks-ayt-din-(x)?\d+$/.test(r.question.id)), JSON.stringify(attempt).slice(0, 200));
    await context.close();
  });

  await check('an AYT Sosyoloji topic quiz: questions from the Sosyoloji part', async () => {
    const { context, page } = await open(browser);
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-grade', '12');
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-subject', 'Philosophy');
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-topic', 'AYT · Toplumsal Kurumlar');
    const attempt = await solve(page, 'B');
    assert(attempt.topic === 'AYT · Toplumsal Kurumlar' && attempt.review.every((r) => /^12-philosophy-yks-ayt-sosyoloji-x\d+$/.test(r.question.id)), JSON.stringify(attempt).slice(0, 200));
    await context.close();
  });

  await check('no page errors', async () => {
    assert(errors.length === 0, errors.join(' | '));
  });

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  console.log(`\nstage44c-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length ? 1 : 0);
})();
