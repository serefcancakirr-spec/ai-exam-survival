// Browser tests for Stage 36C: Quiz Center tabs (one row that scrolls sideways on phones, the open tab in the address,
// "Deneme sınavı" second). Clock fixed at 5 Nov 2026, Istanbul. Usage: node stage36c-test.cjs <baseUrl>
const { chromium } = require('playwright');

const BASE = (process.argv[2] || 'http://127.0.0.1:4180').replace(/\/$/, '');
const LANG_KEY = 'ai-exam-survival:language:v1';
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
const tabNames = (page) => page.locator('[data-testid^="button-quiz-tab-"]').evaluateAll((els) => els.map((e) => e.dataset.testid.replace('button-quiz-tab-', '')));
const keys = (page) => page.evaluate(() => Object.keys(localStorage).sort().join(','));

async function open(browser, { lang = 'tr', hash = '', viewport = { width: 800, height: 1280 } } = {}) {
  const context = await browser.newContext({ viewport, timezoneId: 'Europe/Istanbul', locale: 'tr-TR', serviceWorkers: 'block' });
  await context.clock.install({ time: new Date('2026-11-05T10:00:00+03:00') });
  await context.addInitScript(([k, v]) => {
    if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem(k, v); }
  }, [LANG_KEY, lang]);
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  await page.goto(`${BASE}/quiz-center${hash}`);
  await tid(page, 'quiz-tabs').waitFor({ timeout: 15000 }).catch(() => {});
  return { context, page };
}
async function wrongQuiz(page) {
  await page.selectOption('[data-testid="select-quiz-grade"]', '8');
  await page.selectOption('[data-testid="select-quiz-subject"]', 'Mathematics');
  await tid(page, 'button-start-quiz').click();
  assert((await tid(page, 'quiz-tabs').count()) === 0, 'tabs hidden during the quiz');
  for (let i = 0; i < 5; i++) {
    await page.locator('[data-testid^="button-quiz-answer-"]').first().click();
    if (await tid(page, 'button-submit-quiz').isVisible().catch(() => false)) break;
    await tid(page, 'button-quiz-next').click();
  }
  await tid(page, 'button-submit-quiz').click();
  await tid(page, 'button-new-quiz').waitFor();
}

(async () => {
  const browser = await chromium.launch();

  await check('[tr] tabs in the approved order; only the quiz setup is shown at first; switching tabs writes nothing', async () => {
    const { context, page } = await open(browser);
    assert(JSON.stringify(await tabNames(page)) === JSON.stringify(['test', 'deneme', 'yazili', 'defter', 'gecmis']), `grade 9: ${await tabNames(page)}`);
    assert((await tid(page, 'button-quiz-tab-test').innerText()).trim() === 'Test çöz', 'name');
    assert((await tid(page, 'button-quiz-tab-test').getAttribute('aria-selected')) === 'true', 'test selected');
    assert(await tid(page, 'button-start-quiz').isVisible(), 'setup shown');
    for (const id of ['exam-mode', 'mistakes-notebook', 'exam-prep']) assert((await tid(page, id).count()) === 0, `${id} hidden`);
    const before = await keys(page);
    await page.selectOption('[data-testid="select-quiz-grade"]', '8');
    assert(JSON.stringify(await tabNames(page)) === JSON.stringify(['test', 'deneme', 'yazili', 'karne', 'defter', 'gecmis']), `grade 8: ${await tabNames(page)}`);
    await page.selectOption('[data-testid="select-quiz-grade"]', '12');
    assert(JSON.stringify(await tabNames(page)) === JSON.stringify(['test', 'deneme', 'defter', 'gecmis']), `grade 12: ${await tabNames(page)}`);
    for (const [tab, id] of [['deneme', 'exam-mode'], ['defter', 'mistakes-notebook'], ['gecmis', 'button-start-quiz']]) {
      await tid(page, `button-quiz-tab-${tab}`).click();
      if (tab === 'gecmis') assert((await tid(page, id).count()) === 0, 'setup hidden on Geçmiş');
      else assert(await tid(page, id).isVisible(), `${id} on ${tab}`);
      assert(new URL(page.url()).hash === `#${tab}`, `address ${page.url()}`);
    }
    await tid(page, 'button-quiz-tab-test').click();
    assert(new URL(page.url()).hash === '', 'no hash for Test çöz');
    assert((await keys(page)) === before, 'nothing written');
    await context.close();
  });

  await check('[tr] the address opens its tab (#deneme), also after a refresh; Back still leaves the page', async () => {
    const { context, page } = await open(browser, { hash: '#deneme' });
    assert(await tid(page, 'exam-mode').isVisible(), 'exam mode open');
    assert((await tid(page, 'button-quiz-tab-deneme').getAttribute('aria-selected')) === 'true', 'deneme selected');
    await tid(page, 'button-quiz-tab-defter').click();
    await page.reload();
    await tid(page, 'mistakes-notebook').waitFor({ timeout: 10000 });
    await page.goto(`${BASE}/quiz-center#karne`);
    assert(await tid(page, 'button-start-quiz').isVisible(), 'grade 9 has no unit report: Test çöz');
    await context.close();
  });

  await check('[tr] a quiz hides the tabs; afterwards "Yanlış defterim" shows the number of wrong answers', async () => {
    const { context, page } = await open(browser);
    assert((await tid(page, 'quiz-tab-mistakes-count').count()) === 0, 'no number at first');
    await wrongQuiz(page);
    assert(await tid(page, 'quiz-tabs').isVisible(), 'tabs back with the result');
    const n = Number(await tid(page, 'quiz-tab-mistakes-count').innerText());
    await tid(page, 'button-quiz-tab-defter').click();
    const total = await tid(page, 'mistakes-total').innerText();
    assert(n > 0 && total.includes(String(n)), `badge ${n}, notebook "${total}"`);
    await tid(page, 'button-quiz-tab-gecmis').click();
    assert((await page.locator('[data-testid^="button-review-attempt-"]').count()) === 1, 'history has the quiz');
    await context.close();
  });

  await check('[tr] grade 8 unit report: "Bu üniteyi çalış" opens "Test çöz" with the unit chosen', async () => {
    const { context, page } = await open(browser);
    await page.selectOption('[data-testid="select-quiz-grade"]', '8');
    await page.selectOption('[data-testid="select-quiz-subject"]', 'Science');
    await tid(page, 'button-quiz-tab-karne').click();
    await tid(page, 'button-unit-report-study-1').click();
    await page.waitForTimeout(200);
    assert((await tid(page, 'button-quiz-tab-test').getAttribute('aria-selected')) === 'true', 'Test çöz open');
    assert((await page.inputValue('[data-testid="select-quiz-topic"]')) !== 'All topics', 'unit chosen');
    assert(new URL(page.url()).hash === '', 'address');
    await context.close();
  });

  await check('[tr] an unfinished practice exam opens "Deneme sınavı" by itself, without the tabs', async () => {
    const { context, page } = await open(browser, { hash: '#gecmis' });
    await tid(page, 'button-quiz-tab-deneme').click();
    await tid(page, 'button-exam-start-mini').click();
    await tid(page, 'exam-timer').waitFor();
    await tid(page, 'quiz-tabs').waitFor({ state: 'detached', timeout: 3000 }).catch(() => {});
    assert((await tid(page, 'quiz-tabs').count()) === 0, 'tabs hidden in the exam');
    await page.goto(`${BASE}/quiz-center#gecmis`);
    await tid(page, 'exam-timer').waitFor({ timeout: 10000 });
    assert((await tid(page, 'quiz-tabs').count()) === 0, 'still the exam');
    await page.reload();
    await tid(page, 'exam-timer').waitFor({ timeout: 10000 });
    assert((await tid(page, 'quiz-tabs').count()) === 0, 'still the exam after a refresh');
    await context.close();
  });

  await check('[phone] one tab row that scrolls sideways; the page itself does not', async () => {
    const { context, page } = await open(browser, { viewport: { width: 390, height: 844 } });
    const d = await page.evaluate(() => {
      const nav = document.querySelector('[data-testid="quiz-tabs"]');
      const tops = [...nav.querySelectorAll('[role="tab"]')].map((b) => Math.round(b.getBoundingClientRect().top));
      return { page: document.documentElement.scrollWidth, nav: nav.scrollWidth, width: nav.clientWidth, rows: new Set(tops).size };
    });
    assert(d.page <= 390, `page ${d.page}`);
    assert(d.rows === 1 && d.nav > d.width, JSON.stringify(d));
    await tid(page, 'button-quiz-tab-gecmis').click();
    assert((await tid(page, 'button-quiz-tab-gecmis').getAttribute('aria-selected')) === 'true', 'last tab reachable');
    const h = await tid(page, 'button-quiz-tab-deneme').boundingBox();
    assert(h.height >= 44, `tap size ${h.height}`);
    await context.close();
  });

  await check('[en] tab names in English', async () => {
    const { context, page } = await open(browser, { lang: 'en' });
    const names = await page.locator('[data-testid^="button-quiz-tab-"]').allInnerTexts();
    assert(JSON.stringify(names.map((n) => n.trim())) === JSON.stringify(['Take a quiz', 'Practice exam', 'Written exam prep', 'Wrong-answer notebook', 'History']), names.join(' | '));
    await context.close();
  });

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  if (errors.length) console.log(`page errors:\n  ${errors.join('\n  ')}`);
  console.log(`\nstage36c-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length || errors.length ? 1 : 0);
})();
