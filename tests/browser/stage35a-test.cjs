// Browser tests for Stage 35A: grade 9 English per theme in Quiz Center – 8 MEB themes under level A2, 10 questions each,
// and the written exam prep "Test provası" with the theme's questions.
// Clock fixed at 5 Nov 2026, Istanbul. Usage: node stage35a-test.cjs <baseUrl>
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
const optionValues = (page, id) => tid(page, id).locator('option').evaluateAll((els) => els.map((e) => e.value));

const THEMES = ['School Life', 'Classroom Life', 'Personal Life: Physical Appearance & Personality', 'Family Life',
  'Life in the House & Neighbourhood', 'Life in the City & Country', 'Life in the World & Nature', 'Life in the Universe & Future'];
const THEMES_TR = ['Okul Hayatı', 'Sınıf Hayatı', 'Kişisel Hayat: Dış Görünüş ve Kişilik', 'Aile Hayatı', 'Ev ve Mahalle Hayatı',
  'Şehir ve Kırsal Hayat', 'Dünya ve Doğa', 'Evren ve Gelecek'];
const topic = (theme) => `A2 · Grade 9 · ${theme}`;

async function open(browser, { lang = 'tr', viewport = { width: 800, height: 1280 } } = {}) {
  const context = await browser.newContext({ viewport, timezoneId: 'Europe/Istanbul', locale: 'tr-TR', reducedMotion: 'reduce' });
  await context.clock.install({ time: new Date('2026-11-05T10:00:00+03:00') });
  await context.addInitScript(([k, v]) => {
    if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem(k, v); }
  }, [LANG_KEY, lang]);
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  await page.goto(BASE + '/quiz-center');
  await page.waitForSelector('#root *');
  await page.waitForTimeout(300);
  return { context, page };
}
const pick = async (page, grade, subject, topicValue) => {
  await openQuizTab(page, 'test');
  await page.selectOption('#quiz-grade', grade);
  await openQuizTab(page, 'test');
  await page.selectOption('#quiz-subject', subject);
  if (topicValue) await page.selectOption('#quiz-topic', topicValue);
};
const poolText = (page) => page.locator('fieldset').filter({ has: tid(page, 'radio-quiz-count-10') }).innerText();

(async () => {
  const browser = await chromium.launch();

  await check('[tr] 9. sınıf İngilizce, A2: the 8 MEB themes are topics (Turkish names), each with 10 questions; B1 and grade 10 have none', async () => {
    const { context, page } = await open(browser);
    await pick(page, '9', 'English');
    await openQuizTab(page, 'test');
    assert((await tid(page, 'button-quiz-level-a2').getAttribute('aria-pressed')) === 'true', 'A2 not suggested');
    const values = await optionValues(page, 'select-quiz-topic');
    for (const theme of THEMES) assert(values.includes(topic(theme)), `${theme} missing: ${values.join(', ')}`);
    assert(values.includes('A2 · Grammar'), 'A2 Grammar still there');
    await openQuizTab(page, 'test');
    const labels = await tid(page, 'select-quiz-topic').locator('option').allInnerTexts();
    for (const name of THEMES_TR) assert(labels.some((l) => l.includes(`A2 · 9. sınıf · ${name}`)), `${name}: ${labels.join(', ')}`);
    for (const theme of THEMES) {
      await openQuizTab(page, 'test');
      await page.selectOption('#quiz-topic', topic(theme));
      const text = await poolText(page);
      assert(text.includes('10 farklı soru'), `${theme}: ${text.slice(-200)}`);
    }
    await openQuizTab(page, 'test');
    await tid(page, 'button-quiz-level-b1').click();
    assert(!(await optionValues(page, 'select-quiz-topic')).some((v) => v.includes('Grade 9')), 'themes under B1');
    await pick(page, '10', 'English');
    await openQuizTab(page, 'test');
    await tid(page, 'button-quiz-level-a2').click();
    assert(!(await optionValues(page, 'select-quiz-topic')).some((v) => v.includes('Grade 9')), 'themes in grade 10');
    await context.close();
  });

  const runTheme = async (page, theme, needle) => {
    await pick(page, '9', 'English', topic(theme));
    await openQuizTab(page, 'test');
    await tid(page, 'radio-quiz-count-10').check();
    await openQuizTab(page, 'test');
    await tid(page, 'button-start-quiz').click();
    assert((await tid(page, 'quiz-progress').getAttribute('aria-valuemax')) === '10', 'not 10 questions');
    const prompts = [];
    let answers = null;
    for (let i = 0; i < 10; i += 1) {
      const text = await page.locator('[data-content="quiz"]').first().innerText();
      prompts.push(text);
      if (needle && text.includes(needle)) answers = await page.locator('[data-testid^="button-quiz-answer-"]').allInnerTexts();
      assert((await tid(page, 'quiz-english-focus').innerText()).includes(`A2 · ${theme}`), 'level focus line');
      await page.locator('[data-testid^="button-quiz-answer-"]').first().click();
      if (i < 9) await tid(page, 'button-quiz-next').click();
    }
    return { prompts, answers };
  };

  await check('[tr] a 10-question School Life quiz has the approved Ayumi question and is saved with its theme topic', async () => {
    const { context, page } = await open(browser);
    const { prompts, answers } = await runTheme(page, 'School Life', 'Ayumi');
    assert(new Set(prompts).size === 10, 'repeated question');
    assert(answers && answers.some((a) => a.includes('is / can')), 'approved sample missing');
    await tid(page, 'button-submit-quiz').click();
    await page.waitForTimeout(300);
    const saved = await page.evaluate((k) => localStorage.getItem(k), QUIZ_KEY);
    assert(saved && saved.includes('A2 · Grade 9 · School Life') && saved.includes('9-english-meb-'), (saved || 'nothing saved').slice(0, 200));
    await context.close();
  });

  await check('[tr] the approved "tall enough" and sea turtle questions are in their themes', async () => {
    const first = await open(browser);
    const personal = await runTheme(first.page, 'Personal Life: Physical Appearance & Personality', 'basketball team');
    assert(personal.answers && personal.answers.some((a) => a.includes('tall enough')), 'tall enough sample missing');
    await first.context.close();
    const second = await open(browser);
    const nature = await runTheme(second.page, 'Life in the World & Nature', 'sea turtles');
    assert(nature.answers && nature.answers.some((a) => a.includes('were / shouldn’t')), 'sea turtle sample missing');
    await second.context.close();
  });

  await check('[tr] Yazılıya hazırlık (3A): one English theme → "Test provası" of its 10 questions, saved as that theme', async () => {
    const { context, page } = await open(browser);
    await pick(page, '9', 'English');
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-unit-4').click(); // Aile Hayatı
    await openQuizTab(page, 'yazili');
    assert((await tid(page, 'exam-prep-test-text').innerText()).includes('yazılmış 10 soruluk'), 'test text');
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-test').click();
    await page.waitForTimeout(200);
    for (let i = 0; i < 10; i += 1) {
      await page.locator('[data-testid^="button-quiz-answer-"]').first().click();
      if (i < 9) await tid(page, 'button-quiz-next').click();
    }
    await tid(page, 'button-submit-quiz').click();
    await page.waitForTimeout(300);
    const saved = JSON.parse(await page.evaluate((k) => localStorage.getItem(k), QUIZ_KEY));
    assert(saved.length === 1 && saved[0].grade === '9' && saved[0].topic === 'A2 · Grade 9 · Family Life', JSON.stringify([saved[0].grade, saved[0].topic]));
    assert(saved[0].review.every((r) => r.question.topic === 'A2 · Grade 9 · Family Life' && r.question.id.startsWith('9-english-prep-')), 'theme prep questions (Stage 41B)');
    await context.close();
  });

  await check('[en] English mode: theme topics in English; phone: a theme quiz fits the screen', async () => {
    const { context, page } = await open(browser, { lang: 'en' });
    await pick(page, '9', 'English', topic('Life in the Universe & Future'));
    await openQuizTab(page, 'test');
    const labels = await tid(page, 'select-quiz-topic').locator('option').allInnerTexts();
    assert(labels.some((l) => l.includes('A2 · Grade 9 · Life in the Universe & Future')), labels.join(', '));
    await context.close();
    const phone = await open(browser, { viewport: { width: 360, height: 760 } });
    await pick(phone.page, '9', 'English', topic('Classroom Life'));
    await openQuizTab(phone.page, 'test');
    await tid(phone.page, 'radio-quiz-count-10').check();
    await openQuizTab(phone.page, 'test');
    await tid(phone.page, 'button-start-quiz').click();
    for (let i = 0; i < 10; i += 1) {
      const wide = await phone.page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      assert(!wide, `question ${i + 1} scrolls sideways`);
      await phone.page.locator('[data-testid^="button-quiz-answer-"]').first().click();
      if (i < 9) await tid(phone.page, 'button-quiz-next').click();
    }
    await phone.context.close();
  });

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  if (errors.length) console.log(`page errors:\n  ${errors.join('\n  ')}`);
  console.log(`\nstage35a-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length || errors.length ? 1 : 0);
})();
