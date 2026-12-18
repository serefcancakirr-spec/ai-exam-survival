// Browser tests for Stage 31B-3: grade 8 English per unit in Quiz Center – 10 units under level A2, 10 questions each.
// Clock fixed at 5 Nov 2026, Istanbul. Usage: node stage31b3-test.cjs <baseUrl>
const { chromium } = require('playwright');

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

const UNITS = ['Friendship', 'Teen Life', 'In the Kitchen', 'On the Phone', 'The Internet', 'Adventures', 'Tourism', 'Chores', 'Science', 'Natural Forces'];
const UNITS_TR = ['Arkadaşlık', 'Gençlik Hayatı', 'Mutfakta', 'Telefonda', 'İnternet', 'Maceralar', 'Turizm', 'Ev İşleri', 'Bilim', 'Doğa Olayları'];
const topic = (unit) => `A2 · LGS · ${unit}`;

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
const pick = async (page, subject, topic) => {
  await page.selectOption('#quiz-grade', '8');
  await page.selectOption('#quiz-subject', subject);
  if (topic) await page.selectOption('#quiz-topic', topic);
};
const poolText = (page) => page.locator('fieldset').filter({ has: tid(page, 'radio-quiz-count-10') }).innerText();

(async () => {
  const browser = await chromium.launch();

  await check('[tr] 8. sınıf İngilizce, A2: the 10 units are topics (Turkish names) and each has 10 questions; the mixed "A2 · LGS" is gone', async () => {
    const { context, page } = await open(browser);
    await pick(page, 'English');
    assert((await tid(page, 'button-quiz-level-a2').getAttribute('aria-pressed')) === 'true', 'A2 not suggested');
    const values = await optionValues(page, 'select-quiz-topic');
    for (const unit of UNITS) assert(values.includes(topic(unit)), `${unit} missing: ${values.join(', ')}`);
    assert(!values.includes('A2 · LGS'), 'mixed topic still there');
    const labels = await tid(page, 'select-quiz-topic').locator('option').allInnerTexts();
    for (const name of UNITS_TR) assert(labels.some((l) => l.includes(`A2 · LGS · ${name}`)), `${name}: ${labels.join(', ')}`);
    for (const unit of UNITS) {
      await page.selectOption('#quiz-topic', topic(unit));
      const text = await poolText(page);
      assert(text.includes('10 farklı örnek soru'), `${unit}: ${text.slice(-200)}`);
      assert(await tid(page, 'radio-quiz-count-10').isEnabled(), `${unit}: 10 disabled`);
      assert(await tid(page, 'radio-quiz-count-20').isDisabled(), `${unit}: 20 enabled`);
    }
    await context.close();
  });

  const runUnit = async (page, unit, needle) => {
    await pick(page, 'English', topic(unit));
    await tid(page, 'radio-quiz-count-10').check();
    await tid(page, 'button-start-quiz').click();
    assert((await tid(page, 'quiz-progress').getAttribute('aria-valuemax')) === '10', 'not 10 questions');
    const prompts = [];
    let answers = null;
    for (let i = 0; i < 10; i += 1) {
      const text = await page.locator('[data-content="quiz"]').first().innerText();
      prompts.push(text);
      if (needle && text.includes(needle)) answers = await page.locator('[data-testid^="button-quiz-answer-"]').allInnerTexts();
      await page.locator('[data-testid^="button-quiz-answer-"]').first().click();
      if (i < 9) await tid(page, 'button-quiz-next').click();
    }
    return { prompts, answers };
  };

  await check('[tr] a 10-question Teen Life quiz has the approved Selin question and is saved with its unit topic', async () => {
    const { context, page } = await open(browser);
    const { prompts, answers } = await runUnit(page, 'Teen Life', 'I’m keen on music');
    assert(new Set(prompts).size === 10, 'repeated question');
    assert(answers && answers.some((a) => a.includes('She doesn’t like computer games.')), 'approved sample missing');
    await tid(page, 'button-submit-quiz').click();
    await page.waitForTimeout(300);
    const saved = await page.evaluate((k) => localStorage.getItem(k), QUIZ_KEY);
    assert(saved && saved.includes('A2 · LGS · Teen Life') && saved.includes('8-english-lgs-'), (saved || 'nothing saved').slice(0, 200));
    await context.close();
  });

  await check('[tr] the approved pancake (In the Kitchen) and chore chart (Chores) questions are in their units', async () => {
    const first = await open(browser);
    const kitchen = await runUnit(first.page, 'In the Kitchen', 'How to make pancakes');
    assert(kitchen.answers && kitchen.answers.some((a) => a.includes('Heat some oil in a pan.')), 'pancake sample missing');
    await first.context.close();
    const second = await open(browser);
    const chores = await runUnit(second.page, 'Chores', 'Chore chart');
    assert(chores.answers && chores.answers.some((a) => a.includes('Ela is responsible for two chores.')), 'chore chart sample missing');
    await second.context.close();
  });

  await check('[tr] the older LGS question of a unit is in that unit (On the Phone: Star Hotel)', async () => {
    const { context, page } = await open(browser);
    const { answers } = await runUnit(page, 'On the Phone', 'Star Hotel');
    assert(answers && answers.some((a) => a.includes('Hold on, please')), 'older On the Phone question missing');
    await context.close();
  });

  await check('[en] English mode: unit topics in English, 10 questions each', async () => {
    const { context, page } = await open(browser, { lang: 'en' });
    await pick(page, 'English', topic('Natural Forces'));
    const labels = await tid(page, 'select-quiz-topic').locator('option').allInnerTexts();
    assert(labels.some((l) => l.includes('A2 · LGS · Natural Forces')), labels.join(', '));
    const text = await poolText(page);
    assert(/\b10\b/.test(text), text.slice(-200));
    await context.close();
  });

  await check('[tr] phone: Tourism questions (tables) fit the screen (no sideways scrolling)', async () => {
    const { context, page } = await open(browser, { viewport: { width: 390, height: 844 } });
    await pick(page, 'English', topic('Tourism'));
    await tid(page, 'radio-quiz-count-10').check();
    await tid(page, 'button-start-quiz').click();
    for (let i = 0; i < 10; i += 1) {
      const wide = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      assert(!wide, `question ${i + 1} scrolls sideways`);
      await page.locator('[data-testid^="button-quiz-answer-"]').first().click();
      if (i < 9) await tid(page, 'button-quiz-next').click();
    }
    await context.close();
  });

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  if (errors.length) console.log(`page errors:\n  ${errors.join('\n  ')}`);
  console.log(`\nstage31b3-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length || errors.length ? 1 : 0);
})();
