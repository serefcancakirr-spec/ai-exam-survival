// Stage 38: study reminders – rules, texts, the service worker's copy of the rule, and the saved setting.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  buildSummary, cardNow, DEFAULT_SETTINGS, inWindow, isReminderSettings, messageFor, notificationNow, readReminderSettings,
  REMINDER_CACHE, REMINDER_KEY, REMINDER_TEXTS, saveReminderSettings, bigExamFor, type ReminderFacts, type ReminderSummary,
} from '../../artifacts/ai-exam-survival/src/reminders/reminder-model';
import { gradeHint, reminderFacts } from '../../artifacts/ai-exam-survival/src/reminders/reminder-facts';
import { APP_STORAGE_KEYS } from '../../artifacts/ai-exam-survival/src/pages/about-shared';
import { hasData, parseBackup } from '../../artifacts/ai-exam-survival/src/backup/backup-model';
import { BIG_EXAMS } from '../../artifacts/ai-exam-survival/src/pages/home-today-model';
import { TR as tr } from '../../artifacts/ai-exam-survival/src/i18n/translations-tr';
import { EN as en } from '../../artifacts/ai-exam-survival/src/i18n/translations-en';

const ROOT = join(__dirname, '../..');
class Store {
  items = new Map<string, string>();
  constructor(init: Record<string, string> = {}) {
    Object.entries(init).forEach(([k, v]) => this.items.set(k, v));
  }
  getItem(k: string) {
    return this.items.has(k) ? this.items.get(k)! : null;
  }
  setItem(k: string, v: string) {
    this.items.set(k, v);
  }
}
const none: ReminderFacts = { lastActive: null, streakAtLastActive: 0, exams: [], bigExam: null };
const iso = (day: string, hour = 15) => new Date(`${day}T${String(hour).padStart(2, '0')}:00:00+03:00`).toISOString();

test('messages: exam tomorrow first, then a streak ending today, then "not yet today" (with LGS / YKS only for grades 8 and 12)', () => {
  const day = '2026-11-05';
  assert.deepEqual(messageFor(day, none, 'tr'), { kind: 'today', title: 'Bugün henüz çalışmadın', body: '10 dakikalık kısa bir test çözelim mi?', url: 'quiz-center' });
  const lgs = { ...none, bigExam: bigExamFor('8', day, BIG_EXAMS) };
  assert.equal(messageFor(day, lgs, 'tr')!.body, 'LGS’ye 220 gün kaldı. 10 dakikalık kısa bir test çözelim mi?');
  assert.equal(messageFor(day, { ...none, bigExam: bigExamFor('12', day, BIG_EXAMS) }, 'en')!.body, '226 days to the YKS. How about a short 10-minute quiz?');
  assert.equal(bigExamFor('10', day, BIG_EXAMS), null);
  assert.equal(bigExamFor(null, day, BIG_EXAMS), null);
  assert.equal(bigExamFor('8', '2027-06-14', BIG_EXAMS), null, 'a passed exam is left out');
  const streak = { ...lgs, lastActive: '2026-11-04', streakAtLastActive: 4 };
  assert.deepEqual(messageFor(day, streak, 'tr'), { kind: 'streak', title: 'Çalışma serin 4 gün!', body: 'Bugün de çalışırsan 5 olur. Seriyi bozmayalım.', url: 'quiz-center' });
  assert.equal(messageFor(day, { ...streak, streakAtLastActive: 1 }, 'tr')!.kind, 'today', 'a single day is not a streak');
  assert.equal(messageFor('2026-11-06', streak, 'tr')!.kind, 'today', 'the streak ended');
  const exam = { ...streak, exams: [{ date: '2026-11-06', subject: 'Matematik' }] };
  assert.deepEqual(messageFor(day, exam, 'tr'), { kind: 'exam', title: 'Yarın Matematik yazılın var', body: 'Kısa bir tekrar yapalım mı? Yazılıya hazırlık seni bekliyor.', url: 'quiz-center#yazili' });
  assert.equal(messageFor(day, { ...exam, lastActive: day }, 'tr'), null, 'studied today: nothing');
  assert.deepEqual(Object.keys(REMINDER_TEXTS.tr), Object.keys(REMINDER_TEXTS.en));
});

test('summary: 14 days from today; window 18–21 chosen hour until 22:00; once a day; the card follows the same rule', () => {
  const s = buildSummary({ ...DEFAULT_SETTINGS, on: true, hour: 19 }, { ...none, lastActive: '2026-11-05', streakAtLastActive: 3 }, '2026-11-05', 'tr');
  assert.equal(Object.keys(s.days).length, 14);
  assert.equal(Object.keys(s.days)[13], '2026-11-18');
  assert.equal(s.days['2026-11-05'], null);
  assert.equal(s.days['2026-11-06']!.kind, 'streak');
  assert.equal(s.days['2026-11-07']!.kind, 'today');
  assert.ok(Object.keys(s.days).includes('2026-11-30') === false);
  assert.equal(buildSummary(DEFAULT_SETTINGS, none, '2026-12-31', 'tr').days['2027-01-01']!.kind, 'today', 'across the new year');
  for (const h of [8, 12, 18]) assert.equal(inWindow(h, 19), false, String(h));
  for (const h of [19, 20, 21]) assert.equal(inWindow(h, 19), true, String(h));
  for (const h of [22, 23, 0, 7]) assert.equal(inWindow(h, 18), false, String(h));
  assert.equal(notificationNow(s, null, '2026-11-06', 19)!.kind, 'streak');
  assert.equal(notificationNow(s, '2026-11-06', '2026-11-06', 20), null, 'already shown today');
  assert.equal(notificationNow(s, null, '2026-11-06', 18), null);
  assert.equal(notificationNow(s, null, '2026-11-05', 20), null);
  assert.equal(notificationNow(null, null, '2026-11-06', 20), null);
  const on = { ...DEFAULT_SETTINGS, on: true };
  assert.equal(cardNow(on, none, '2026-11-05', 18, 'tr')!.kind, 'today');
  assert.equal(cardNow(on, none, '2026-11-05', 23, 'tr')!.kind, 'today', 'the card may show late at night: the student opened the site');
  assert.equal(cardNow(on, none, '2026-11-05', 17, 'tr'), null);
  assert.equal(cardNow(DEFAULT_SETTINGS, none, '2026-11-05', 20, 'tr'), null, 'off');
  assert.equal(cardNow({ ...on, hiddenDay: '2026-11-05' }, none, '2026-11-05', 20, 'tr'), null);
  assert.equal(cardNow({ ...on, hiddenDay: '2026-11-04' }, none, '2026-11-05', 20, 'tr')!.kind, 'today');
});

test('sw.js has the same rule (run here) and keeps the reminder cache', () => {
  const sw = readFileSync(join(ROOT, 'artifacts/ai-exam-survival/pwa/service-worker.js'), 'utf8');
  const code = sw.split('// REMINDER-RULE-START')[1].split('// REMINDER-RULE-END')[0];
  const reminderNow = new Function(`${code}; return reminderNow;`)() as typeof notificationNow;
  const s: ReminderSummary = buildSummary({ ...DEFAULT_SETTINGS, on: true, hour: 18 }, { ...none, exams: [{ date: '2026-11-07', subject: 'Fizik' }] }, '2026-11-05', 'tr');
  for (const day of ['2026-11-05', '2026-11-06', '2026-11-19']) {
    for (let h = 0; h < 24; h++) {
      for (const last of [null, day, '2026-11-01']) assert.deepEqual(reminderNow(s, last, day, h), notificationNow(s, last, day, h), `${day} ${h} ${last}`);
    }
  }
  assert.deepEqual(reminderNow({ ...s, version: 2 } as unknown as ReminderSummary, null, '2026-11-05', 19), null);
  assert.ok(sw.includes("const REMINDER_CACHE = `${PREFIX}reminders-v1`;") && sw.includes('const KEEP = [APP_CACHE, AUDIO_CACHE, FONT_CACHE, OCR_CACHE, REMINDER_CACHE];'));
  assert.equal(REMINDER_CACHE, 'ai-exam-survival-reminders-v1');
  assert.ok(sw.includes("'__reminders/summary.json'") && sw.includes("event.tag === 'study-reminder'") && sw.includes("addEventListener('notificationclick'"));
});

test('facts from saved data: last day, streak, calendar exams from today on, grade from the newest quiz / exam / calendar', () => {
  const prep = JSON.stringify({ version: 1, steps: ['2026-11-02', '2026-11-03', '2026-11-04'].map((d, i) => ({ id: `s${i}`, examId: 'e1', text: 'x', dueDate: '', done: true, source: 'own', createdAt: iso('2026-10-30'), completedAt: iso(d, 9) })) });
  const calendar = JSON.stringify({ version: 1, exams: [
    { id: 'e0', subject: 'Physics', grade: '10', title: 'old', date: '2026-11-01', time: '', notes: '', createdAt: iso('2026-10-30') },
    { id: 'e1', subject: 'Mathematics', grade: '12', title: 'm', date: '2026-11-09', time: '10:00', notes: '', createdAt: iso('2026-10-30') },
  ] });
  const raw = { quiz: null, planner: null, flashcards: null, calendar, prep, exam: null } as Parameters<typeof reminderFacts>[0];
  const facts = reminderFacts(raw, '2026-11-05', (s) => (s === 'Mathematics' ? 'Matematik' : s));
  assert.deepEqual(facts, { lastActive: '2026-11-04', streakAtLastActive: 3, exams: [{ date: '2026-11-09', subject: 'Matematik' }], bigExam: { name: 'YKS', date: '2027-06-19' } });
  assert.equal(gradeHint({ ...raw, calendar: null }, '2026-11-05'), null);
  const exam = JSON.stringify({ version: 1, current: null, results: [{ id: 'r', kind: 'lgs-say-mini', questionIds: ['a'], answers: {}, startedAt: iso('2026-11-01'), finishedAt: iso('2026-11-01', 16), timedOut: false }] });
  const fromExam = gradeHint({ ...raw, exam }, '2026-11-05');
  assert.ok(fromExam === '8' || fromExam === '12', String(fromExam));
  const broken = reminderFacts({ quiz: '{x', planner: '{x', flashcards: '{x', calendar: '{x', prep: '{x', exam: '{x' }, '2026-11-05', (s) => s);
  assert.deepEqual(broken, none, 'unreadable data counts as none');
});

test('the setting: shape, defaults, never overwritten when unreadable; a setting for delete, backup and restore', () => {
  assert.deepEqual(readReminderSettings(null), { readable: true, settings: DEFAULT_SETTINGS, saved: false });
  assert.deepEqual(DEFAULT_SETTINGS, { version: 1, on: false, hour: 18, hiddenDay: null });
  for (const bad of ['{oops', '{"version":1,"on":true,"hour":17,"hiddenDay":null}', '{"version":2,"on":true,"hour":18,"hiddenDay":null}', '"on"']) {
    assert.equal(readReminderSettings(bad).readable, false, bad);
    const s = new Store({ [REMINDER_KEY]: bad });
    assert.equal(saveReminderSettings(s, { ...DEFAULT_SETTINGS, on: true }), false);
    assert.equal(s.getItem(REMINDER_KEY), bad, 'overwritten');
  }
  const s = new Store();
  assert.equal(saveReminderSettings(s, { version: 1, on: true, hour: 20, hiddenDay: '2026-11-05' }), true);
  assert.ok(isReminderSettings(JSON.parse(s.getItem(REMINDER_KEY)!)));
  assert.ok(APP_STORAGE_KEYS.includes(REMINDER_KEY), 'delete all my data');
  const file = (value: string) => JSON.stringify({ app: 'ai-exam-survival', version: 1, createdAt: iso('2026-11-05'), data: { [REMINDER_KEY]: value } });
  const backup = parseBackup(file(s.getItem(REMINDER_KEY)!));
  assert.ok(backup, 'restore accepts a readable setting');
  assert.equal(hasData(backup!), false, 'a setting alone is nothing to back up');
  assert.equal(parseBackup(file('{oops')), null, 'restore refuses an unreadable setting');
  for (const key of Object.keys(tr).filter((k) => k.startsWith('reminder.'))) assert.ok(key in en, key);
  assert.equal(Object.keys(tr).filter((k) => k.startsWith('reminder.')).length, 22);
  assert.match((tr as Record<string, string>)['about.privacy9'], /hiçbir şey gönderilmez/);
});
