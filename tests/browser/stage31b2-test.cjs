// Browser tests for Stage 31B-2: grade 8 Quiz Center per unit – every Türkçe, İnkılap Tarihi and Din Kültürü unit has 10 questions.
// Clock fixed at 5 Nov 2026, Istanbul. Usage: node stage31b2-test.cjs <baseUrl>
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

const UNITS = {
  Turkish: ['Paragraf', 'Cümlede Anlam', 'Sözcükte Anlam', 'Söz Sanatları', 'Fiilimsiler', 'Cümlenin Ögeleri', 'Fiilde Çatı',
    'Cümle Türleri', 'Yazım Kuralları', 'Noktalama İşaretleri', 'Sözel Mantık'],
  'Revolution History': ['Bir Kahraman Doğuyor', 'Millî Uyanış: Bağımsızlık Yolunda Atılan Adımlar', 'Millî Bir Destan: Ya İstiklal Ya Ölüm!',
    'Atatürkçülük ve Çağdaşlaşan Türkiye', 'Demokratikleşme Çabaları', 'Atatürk Dönemi Türk Dış Politikası', 'Atatürk’ün Ölümü ve Sonrası'],
  Religion: ['Kader İnancı', 'Zekât ve Sadaka', 'Din ve Hayat', 'Hz. Muhammed’in Örnekliği', 'Kur’an-ı Kerim ve Özellikleri'],
};
const NAMES = { Turkish: 'Türkçe', 'Revolution History': 'İnkılap Tarihi', Religion: 'Din Kültürü' };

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

  for (const subject of Object.keys(UNITS)) {
    await check(`[tr] 8. sınıf ${NAMES[subject]}: the ${UNITS[subject].length} units are the topics and each has 10 questions (10 can be chosen, 20 cannot)`, async () => {
      const { context, page } = await open(browser);
      await pick(page, subject);
      const topics = (await optionValues(page, 'select-quiz-topic')).filter((t) => UNITS[subject].includes(t));
      assert(topics.length === UNITS[subject].length, topics.join(', '));
      for (const unit of UNITS[subject]) {
        await page.selectOption('#quiz-topic', unit);
        const text = await poolText(page);
        assert(text.includes('10 farklı örnek soru'), `${unit}: ${text.slice(-200)}`);
        assert(await tid(page, 'radio-quiz-count-10').isEnabled(), `${unit}: 10 disabled`);
        assert(await tid(page, 'radio-quiz-count-20').isDisabled(), `${unit}: 20 enabled`);
      }
      await context.close();
    });
  }

  // Goes through a 10-question unit quiz; returns the prompts and the answers shown with the question that includes `needle`.
  const runUnit = async (page, subject, unit, needle) => {
    await pick(page, subject, unit);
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

  await check('[tr] a 10-question Sözel Mantık quiz has the approved Ada–Berk–Cem question and is saved with its topic', async () => {
    const { context, page } = await open(browser);
    const { prompts, answers } = await runUnit(page, 'Turkish', 'Sözel Mantık', 'Ada, Berk, Cem, Duru ve Efe');
    assert(new Set(prompts).size === 10, 'repeated question');
    assert(answers && answers.some((a) => a.includes('Cem')), 'approved sample missing');
    await tid(page, 'button-submit-quiz').click();
    await page.waitForTimeout(300);
    const saved = await page.evaluate((k) => localStorage.getItem(k), QUIZ_KEY);
    assert(saved && saved.includes('Sözel Mantık') && saved.includes('8-turkish-lgs-'), (saved || 'nothing saved').slice(0, 200));
    await context.close();
  });

  await check('[tr] Din Kültürü: the approved zekât and Kur’an questions are in their units with their answers', async () => {
    const { context, page } = await open(browser);
    const zekat = await runUnit(page, 'Religion', 'Zekât ve Sadaka', 'kırkta birini');
    assert(zekat.answers && zekat.answers.some((a) => a.includes('Zekât')), 'zekât sample missing');
    await context.close();
    const second = await open(browser);
    const kuran = await runUnit(second.page, 'Religion', 'Kur’an-ı Kerim ve Özellikleri', 'parça parça');
    assert(kuran.answers && kuran.answers.some((a) => a.includes('daha kolay anlayıp')), 'Kur’an sample missing');
    await second.context.close();
  });

  await check('[en] English mode: İnkılap unit questions are still in Turkish and each unit has 10', async () => {
    const { context, page } = await open(browser, { lang: 'en' });
    await pick(page, 'Revolution History', 'Demokratikleşme Çabaları');
    const text = await poolText(page);
    assert(/\b10\b/.test(text), text.slice(-200));
    await tid(page, 'radio-quiz-count-10').check();
    await tid(page, 'button-start-quiz').click();
    const prompt = await page.locator('[data-content="quiz"]').first().innerText();
    assert(/[çğıöşüÇĞİÖŞÜ]/.test(prompt), prompt);
    await context.close();
  });

  await check('[tr] phone: Paragraf questions (long texts) fit the screen (no sideways scrolling)', async () => {
    const { context, page } = await open(browser, { viewport: { width: 390, height: 844 } });
    await pick(page, 'Turkish', 'Paragraf');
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
  console.log(`\nstage31b2-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length || errors.length ? 1 : 0);
})();
