// Browser tests for Stage 27C: grade 8 decks (10 English unit decks, 5 LGS subject decks, 40 cards each) in Smart Flashcards.
// Stage 31A replaced the five subject buttons with subject chips and unit decks (stage31a-test checks those decks).
// Clock fixed at 5 Nov 2026, Istanbul. Usage: node stage27c-test.cjs <baseUrl>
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
const saved = (page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) || 'null'), CARDS_KEY);

async function open(browser, { lang = 'tr', viewport = { width: 800, height: 1280 } } = {}) {
  const context = await browser.newContext({ viewport, timezoneId: 'Europe/Istanbul', locale: 'tr-TR', reducedMotion: 'reduce' });
  await context.clock.install({ time: new Date('2026-11-05T10:00:00+03:00') });
  await context.addInitScript(([key, value]) => {
    if (!sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', '1');
      localStorage.setItem(key, value);
    }
  }, [LANG_KEY, lang]);
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  await page.goto(BASE + '/smart-flashcards');
  await page.waitForTimeout(300);
  return { context, page };
}

(async () => {
  const browser = await chromium.launch();
  const SUBJECTS = ['turkish', 'mathematics', 'science', 'revolution-history', 'religion'];

  await check('[tr] the grade box has 8. sınıf first; it shows 10 English units and 5 LGS subjects; a visit adds nothing', async () => {
    const { context, page } = await open(browser);
    const grades = await page.locator('[data-testid^="button-grade-decks-"]').allInnerTexts();
    assert(grades.join(',') === '8. sınıf,9. sınıf,10. sınıf,11. sınıf,12. sınıf', grades.join(','));
    await tid(page, 'button-grade-decks-8').click();
    const box = await tid(page, 'grade-decks').innerText();
    assert(box.includes('İngilizce: ünite desteleri') && box.includes('LGS dersleri: ünite desteleri') && box.includes('40 kartlık'), box);
    assert(!box.includes('25 kelimelik') && !box.includes('Matematik ve fen'), 'grades 9–12 rows hidden');
    assert((await page.locator('[data-testid^="button-add-grade-deck-"]').count()) === 0, 'no grade 9–12 buttons');
    const units = await page.locator('[data-testid^="button-add-grade8-english-"]').allInnerTexts();
    assert(units.length === 10 && units[0] === '+ Ünite 1 · Arkadaşlık' && units[9] === '+ Ünite 10 · Doğa Olayları', units.join(','));
    const subjects = await page.locator(SUBJECTS.map((x) => `[data-testid="button-grade8-subject-${x}"]`).join(', ')).allInnerTexts();
    assert(subjects.join(',') === 'Türkçe,Matematik,Fen Bilimleri,İnkılap Tarihi,Din Kültürü', subjects.join(','));
    const s = await saved(page);
    assert(!s || !s.decks.some((d) => /-grade-8/.test(d.id)), 'nothing added on a visit');
    await tid(page, 'button-grade-decks-9').click();
    assert((await page.locator('[data-testid^="button-add-grade-deck-english-9-"]').count()) === 8, 'grade 9 still has its 8 themes');
    await context.close();
  });

  await check('[tr] Stage 31A: the subject chips switch the unit list (Fen 7 units, Matematik 12 topics); nothing is added', async () => {
    const { context, page } = await open(browser);
    await tid(page, 'select-filter-grade').selectOption('8');
    await page.waitForTimeout(100);
    assert((await tid(page, 'button-grade8-subject-turkish').getAttribute('aria-pressed')) === 'true', 'Türkçe first');
    await tid(page, 'button-grade8-subject-science').click();
    let units = await tid(page, 'grade8-unit-decks').locator('button').allInnerTexts();
    assert(units.length === 7 && units[2] === '+ Ünite 3 · Basınç', units.join(','));
    await tid(page, 'button-grade8-subject-mathematics').click();
    units = await tid(page, 'grade8-unit-decks').locator('button').allInnerTexts();
    assert(units.length === 12 && units[0] === '+ Konu 1 · Çarpanlar ve Katlar', units.join(','));
    assert((await tid(page, 'button-grade8-subject-mathematics').getAttribute('aria-pressed')) === 'true', 'pressed');
    const s = await saved(page);
    assert(!s || !s.decks.some((d) => /-grade-8/.test(d.id)), 'nothing added');
    await context.close();
  });

  await check('[tr] English unit 1: 40 cards; official words first, then the unit’s language examples (marked on the back)', async () => {
    const { context, page } = await open(browser);
    await tid(page, 'button-grade-decks-8').click();
    await tid(page, 'button-add-grade8-english-1').click();
    await page.waitForTimeout(300);
    const s = await saved(page);
    const deck = s.decks.find((d) => d.id === 'english-grade-8-u1');
    assert(deck && deck.name === '8. sınıf İngilizce – Arkadaşlık' && deck.grade === '8' && deck.subject === 'English', JSON.stringify(deck));
    const cards = s.cards.filter((c) => c.deckId === deck.id);
    assert(cards.length === 40, String(cards.length));
    assert(cards[0].front === 'back up — “My friends always back me up when I am in trouble.”' && cards[0].answer === 'desteklemek, arka çıkmak', JSON.stringify(cards[0]));
    assert(cards[0].explanation.endsWith('(ünitenin kelime listesinden).'), cards[0].explanation);
    assert(cards[15].front.startsWith('accept — ') && cards[15].explanation.endsWith('(ünitenin dil örneklerinden).'), JSON.stringify(cards[15]));
    assert((await tid(page, 'flashcards-notice-success').innerText()).includes('40 kartla eklendi'), 'notice');
    assert((await tid(page, 'button-add-grade8-english-1').innerText()) === '✓ Ünite 1 · Arkadaşlık', 'marked');
    await context.close();
  });

  await check('[en] grade 8 labels and decks in English', async () => {
    const { context, page } = await open(browser, { lang: 'en' });
    await tid(page, 'button-grade-decks-8').click();
    assert((await tid(page, 'button-grade-decks-8').innerText()) === 'Grade 8', 'grade label');
    assert((await tid(page, 'grade-decks').innerText()).includes('LGS subjects: unit decks'), 'title');
    assert((await tid(page, 'button-add-grade8-english-10').innerText()) === '+ Unit 10 · Natural Forces', 'unit label');
    assert((await tid(page, 'button-grade8-subject-revolution-history').innerText()) === 'Revolution History', 'subject label');
    await tid(page, 'button-grade8-subject-revolution-history').click();
    assert((await tid(page, 'button-add-grade8-revolution-history-3').innerText()) === '+ Unit 3 · A National Epic: Independence or Death!', 'unit label');
    await tid(page, 'button-add-grade8-revolution-history-3').click();
    await page.waitForTimeout(300);
    const s = await saved(page);
    const deck = s.decks.find((d) => d.id === 'revolution-history-grade-8-u3');
    assert(deck && deck.grade === '8' && deck.subject === 'Revolution History' && deck.name === 'Revolution History 8 – Independence or Death!' && deck.topic === 'MEB · A National Epic: Independence or Death!', JSON.stringify(deck));
    const card = s.cards.find((c) => c.deckId === deck.id && c.front === 'Tekalif-i Millîye');
    assert(card && card.explanation === 'MEB History of the Turkish Revolution and Kemalism curriculum (2018) · Grade 8 · Unit 3: A National Epic: Independence or Death! (from the program).', JSON.stringify(card));
    assert((await tid(page, 'flashcards-notice-success').innerText()).includes('was added with 40 cards'), 'notice');
    await context.close();
  });

  await check('[tr] phone: grade 8 buttons fit the screen (no sideways scrolling)', async () => {
    const { context, page } = await open(browser, { viewport: { width: 390, height: 844 } });
    await tid(page, 'button-grade-decks-8').click();
    const wide = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    await context.close();
    assert(!wide, 'scrolls sideways');
  });

  await check('no page errors', async () => {
    assert(errors.length === 0, errors.slice(0, 3).join(' | '));
  });

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  console.log(`\nstage27c-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length ? 1 : 0);
})();
