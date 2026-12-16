// Browser tests for Stage 31B-1: grade 8 Quiz Center per unit – every Matematik and Fen Bilimleri unit has 10 questions.
// Clock fixed at 5 Nov 2026, Istanbul. Usage: node stage31b1-test.cjs <baseUrl>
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

const MATH = ['Çarpanlar ve Katlar', 'Üslü İfadeler', 'Kareköklü İfadeler', 'Veri Analizi', 'Basit Olayların Olma Olasılığı',
  'Cebirsel İfadeler ve Özdeşlikler', 'Doğrusal Denklemler', 'Eşitsizlikler', 'Üçgenler', 'Eşlik ve Benzerlik', 'Dönüşüm Geometrisi',
  'Geometrik Cisimler'];
const SCIENCE = ['Mevsimler ve İklim', 'DNA ve Genetik Kod', 'Basınç', 'Madde ve Endüstri', 'Basit Makineler',
  'Enerji Dönüşümleri ve Çevre Bilimi', 'Elektrik Yükleri ve Elektrik Enerjisi'];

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

  await check('[tr] 8. sınıf Matematik: the 12 units are the topics and each has 10 questions (10 can be chosen, 20 cannot)', async () => {
    const { context, page } = await open(browser);
    await pick(page, 'Mathematics');
    const topics = (await optionValues(page, 'select-quiz-topic')).filter((t) => MATH.includes(t));
    assert(topics.length === 12, topics.join(', '));
    for (const unit of MATH) {
      await page.selectOption('#quiz-topic', unit);
      const text = await poolText(page);
      assert(text.includes('10 farklı örnek soru'), `${unit}: ${text.slice(-200)}`);
      assert(await tid(page, 'radio-quiz-count-10').isEnabled(), `${unit}: 10 disabled`);
      assert(await tid(page, 'radio-quiz-count-20').isDisabled(), `${unit}: 20 enabled`);
    }
    await context.close();
  });

  await check('[tr] 8. sınıf Fen Bilimleri: the 7 units are the topics and each has 10 questions', async () => {
    const { context, page } = await open(browser);
    await pick(page, 'Science');
    const topics = (await optionValues(page, 'select-quiz-topic')).filter((t) => SCIENCE.includes(t));
    assert(topics.length === 7, topics.join(', '));
    for (const unit of SCIENCE) {
      await page.selectOption('#quiz-topic', unit);
      const text = await poolText(page);
      assert(text.includes('10 farklı örnek soru'), `${unit}: ${text.slice(-200)}`);
    }
    await context.close();
  });

  await check('[tr] a 10-question Üslü İfadeler quiz shows only that unit (with the approved sample) and is saved with its topic', async () => {
    const { context, page } = await open(browser);
    await pick(page, 'Mathematics', 'Üslü İfadeler');
    await tid(page, 'radio-quiz-count-10').check();
    await tid(page, 'button-start-quiz').click();
    assert((await tid(page, 'quiz-progress').getAttribute('aria-valuemax')) === '10', 'not 10 questions');
    const prompts = [];
    for (let i = 0; i < 10; i += 1) {
      prompts.push(await page.locator('[data-content="quiz"]').first().innerText());
      await page.locator('[data-testid^="button-quiz-answer-"]').first().click();
      if (i < 9) await tid(page, 'button-quiz-next').click();
    }
    assert(new Set(prompts).size === 10, 'repeated question');
    assert(prompts.some((p) => p.includes('Bir hücrenin çapı 0,00004')), 'approved sample missing');
    await tid(page, 'button-submit-quiz').click();
    await page.waitForTimeout(300);
    const saved = await page.evaluate((k) => localStorage.getItem(k), QUIZ_KEY);
    assert(saved && saved.includes('Üslü İfadeler') && saved.includes('8-mathematics-lgs-'), (saved || 'nothing saved').slice(0, 200));
    await context.close();
  });

  await check('[tr] Basınç has the approved hydraulic jack question with its answer', async () => {
    const { context, page } = await open(browser);
    await pick(page, 'Science', 'Basınç');
    await tid(page, 'radio-quiz-count-10').check();
    await tid(page, 'button-start-quiz').click();
    let found = false;
    for (let i = 0; i < 10 && !found; i += 1) {
      const text = await page.locator('[data-content="quiz"]').first().innerText();
      if (text.includes('hidrolik kriko')) {
        const answers = await page.locator('[data-testid^="button-quiz-answer-"]').allInnerTexts();
        assert(answers.some((a) => a.includes('Büyük pistonun yüzey alanını artırmak')), answers.join(' / '));
        found = true;
      } else {
        await page.locator('[data-testid^="button-quiz-answer-"]').first().click();
        if (i < 9) await tid(page, 'button-quiz-next').click();
      }
    }
    assert(found, 'hydraulic jack question not in the Basınç quiz');
    await context.close();
  });

  await check('[en] English mode: the unit questions are still in Turkish and each unit has 10', async () => {
    const { context, page } = await open(browser, { lang: 'en' });
    await pick(page, 'Science', 'Madde ve Endüstri');
    const text = await poolText(page);
    assert(/\b10\b/.test(text), text.slice(-200));
    await tid(page, 'radio-quiz-count-10').check();
    await tid(page, 'button-start-quiz').click();
    const prompt = await page.locator('[data-content="quiz"]').first().innerText();
    assert(/[çğıöşüÇĞİÖŞÜ]/.test(prompt), prompt);
    await context.close();
  });

  await check('[tr] phone: a Geometrik Cisimler question fits the screen (no sideways scrolling)', async () => {
    const { context, page } = await open(browser, { viewport: { width: 390, height: 844 } });
    await pick(page, 'Mathematics', 'Geometrik Cisimler');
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
  console.log(`\nstage31b1-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length || errors.length ? 1 : 0);
})();
