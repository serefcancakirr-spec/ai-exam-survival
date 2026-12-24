// Stage 37: New Year theme (teacher chose 1A = by date 20 Dec – 3 Jan, 2A = ❄ choice remembered, 3A = snow on the home page only).
import { test } from 'node:test';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import {
  daysToNewYear, isNewYearDay, isNewYearSeason, newYear, saveSeasonChoice, SEASON_KEY, seasonActive, seasonChoice, seasonGreeting, yearWithDe,
} from '../../artifacts/ai-exam-survival/src/season/season-model';
import { APP_STORAGE_KEYS } from '../../artifacts/ai-exam-survival/src/pages/about-shared';
import { hasData, parseBackup } from '../../artifacts/ai-exam-survival/src/backup/backup-model';
import { shouldAutoOpen } from '../../artifacts/ai-exam-survival/src/guide/guide-model';
import { EN } from '../../artifacts/ai-exam-survival/src/i18n/translations-en';
import { TR } from '../../artifacts/ai-exam-survival/src/i18n/translations-tr';

const store = (init: Record<string, string> = {}) => {
  const m = new Map(Object.entries(init));
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), m };
};

test('the season is 20 December – 3 January, every year', () => {
  for (const d of ['2026-12-20', '2026-12-23', '2026-12-31', '2027-01-01', '2027-01-03', '2027-12-25']) assert.ok(isNewYearSeason(d), d);
  for (const d of ['2026-12-19', '2027-01-04', '2026-11-05', '2027-06-13', 'bad']) assert.ok(!isNewYearSeason(d), d);
  assert.ok(isNewYearDay('2026-12-31') && isNewYearDay('2027-01-01') && !isNewYearDay('2027-01-02') && !isNewYearDay('2026-12-30'));
  assert.equal(newYear('2026-12-31'), 2027);
  assert.equal(newYear('2027-01-02'), 2027);
  assert.equal(daysToNewYear('2026-12-23'), 9);
  assert.equal(daysToNewYear('2026-12-30'), 2);
  assert.equal(daysToNewYear('2027-01-02'), 0);
});

test('Menti: countdown before, "Mutlu yıllar" on 31 Dec and 1 Jan, nothing after or when turned off', () => {
  assert.deepEqual(seasonGreeting('2026-12-23', true), { key: 'season.countdown', count: 9 });
  assert.deepEqual(seasonGreeting('2026-12-31', true), { key: 'season.happy', year: 2027 });
  assert.deepEqual(seasonGreeting('2027-01-01', true), { key: 'season.happy', year: 2027 });
  assert.equal(seasonGreeting('2027-01-02', true), null);
  assert.equal(seasonGreeting('2026-12-23', false), null);
  assert.equal(seasonGreeting('2026-11-05', true), null);
  assert.deepEqual(['2027', '2028', '2029', '2030', '2031', '2033', '2036'].map((y) => yearWithDe(Number(y))), ['2027’de', '2028’de', '2029’da', '2030’da', '2031’de', '2033’te', '2036’da']);
  assert.equal(TR['season.happy'].replace('{year}', yearWithDe(2027)), 'Mutlu yıllar! 2027’de de birlikte çalışalım.');
  assert.equal(TR['season.countdown'].replace('{count}', '9'), 'Merhaba, ben Menti! Yeni yıla 9 gün kaldı; bugün kısa bir çalışma yapalım mı?');
  Object.keys(TR).filter((k) => k.startsWith('season.')).forEach((k) => assert.ok(k in EN, k));
});

test('the ❄ choice: on by default, saved only as on/off, an unreadable value is never overwritten', () => {
  assert.equal(seasonChoice(store()), 'on');
  assert.equal(seasonChoice(null), 'on');
  assert.equal(seasonChoice(store({ [SEASON_KEY]: 'off' })), 'off');
  assert.equal(seasonChoice(store({ [SEASON_KEY]: '{x' })), 'on');
  assert.ok(seasonActive('2026-12-23', 'on') && !seasonActive('2026-12-23', 'off') && !seasonActive('2027-02-01', 'on'));
  const s = store();
  assert.ok(saveSeasonChoice(s, 'off'));
  assert.equal(s.m.get(SEASON_KEY), 'off');
  assert.ok(saveSeasonChoice(s, 'on'));
  assert.equal(s.m.get(SEASON_KEY), 'on');
  const bad = store({ [SEASON_KEY]: 'weird' });
  assert.equal(saveSeasonChoice(bad, 'off'), false);
  assert.equal(bad.m.get(SEASON_KEY), 'weird');
});

test('the key is deleted with "delete all my data", is a setting for the backup and restores only on/off', () => {
  assert.ok((APP_STORAGE_KEYS as readonly string[]).includes(SEASON_KEY));
  const file = (value: string) => JSON.stringify({ app: 'ai-exam-survival', version: 1, createdAt: '2026-12-23T10:00:00.000Z', data: { [SEASON_KEY]: value } });
  const ok = parseBackup(file('off'));
  assert.ok(ok);
  assert.equal(hasData(ok!), false, 'a setting alone is nothing to back up');
  assert.equal(parseBackup(file('maybe')), null);
  assert.equal(shouldAutoOpen(store({ [SEASON_KEY]: 'off' }) as unknown as Storage, '/'), true, 'the ❄ choice alone is still a new student');
});

const ROOT = join(__dirname, '../..');
test('season-colors.css is up to date; teal becomes red of the same lightness, only with the season class', () => {
  const out = join(mkdtempSync(join(tmpdir(), 's37-')), 'season.css');
  execFileSync(process.execPath, [join(ROOT, 'scripts/theme/make-season-css.mjs'), `--out=${out}`]);
  const saved = readFileSync(join(ROOT, 'artifacts/ai-exam-survival/src/season/season-colors.css'), 'utf8');
  assert.equal(saved, readFileSync(out, 'utf8'), 'run: node scripts/theme/make-season-css.mjs');
  const rules = saved.split('\n').filter((l) => l.includes('{') && !l.startsWith('/*'));
  assert.ok(rules.length > 100);
  rules.forEach((l) => assert.ok(l.includes(':root.season-newyear:not(.theme-dark)') || l.includes(':root.theme-dark.season-newyear'), l));
  assert.ok(saved.includes(':root.season-newyear:not(.theme-dark) .bg-\\[\\#1d4748\\] { background-color: #662927; }'), 'hero red');
  assert.ok(!saved.includes('.bg-\\[\\#318058\\]'), 'green "done" stays green');
  assert.ok(!saved.includes('.bg-\\[\\#a35325\\]'), 'orange stays orange');
  const main = readFileSync(join(ROOT, 'artifacts/ai-exam-survival/src/main.tsx'), 'utf8');
  assert.ok(main.indexOf('dark-colors.css') < main.indexOf('season-colors.css'), 'season colours load last');
});
