// Browser tests for Stage 31A: grade 8 unit decks (Türkçe 10, Matematik 12, Fen 7, İnkılap 7, Din 5; 40 cards each) in Smart Flashcards.
// Clock fixed at 5 Nov 2026, Istanbul. Usage: node stage31a-test.cjs <baseUrl>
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

// A deck saved by Stage 27C (one deck for the whole subject), to check it stays after the change.
const OLD_DECK = {
  id: 'science-grade-8',
  name: '8. sınıf Fen Bilimleri – anahtar kavramlar',
  grade: '8',
  subject: 'Science',
  topic: 'MEB · Anahtar kavramlar',
  starter: false,
  createdAt: '2026-11-01T10:00:00.000Z',
};
const OLD_CARD = {
  id: 'science-grade-8-01',
  deckId: 'science-grade-8',
  front: 'mevsimler',
  answer: 'Eksen eğikliği ve dolanma sonucu oluşan dönemler.',
  explanation: 'MEB Fen Bilimleri öğretim programı · 8. sınıf · 1. ünite: Mevsimler ve İklim (programın kavram listesinden).',
};

async function open(browser, { lang = 'tr', viewport = { width: 800, height: 1280 }, cards = null } = {}) {
  const context = await browser.newContext({ viewport, timezoneId: 'Europe/Istanbul', locale: 'tr-TR', reducedMotion: 'reduce' });
  await context.clock.install({ time: new Date('2026-11-05T10:00:00+03:00') });
  await context.addInitScript(([langKey, lang, cardsKey, cards]) => {
    if (!sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', '1');
      localStorage.setItem(langKey, lang);
      if (cards) localStorage.setItem(cardsKey, cards);
    }
  }, [LANG_KEY, lang, CARDS_KEY, cards]);
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  await page.goto(BASE + '/smart-flashcards');
  await page.waitForTimeout(300);
  return { context, page };
}
const unitButtons = (page) => tid(page, 'grade8-unit-decks').locator('button').allInnerTexts();

(async () => {
  const browser = await chromium.launch();

  await check('[tr] grade 8 box: five subject chips; each shows its units (10, 12, 7, 7, 5); the old subject buttons are gone; a visit adds nothing', async () => {
    const { context, page } = await open(browser);
    await tid(page, 'button-grade-decks-8').click();
    const box = await tid(page, 'grade-decks').innerText();
    assert(box.includes('LGS dersleri: ünite desteleri') && box.includes('LGS derslerinin her ünitesi'), box);
    const counts = {};
    for (const [slug, n, first] of [
      ['turkish', 10, '+ Konu 1 · Sözcükte Anlam'],
      ['mathematics', 12, '+ Konu 1 · Çarpanlar ve Katlar'],
      ['science', 7, '+ Ünite 1 · Mevsimler ve İklim'],
      ['revolution-history', 7, '+ Ünite 1 · Bir Kahraman Doğuyor'],
      ['religion', 5, '+ Ünite 1 · Kader İnancı'],
    ]) {
      await tid(page, `button-grade8-subject-${slug}`).click();
      const units = await unitButtons(page);
      counts[slug] = units.length;
      assert(units.length === n && units[0] === first, `${slug}: ${units.join(',')}`);
      assert((await tid(page, `button-grade8-subject-${slug}`).getAttribute('aria-pressed')) === 'true', `${slug} pressed`);
    }
    for (const slug of ['turkish', 'mathematics', 'science', 'revolution-history', 'religion']) {
      assert((await tid(page, `button-add-grade8-${slug}`).count()) === 0, `old button ${slug}`);
    }
    const s = await saved(page);
    assert(!s || !s.decks.some((d) => /-grade-8/.test(d.id)), 'nothing added on a visit');
    await context.close();
  });

  await check('[tr] Fen Bilimleri – Basınç: 40 cards under grade 8 in the same saved shape; the back names the program and the unit', async () => {
    const { context, page } = await open(browser);
    await tid(page, 'select-filter-grade').selectOption('8');
    await page.waitForTimeout(100);
    await tid(page, 'button-grade8-subject-science').click();
    await tid(page, 'button-add-grade8-science-3').click();
    await page.waitForTimeout(300);
    const s = await saved(page);
    const deck = s.decks.find((d) => d.id === 'science-grade-8-u3');
    assert(deck && deck.name === '8. sınıf Fen Bilimleri – Basınç' && deck.grade === '8' && deck.subject === 'Science' && deck.starter === false && deck.topic === 'MEB · Basınç', JSON.stringify(deck));
    assert(Object.keys(deck).sort().join(',') === 'createdAt,grade,id,name,starter,subject,topic', 'deck shape');
    const cards = s.cards.filter((c) => c.deckId === deck.id);
    assert(cards.length === 40 && Object.keys(cards[0]).sort().join(',') === 'answer,deckId,explanation,front,id', 'cards');
    assert(cards.every((c) => c.explanation.startsWith('MEB Fen Bilimleri öğretim programı (2018) · 8. sınıf · 3. ünite: Basınç (')), cards[0].explanation);
    assert((await tid(page, 'flashcards-notice-success').innerText()).includes('40 kartla eklendi'), 'notice');
    await tid(page, 'button-flashcard-flip').click();
    await page.waitForTimeout(200);
    assert((await tid(page, 'flashcard-back').innerText()).includes('3. ünite: Basınç'), 'back');
    assert((await tid(page, 'button-add-grade8-science-3').innerText()) === '✓ Ünite 3 · Basınç', 'marked');
    await page.reload();
    await page.waitForTimeout(300);
    await tid(page, 'button-grade-decks-8').click();
    await tid(page, 'button-grade8-subject-science').click();
    assert(await tid(page, 'button-add-grade8-science-3').isDisabled(), 'still added after refresh');
    assert(!(await tid(page, 'button-add-grade8-science-4').isDisabled()), 'other units still open');
    await context.close();
  });

  await check('[tr] a deck saved before (Stage 27C, whole subject) stays with its cards; unit decks can still be added next to it', async () => {
    const { context, page } = await open(browser, { cards: JSON.stringify({ version: 1, decks: [OLD_DECK], cards: [OLD_CARD], progress: {}, selectedDeckId: OLD_DECK.id }) });
    const before = await saved(page);
    assert(before.decks.some((d) => d.id === 'science-grade-8'), 'old deck readable');
    await tid(page, 'button-grade-decks-8').click();
    await tid(page, 'button-grade8-subject-science').click();
    await tid(page, 'button-add-grade8-science-1').click();
    await page.waitForTimeout(300);
    const s = await saved(page);
    const old = s.decks.find((d) => d.id === 'science-grade-8');
    assert(old && JSON.stringify(old) === JSON.stringify(OLD_DECK), JSON.stringify(old));
    assert(s.cards.some((c) => JSON.stringify(c) === JSON.stringify(OLD_CARD)), 'old card untouched');
    assert(s.cards.filter((c) => c.deckId === 'science-grade-8-u1').length === 40, 'unit deck added');
    await context.close();
  });

  await check('[en] subject chips, unit labels and deck names in English', async () => {
    const { context, page } = await open(browser, { lang: 'en' });
    await tid(page, 'button-grade-decks-8').click();
    assert((await tid(page, 'grade-decks').innerText()).includes('LGS subjects: unit decks'), 'title');
    assert((await tid(page, 'button-grade8-subject-religion').innerText()) === 'Religious Culture', 'chip');
    await tid(page, 'button-grade8-subject-religion').click();
    assert((await tid(page, 'button-add-grade8-religion-2').innerText()) === '+ Unit 2 · Zakat and Charity', 'unit label');
    await tid(page, 'button-add-grade8-religion-2').click();
    await page.waitForTimeout(300);
    const s = await saved(page);
    const deck = s.decks.find((d) => d.id === 'religion-grade-8-u2');
    assert(deck && deck.name === 'Religious Culture 8 – Zakat and Charity' && deck.topic === 'MEB · Zakat and Charity' && deck.subject === 'Religion', JSON.stringify(deck));
    const card = s.cards.find((c) => c.deckId === deck.id && c.front === 'zekât');
    assert(card && card.explanation === 'MEB Religious Culture and Ethics curriculum (2018) · Grade 8 · Unit 2: Zakat and Charity (from the program).', JSON.stringify(card));
    assert((await tid(page, 'flashcards-notice-success').innerText()).includes('was added with 40 cards'), 'notice');
    await context.close();
  });

  await check('[tr] phone: grade 8 chips and unit buttons fit the screen (no sideways scrolling)', async () => {
    const { context, page } = await open(browser, { viewport: { width: 390, height: 844 } });
    await tid(page, 'button-grade-decks-8').click();
    await tid(page, 'button-grade8-subject-revolution-history').click();
    const wide = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    const label = await tid(page, 'button-add-grade8-revolution-history-2').innerText();
    await context.close();
    assert(!wide, 'scrolls sideways');
    assert(label === '+ Ünite 2 · Millî Uyanış: Bağımsızlık Yolunda Atılan Adımlar', label);
  });

  await check('no page errors', async () => {
    assert(errors.length === 0, errors.slice(0, 3).join(' | '));
  });

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  console.log(`\nstage31a-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length ? 1 : 0);
})();
