// Browser tests for Stage 43: three full TYT practice exams (set 1 = Stage 22A, sets 2 and 3 from the Stage 42 topic questions).
// Clock fixed at 5 Nov 2026 10:00 Istanbul. Usage: node stage22c-test.cjs <baseUrl>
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

  await check('[tr] TYT group shows the note about three full TYTs; a visit saves nothing', async () => {
    const { context, page } = await open(browser);
    assert((await tid(page, 'exam-tyt-note').innerText()).includes('Üç farklı tam TYT'), 'note');
    assert((await tid(page, 'exam-tyt-note').innerText()).includes('konu konu'), 'note names the topic questions');
    assert((await saved(page)) === null, 'nothing saved by a visit');
    await context.close();
  });

  await check('[en] the note in English', async () => {
    const { context, page } = await open(browser, { lang: 'en' });
    assert((await tid(page, 'exam-tyt-note').innerText()).includes('three different full TYTs'), 'note');
    await context.close();
  });

  await check('full TYTs come in turn: set 1 (Stage 22A), then sets 2 and 3 from the topic questions', async () => {
    const { context, page } = await open(browser);
    const firsts = [];
    for (let i = 0; i < 3; i += 1) {
      await tid(page, 'button-exam-start-full').click();
      const ids = (await saved(page)).current.questionIds;
      assert(ids.length === 120 && new Set(ids).size === 120, 'full exam has 120 different questions');
      firsts.push(ids);
      await tid(page, 'button-exam-finish').click();
      await tid(page, 'button-exam-finish-confirm').click();
      await page.waitForTimeout(150);
      await page.reload();
      await page.waitForTimeout(200);
    }
    assert(firsts[0][0] === 'tyt-turkce-1', 'set 1 first: ' + firsts[0][0]);
    assert(firsts[1].every((id) => /-x\d+$/.test(id)) && firsts[2].every((id) => /-x\d+$/.test(id)), 'sets 2 and 3 = topic questions');
    assert(new Set(firsts.flat()).size === 360, 'no repeats across the three');
    assert((await saved(page)).results.length === 3, 'three results saved');
    await context.close();
  });

  await check('the first mini exam is the first quarter of set 1 and shows its question', async () => {
    const { context, page } = await open(browser);
    await page.evaluate(([k]) => localStorage.setItem(k, JSON.stringify({ version: 1, results: [], current: null })), [EXAM_KEY]);
    await tid(page, 'button-exam-start-mini').click();
    const first = (await saved(page)).current.questionIds[0];
    assert(first === 'tyt-turkce-1', 'first mini = quarter 1 of set 1: ' + first);
    assert((await tid(page, 'exam-question').innerText()).length > 20, 'question shown');
    await context.close();
  });

  await check('no page errors', async () => {
    assert(errors.length === 0, errors.slice(0, 3).join(' | '));
  });

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  console.log(`\nstage43-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length ? 1 : 0);
})();
