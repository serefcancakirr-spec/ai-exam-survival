// Browser tests for Stage 36D: "Hata bildir" under every answered question (Quiz Center review, Yanlış defterim, practice exam
// review, Yazılıya hazırlık after the model answer). The e-mail app opens with a ready message (mailto:) or the text is copied.
// Nothing is saved. Clock fixed at 5 Nov 2026, Istanbul. Usage: node stage36d-test.cjs <baseUrl>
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
const snapshot = (page) => page.evaluate(() => JSON.stringify(Object.keys(localStorage).sort().map((k) => [k, localStorage.getItem(k)])));
const mailBody = async (page) => {
  const href = await tid(page, 'link-report-mail').getAttribute('href');
  const url = new URL(href);
  return { to: url.pathname, subject: url.searchParams.get('subject'), body: url.searchParams.get('body') };
};
async function quiz(page, grade, subject) {
  await openQuizTab(page, 'test');
  await page.selectOption('[data-testid="select-quiz-grade"]', grade);
  await page.selectOption('[data-testid="select-quiz-subject"]', subject);
  await tid(page, 'button-start-quiz').click();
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

  await check('[tr] quiz review: every question has "Hata bildir"; the window needs a kind; the e-mail names the question; nothing is saved', async () => {
    const { context, page } = await open(browser);
    await quiz(page, '9', 'Physics');
    const reviews = tid(page, 'quiz-review-question');
    const n = await reviews.count();
    assert(n === 5 && (await reviews.locator('[data-testid="button-report-error"]').count()) === 5, `buttons ${n}`);
    const before = await snapshot(page);
    const button = reviews.nth(1).locator('[data-testid="button-report-error"]');
    assert((await button.innerText()).trim() === 'Hata bildir', 'name');
    const id = await button.getAttribute('data-question-id');
    assert(/^9-physics-/.test(id), id);
    await button.click();
    assert(await tid(page, 'report-dialog').isVisible(), 'window');
    assert((await tid(page, 'report-question-id').innerText()).includes(`Soru 2. Kimliği: ${id}`), await tid(page, 'report-question-id').innerText());
    assert((await tid(page, 'link-report-mail').count()) === 0 && (await tid(page, 'link-report-mail-disabled').isDisabled()), 'mail waits for a kind');
    assert(await tid(page, 'button-report-copy').isDisabled(), 'copy waits for a kind');
    assert(await tid(page, 'report-pick-kind').isVisible(), 'hint');
    const kinds = await page.locator('[data-testid^="button-report-kind-"]').allInnerTexts();
    assert(JSON.stringify(kinds.map((k) => k.trim())) === JSON.stringify(['Cevap yanlış', 'Açıklama hatalı', 'Yazım/dil hatası', 'Soru anlaşılmıyor', 'Diğer']), kinds.join('|'));
    await tid(page, 'button-report-kind-explanation').click();
    assert((await tid(page, 'button-report-kind-explanation').getAttribute('aria-pressed')) === 'true', 'pressed');
    await tid(page, 'report-note').fill('Açıklamada birim eksik & yanlış?');
    const m = await mailBody(page);
    assert(m.to === 'aiexamsurvival@gmail.com', m.to);
    assert(m.subject === `Hata bildirimi · ${id} · Açıklama hatalı`, m.subject);
    for (const part of ['Hata türü: Açıklama hatalı', 'Not: Açıklamada birim eksik & yanlış?', `Soru kimliği: ${id}`, 'Sınıf: 9 · Ders: Fizik', 'Öğrenme çıktısı: FİZ.9.', 'Bölüm: Test Merkezi · inceleme', 'Uygulamadaki doğru cevap: ', 'Öğrencinin cevabı: A) ']) {
      assert(m.body.includes(part), `missing "${part}"`);
    }
    const prompt = (await reviews.nth(1).locator('p.font-bold').first().innerText()).trim();
    assert(m.body.includes(`Soru: ${prompt.slice(0, 40)}`), 'question text as shown');
    await page.keyboard.press('Escape');
    assert((await tid(page, 'report-dialog').count()) === 0, 'Escape closes');
    assert(await page.evaluate(() => document.activeElement && document.activeElement.dataset.testid === 'button-report-error'), 'focus back on the button');
    await button.click();
    await tid(page, 'report-overlay').click({ position: { x: 5, y: 5 } });
    assert((await tid(page, 'report-dialog').count()) === 0, 'tap outside closes');
    assert((await snapshot(page)) === before, 'nothing saved');
    await context.close();
  });

  await check('[tr] "Metni kopyala" copies the address, subject and text; the e-mail button shows a thank-you note', async () => {
    const { context, page } = await open(browser);
    await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE });
    await quiz(page, '8', 'Science');
    await tid(page, 'button-report-error').first().click();
    await tid(page, 'button-report-kind-answer').click();
    await tid(page, 'button-report-copy').click();
    await tid(page, 'report-copied').waitFor();
    const text = await page.evaluate(() => navigator.clipboard.readText());
    assert(text.startsWith('Kime: aiexamsurvival@gmail.com\nKonu: Hata bildirimi · 8-science-') && text.includes('Hata türü: Cevap yanlış'), text.slice(0, 160));
    await page.evaluate(() => document.querySelector('[data-testid="link-report-mail"]').addEventListener('click', (e) => e.preventDefault()));
    await tid(page, 'link-report-mail').click();
    assert((await tid(page, 'report-mailed').innerText()).includes('“Gönder”e basmayı unutma'), 'thank you');
    await context.close();
  });

  await check('[tr] practice exam review and Yanlış defterim have the button too; blanks are said', async () => {
    const { context, page } = await open(browser, { hash: '#deneme' });
    await tid(page, 'button-exam-start-mini').click();
    await tid(page, 'button-exam-finish').click();
    await tid(page, 'button-exam-finish-confirm').click();
    const item = tid(page, 'exam-review-item').first();
    await item.waitFor();
    assert((await tid(page, 'exam-review-item').locator('[data-testid="button-report-error"]').count()) === (await tid(page, 'exam-review-item').count()), 'every review item');
    await item.locator('[data-testid="button-report-error"]').click();
    await tid(page, 'button-report-kind-typo').click();
    const m = await mailBody(page);
    assert(/Soru kimliği: tyt-/.test(m.body) && m.body.includes('Bölüm: Deneme sınavı · inceleme') && m.body.includes('Öğrencinin cevabı: boş') && m.body.includes('E) '), m.body.slice(0, 300));
    await tid(page, 'button-report-close').click();
    await tid(page, 'button-exam-back').click();
    await quiz(page, '9', 'Physics');
    await openQuizTab(page, 'defter');
    const start = page.locator('[data-testid^="button-mistakes-start-quiz-9-physics"]');
    if (await start.count()) {
      await start.first().click();
      for (let i = 0; i < 10; i++) {
        await page.locator('[data-testid^="button-mistakes-answer-"]').first().click();
        if (await tid(page, 'button-mistakes-finish').isVisible().catch(() => false)) break;
        await tid(page, 'button-mistakes-next').click();
      }
      await tid(page, 'button-mistakes-finish').click();
      const items = tid(page, 'mistakes-review-item');
      assert((await items.locator('[data-testid="button-report-error"]').count()) === (await items.count()) && (await items.count()) > 0, 'notebook review');
      await items.first().locator('[data-testid="button-report-error"]').click();
      await tid(page, 'button-report-kind-other').click();
      const n = await mailBody(page);
      assert(n.body.includes('Bölüm: Yanlış defterim') && /Soru kimliği: 9-physics-/.test(n.body), n.body.slice(0, 300));
    } else {
      throw new Error('no wrong answers to put in the notebook');
    }
    await context.close();
  });

  await check('[tr] Yazılıya hazırlık: the button shows only after the model answer; the e-mail has the model answer', async () => {
    const { context, page } = await open(browser);
    await openQuizTab(page, 'test');
    await page.selectOption('[data-testid="select-quiz-grade"]', '8');
    await page.selectOption('[data-testid="select-quiz-subject"]', 'Science');
    await openQuizTab(page, 'yazili');
    await tid(page, 'button-prep-unit-1').click();
    await tid(page, 'button-prep-open').click();
    assert((await tid(page, 'button-report-error').count()) === 0, 'not before the answer');
    await tid(page, 'button-prep-show').click();
    await tid(page, 'exam-prep-model').locator('[data-testid="button-report-error"]').click();
    await tid(page, 'button-report-kind-unclear').click();
    const m = await mailBody(page);
    assert(/Soru kimliği: yazili8-science-/.test(m.body) && m.body.includes('Örnek cevap: ') && m.body.includes('Bölüm: Yazılıya hazırlık · açık uçlu') && m.body.includes('Sınıf: 8'), m.body.slice(0, 400));
    await context.close();
  });

  await check('[tr] phone: the window fits the screen, buttons are big enough', async () => {
    const { context, page } = await open(browser, { viewport: { width: 390, height: 844 } });
    await quiz(page, '10', 'Biology');
    await tid(page, 'button-report-error').first().click();
    await tid(page, 'button-report-kind-answer').click();
    const box = await tid(page, 'report-dialog').boundingBox();
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    assert(box.x >= 0 && box.x + box.width <= 390 && sw <= 390, `${JSON.stringify(box)} ${sw}`);
    for (const id of ['link-report-mail', 'button-report-copy', 'button-report-kind-answer', 'button-report-close']) {
      const b = await tid(page, id).boundingBox();
      assert(b.height >= 40, `${id} ${b.height}`);
    }
    await context.close();
  });

  await check('[en] English texts; the e-mail stays Turkish for the teacher', async () => {
    const { context, page } = await open(browser, { lang: 'en' });
    await quiz(page, '9', 'Chemistry');
    assert((await tid(page, 'button-report-error').first().innerText()).trim() === 'Report a mistake', 'button');
    await tid(page, 'button-report-error').first().click();
    assert((await tid(page, 'report-dialog').innerText()).includes('What is wrong?'), 'title');
    await tid(page, 'button-report-kind-answer').click();
    assert((await tid(page, 'link-report-mail').innerText()).trim() === 'Prepare the e-mail', 'mail');
    const m = await mailBody(page);
    assert(m.body.startsWith('Hata türü: Cevap yanlış'), m.body.slice(0, 40));
    await context.close();
  });

  await check('[tr] About: the privacy list says what "Hata bildir" sends', async () => {
    const { context, page } = await open(browser);
    await page.goto(`${BASE}/about`);
    assert((await page.locator('body').innerText()).includes('“Hata bildir”e dokunursan site hiçbir şey göndermez'), 'privacy8');
    await context.close();
  });

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  if (errors.length) console.log(`page errors:\n  ${errors.join('\n  ')}`);
  console.log(`\nstage36d-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length || errors.length ? 1 : 0);
})();
