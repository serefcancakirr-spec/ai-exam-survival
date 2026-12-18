// Browser tests for Stage 27A: grade 8 in every tool and the LGS-style questions in Quiz Center.
// Clock fixed at 5 Nov 2026, Istanbul. Usage: node stage27a-test.cjs <baseUrl>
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
const optionTexts = (page, id) => tid(page, id).locator('option').allInnerTexts();
const optionValues = (page, id) => tid(page, id).locator('option').evaluateAll((els) => els.map((e) => e.value));

async function open(browser, { lang = 'tr', at = '/', viewport = { width: 800, height: 1280 } } = {}) {
  const context = await browser.newContext({ viewport, timezoneId: 'Europe/Istanbul', locale: 'tr-TR', reducedMotion: 'reduce' });
  await context.clock.install({ time: new Date('2026-11-05T10:00:00+03:00') });
  await context.addInitScript(([k, v]) => {
    if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem(k, v); }
  }, [LANG_KEY, lang]);
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  await page.goto(BASE + at);
  await page.waitForSelector('#root *');
  await page.waitForTimeout(300);
  return { context, page };
}

(async () => {
  const browser = await chromium.launch();

  await check('[tr] Quiz Center: 8. sınıf shows only the six LGS subjects and the LGS note; no MEB note', async () => {
    const { context, page } = await open(browser, { at: '/quiz-center' });
    assert((await optionValues(page, 'select-quiz-grade'))[0] === '8', 'grade 8 first');
    await page.selectOption('#quiz-grade', '8');
    const subjects = await optionTexts(page, 'select-quiz-subject');
    assert(JSON.stringify(subjects) === JSON.stringify(['İngilizce', 'Matematik', 'Din Kültürü ve Ahlak Bilgisi', 'Türkçe', 'Fen Bilimleri', 'T.C. İnkılap Tarihi ve Atatürkçülük']), subjects.join(', '));
    await page.selectOption('#quiz-subject', 'Turkish');
    assert((await tid(page, 'quiz-lgs-note').innerText()).includes('LGS'), 'LGS note');
    assert((await tid(page, 'quiz-meb-note').count()) === 0, 'MEB note shown for grade 8');
    await page.selectOption('#quiz-grade', '9');
    assert((await tid(page, 'quiz-lgs-note').count()) === 0, 'LGS note on grade 9');
    assert(!(await optionValues(page, 'select-quiz-subject')).includes('Turkish'), 'Türkçe in grade 9');
    await context.close();
  });

  await check('[tr] a grade 8 Fen Bilimleri quiz runs and is saved with grade "8" and subject "Science"', async () => {
    const { context, page } = await open(browser, { at: '/quiz-center' });
    await page.selectOption('#quiz-grade', '8');
    await page.selectOption('#quiz-subject', 'Science');
    await tid(page, 'button-start-quiz').click();
    for (let i = 0; i < 5; i += 1) {
      await page.locator('[data-testid^="button-quiz-answer-"]').first().click();
      if (i < 4) await tid(page, 'button-quiz-next').click();
    }
    await tid(page, 'button-submit-quiz').click();
    await page.waitForTimeout(200);
    const saved = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)), QUIZ_KEY);
    const last = saved[0];
    assert(last.grade === '8' && last.subject === 'Science' && last.review.length === 5, JSON.stringify({ g: last.grade, s: last.subject }));
    assert(last.review.every((r) => /^8-science-lgs-\d+$/.test(r.question.id) && r.question.options.length === 4), 'question ids / 4 options');
    await page.goto(`${BASE}/progress-tracker`);
    await tid(page, 'subject-row-science').waitFor();
    assert((await tid(page, 'subject-row-science').innerText()).includes('Fen Bilimleri'), 'Progress Tracker row');
    await context.close();
  });

  await check('[tr] grade 8 English: A2 suggested, the LGS unit topics are there (Stage 31B-3) and dialogues keep their line breaks', async () => {
    const { context, page } = await open(browser, { at: '/quiz-center' });
    await page.selectOption('#quiz-grade', '8');
    await page.selectOption('#quiz-subject', 'English');
    assert((await tid(page, 'button-quiz-level-a2').getAttribute('aria-pressed')) === 'true', 'A2 suggested');
    const topics = await optionValues(page, 'select-quiz-topic');
    assert(topics.includes('A2 · LGS · Friendship'), topics.join(', '));
    await page.selectOption('#quiz-topic', 'A2 · LGS · Friendship');
    await tid(page, 'button-start-quiz').click();
    let found = false;
    for (let i = 0; i < 5 && !found; i += 1) {
      const p = page.locator('[data-content="quiz"]').first();
      const text = await p.innerText();
      if (text.includes('\n')) {
        const ws = await p.evaluate((e) => getComputedStyle(e).whiteSpace);
        assert(ws === 'pre-line', `white-space ${ws}`);
        found = true;
      } else if (i < 4) {
        await page.locator('[data-testid^="button-quiz-answer-"]').first().click();
        await tid(page, 'button-quiz-next').click();
      }
    }
    assert(found, 'no dialogue question shown on separate lines');
    await context.close();
  });

  await check('[tr] 8. sınıf in Planner, Calendar, Coach and Flashcards; choosing it in Flashcards keeps the grade-deck box working', async () => {
    const { context, page } = await open(browser, { at: '/study-planner' });
    assert((await optionValues(page, 'select-grade')).includes('8'), 'planner grade');
    const subjects = await optionTexts(page, 'select-subject-to-add');
    assert(subjects.includes('Türkçe') && subjects.includes('Fen Bilimleri'), subjects.join(', '));
    await page.goto(`${BASE}/exam-calendar`);
    await tid(page, 'button-add-exam').click();
    assert((await optionValues(page, 'new-exam-grade'))[0] === '8', 'calendar grade');
    await page.goto(`${BASE}/ai-study-coach`);
    await tid(page, 'select-coach-grade').waitFor();
    assert((await optionValues(page, 'select-coach-grade')).includes('8'), 'coach grade');
    await page.goto(`${BASE}/smart-flashcards`);
    await page.selectOption('[data-testid="select-filter-grade"]', '8');
    await page.waitForTimeout(300);
    assert((await tid(page, 'grade-decks').count()) === 1, 'grade-decks box gone');
    // Stage 27C: grade 8 now has its own decks, so the box follows the filter to grade 8.
    assert((await page.locator('[data-testid^="button-add-grade8-english-"]').count()) === 10, 'grade 8 deck buttons');
    await context.close();
  });

  await check('texts say 8–12 (TR and EN); About names grade 8', async () => {
    let { context, page } = await open(browser);
    assert((await page.locator('body').innerText()).includes('8–12. sınıflar için'), 'TR home');
    await page.goto(`${BASE}/about`);
    assert((await tid(page, 'about-content').innerText()).includes('8. sınıf soruları LGS'), 'TR about');
    await context.close();
    ({ context, page } = await open(browser, { lang: 'en' }));
    assert((await page.locator('body').innerText()).includes('For grades 8–12'), 'EN home');
    await context.close();
  });

  await browser.close();
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'} ${r.name}${r.ok ? '' : `\n     ${r.detail}`}`);
  if (errors.length) console.log(`page errors:\n${errors.join('\n')}`);
  console.log(`${results.filter((r) => r.ok).length}/${results.length} passed`);
  process.exit(results.every((r) => r.ok) && errors.length === 0 ? 0 : 1);
})();
