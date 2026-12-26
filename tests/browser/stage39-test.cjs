// Browser tests for Stage 39A: fixes before promoting the site (new texts, "Çalışma Koçu", no made-up avatars, no text under 12px).
// Clock fixed at 5 Nov 2026, Istanbul. Usage: node stage39-test.cjs <baseUrl>
const { chromium } = require('playwright');

const BASE = (process.argv[2] || 'http://127.0.0.1:4180').replace(/\/$/, '');
const results = [];
async function check(name, fn) {
  try { await fn(); results.push({ name, ok: true }); } catch (e) { results.push({ name, ok: false, detail: String(e.message || e).split('\n').slice(0, 6).join(' | ') }); }
}
const assert = (c, m) => { if (!c) throw new Error(m); };
const tid = (page, id) => page.locator(`[data-testid="${id}"]`);
const PAGES = ['/', '/study-planner', '/quiz-center', '/smart-flashcards', '/exam-calendar', '/ai-study-coach', '/progress-tracker', '/dictionary', '/about'];

async function open(browser, { lang = 'tr', viewport = { width: 390, height: 844 } } = {}) {
  const context = await browser.newContext({ viewport, timezoneId: 'Europe/Istanbul', locale: 'tr-TR' });
  await context.clock.install({ time: new Date('2026-11-05T10:00:00+03:00') });
  await context.addInitScript((lang) => { if (lang === 'en') localStorage.setItem('ai-exam-survival:language:v1', 'en'); }, lang);
  return { context, page: await context.newPage() };
}
const smallText = (page) => page.evaluate(() => {
  const bad = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const n = walker.currentNode; const el = n.parentElement;
    if (!n.textContent.trim() || !el || el.closest('[aria-hidden="true"], svg, .sr-only')) continue;
    if (!el.getClientRects().length) continue;
    const s = getComputedStyle(el);
    if (s.visibility === 'hidden' || s.display === 'none') continue;
    if (parseFloat(s.fontSize) < 12) bad.push(`${n.textContent.trim().slice(0, 30)} (${s.fontSize})`);
  }
  return bad;
});

(async () => {
  const browser = await chromium.launch();

  await check('[tr] home: middle and high school badge, no made-up user avatars, coach card says "Çalışma Koçu"', async () => {
    const { context, page } = await open(browser);
    await page.goto(BASE + '/');
    const body = await page.locator('main, body').first().innerText();
    assert(body.includes('Ortaokul ve lise öğrencileri için ücretsiz çalışma araçları'), 'badge');
    assert(!body.includes('Lise öğrencileri için'), 'old badge still shown');
    const avatars = await page.locator('span.rounded-full').evaluateAll((els) => els.filter((e) => /^[MJA]$/.test(e.textContent.trim())).length);
    assert(avatars === 0, `avatars: ${avatars}`);
    assert(body.includes('8–12. sınıflar için'), 'grades line kept');
    assert(body.includes('Çalışma Koçu') && !body.includes('Yapay Zekâ Çalışma Koçu'), 'coach name');
    await context.close();
  });

  await check('[tr] Quiz Center: "Testi başlat", no "örnek soru", the notes point to "Hata bildir", a quiz still starts', async () => {
    const { context, page } = await open(browser);
    await page.goto(BASE + '/quiz-center');
    const body = await page.locator('body').innerText();
    assert(!/örnek soru|Örnek testi|Seçilmiş örnek/.test(body), 'old sample wording');
    assert(body.includes('Uygulama için yazılmış sorular'), 'badge');
    assert(body.includes('“Hata bildir”e dokun'), 'sidebar note');
    assert((body.match(/[Cc]anlı yapay zekâ/g) || []).length === 1, 'live-AI note once');
    const start = page.getByRole('button', { name: /Testi başlat/ });
    assert(await start.count() === 1, 'start button');
    await start.click();
    await page.waitForTimeout(500);
    assert(await page.getByText(/1\s*\/\s*5|Soru 1/).first().isVisible(), 'quiz started');
    await context.close();
  });

  await check('[tr] + [en] coach page title and tab title', async () => {
    for (const [lang, h1, title] of [['tr', 'Çalışma Koçu', 'Çalışma Koçu – AI Exam Survival'], ['en', 'Study Coach', 'Study Coach – AI Exam Survival']]) {
      const { context, page } = await open(browser, { lang });
      await page.goto(BASE + '/ai-study-coach');
      assert((await page.locator('h1').innerText()).trim() === h1, `${lang} h1`);
      assert(await page.title() === title, `${lang} title ${await page.title()}`);
      await context.close();
    }
  });

  await check('[en] home badge and Quiz Center button', async () => {
    const { context, page } = await open(browser, { lang: 'en' });
    await page.goto(BASE + '/');
    assert((await page.locator('body').innerText()).includes('Free study tools for middle and high school students'), 'badge');
    await page.goto(BASE + '/quiz-center');
    const body = await page.locator('body').innerText();
    assert(!/sample quiz|sample questions|Curated/i.test(body), 'old sample wording');
    assert(await page.getByRole('button', { name: /Start quiz/ }).count() === 1, 'start button');
    await context.close();
  });

  await check('[tr] phone: every page has no text under 12px, no sideways scrolling, footer link at least 24px tall', async () => {
    const { context, page } = await open(browser);
    const problems = [];
    for (const p of PAGES) {
      await page.goto(BASE + p);
      await page.waitForTimeout(300);
      const small = await smallText(page);
      if (small.length) problems.push(`${p}: ${small.slice(0, 3).join(', ')}`);
      const wide = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
      if (wide) problems.push(`${p}: sideways scroll`);
      const link = tid(page, 'link-footer-about');
      if (await link.count()) { const h = (await link.first().boundingBox()).height; if (h < 24) problems.push(`${p}: footer link ${h}px`); }
    }
    assert(!problems.length, problems.join(' ; '));
    await context.close();
  });

  await check('[tr] tablet: about page names grades 8–12 and "bir okulun AI Kulübü"', async () => {
    const { context, page } = await open(browser, { viewport: { width: 820, height: 1180 } });
    await page.goto(BASE + '/about');
    const body = await page.locator('body').innerText();
    assert(body.includes('Ortaokul ve lise öğrencileri (8–12. sınıf) için bir okulun AI Kulübü’nün'), 'about text');
    assert(!body.includes('okulumuzun'), 'old wording');
    assert(body.includes('Çalışma Koçu ve Menti önceden hazırlanmış'), 'content3');
    await context.close();
  });

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'} ${r.name}${r.ok ? '' : `\n     ${r.detail}`}`);
  console.log(`\n=== STAGE 39 (before promoting): ${results.length - failed.length}/${results.length} passed ===`);
  process.exit(failed.length ? 1 : 0);
})();
