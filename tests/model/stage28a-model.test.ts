// Stage 28A: home page countdown to LGS / YKS, nearest Exam Calendar exam and the study streak (read only).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  BIG_EXAMS,
  bigExamCountdowns,
  buildStreak,
  examModeDates,
  nearestCalendarExam,
  readHomeTodayRaw,
} from '../../artifacts/ai-exam-survival/src/pages/home-today-model';
import { addResult, scoreExam, startExam, type ExamData } from '../../artifacts/ai-exam-survival/src/pages/exam-mode-model';
import { buildActivity, readAllSources } from '../../artifacts/ai-exam-survival/src/pages/progress-tracker-model';

const at = (day: string, hour = 15) => new Date(`${day}T${String(hour).padStart(2, '0')}:00:00+03:00`);
const prep = (days: string[]) =>
  JSON.stringify({
    version: 1,
    steps: days.map((d, i) => ({ id: `s${i}`, examId: 'e1', text: 'Konu tekrarı', dueDate: '', done: true, source: 'own', createdAt: at('2026-12-01').toISOString(), completedAt: at(d).toISOString() })),
  });
const calendar = (exams: Array<{ date: string; title?: string; time?: string }>) =>
  JSON.stringify({
    version: 1,
    exams: exams.map((e, i) => ({ id: `e${i}`, subject: 'Mathematics', grade: '8', title: e.title ?? '', date: e.date, time: e.time ?? '', notes: '', createdAt: at('2026-12-01').toISOString() })),
  });
const examRaw = (days: string[]) => {
  let data: ExamData = { version: 1, results: [], current: null };
  days.forEach((d) => {
    const running = startExam('lgs-say-mini', 0, at(d, 10));
    data = addResult(data, scoreExam(running, at(d, 10)));
  });
  return JSON.stringify(data);
};
const raw = (over: Partial<Record<'quiz' | 'planner' | 'flashcards' | 'calendar' | 'prep' | 'exam', string | null>> = {}) => ({
  quiz: null, planner: null, flashcards: null, calendar: null, prep: null, exam: null, ...over,
});

test('official dates: LGS 13 June 2027, YKS 19–20 June 2027', () => {
  assert.deepEqual(BIG_EXAMS, [
    { id: 'lgs', date: '2027-06-13' },
    { id: 'yks', date: '2027-06-19', secondDay: '2027-06-20' },
  ]);
});

test('countdown: days left, exam day = 0, gone after the (last) exam day', () => {
  assert.deepEqual(bigExamCountdowns('2026-12-10').map((e) => [e.id, e.days]), [['lgs', 185], ['yks', 191]]);
  assert.deepEqual(bigExamCountdowns('2027-06-13').map((e) => [e.id, e.days]), [['lgs', 0], ['yks', 6]]);
  assert.deepEqual(bigExamCountdowns('2027-06-14').map((e) => [e.id, e.days]), [['yks', 5]]);
  assert.deepEqual(bigExamCountdowns('2027-06-20').map((e) => [e.id, e.days]), [['yks', 0]]);
  assert.deepEqual(bigExamCountdowns('2027-06-21'), []);
});

test('nearest calendar exam: today or later, earliest first; unreadable data = none', () => {
  const c = calendar([{ date: '2026-12-20', title: 'Fen yazılısı' }, { date: '2026-12-09', title: 'Geçmiş' }, { date: '2026-12-15', title: 'Matematik 1. yazılı' }]);
  const next = nearestCalendarExam(c, '2026-12-10');
  assert.equal(next?.exam.title, 'Matematik 1. yazılı');
  assert.equal(next?.days, 5);
  assert.equal(nearestCalendarExam(calendar([{ date: '2026-12-10', title: 'Bugün' }]), '2026-12-10')?.days, 0);
  assert.equal(nearestCalendarExam(calendar([{ date: '2026-12-01' }]), '2026-12-10'), null);
  assert.equal(nearestCalendarExam(null, '2026-12-10'), null);
  assert.equal(nearestCalendarExam('{broken', '2026-12-10'), null);
  assert.equal(nearestCalendarExam('{"version":2}', '2026-12-10'), null);
});

test('streak: tones start / today / keep / restart and the 7-day row', () => {
  const empty = buildStreak(raw(), '2026-12-10');
  assert.equal(empty.tone, 'start');
  assert.equal(empty.current, 0);
  assert.equal(empty.week.length, 7);
  assert.equal(empty.week[6].date, '2026-12-10');

  const five = buildStreak(raw({ prep: prep(['2026-12-06', '2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10']) }), '2026-12-10');
  assert.equal(five.tone, 'today');
  assert.equal(five.current, 5);
  assert.equal(five.best, 5);
  assert.deepEqual(five.week.map((d) => d.active), [false, false, true, true, true, true, true]);

  const keep = buildStreak(raw({ prep: prep(['2026-12-08', '2026-12-09']) }), '2026-12-10');
  assert.equal(keep.tone, 'keep');
  assert.equal(keep.current, 2);

  const restart = buildStreak(raw({ prep: prep(['2026-12-01', '2026-12-02', '2026-12-03']) }), '2026-12-10');
  assert.equal(restart.tone, 'restart');
  assert.equal(restart.current, 0);
  assert.equal(restart.best, 3);
});

test('practice exams (exam mode) count as days with activity, also in Progress Tracker', () => {
  const exams = examRaw(['2026-12-09', '2026-12-10']);
  assert.deepEqual(examModeDates(exams), ['2026-12-10', '2026-12-09']);
  assert.deepEqual(examModeDates(null), []);
  assert.deepEqual(examModeDates('{broken'), []);
  const s = buildStreak(raw({ exam: exams, prep: prep(['2026-12-08']) }), '2026-12-10');
  assert.equal(s.current, 3);
  const activity = buildActivity(readAllSources({ quiz: null, planner: null, flashcards: null, calendar: null, prep: null }), '2026-12-10', examModeDates(exams));
  assert.equal(activity.currentStreak, 2);
  assert.equal(activity.week[6].counts.quiz, 1);
  // Without exam dates Progress Tracker works as before.
  assert.equal(buildActivity(readAllSources({ quiz: null, planner: null, flashcards: null, calendar: null, prep: null }), '2026-12-10').currentStreak, 0);
});

test('read only: getItem only, broken storage reads as empty', () => {
  const asked: string[] = [];
  const storage = { getItem: (k: string) => (asked.push(k), null) };
  const r = readHomeTodayRaw(storage);
  assert.deepEqual(Object.keys(r).sort(), ['calendar', 'exam', 'flashcards', 'planner', 'prep', 'quiz']);
  assert.ok(asked.includes('ai-exam-survival:exam-mode:v1'));
  const broken = readHomeTodayRaw({ getItem: () => { throw new Error('blocked'); } });
  assert.ok(Object.values(broken).every((v) => v === null));
  const src = readFileSync(join(__dirname, '../../artifacts/ai-exam-survival/src/pages/home-today.tsx'), 'utf8')
    + readFileSync(join(__dirname, '../../artifacts/ai-exam-survival/src/pages/home-today-model.ts'), 'utf8');
  assert.ok(!/setItem|removeItem|clear\(\)/.test(src), 'never writes');
  assert.ok(!/onaylı/i.test(src));
});
