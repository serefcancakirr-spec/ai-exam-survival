// Stage 29B: back up all saved data to a file and restore it (replaces this app's data after a warning).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  BACKUP_APP,
  MAX_BACKUP_BYTES,
  backupFileName,
  hasData,
  makeBackup,
  parseBackup,
  restoreBackup,
  summarize,
} from '../../artifacts/ai-exam-survival/src/backup/backup-model';
import { APP_STORAGE_KEYS } from '../../artifacts/ai-exam-survival/src/pages/about-page';
import { EN } from '../../artifacts/ai-exam-survival/src/i18n/translations-en';
import { TR } from '../../artifacts/ai-exam-survival/src/i18n/translations-tr';

const SRC = join(__dirname, '../../artifacts/ai-exam-survival/src');
class Store {
  data: Map<string, string>;
  failOn: string | null = null;
  constructor(init: Record<string, string> = {}) {
    this.data = new Map(Object.entries(init));
  }
  getItem(k: string) {
    return this.data.has(k) ? this.data.get(k)! : null;
  }
  setItem(k: string, v: string) {
    if (k === this.failOn) throw new Error('QuotaExceededError');
    this.data.set(k, v);
  }
  removeItem(k: string) {
    this.data.delete(k);
  }
}
const QUIZ = '[{"id":"a"},{"id":"b"}]';
const SAVED = {
  'ai-exam-survival:quiz-center:v1': QUIZ,
  'ai-exam-survival:exam-mode:v1': '{"version":1,"results":[{},{},{}],"current":null}',
  'ai-exam-survival:flashcards:v1': '{"version":1,"decks":[{},{},{},{}]}',
  'ai-exam-survival:exam-calendar:v1': '{"version":1,"exams":[{}]}',
  'ai-exam-survival:study-planner:v1': '{"version":1}',
  'ai-exam-survival:language:v1': 'en',
  'other-site:key': 'keep',
};
const now = new Date('2026-12-11T20:48:00+03:00');

test('the backup holds every saved value of this app unchanged, nothing else', () => {
  const backup = makeBackup(new Store(SAVED), now);
  assert.equal(backup.app, BACKUP_APP);
  assert.equal(backup.version, 1);
  assert.equal(backup.createdAt, now.toISOString());
  assert.equal(backup.data['ai-exam-survival:quiz-center:v1'], QUIZ, 'raw text kept');
  assert.equal(Object.keys(backup.data).length, 6);
  assert.ok(!('other-site:key' in backup.data));
  assert.ok(Object.keys(backup.data).every((k) => (APP_STORAGE_KEYS as readonly string[]).includes(k)));
  assert.equal(hasData(makeBackup(new Store(), now)), false);
  assert.equal(hasData(makeBackup(new Store({ 'ai-exam-survival:language:v1': 'en', 'ai-exam-survival:guide:v1': '{}' }), now)), false, 'language and guide alone');
  assert.equal(backupFileName(now), 'ai-exam-survival-yedek-2026-12-11.json');
});

test('a backup file reads back the same; other files are refused', () => {
  const backup = makeBackup(new Store(SAVED), now);
  assert.deepEqual(parseBackup(JSON.stringify(backup, null, 1)), backup);
  const bad = [
    'not json',
    '[]',
    JSON.stringify({ ...backup, app: 'other-app' }),
    JSON.stringify({ ...backup, version: 2 }),
    JSON.stringify({ ...backup, createdAt: 'soon' }),
    JSON.stringify({ ...backup, data: {} }),
    JSON.stringify({ ...backup, data: { 'other-site:key': '1' } }),
    JSON.stringify({ ...backup, data: { 'ai-exam-survival:quiz-center:v1': '{broken' } }),
    JSON.stringify({ ...backup, data: { 'ai-exam-survival:quiz-center:v1': [] } }),
    JSON.stringify({ ...backup, data: { 'ai-exam-survival:language:v1': 'de' } }),
    ' '.repeat(MAX_BACKUP_BYTES + 1),
  ];
  for (const text of bad) assert.equal(parseBackup(text), null, text.slice(0, 80));
});

test('the summary counts only what is in the file', () => {
  const s = summarize(makeBackup(new Store(SAVED), now));
  assert.deepEqual(s, { quizzes: 2, exams: 3, decks: 4, calendarExams: 1, plan: true, other: 1 });
  const odd = summarize({ app: BACKUP_APP, version: 1, createdAt: now.toISOString(), data: { 'ai-exam-survival:exam-mode:v1': '{"results":"x"}' } });
  assert.deepEqual(odd, { quizzes: 0, exams: 0, decks: 0, calendarExams: 0, plan: false, other: 0 });
});

test('restoring replaces this app’s data, keeps other sites’ data, and puts everything back if the browser refuses', () => {
  const backup = makeBackup(new Store(SAVED), now);
  const device = new Store({ 'ai-exam-survival:focus:v1': '{"workMinutes":25}', 'ai-exam-survival:quiz-center:v1': '[]', 'other-site:key': 'mine' });
  assert.equal(restoreBackup(device, backup), true);
  assert.equal(device.getItem('ai-exam-survival:focus:v1'), null, 'not in the backup, so removed');
  assert.equal(device.getItem('ai-exam-survival:quiz-center:v1'), QUIZ);
  assert.equal(device.getItem('other-site:key'), 'mine');
  const refusing = new Store({ 'ai-exam-survival:quiz-center:v1': '[]', 'ai-exam-survival:focus:v1': 'x' });
  refusing.failOn = 'ai-exam-survival:flashcards:v1';
  const before = JSON.stringify([...refusing.data].sort());
  assert.equal(restoreBackup(refusing, backup), false);
  assert.equal(JSON.stringify([...refusing.data].sort()), before, 'everything back as it was');
});

test('texts in both languages; the file is never sent anywhere', () => {
  const keys = Object.keys(EN).filter((k) => k.startsWith('backup.'));
  assert.ok(keys.length >= 30);
  for (const k of keys) assert.ok((TR as Record<string, string>)[k]?.trim(), `TR ${k}`);
  assert.equal(TR['backup.saveButton'], 'Kayıtlarımı yedekle');
  for (const f of ['backup/backup-model.ts', 'backup/backup-ui.tsx']) {
    const code = readFileSync(join(SRC, f), 'utf8');
    assert.doesNotMatch(code, /fetch\(|XMLHttpRequest|sendBeacon|https?:\/\//, f);
  }
  const ui = readFileSync(join(SRC, 'backup/backup-ui.tsx'), 'utf8');
  assert.doesNotMatch(ui, /localStorage\.(setItem|removeItem)/, 'only restoreBackup writes');
});
