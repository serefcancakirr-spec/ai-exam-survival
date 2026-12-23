// Browser tests for Stage 27B: LGS practice exams (grade 8): Sözel and Sayısal sections, minis, four options, net ÷ 3.
// Clock fixed at 5 Nov 2026 10:00 Istanbul. Usage: node stage27b-test.cjs <baseUrl>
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
const tabs = (page) => page.locator('[role="tab"]').allInnerTexts();

(async () => {
  const browser = await chromium.launch();

  await check('[tr] the LGS group shows four exams with their question numbers and minutes, and the LGS note', async () => {
    const { context, page } = await open(browser);
    const group = tid(page, 'exam-group-lgs');
    const text = await group.innerText();
    for (const s of ['Mini LGS Sözel', '25 soru · 38 dakika', 'Mini LGS Sayısal', '20 soru · 40 dakika', 'LGS Sözel bölüm', '50 soru · 75 dakika', 'LGS Sayısal bölüm', '40 soru · 80 dakika']) assert(text.includes(s), s);
    const note = await tid(page, 'exam-lgs-note').innerText();
    assert(note.includes('4 seçenekli') && note.includes('MEB tarafından onaylanmış değildir') && !note.includes('MEB onaylı'), note.slice(0, 80));
    assert((await tid(page, 'exam-mode').innerText()).includes('8. sınıf · LGS'), 'badge');
    assert((await saved(page)) === null, 'nothing saved by a visit');
    await context.close();
  });

  await check('[tr] Sözel section: 50 questions, tabs Türkçe → İnkılap → Din → İngilizce, four options, 75 minutes', async () => {
    const { context, page } = await open(browser);
    await tid(page, 'button-exam-start-lgs-soz').click();
    await page.waitForTimeout(200);
    const t = await tabs(page);
    assert(t.length === 4 && t[0].includes('Türkçe') && t[1].includes('İnkılap') && t[2].includes('Din Kültürü') && t[3].includes('İngilizce'), t.join(' / '));
    assert((await page.locator('[data-testid^="exam-grid-"]').count()) === 20, 'grid shows the 20 Türkçe questions');
    assert((await page.locator('[data-testid^="exam-option-"]').count()) === 4, 'four options');
    assert((await tid(page, 'exam-option-E').count()) === 0, 'no option E');
    const current = (await saved(page)).current;
    assert(current.kind === 'lgs-soz' && current.questionIds.length === 50 && current.questionIds[0] === 'lgs-1-turkce-1', current.questionIds[0]);
    assert(new Date(current.endsAt) - new Date(current.startedAt) === 75 * 60000, '75 minutes');
    await page.locator('[role="tab"]').nth(3).click();
    await tid(page, 'exam-grid-50').click();
    assert((await tid(page, 'exam-question').innerText()).includes('İngilizce'), 'question 50 is English');
    await context.close();
  });

  await check('[tr] Sayısal mini: 10 Matematik answers → net = correct − wrong ÷ 3, Fen blank, LGS net note, result saved', async () => {
    const { context, page } = await open(browser);
    await tid(page, 'button-exam-start-lgs-say-mini').click();
    await page.waitForTimeout(200);
    const ids = (await saved(page)).current.questionIds;
    assert(ids.length === 20 && ids.every((id) => id.startsWith('lgs-1-')), ids.join(','));
    for (let i = 0; i < 10; i += 1) {
      await tid(page, `exam-grid-${i + 1}`).click();
      await tid(page, 'exam-option-A').click();
    }
    await tid(page, 'button-exam-finish').click();
    await tid(page, 'button-exam-finish-confirm').click();
    await page.waitForTimeout(300);
    const row = await tid(page, 'exam-result-row-lgsmatematik').innerText();
    const nums = row.match(/-?\d+(,\d+)?/g).map((n) => Number(n.replace(',', '.')));
    // columns: total? correct, wrong, blank, net – read the last four numbers
    const [correct, wrong, blank, net] = nums.slice(-4);
    assert(blank === 0 && correct + wrong === 10, row);
    assert(Math.abs(net - Math.round((correct - wrong / 3) * 100) / 100) < 0.01, `net ${net} for ${correct}/${wrong}`);
    assert((await tid(page, 'exam-result-row-lgsfen').innerText()).includes('10'), 'fen all blank');
    assert((await tid(page, 'exam-net-note').innerText()).includes('÷ 3'), 'LGS net note');
    const result = (await saved(page)).results[0];
    assert(result.kind === 'lgs-say-mini' && result.sections.map((s) => s.section).join() === 'lgsmatematik,lgsfen', JSON.stringify(result.sections));
    await context.close();
  });

  await check('[tr] the second full Sayısal exam uses set 2 (the Quiz Center grade 8 questions); dialogues keep their lines', async () => {
    const { context, page } = await open(browser);
    await tid(page, 'button-exam-start-lgs-say').click();
    await page.waitForTimeout(200);
    await tid(page, 'button-exam-finish').click();
    await tid(page, 'button-exam-finish-confirm').click();
    await page.waitForTimeout(300);
    await tid(page, 'button-exam-new').click().catch(() => {});
    await page.waitForTimeout(200);
    await tid(page, 'button-exam-start-lgs-say').click();
    await page.waitForTimeout(200);
    const ids = (await saved(page)).current.questionIds;
    assert(ids.length === 40 && ids.every((id) => id.startsWith('lgs-2-')), ids.slice(0, 3).join(','));
    await tid(page, 'button-exam-finish').click();
    await tid(page, 'button-exam-finish-confirm').click();
    await page.waitForTimeout(300);
    await tid(page, 'button-exam-new').click().catch(() => {});
    await page.waitForTimeout(200);
    await tid(page, 'button-exam-start-lgs-soz').click();
    await page.waitForTimeout(200);
    await page.locator('[role="tab"]').nth(3).click();
    await tid(page, 'exam-grid-41').click();
    const html = await tid(page, 'exam-question').innerText();
    assert(/Ali: .*\n.*Can: ----/.test(html), html.slice(0, 160));
    await context.close();
  });

  await check('[en] English labels; YKS exams unchanged (TYT mini still 30 questions, four tests, five options)', async () => {
    const { context, page } = await open(browser, { lang: 'en' });
    assert((await tid(page, 'exam-group-lgs').innerText()).includes('LGS verbal section'), 'English label');
    await tid(page, 'button-exam-start-mini').click();
    await page.waitForTimeout(200);
    assert((await saved(page)).current.questionIds.length === 30 && (await tabs(page)).length === 4, 'TYT mini 30, four tests');
    assert((await page.locator('[data-testid^="exam-option-"]').count()) === 5, 'five options');
    await context.close();
  });

  await check('no page errors', async () => {
    assert(errors.length === 0, errors.slice(0, 3).join(' | '));
  });

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  console.log(`\nstage27b-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length ? 1 : 0);
})();
