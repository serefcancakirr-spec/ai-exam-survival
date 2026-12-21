// Stage 32: "Ünite karnem" (grade 8 unit report in Quiz Center; teacher chose 1A = grade 8 only, 2A = LGS practice exams count).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { QUIZ_QUESTION_BANK, getQuizTopics, type QuizQuestion, type QuizSubject } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import { LGS_QUESTIONS, LGS_SETS } from '../../artifacts/ai-exam-survival/src/pages/lgs-bank';
import { TYT_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/tyt-bank';
import type { ExamResult } from '../../artifacts/ai-exam-survival/src/pages/exam-mode-model';
import { REPORT_SUBJECTS, buildUnitReport, examUnit, hasUnitReport, unitsOf, type ReportAttempt } from '../../artifacts/ai-exam-survival/src/pages/unit-report-model';

const g8 = (subject: QuizSubject, topic: string) => QUIZ_QUESTION_BANK.filter((q) => q.grade === '8' && q.subject === subject && q.topic === topic);
const wrong = (q: QuizQuestion) => (['A', 'B', 'C', 'D'] as const).find((l) => l !== q.correctOptionId)!;
const attempt = (subject: QuizSubject, items: [QuizQuestion, boolean][], completedAt: string, grade = '8'): ReportAttempt => ({
  grade,
  subject,
  completedAt,
  review: items.map(([question, right]) => ({ question, selectedOptionId: right ? question.correctOptionId : wrong(question) })),
});
const exam = (answers: Record<string, string | undefined>, finishedAt: string, ids = Object.keys(answers)): ExamResult => ({
  id: 'e1', kind: 'lgs-say-mini', questionIds: ids,
  answers: Object.fromEntries(Object.entries(answers).filter(([, v]) => v !== undefined)) as ExamResult['answers'],
  startedAt: finishedAt, finishedAt, timedOut: false, sections: [], totalNet: 0,
});
const row = (rows: ReturnType<typeof buildUnitReport>, topic: string) => rows.find((r) => r.topic === topic)!;

test('only grade 8 has a unit report; its units are the Quiz Center units (English: the 10 LGS units)', () => {
  assert.deepEqual(REPORT_SUBJECTS, ['Turkish', 'Mathematics', 'Science', 'Revolution History', 'Religion', 'English']);
  for (const subject of REPORT_SUBJECTS) {
    assert.ok(hasUnitReport('8', subject));
    for (const grade of ['9', '10', '11', '12']) assert.ok(!hasUnitReport(grade, subject), `${grade} ${subject}`);
  }
  assert.deepEqual(REPORT_SUBJECTS.map((s) => unitsOf(s).length), [11, 12, 7, 7, 5, 10]);
  for (const subject of REPORT_SUBJECTS.filter((s) => s !== 'English')) assert.deepEqual(unitsOf(subject), getQuizTopics('8', subject));
  assert.ok(unitsOf('English').every((t) => t.startsWith('A2 · LGS · ')));
  for (const subject of REPORT_SUBJECTS) for (const unit of unitsOf(subject)) assert.equal(g8(subject, unit).length, 10, unit);
});

test('quiz answers: counted per question unit (mixed quizzes too), only grade 8 and the chosen subject, newest date kept', () => {
  const us = g8('Mathematics', 'Üslü İfadeler');
  const kk = g8('Mathematics', 'Kareköklü İfadeler');
  const attempts = [
    attempt('Mathematics', us.slice(0, 5).map((q, i) => [q, i < 4]), '2026-12-18T10:00:00Z'),
    attempt('Mathematics', [...us.slice(5, 10).map((q) => [q, true] as [QuizQuestion, boolean]), ...kk.slice(0, 2).map((q) => [q, false] as [QuizQuestion, boolean])], '2026-12-10T10:00:00Z'),
    attempt('Science', g8('Science', 'Basınç').slice(0, 5).map((q) => [q, true]), '2026-12-19T10:00:00Z'),
    attempt('Mathematics', us.slice(0, 5).map((q) => [q, false]), '2026-12-20T10:00:00Z', '9'), // another grade: ignored
  ];
  const rows = buildUnitReport('Mathematics', attempts, []);
  assert.deepEqual(rows.map((r) => r.topic), unitsOf('Mathematics'));
  assert.deepEqual({ ...row(rows, 'Üslü İfadeler') }, { topic: 'Üslü İfadeler', total: 10, correct: 9, rate: 90, lastAt: '2026-12-18T10:00:00Z', status: 'strong' });
  assert.deepEqual({ ...row(rows, 'Kareköklü İfadeler') }, { topic: 'Kareköklü İfadeler', total: 2, correct: 0, rate: 0, lastAt: '2026-12-10T10:00:00Z', status: 'not-enough' });
  assert.deepEqual({ ...row(rows, 'Veri Analizi') }, { topic: 'Veri Analizi', total: 0, correct: 0, rate: null, lastAt: null, status: 'none' });
});

test('labels follow the Progress Tracker rule: 80%+ strong, below 60% needs work, fewer than 4 answers not enough', () => {
  const qs = g8('Science', 'Basınç');
  const label = (right: number, n: number) => row(buildUnitReport('Science', [attempt('Science', qs.slice(0, n).map((q, i) => [q, i < right]), '2026-12-01T00:00:00Z')], []), 'Basınç').status;
  assert.equal(label(8, 10), 'strong');
  assert.equal(label(7, 10), 'in-between');
  assert.equal(label(6, 10), 'in-between');
  assert.equal(label(5, 10), 'needs-work');
  assert.equal(label(3, 3), 'not-enough');
  assert.equal(label(4, 4), 'strong');
});

test('English: older LGS answers saved with the topic "A2 · LGS" count in their unit; A1–C1 level questions are not units', () => {
  const old = QUIZ_QUESTION_BANK.find((q) => q.id === '8-english-lgs-4')!; // On the Phone
  const savedOld = { ...old, topic: 'A2 · LGS' };
  const level = QUIZ_QUESTION_BANK.find((q) => q.grade === '8' && q.subject === 'English' && q.topic === 'A2 · Grammar')!;
  const rows = buildUnitReport('English', [attempt('English', [[savedOld, true], [level, true]], '2026-12-05T00:00:00Z')], []);
  assert.equal(row(rows, 'A2 · LGS · On the Phone').total, 1);
  assert.equal(rows.reduce((n, r) => n + r.total, 0), 1);
});

test('LGS practice exams count (blank = answered, not right); set 2 English goes to its unit; YKS exams are ignored', () => {
  assert.equal(LGS_QUESTIONS.filter((q) => { const u = examUnit(q.id)!; return unitsOf(u.subject).includes(u.topic); }).length, 179); // all but one "Görsel Okuma"
  const math = LGS_SETS[0].filter((q) => q.subject === 'lgsmatematik' && q.topic === 'Üslü İfadeler');
  assert.ok(math.length >= 2);
  const other = math[0].answer === 'A' ? 'B' : 'A';
  const result = exam({ [math[0].id]: math[0].answer, [math[1].id]: other }, '2026-12-21T09:00:00Z', [math[0].id, math[1].id, ...(math[2] ? [math[2].id] : [])]);
  const r = row(buildUnitReport('Mathematics', [], [result]), 'Üslü İfadeler');
  assert.equal(r.total, math[2] ? 3 : 2);
  assert.equal(r.correct, 1);
  assert.equal(r.lastAt, '2026-12-21T09:00:00Z');
  const en2 = LGS_SETS[1].find((q) => q.subject === 'lgsingilizce')!;
  assert.equal(en2.topic, 'A2');
  assert.equal(row(buildUnitReport('English', [], [exam({ [en2.id]: en2.answer }, '2026-12-21T09:00:00Z')]), 'A2 · LGS · Friendship').correct, 1);
  const tyt = TYT_QUESTIONS[50];
  assert.equal(examUnit(tyt.id), null);
  assert.ok(buildUnitReport('Mathematics', [], [exam({ [tyt.id]: tyt.answer }, '2026-12-21T09:00:00Z')]).every((x) => x.total === 0));
});

test('read only: the report never writes saved data and does not change its inputs', () => {
  for (const file of ['unit-report-model.ts', 'unit-report.tsx']) {
    const code = readFileSync(join(__dirname, '../../artifacts/ai-exam-survival/src/pages', file), 'utf8');
    assert.ok(!/setItem|removeItem|\.clear\(/.test(code), file);
  }
  const a = [attempt('Science', g8('Science', 'Basınç').slice(0, 5).map((q) => [q, true]), '2026-12-01T00:00:00Z')];
  const before = JSON.stringify(a);
  buildUnitReport('Science', a, []);
  assert.equal(JSON.stringify(a), before);
});
