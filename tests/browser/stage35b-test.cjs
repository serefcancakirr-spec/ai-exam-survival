// Browser tests for Stage 35B: offline English–Turkish dictionary (/dictionary): search both ways, "Desteme ekle"
// into one Smart Flashcards deck, links in the top bar, menu and home page. Clock fixed at 5 Nov 2026, Istanbul.
// Usage: node stage35b-test.cjs <baseUrl>
const { chromium } = require('playwright');

const BASE = (process.argv[2] || 'http://127.0.0.1:4180').replace(/\/$/, '');
const LANG_KEY = 'ai-exam-survival:language:v1';
const CARDS_KEY = 'ai-exam-survival:flashcards:v1';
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

async function open(browser, { lang = 'tr', viewport = { width: 800, height: 1280 }, path = '/dictionary', seed = {} } = {}) {
  const context = await browser.newContext({ viewport, timezoneId: 'Europe/Istanbul', locale: 'tr-TR', reducedMotion: 'reduce' });
  await context.clock.install({ time: new Date('2026-11-05T10:00:00+03:00') });
  await context.addInitScript(([items]) => {
    if (!sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', '1');
      for (const [k, v] of Object.entries(items)) localStorage.setItem(k, v);
    }
  }, [{ [LANG_KEY]: lang, ...seed }]);
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  await page.goto(BASE + path);
  await page.waitForSelector('#root *');
  await page.waitForTimeout(300);
  return { context, page };
}
const keys = (page) => page.evaluate(() => Object.keys(localStorage).sort());

(async () => {
  const browser = await chromium.launch();

  await check('[tr] a visit writes nothing; the page shows the word count, try words and the deck box', async () => {
    const { context, page } = await open(browser);
    assert((await page.locator('h1').innerText()) === 'Sözlük', 'title');
    assert((await page.locator('body').innerText()).includes('1.432 kelime'), 'count');
    assert((await page.locator('[data-testid^="button-dict-try-"]').count()) === 5, 'try words');
    assert(await tid(page, 'select-dict-grade').isVisible(), 'grade select before the deck exists');
    assert(JSON.stringify(await keys(page)) === JSON.stringify([LANG_KEY]), 'wrote: ' + (await keys(page)).join(','));
    await context.close();
  });

  await check('[tr] English search: impact has two meanings with examples and its decks (approved sample)', async () => {
    const { context, page } = await open(browser);
    await page.fill('#dictionary-search', 'impact');
    const entry = tid(page, 'dict-entry-impact');
    const text = await entry.innerText();
    for (const part of ['etkilemek', 'etki', 'Sleep can impact your exam performance.', 'Social media has a big impact on teenagers.', '11. sınıf · Sınıf Hayatı ve Öğrenme', 'B2 kelimeleri', 'YDT – İsimler']) assert(text.includes(part), `${part}: ${text}`);
    assert((await page.locator('[data-testid^="dict-entry-"]').first().getAttribute('data-testid')) === 'dict-entry-impact', 'exact word first');
    await context.close();
  });

  await check('[tr] Turkish search: "başar" (and "basar") finds achieve, succeed, accomplish, achievement, successfully', async () => {
    const { context, page } = await open(browser);
    for (const q of ['başar', 'BASAR']) {
      await page.fill('#dictionary-search', q);
      const ids = await page.locator('[data-testid^="dict-entry-"]').evaluateAll((els) => els.map((e) => e.dataset.testid.replace('dict-entry-', '')).sort());
      assert(JSON.stringify(ids) === JSON.stringify(['accomplish', 'achieve', 'achievement', 'succeed', 'successfully']), `${q}: ${ids}`);
      assert((await tid(page, 'dict-entry-achieve').innerText()).includes('Türkçe anlamından bulundu'), 'via Turkish note');
    }
    await page.fill('#dictionary-search', 'zzqx');
    assert((await tid(page, 'dict-none').innerText()).includes('“zzqx”'), 'nothing found');
    await tid(page, 'button-dict-clear').click();
    assert(await tid(page, 'dict-hint').isVisible(), 'cleared');
    await page.fill('#dictionary-search', 'e');
    assert((await tid(page, 'dict-count').innerText()).includes('İlk 30 sonuç'), 'capped at 30');
    await context.close();
  });

  await check('[tr] "Desteme ekle": first word makes "Sözlüğümden kelimeler" (grade 10) next to the starter decks; it opens in Smart Flashcards', async () => {
    const { context, page } = await open(browser);
    await page.selectOption('#dict-grade', '10');
    await page.fill('#dictionary-search', 'cope');
    await tid(page, 'button-dict-add-cope-with').click();
    assert((await tid(page, 'dict-notice').innerText()).includes('“cope with” “Sözlüğümden kelimeler” destesine eklendi'), 'notice');
    assert((await tid(page, 'button-dict-add-cope-with').innerText()).includes('Destemde'), 'button marked');
    assert(await tid(page, 'button-dict-add-cope-with').isDisabled(), 'button disabled');
    await page.fill('#dictionary-search', 'impact');
    await tid(page, 'button-dict-add-impact').click();
    const saved = JSON.parse(await page.evaluate((k) => localStorage.getItem(k), CARDS_KEY));
    const deck = saved.decks.find((d) => d.id === 'dictionary-words');
    assert(deck && deck.name === 'Sözlüğümden kelimeler' && deck.grade === '10' && deck.subject === 'English' && deck.starter === false, JSON.stringify(deck));
    assert(saved.decks.filter((d) => d.starter).length >= 1, 'starter decks kept as Smart Flashcards makes them');
    const cards = saved.cards.filter((c) => c.deckId === 'dictionary-words');
    assert(JSON.stringify(cards.map((c) => c.id)) === JSON.stringify(['dictionary-words-cope-with', 'dictionary-words-impact']), cards.map((c) => c.id).join(','));
    assert(cards[1].front === 'impact — “Sleep can impact your exam performance.”' && cards[1].answer === 'etkilemek; etki', JSON.stringify(cards[1]));
    assert((await tid(page, 'dict-deck-text').innerText()).includes('şu an 2 kelime'), 'deck count');
    assert(JSON.stringify(await keys(page)) === JSON.stringify([CARDS_KEY, LANG_KEY].sort()), 'keys: ' + (await keys(page)).join(','));
    await page.reload();
    await page.waitForTimeout(300);
    await page.fill('#dictionary-search', 'impact');
    assert(await tid(page, 'button-dict-add-impact').isDisabled(), 'still marked after reload');
    await tid(page, 'link-dict-cards').click();
    await page.waitForTimeout(400);
    assert((await page.locator('body').innerText()).includes('Sözlüğümden kelimeler'), 'deck in Smart Flashcards');
    await context.close();
  });

  await check('[tr] unreadable saved cards: searching works, adding is off, the value is left untouched', async () => {
    const { context, page } = await open(browser, { seed: { [CARDS_KEY]: '{not json' } });
    assert(await tid(page, 'dict-cannot-read').isVisible(), 'note');
    await page.fill('#dictionary-search', 'impact');
    assert(await tid(page, 'dict-entry-impact').isVisible(), 'search works');
    assert((await tid(page, 'button-dict-add-impact').count()) === 0, 'no add button');
    assert((await page.evaluate((k) => localStorage.getItem(k), CARDS_KEY)) === '{not json', 'untouched');
    await context.close();
  });

  await check('[tr] links: home page box, phone menu, top bar at 1024 and 1280; "Hakkında" in the footer', async () => {
    const { context, page } = await open(browser, { path: '/' });
    assert((await tid(page, 'link-tool-study-planner').count()) === 1 && (await page.locator('[data-testid^="link-tool-"]').count()) === 6, 'six tool cards stay');
    await tid(page, 'link-home-dictionary').click();
    await page.waitForTimeout(300);
    assert(new URL(page.url()).pathname === '/dictionary', page.url());
    assert(await tid(page, 'link-footer-about').isVisible(), 'footer about link');
    await context.close();
    const phone = await open(browser, { path: '/quiz-center', viewport: { width: 390, height: 844 } });
    await tid(phone.page, 'button-mobile-menu').click();
    await tid(phone.page, 'link-mobile-dictionary').click();
    await phone.page.waitForTimeout(300);
    assert((await phone.page.locator('h1').innerText()) === 'Sözlük', 'menu link');
    assert(await phone.page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'phone: no sideways scrolling');
    await phone.context.close();
    // Teacher's choice: "Sözlük" in the top bar from 1024 px; "Araçları keşfet" is hidden on 1024–1279 px to make room.
    for (const width of [1024, 1280]) {
      const wide = await open(browser, { path: '/about', viewport: { width, height: 800 } });
      assert((await tid(wide.page, 'link-explore-tools').isVisible()) === (width >= 1280), `${width}: explore button`);
      const nav = await tid(wide.page, 'link-nav-all-tools').boundingBox();
      const theme = await tid(wide.page, 'button-theme').boundingBox();
      assert(nav.x + nav.width < theme.x, `${width}: top bar links overlap the buttons`);
      await tid(wide.page, 'link-nav-dictionary').click();
      await wide.page.waitForTimeout(300);
      assert((await wide.page.locator('h1').innerText()) === 'Sözlük', `${width}: top bar link`);
      await wide.context.close();
    }
  });

  await check('[en] English mode: English texts; the deck is named "Words from my dictionary"', async () => {
    const { context, page } = await open(browser, { lang: 'en' });
    assert((await page.locator('h1').innerText()) === 'Dictionary', 'title');
    await page.fill('#dictionary-search', 'give up');
    await tid(page, 'button-dict-add-give-up').click();
    assert((await tid(page, 'dict-notice').innerText()).includes('was added to the deck “Words from my dictionary”'), 'notice');
    const saved = JSON.parse(await page.evaluate((k) => localStorage.getItem(k), CARDS_KEY));
    assert(saved.decks.find((d) => d.id === 'dictionary-words').name === 'Words from my dictionary', 'deck name');
    await context.close();
  });

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  if (errors.length) console.log(`page errors:\n  ${errors.join('\n  ')}`);
  console.log(`\nstage35b-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length || errors.length ? 1 : 0);
})();
