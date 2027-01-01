// Browser tests for Stage 30: grade 12 in Quiz Center from the practice-exam questions (TYT, AYT, YDT).
// Teacher chose 1A (they replace the shared samples in grade 12), 2A (4 options) and YDT as an English level.
// Clock fixed at 5 Nov 2026, Istanbul. Usage: node stage30-test.cjs <baseUrl>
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

  await check('grade 12: Türkçe and Felsefe join the subjects; the note says TYT/AYT/YDT, 4 options, not approved by ÖSYM', async () => {
    const { context, page } = await open(browser);
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-grade', '12');
    const subjects = await options(page, 'quiz-subject');
    assert(JSON.stringify(subjects) === JSON.stringify(['English', 'Mathematics', 'Biology', 'Chemistry', 'Physics', 'History', 'Geography', 'Literature', 'Philosophy', 'Religion', 'Turkish']), subjects.join());
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-subject', 'Mathematics');
    const note = await tid(page, 'quiz-yks-note').innerText();
    assert(/TYT, AYT ve YDT/.test(note) && /4 seçenek/.test(note) && /onaylanmış değildir/.test(note), note);
    const topics = await options(page, 'quiz-topic');
    assert(topics.includes('TYT · Oran ve Orantı') && topics.includes('TYT · Üçgenler') && topics.includes('AYT · Türev') && !topics.includes('AYT · Matematik') /* Stage 44A */ && !topics.includes('TYT · Temel Matematik'), topics.join());
    assert((await tid(page, 'quiz-meb-note').count()) === 0, 'no MEB note for grade 12 Mathematics');
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-grade', '11');
    assert((await tid(page, 'quiz-yks-note').count()) === 0, 'no YKS note in grade 11');
    await context.close();
  });

  await check('English: grade 12 has a YDT level (no "general"); other grades keep their levels', async () => {
    const { context, page } = await open(browser);
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-grade', '12');
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-subject', 'English');
    await openQuizTab(page, 'test');
    const levels = await page.locator('[data-testid^="button-quiz-level-"]').evaluateAll((els) => els.map((e) => e.dataset.testid.replace('button-quiz-level-', '')));
    assert(JSON.stringify(levels) === JSON.stringify(['a1', 'a2', 'b1', 'b2', 'c1', 'ydt']), levels.join());
    await openQuizTab(page, 'test');
    await tid(page, 'button-quiz-level-ydt').click();
    const topics = await options(page, 'quiz-topic');
    assert(topics.length === 13 && topics.includes('YDT · Okuma'), topics.join());
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-grade', '10');
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-subject', 'English');
    await openQuizTab(page, 'test');
    const ten = await page.locator('[data-testid^="button-quiz-level-"]').count();
    await openQuizTab(page, 'test');
    assert(ten === 6 && (await tid(page, 'button-quiz-level-general').count()) === 1 && (await tid(page, 'button-quiz-level-ydt').count()) === 0, 'grade 10 levels');
    await context.close();
  });

  await check('a grade 12 Mathematics quiz: 4 options, source line, results and review; saved in the same shape as before', async () => {
    const { context, page } = await open(browser);
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-grade', '12');
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-subject', 'Mathematics');
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-topic', 'TYT · Oran ve Orantı');
    const attempt = await solve(page, 'B');
    assert(attempt.grade === '12' && attempt.subject === 'Mathematics' && attempt.topic === 'TYT · Oran ve Orantı' && attempt.questionCount === 5, JSON.stringify(attempt).slice(0, 200));
    const keys = Object.keys(attempt).sort().join();
    assert(keys === 'completedAt,difficulty,grade,id,percentage,questionCount,review,score,subject,topic', keys);
    for (const r of attempt.review) {
      assert(/^12-mathematics-yks-tyt-matematik-x?\d+$/.test(r.question.id), r.question.id);
      assert(Object.keys(r.question).sort().join() === 'correctOptionId,difficulty,explanation,grade,id,options,prompt,subject,topic', Object.keys(r.question).join());
      assert(r.question.options.map((o) => o.id).join('') === 'ABCD', 'option ids A–D');
    }
    const review = tid(page, 'quiz-review-question');
    assert((await review.count()) === 5, 'review');
    assert((await page.locator('[data-testid="quiz-review-question"] [data-testid="quiz-yks-source"]').count()) === 5, 'source in the review');
    await context.close();
  });

  await check('a YDT reading question shows the text as normal text and the question in bold', async () => {
    const { context, page } = await open(browser);
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-grade', '12');
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-subject', 'English');
    await openQuizTab(page, 'test');
    await tid(page, 'button-quiz-level-ydt').click();
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-topic', 'YDT · Okuma');
    await openQuizTab(page, 'test');
    await tid(page, 'button-start-quiz').click();
    const passage = tid(page, 'quiz-yks-passage');
    await passage.waitFor();
    const weights = await page.evaluate(() => {
      const p = document.querySelector('[data-testid="quiz-yks-passage"]');
      return [getComputedStyle(p).fontWeight, getComputedStyle(p.nextElementSibling).fontWeight, p.innerText.length, p.nextElementSibling.innerText];
    });
    assert(Number(weights[0]) < 600 && Number(weights[1]) >= 700, `weights ${weights[0]} / ${weights[1]}`);
    assert(weights[2] > 300 && !weights[3].includes('\n\n'), `passage ${weights[2]} chars; question "${weights[3].slice(0, 60)}"`);
    assert(/^Kaynak: YDT · İngilizce · Okuma$/.test(await tid(page, 'quiz-yks-source').innerText()), 'source line');
    await context.close();
  });

  await check('wrong grade 12 answers go into "Yanlış defterim" and a notebook round shows them with 4 options', async () => {
    const { context, page } = await open(browser);
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-grade', '12');
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-subject', 'Physics');
    let wrong = 0;
    for (const letter of ['A', 'B', 'C']) {
      // the notebook only counts the latest answer of each question, so keep the newest attempt's wrong answers in mind
      const attempt = await solve(page, letter);
      await openQuizTab(page, 'test');
      await tid(page, 'button-new-quiz').click();
      if (attempt.review.some((r) => r.selectedOptionId !== r.question.correctOptionId)) break;
    }
    const attempts = JSON.parse(await page.evaluate((k) => localStorage.getItem(k), QUIZ_KEY));
    const latest = new Map();
    for (const a of [...attempts].reverse()) for (const r of a.review) latest.set(r.question.id, r.selectedOptionId === r.question.correctOptionId);
    wrong = [...latest.values()].filter((ok) => !ok).length;
    assert(wrong > 0, 'some wrong answers');
    await openQuizTab(page, 'defter');
    const group = tid(page, 'mistakes-group-quiz-12-physics');
    await group.waitFor();
    await openQuizTab(page, 'defter');
    assert(Number((await tid(page, 'mistakes-count-quiz-12-physics').innerText()).match(/\d+/)[0]) === wrong, 'notebook count');
    await openQuizTab(page, 'defter');
    await tid(page, 'button-mistakes-start-quiz-12-physics').click();
    await tid(page, 'mistakes-question').waitFor();
    assert((await page.locator('[data-testid^="button-mistakes-answer-"]').count()) === 4, '4 options in the notebook');
    await context.close();
  });

  await check('English mode: the note and the source line are in English; the questions stay as written', async () => {
    const { context, page } = await open(browser, { lang: 'en' });
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-grade', '12');
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-subject', 'Chemistry');
    assert(/original TYT, AYT and YDT questions/.test(await tid(page, 'quiz-yks-note').innerText()), 'English note');
    await openQuizTab(page, 'test');
    await tid(page, 'button-start-quiz').click();
    assert(/^Source: (TYT|AYT) · Kimya · /.test(await tid(page, 'quiz-yks-source').innerText()), 'English source line');
    await context.close();
  });

  await check('a grade 12 result saved before Stage 30 (old shared sample) is still shown and can be reviewed', async () => {
    const review = [1, 2, 3, 4, 5].map((n) => ({
      question: { id: `12-physics-${n}`, grade: '12', subject: 'Physics', topic: 'Mechanics', difficulty: 'easy', prompt: `Old physics question ${n}?`, explanation: 'Because.',
        correctOptionId: 'A', options: ['A', 'B', 'C', 'D'].map((o) => ({ id: o, text: `Option ${o}` })) },
      selectedOptionId: n === 1 ? 'B' : 'A',
    }));
    const old = [{ id: 'old-12', grade: '12', subject: 'Physics', topic: '__all_topics__', difficulty: 'medium', questionCount: 5, score: 4, percentage: 80,
      completedAt: '2026-11-01T14:00:00+03:00', review }];
    const raw = JSON.stringify(old);
    const { context, page } = await open(browser, { items: [[QUIZ_KEY, raw]] });
    await openQuizTab(page, 'gecmis');
    assert((await tid(page, 'quiz-attempt').count()) === 1, 'old result listed');
    await openQuizTab(page, 'defter');
    assert((await tid(page, 'mistakes-group-quiz-12-physics').count()) === 1, 'old wrong answer in the notebook');
    assert((await page.evaluate((k) => localStorage.getItem(k), QUIZ_KEY)) === raw, 'saved data unchanged');
    await context.close();
  });

  await check('phone width: a long YDT reading question fits without sideways scrolling', async () => {
    const { context, page } = await open(browser, { viewport: { width: 390, height: 844 } });
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-grade', '12');
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-subject', 'English');
    await openQuizTab(page, 'test');
    await tid(page, 'button-quiz-level-ydt').click();
    await openQuizTab(page, 'test');
    await page.selectOption('#quiz-topic', 'YDT · Okuma');
    await openQuizTab(page, 'test');
    await tid(page, 'button-start-quiz').click();
    await tid(page, 'quiz-yks-passage').waitFor();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    await context.close();
    assert(overflow <= 0, `${overflow}px sideways`);
  });

  await check('no page errors', async () => {
    assert(errors.length === 0, errors.slice(0, 3).join(' | '));
  });

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  console.log(`\nstage30-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length ? 1 : 0);
})();
