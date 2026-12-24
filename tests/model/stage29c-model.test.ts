// Stage 29C: dark mode (teacher chose 1A: moon/sun button next to TR/EN, first visit follows the device, a tap is remembered;
// palette A "Gece turkuazı").
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DARK_CLASS, THEME_KEY, hasSavedTheme, isTheme, nextTheme, saveTheme, themeFor } from '../../artifacts/ai-exam-survival/src/theme/theme';
import { APP_STORAGE_KEYS } from '../../artifacts/ai-exam-survival/src/pages/about-page';
import { hasData, makeBackup, parseBackup } from '../../artifacts/ai-exam-survival/src/backup/backup-model';
import { shouldAutoOpen } from '../../artifacts/ai-exam-survival/src/guide/guide-model';
import { EN } from '../../artifacts/ai-exam-survival/src/i18n/translations-en';
import { TR } from '../../artifacts/ai-exam-survival/src/i18n/translations-tr';

const ROOT = join(__dirname, '../..');
const APP = join(ROOT, 'artifacts/ai-exam-survival');
class Store {
  data: Map<string, string>;
  constructor(init: Record<string, string> = {}) {
    this.data = new Map(Object.entries(init));
  }
  getItem(k: string) {
    return this.data.has(k) ? (this.data.get(k) as string) : null;
  }
  setItem(k: string, v: string) {
    this.data.set(k, v);
  }
  removeItem(k: string) {
    this.data.delete(k);
  }
  key(i: number) {
    return [...this.data.keys()][i] ?? null;
  }
  get length() {
    return this.data.size;
  }
}

test('the first visit follows the device; a saved choice wins; an unreadable value is ignored and never overwritten', () => {
  assert.equal(THEME_KEY, 'ai-exam-survival:theme:v1');
  assert.equal(themeFor(new Store(), false), 'light');
  assert.equal(themeFor(new Store(), true), 'dark');
  assert.equal(themeFor(new Store({ [THEME_KEY]: 'light' }), true), 'light');
  assert.equal(themeFor(new Store({ [THEME_KEY]: 'dark' }), false), 'dark');
  assert.equal(themeFor(new Store({ [THEME_KEY]: 'purple' }), true), 'dark');
  assert.equal(themeFor({ getItem: () => { throw new Error('blocked'); } }, true), 'dark');
  assert.equal(themeFor(null, false), 'light');
  assert.equal(hasSavedTheme(new Store()), false);
  assert.equal(hasSavedTheme(new Store({ [THEME_KEY]: 'dark' })), true);
  assert.ok(isTheme('dark') && isTheme('light') && !isTheme('auto'));
  assert.equal(nextTheme('dark'), 'light');
  assert.equal(nextTheme('light'), 'dark');
});

test('a tap saves only "light" or "dark" under the theme key and nothing else', () => {
  const s = new Store({ other: 'x' });
  assert.equal(saveTheme(s, 'dark'), true);
  assert.equal(s.getItem(THEME_KEY), 'dark');
  assert.equal(saveTheme(s, 'light'), true);
  assert.equal(s.getItem(THEME_KEY), 'light');
  assert.deepEqual([...s.data.keys()].sort(), [THEME_KEY, 'other'].sort());
  const broken = new Store({ [THEME_KEY]: '{oops' });
  assert.equal(saveTheme(broken, 'dark'), false);
  assert.equal(broken.getItem(THEME_KEY), '{oops');
});

test('"Delete my data" and backups know the theme key; it is a setting like the language', () => {
  assert.ok((APP_STORAGE_KEYS as readonly string[]).includes(THEME_KEY));
  assert.equal(APP_STORAGE_KEYS.length, 14); // Stage 37 added the New Year theme choice, Stage 38 the reminder setting
  const only = makeBackup(new Store({ [THEME_KEY]: 'dark', 'ai-exam-survival:language:v1': 'en' }), new Date('2026-12-11T10:00:00Z'));
  assert.equal(hasData(only), false, 'a theme choice alone is nothing to back up');
  const full = makeBackup(new Store({ [THEME_KEY]: 'dark', 'ai-exam-survival:quiz-center:v1': '[]' }), new Date('2026-12-11T10:00:00Z'));
  assert.equal(full.data[THEME_KEY], 'dark');
  const back = parseBackup(JSON.stringify(full));
  assert.ok(back, 'a backup with the theme choice can be restored');
  assert.equal(back!.data[THEME_KEY], 'dark');
  const bad = { ...full, data: { ...full.data, [THEME_KEY]: 'purple' } };
  assert.equal(parseBackup(JSON.stringify(bad)), null);
  assert.equal(shouldAutoOpen(new Store({ [THEME_KEY]: 'dark' }), '/'), true, 'a theme choice alone is still a new student');
});

test('button texts exist in both languages', () => {
  assert.equal(EN['theme.toDark'], 'Switch to dark mode');
  assert.equal(EN['theme.toLight'], 'Switch to light mode');
  assert.equal(TR['theme.toDark'], 'Karanlık moda geç');
  assert.equal(TR['theme.toLight'], 'Açık moda geç');
});

test('the early script in index.html applies the same rule before the first paint', () => {
  const html = readFileSync(join(APP, 'index.html'), 'utf8');
  assert.ok(html.includes(THEME_KEY));
  assert.ok(html.includes(DARK_CLASS));
  assert.ok(html.indexOf(THEME_KEY) < html.indexOf('src/main.tsx'), 'runs before the app');
  const main = readFileSync(join(APP, 'src/main.tsx'), 'utf8');
  assert.ok(main.indexOf('index.css') < main.indexOf('dark-colors.css'), 'dark colours load after the light ones');
});

test('dark-colors.css is up to date (regenerated from the colour classes in the code), palette A, only under .theme-dark', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dark-css-'));
  const out = join(dir, 'dark.css');
  execFileSync(process.execPath, [join(ROOT, 'scripts/theme/make-dark-css.mjs'), `--out=${out}`]);
  const fresh = readFileSync(out, 'utf8');
  const saved = readFileSync(join(APP, 'src/theme/dark-colors.css'), 'utf8');
  assert.equal(saved, fresh, 'run: node scripts/theme/make-dark-css.mjs');
  assert.match(saved, /palette: teal/);
  const rules = saved.split('\n').filter((l) => l.includes('{') && !l.startsWith('/*'));
  assert.ok(rules.length > 100);
  assert.ok(rules.every((l) => l.includes(':root.theme-dark')), 'every rule only applies in dark mode');
  assert.ok(!/dark-a|dark-b/.test(saved), 'no sample scopes left');
});
