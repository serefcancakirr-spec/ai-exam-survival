// Browser tests for Stage 35C: focus mode (full screen, screen kept on, leaving the page counted, Android screen pinning steps)
// in the focus timer, a quiz in progress and a practice exam. Nothing is saved. Clock fixed at 5 Nov 2026, Istanbul.
// Usage: node stage35c-test.cjs <baseUrl>
const { chromium } = require('playwright');
const { openQuizTab } = require('./quiz-tab.cjs');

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

async function open(browser, { lang = 'tr', viewport = { width: 800, height: 1280 }, path = '/study-planner' } = {}) {
  const context = await browser.newContext({ viewport, timezoneId: 'Europe/Istanbul', locale: 'tr-TR', reducedMotion: 'reduce' });
  await context.clock.install({ time: new Date('2026-11-05T10:00:00+03:00') });
  await context.addInitScript(([k, v]) => {
    if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem(k, v); }
    // Count the screen lock requests (the real one needs a visible tab).
    window.__wakeLocks = 0;
    Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: { request: async () => { window.__wakeLocks += 1; return { release: async () => {} }; } } });
  }, [LANG_KEY, lang]);
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  await page.goto(BASE + path);
  await page.waitForSelector('#root *');
  await page.waitForTimeout(300);
  return { context, page };
}
// Another app or tab, then back (the browser's own visibility events).
async function leaveAndComeBack(page) {
  await page.evaluate(() => {
    const set = (v) => Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => v });
    set('hidden');
    document.dispatchEvent(new Event('visibilitychange'));
    set('visible');
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await page.waitForTimeout(100);
}
const keys = (page) => page.evaluate(() => Object.keys(localStorage).sort());

(async () => {
  const browser = await chromium.launch();

  await check('[tr] focus timer: the box, the pinning steps; "Odak modunu başlat" starts a block, full screen and the screen lock', async () => {
    const { context, page } = await open(browser);
    const box = tid(page, 'focus-mode-box-timer');
    assert((await box.innerText()).includes('Odak modu'), 'box');
    await tid(page, 'focus-pinning-guide-timer').locator('summary').click();
    // The steps are drawn once the box is open (Stage 35C fix), so wait for them.
    await tid(page, 'focus-pinning-guide-timer').locator('ol, ul').first().waitFor({ timeout: 5000 }).catch(() => {});
    const guide = await tid(page, 'focus-pinning-guide-timer').innerText();
    for (const part of ['Tableti tamamen kilitlemek ister misin?', 'Bir web sitesi tableti kilitleyemez', 'Ayarlar → Güvenlik', 'Sabitle', 'Geri ve Genel bakış']) assert(guide.includes(part), `${part}: ${guide}`);
    assert((await tid(page, 'focus-mode-bar').count()) === 0, 'no bar before start');
    await tid(page, 'button-focus-mode-start-timer').click();
    await page.waitForTimeout(300);
    assert((await tid(page, 'focus-timer').getAttribute('data-status')) === 'running', 'block started');
    assert((await tid(page, 'focus-mode-bar').innerText()).includes('Odak modu açık'), 'bar');
    assert((await tid(page, 'focus-mode-leaves').innerText()) === '0 kez çıktın', 'count');
    assert(await page.evaluate(() => Boolean(document.fullscreenElement)), 'full screen');
    assert((await page.evaluate(() => window.__wakeLocks)) >= 1, 'screen lock asked for');
    assert(await tid(page, 'button-focus-mode-start-timer').isDisabled(), 'start disabled while on');
    await context.close();
  });

  await check('[tr] leaving the page: "Tekrar hoş geldin!" with the count; "Odaktan çık" ends it with a message; nothing saved', async () => {
    const { context, page } = await open(browser);
    const before = await keys(page);
    await tid(page, 'button-focus-mode-start-timer').click();
    await leaveAndComeBack(page);
    const back = await tid(page, 'focus-mode-return').innerText();
    assert(back.includes('Tekrar hoş geldin!') && back.includes('Odaktan 1 kez çıktın. Kaldığın yerden devam edelim.'), back);
    await tid(page, 'button-focus-mode-continue').click();
    assert((await tid(page, 'focus-mode-return').count()) === 0, 'closed');
    await leaveAndComeBack(page);
    await tid(page, 'button-focus-mode-continue').click();
    assert((await tid(page, 'focus-mode-leaves').innerText()) === '2 kez çıktın', 'count 2');
    await tid(page, 'button-focus-mode-stop').click();
    await page.waitForTimeout(200);
    assert((await tid(page, 'focus-mode-summary').innerText()).includes('Odak modu kapandı. Odaktan 2 kez çıktın.'), 'summary');
    assert(!(await page.evaluate(() => Boolean(document.fullscreenElement))), 'left full screen');
    await tid(page, 'button-focus-mode-close').click();
    assert((await tid(page, 'focus-mode-bar').count()) === 0, 'bar gone');
    await leaveAndComeBack(page);
    assert((await tid(page, 'focus-mode-return').count()) === 0, 'not counted when off');
    assert(JSON.stringify(await keys(page)) === JSON.stringify(before), 'saved: ' + (await keys(page)).join(','));
    await context.close();
  });

  await check('[tr] a finished study block ends focus mode: "25 dakikalık odak bloğu bitti … 0 kez çıktın. Harika!"', async () => {
    const { context, page } = await open(browser);
    await tid(page, 'button-focus-mode-start-timer').click();
    await page.clock.fastForward('25:01');
    await page.waitForTimeout(400);
    const text = await tid(page, 'focus-mode-summary').innerText();
    assert(text.includes('25 dakikalık odak bloğu bitti. Bu blokta odaktan 0 kez çıktın. Harika!'), text);
    await context.close();
  });

  await check('[tr] Quiz Center: focus mode during a quiz; handing in ends it with "Test bitti …"', async () => {
    const { context, page } = await open(browser, { path: '/quiz-center' });
    assert((await tid(page, 'button-focus-mode-start-quiz').count()) === 0, 'not before a quiz');
    await openQuizTab(page, 'test');
    await tid(page, 'button-start-quiz').click();
    await tid(page, 'button-focus-mode-start-quiz').click();
    await leaveAndComeBack(page);
    await tid(page, 'button-focus-mode-continue').click();
    const total = Number(await tid(page, 'quiz-progress').getAttribute('aria-valuemax'));
    for (let i = 0; i < total; i += 1) {
      await page.locator('[data-testid^="button-quiz-answer-"]').first().click();
      if (i < total - 1) await tid(page, 'button-quiz-next').click();
    }
    await tid(page, 'button-submit-quiz').click();
    await page.waitForTimeout(300);
    assert((await tid(page, 'focus-mode-summary').innerText()).includes('Test bitti. Bu testte odaktan 1 kez çıktın.'), 'quiz summary');
    await context.close();
  });

  await check('[tr] practice exam: focus mode during the exam; finishing ends it with "Deneme bitti …"', async () => {
    const { context, page } = await open(browser, { path: '/quiz-center' });
    await openQuizTab(page, 'deneme');
    await tid(page, 'button-exam-start-mini').click();
    await page.waitForTimeout(200);
    await tid(page, 'button-focus-mode-start-exam').click();
    assert(await tid(page, 'focus-mode-bar').isVisible(), 'bar');
    await tid(page, 'button-exam-finish').click();
    await tid(page, 'button-exam-finish-confirm').click();
    await page.waitForTimeout(300);
    assert((await tid(page, 'focus-mode-summary').innerText()).includes('Deneme bitti. Bu denemede odaktan 0 kez çıktın. Harika!'), 'exam summary');
    await context.close();
  });

  await check('[en] English mode and phone: texts in English, the bar fits the screen', async () => {
    const { context, page } = await open(browser, { lang: 'en', viewport: { width: 360, height: 760 } });
    await tid(page, 'button-focus-mode-start-timer').click();
    await page.waitForTimeout(200);
    assert((await tid(page, 'focus-mode-bar').innerText()).includes('Focus mode is on'), 'bar');
    const box = await tid(page, 'focus-mode-bar').boundingBox();
    assert(box.x >= 0 && box.x + box.width <= 360, JSON.stringify(box));
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'no sideways scrolling');
    await context.close();
  });

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  if (errors.length) console.log(`page errors:\n  ${errors.join('\n  ')}`);
  console.log(`\nstage35c-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length || errors.length ? 1 : 0);
})();
