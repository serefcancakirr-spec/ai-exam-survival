// Browser tests for Stage 29B: back up saved data to a file (About and Progress Tracker) and restore it (About).
// Clock fixed at 5 Nov 2026, Istanbul. Usage: node stage29b-test.cjs <baseUrl>
const { chromium } = require('playwright');
const { mkdtempSync, readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const { tmpdir } = require('node:os');

const BASE = (process.argv[2] || 'http://127.0.0.1:4180').replace(/\/$/, '');
const DIR = mkdtempSync(join(tmpdir(), 'stage29b-'));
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

const SEED = {
  'ai-exam-survival:quiz-center:v1': '[]',
  'ai-exam-survival:exam-calendar:v1': '{"version":1,"exams":[{"id":"e1"},{"id":"e2"}]}',
  'ai-exam-survival:focus:v1': '{"workMinutes":45,"sound":"rain","volume":40,"chime":true}',
};
// tests/browser/guide-seen.cjs makes the app read the guide note as saved, so it is in every backup made here.
const GUIDE = ['ai-exam-survival:guide:v1', '{"version":1,"seen":true}'];
const OTHER = { 'ai-exam-survival:study-planner:v1': '{"version":1}', 'other-site:key': 'keep' };

async function open(browser, { path = '/about', lang = 'tr', seed = {}, viewport = { width: 800, height: 1280 } } = {}) {
  const context = await browser.newContext({ viewport, timezoneId: 'Europe/Istanbul', locale: 'tr-TR', reducedMotion: 'reduce', acceptDownloads: true });
  await context.clock.install({ time: new Date('2026-11-05T19:00:00+03:00') });
  await context.addInitScript(([lang, seed]) => {
    if (!sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', '1');
      if (lang === 'en') localStorage.setItem('ai-exam-survival:language:v1', 'en');
      for (const [k, v] of Object.entries(seed)) localStorage.setItem(k, v);
    }
  }, [lang, seed]);
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(`console: ${m.text()}`));
  await page.goto(`${BASE}${path}`);
  return { context, page };
}
const snapshot = (page) => page.evaluate(() => JSON.stringify(Object.keys(localStorage).sort().map((k) => [k, localStorage.getItem(k)])));
async function download(page, button) {
  const [dl] = await Promise.all([page.waitForEvent('download'), tid(page, button).click()]);
  const file = join(DIR, `${Date.now()}-${dl.suggestedFilename()}`);
  await dl.saveAs(file);
  return { name: dl.suggestedFilename(), file, json: JSON.parse(readFileSync(file, 'utf8')) };
}

(async () => {
  const browser = await chromium.launch();
  let backupFile = '';

  await check('[tr] About: the "Kayıtlarım" panel; a new device has nothing to back up and nothing is written', async () => {
    const { context, page } = await open(browser);
    const panel = tid(page, 'about-backup');
    assert((await panel.innerText()).includes('Yedekle ve geri yükle'), 'title');
    await tid(page, 'button-backup-save').click();
    assert((await tid(page, 'backup-save-empty').innerText()).includes('Bu cihazda henüz kayıt yok'), 'empty');
    assert((await snapshot(page)) === '[]', 'nothing written');
    await context.close();
  });

  await check('backing up downloads one file with every saved value unchanged (other sites left out); nothing is written', async () => {
    const { context, page } = await open(browser, { seed: { ...SEED, 'other-site:key': 'x' } });
    const before = await snapshot(page);
    const { name, file, json } = await download(page, 'button-backup-save');
    assert(name === 'ai-exam-survival-yedek-2026-11-05.json', name);
    assert(json.app === 'ai-exam-survival' && json.version === 1, 'header');
    assert(Object.entries(SEED).every(([k, v]) => json.data[k] === v), 'values');
    assert(Object.keys(json.data).length === 4 && json.data[GUIDE[0]] === GUIDE[1] && !('other-site:key' in json.data), Object.keys(json.data).join(','));
    assert((await tid(page, 'backup-save-saved').innerText()).includes(name), 'message names the file');
    assert((await snapshot(page)) === before, 'nothing written');
    backupFile = file;
    await context.close();
  });

  await check('restoring shows the summary and asks first; "Vazgeç" changes nothing; "Evet" replaces this app’s data only', async () => {
    const { context, page } = await open(browser, { seed: OTHER });
    const before = await snapshot(page);
    await tid(page, 'input-backup-file').setInputFiles(backupFile);
    const summary = await tid(page, 'backup-summary').innerText();
    assert(summary.includes('Yedek tarihi: 5 Kasım 2026') && summary.includes('İçinde: 2 test') === false && summary.includes('takvimde 2 sınav') && summary.includes('ayarlar ve notlar'), summary);
    assert((await tid(page, 'backup-confirm').innerText()).includes('Bu cihazdaki kayıtların yerine yedektekiler gelecek.'), 'warning');
    await tid(page, 'button-backup-cancel').click();
    assert((await snapshot(page)) === before, 'cancel changed data');
    await tid(page, 'input-backup-file').setInputFiles(backupFile);
    await tid(page, 'button-backup-confirm').click();
    assert((await tid(page, 'backup-done').innerText()).includes('Kayıtların yedekten yüklendi.'), 'done');
    const after = JSON.parse(await snapshot(page));
    const expected = [...Object.entries(SEED), GUIDE, ['other-site:key', 'keep']].sort((a, b) => a[0].localeCompare(b[0]));
    assert(JSON.stringify(after) === JSON.stringify(expected), JSON.stringify(after));
    await tid(page, 'button-backup-continue').click();
    await page.waitForLoadState('load');
    await tid(page, 'about-backup').waitFor();
    assert((await tid(page, 'backup-done').count()) === 0, 'page reloaded');
    await context.close();
  });

  await check('a broken or foreign file is refused and nothing changes', async () => {
    const { context, page } = await open(browser, { seed: OTHER });
    const before = await snapshot(page);
    const broken = join(DIR, 'broken.json');
    writeFileSync(broken, '{"app":"something-else","version":1,"createdAt":"2026-11-05T10:00:00Z","data":{"x":"1"}}');
    await tid(page, 'input-backup-file').setInputFiles(broken);
    assert((await tid(page, 'backup-bad-file').innerText()).includes('Bu dosya okunamadı'), 'bad file');
    assert((await tid(page, 'backup-confirm').count()) === 0, 'no question');
    assert((await snapshot(page)) === before, 'changed');
    await context.close();
  });

  await check('Progress Tracker: backup box downloads the same file and writes nothing; its link opens About', async () => {
    const { context, page } = await open(browser, { path: '/progress-tracker', seed: SEED });
    const before = await snapshot(page);
    await tid(page, 'progress-backup').waitFor();
    const { name, json } = await download(page, 'button-progress-backup');
    assert(name === 'ai-exam-survival-yedek-2026-11-05.json' && Object.keys(json.data).length === 4, name);
    assert((await snapshot(page)) === before, 'Progress Tracker wrote something');
    await tid(page, 'link-progress-backup-about').click();
    await page.waitForURL(/\/about$/);
    await tid(page, 'about-backup').waitFor();
    await context.close();
  });

  await check('[en] texts; phone: no sideways scrolling on About and Progress Tracker', async () => {
    const { context, page } = await open(browser, { lang: 'en', viewport: { width: 390, height: 844 } });
    assert((await tid(page, 'about-backup').innerText()).includes('Back up and restore'), 'en title');
    assert((await tid(page, 'button-backup-save').innerText()).includes('Back up my records'), 'en button');
    assert(!(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)), 'About scrolls sideways');
    await page.goto(`${BASE}/progress-tracker`);
    await tid(page, 'progress-backup').waitFor();
    assert((await tid(page, 'progress-backup').innerText()).includes('About and Privacy page'), 'en link');
    assert(!(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)), 'Progress scrolls sideways');
    await context.close();
  });

  await check('no page errors', async () => {
    assert(errors.length === 0, errors.slice(0, 3).join(' | '));
  });

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `\n      ${r.detail}`}`);
  console.log(`\nstage29b-test: ${results.length - failed.length} pass, ${failed.length} fail`);
  process.exit(failed.length ? 1 : 0);
})();
