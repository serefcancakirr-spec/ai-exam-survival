// Stage 36E: the real "Çalışma haftan" card on the home hero (teacher chose 1A = real week, last 7 days, next session / exam, empty state).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildHomeWeek, mondayOf } from '../../artifacts/ai-exam-survival/src/pages/home-today-model';
import { EN } from '../../artifacts/ai-exam-survival/src/i18n/translations-en';
import { TR } from '../../artifacts/ai-exam-survival/src/i18n/translations-tr';

const iso = (day: string, hour = 15) => new Date(`${day}T${String(hour).padStart(2, '0')}:00:00+03:00`).toISOString();
const EMPTY = { quiz: null, planner: null, flashcards: null, calendar: null, prep: null, exam: null };

export const PREP = JSON.stringify({
  version: 1,
  steps: ['2026-11-01', '2026-11-02', '2026-11-03', '2026-11-04', '2026-11-05'].map((d, i) => ({
    id: `s${i}`, examId: 'e1', text: 'Konu tekrarı', dueDate: '', done: true, source: 'own', createdAt: iso('2026-10-30'), completedAt: iso(d, 9),
  })),
});
export const CALENDAR = JSON.stringify({
  version: 1,
  exams: [{ id: 'e1', subject: 'Mathematics', grade: '9', title: 'Matematik 1. yazılı', date: '2026-11-10', time: '10:00', notes: '', createdAt: iso('2026-10-30') }],
});
const task = (id: string, date: string, subject: string, completed: boolean, startTime = '17:00') =>
  ({ id, date, startTime, duration: 30, kind: 'study', subject, activity: 'Topic review', topic: '', completed });
export const PLANNER = JSON.stringify({
  version: 1, grade: '9', dailyMinutes: 60,
  subjects: [{ id: 'p1', name: 'Biology', examDate: '2026-11-12', topics: '', difficulty: 'medium' }],
  tasks: [
    task('t1', '2026-11-02', 'Biology', true),
    task('t2', '2026-11-03', 'Mathematics', true),
    { ...task('b1', '2026-11-03', '', false, '17:30'), kind: 'break' },
    task('t3', '2026-11-04', 'Mathematics', false),
    task('t5', '2026-11-07', 'Mathematics', false),
    task('t4', '2026-11-06', 'Biology', false),
  ],
  weekStart: '2026-11-02', generatedAt: iso('2026-11-01'), inputSnapshot: null,
});

test('weeks start on Monday', () => {
  assert.equal(mondayOf('2026-11-05'), '2026-11-02'); // Thursday
  assert.equal(mondayOf('2026-11-02'), '2026-11-02');
  assert.equal(mondayOf('2026-11-08'), '2026-11-02'); // Sunday
  assert.equal(mondayOf('2027-01-01'), '2026-12-28');
});

test('a new student: this week with today marked, no activity, no plan, no exam', () => {
  const w = buildHomeWeek(EMPTY, '2026-11-05');
  assert.deepEqual(w.thisWeek.map((d) => d.date), ['2026-11-02', '2026-11-03', '2026-11-04', '2026-11-05', '2026-11-06', '2026-11-07', '2026-11-08']);
  assert.deepEqual(w.thisWeek.map((d) => d.isToday), [false, false, false, true, false, false, false]);
  assert.deepEqual(w.thisWeek.map((d) => d.future), [false, false, false, false, true, true, true]);
  assert.equal(w.hasActivity, false);
  assert.equal(w.events7, 0);
  assert.equal(w.nextSession, null);
  assert.equal(w.nextExam, null);
  assert.equal(w.plan, null);
  assert.equal(w.hasPlan, false);
});

test('real numbers: days of this week, last 7 days, plan progress, next session and nearest exam', () => {
  const w = buildHomeWeek({ ...EMPTY, prep: PREP, planner: PLANNER, calendar: CALENDAR }, '2026-11-05');
  assert.deepEqual(w.thisWeek.map((d) => d.total), [2, 2, 1, 1, 0, 0, 0]);
  assert.deepEqual(w.last7.map((d) => d.date), ['2026-10-30', '2026-10-31', '2026-11-01', '2026-11-02', '2026-11-03', '2026-11-04', '2026-11-05']);
  assert.deepEqual(w.last7.map((d) => d.total), [0, 0, 1, 2, 2, 1, 1]);
  assert.equal(w.activeDays7, 5);
  assert.equal(w.events7, 7);
  assert.equal(w.hasActivity, true);
  assert.deepEqual(w.plan, { done: 2, planned: 5 }); // breaks are not sessions
  // The missed session of 4 Nov is not "next"; the earliest one from today on is.
  assert.deepEqual(w.nextSession, { date: '2026-11-06', startTime: '17:00', subject: 'Biology', duration: 30, days: 1 });
  assert.equal(w.nextExam?.exam.title, 'Matematik 1. yazılı');
  assert.equal(w.nextExam?.days, 5);
});

test('an old plan shows no progress line; unreadable data counts as nothing and is never changed', () => {
  const late = buildHomeWeek({ ...EMPTY, planner: PLANNER }, '2026-11-20');
  assert.equal(late.plan, null);
  assert.equal(late.nextSession, null);
  assert.equal(late.hasPlan, true);
  const soon = buildHomeWeek({ ...EMPTY, planner: PLANNER }, '2026-11-13');
  assert.deepEqual(soon.plan, { done: 2, planned: 5 }, 'last plan day 7 Nov is 6 days before 13 Nov');
  const broken = buildHomeWeek({ ...EMPTY, planner: '{oops', calendar: 'x', prep: '[]', quiz: '{"a":1}' }, '2026-11-05');
  assert.equal(broken.hasActivity, false);
  assert.equal(broken.nextSession, null);
  assert.equal(broken.nextExam, null);
});

test('texts: TR and EN keys, old example texts gone, no invented numbers', () => {
  const keys = Object.keys(TR).filter((k) => k.startsWith('home.week.'));
  assert.equal(keys.length, 24);
  keys.forEach((k) => assert.ok(k in EN, k));
  assert.equal(TR['home.week.days'].split(',').length, 7);
  assert.equal(EN['home.week.dayNames'].split(',').length, 7);
  assert.equal(TR['home.cardWeekSub'], 'Bu cihazdaki kayıtlarından');
  ['home.cardPreview', 'home.cardNextTask', 'home.cardBlocks', 'home.cardRhythm'].forEach((k) => {
    assert.ok(!(k in TR) && !(k in EN), k);
  });
  assert.equal(TR['home.week.emptyTitle'], 'Henüz çalışma kaydın yok.');
});
