// Browser tests for Stage 45: three full AYT practice exams (set 1 = Stage 22B, sets 2 and 3 from the Stage 44 topic questions).
// Clock fixed at 5 Nov 2026 10:00 Istanbul. Usage: node stage45-test.cjs <baseUrl>
const { chromium } = require('playwright');

const BASE = (process.argv[2] || 'http://127.0.0.1:4180').replace(/\/$/, '');
const LANG_KEY = 'ai-exam-survival:language:v1';
const EXAM_KEY = 'ai-exam-survival:exam-mode:v1';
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
const saved = (page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) || 'null'), EXAM_KEY);

async function open(browser, { lang = 'tr', viewport = { width: 800, height: 1280 } } = {}) {
  const context = await browser.newContext({ viewport, timezoneId: 'Europe/Istanbul', locale: 'tr-TR', reducedMotion: 'reduce' });
  await context.clock.install({ time: new Date('2026-11-05T10:00:00+03:00') });
  await context.addInitScript(([key, value]) => {
    try {
      if (!sessionStorage.getItem('seeded')) {
        sessionStorage.setItem('seeded', '1');
        localStorage.setItem(key, value);
      }
    } catch {
      // no storage
    }
  }, [LANG_KEY, lang]);
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  await page.goto(BASE + '/quiz-center#deneme');
  await page.waitForTimeout(300);
  return { context, page };
}
// Stage 40: the Quiz Center tab row is hidden one render after the exam starts; wait for it before reading the exam's own tabs.
const tabs = async (page) => {
  await page.locator('[data-testid="quiz-tabs"]').waitFor({ state: 'detached', timeout: 3000 }).catch(() => {});
  return page.locator('[role="tab"]').allInnerTexts();
};


(async () => {
  const browser = await chromium.launch();

  await check('[tr] full AYT group shows the note about three AYTs; a visit saves nothing', async () => {
    const { context, page } = await open(browser);
    const note = await tid(page, 'exam-ayt-note').innerText();
    assert(note.includes('Üç farklı AYT') && note.includes('konu konu'), note);
    assert((await saved(page)) === null, 'nothing saved by a visit');
    await context.close();
  });

  await check('[en] the note in English', async () => {
    const { context, page } = await open(browser, { lang: 'en' });
    assert((await tid(page, 'exam-ayt-note').innerText()).includes('three different AYTs'), 'note');
    await context.close();
  });

  const finish = async (page) => {
    await tid(page, 'button-exam-finish').click();
    await tid(page, 'button-exam-finish-confirm').click();
    await page.waitForTimeout(150);
    await page.reload();
    await page.waitForTimeout(200);
  };

  await check('full AYTs come in turn: set 1 (Stage 22B), then sets 2 and 3 from the topic questions', async () => {
    const { context, page } = await open(browser);
    const sets = [];
    for (let i = 0; i < 3; i += 1) {
      await tid(page, 'button-exam-start-ayt-full').click();
      const ids = (await saved(page)).current.questionIds;
      assert(ids.length === 160 && new Set(ids).size === 160, 'full AYT has 160 different questions');
      sets.push(ids);
      await finish(page);
    }
    assert(sets[0].every((id) => !/-x\d+$/.test(id)), 'set 1 = the earlier questions');
    assert(sets[1].every((id) => /-x\d+$/.test(id)) && sets[2].every((id) => /-x\d+$/.test(id)), 'sets 2 and 3 = topic questions');
    assert(new Set(sets.flat()).size === 480, 'no repeats across the three');
    const data = await saved(page);
    assert(data.results.length === 3 && data.results.every((r) => r.sections.length === 4), 'three results with four tests');
    await context.close();
  });

  await check('the AYT Matematik test brings set 2 the second time and shows its question', async () => {
    const { context, page } = await open(browser);
    await tid(page, 'button-exam-start-ayt-mat').click();
    const first = (await saved(page)).current.questionIds;
    assert(first.length === 40 && first.every((id) => /^ayt-matematik-\d+$/.test(id)), 'first = set 1');
    await finish(page);
    await tid(page, 'button-exam-start-ayt-mat').click();
    const second = (await saved(page)).current.questionIds;
    assert(second.length === 40 && second.every((id) => /^ayt-matematik-x\d+$/.test(id)), 'second = set 2: ' + second[0]);
    assert((await tabs(page)).some((t) => t.includes('0/40')), 'tab 0/40');
    assert((await tid(page, 'exam-question').innerText()).length > 20, 'question shown');
    await context.close();
  });

  await check('Sözel mini: Edebiyat–Sosyal-1 20 + Sosyal-2 20, half of set 1 first', async () => {
    const { context, page } = await open(browser);
    await tid(page, 'button-exam-start-ayt-soz-mini').click();
    const ids = (await saved(page)).current.questionIds;
    assert(ids.length === 40 && ids.every((id) => !/-x\d+$/.test(id)), 'set 1 half');
    const t = await tabs(page);
    assert(t.filter((x) => x.includes('0/20')).length === 2, t.join(' | '));
    await context.close();
  });

  await check('no page errors', async () => {
    assert(errors.length === 0, errors.slice(0, 3).join(' | '));
  });

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  console.log(`\nstage45-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length ? 1 : 0);
})();
