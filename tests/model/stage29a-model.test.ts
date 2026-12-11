// Stage 29A: "Yanlış defterim" (wrong-answer notebook) in Quiz Center, worked out from saved attempts and practice exams.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  MISTAKES_ROUND_SIZE,
  MISTAKES_STORAGE_KEY,
  buildNotebook,
  isRight,
  markSolved,
  notebookSize,
  readMistakes,
  roundOf,
  type SavedAttempt,
} from '../../artifacts/ai-exam-survival/src/pages/mistakes-model';
import { getQuizQuestionPool, ALL_QUIZ_TOPICS, type QuizOptionId, type QuizQuestion } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import { scoreExam, startExam, type ExamResult } from '../../artifacts/ai-exam-survival/src/pages/exam-mode-model';
import { EXAM_BY_ID } from '../../artifacts/ai-exam-survival/src/pages/exam-bank';
import { APP_STORAGE_KEYS } from '../../artifacts/ai-exam-survival/src/pages/about-page';
import { shouldAutoOpen } from '../../artifacts/ai-exam-survival/src/guide/guide-model';
import { EN } from '../../artifacts/ai-exam-survival/src/i18n/translations-en';
import { TR } from '../../artifacts/ai-exam-survival/src/i18n/translations-tr';

const SRC = join(__dirname, '../../artifacts/ai-exam-survival/src');
const physics = getQuizQuestionPool('9', 'Physics', ALL_QUIZ_TOPICS, 'medium').slice(0, 6);
const wrongOf = (q: QuizQuestion): QuizOptionId => (q.correctOptionId === 'A' ? 'B' : 'A');
const attempt = (when: string, items: Array<[QuizQuestion, 'right' | 'wrong']>): SavedAttempt => ({
  completedAt: new Date(when).toISOString(),
  review: items.map(([question, how]) => ({ question, selectedOptionId: how === 'right' ? question.correctOptionId : wrongOf(question) })),
});
function exam(when: string, answer: (id: string, i: number) => 'right' | 'wrong' | 'blank', kind: 'tyt-mini' | 'tyt-full' = 'tyt-mini'): ExamResult {
  const running = startExam(kind, 0, new Date(new Date(when).getTime() - 60_000));
  running.questionIds.forEach((id, i) => {
    const how = answer(id, i);
    const q = EXAM_BY_ID.get(id)!;
    if (how === 'right') running.answers[id] = q.answer;
    if (how === 'wrong') running.answers[id] = q.answer === 'A' ? 'B' : 'A';
  });
  return scoreExam(running, new Date(when));
}

test('quiz mistakes are grouped by grade and subject, newest first; right answers stay out', () => {
  assert.ok(physics.length >= 6);
  const [a, b, c] = physics;
  const groups = buildNotebook(
    [attempt('2026-12-10T10:00:00+03:00', [[a, 'wrong'], [b, 'right']]), attempt('2026-12-09T10:00:00+03:00', [[c, 'wrong']])],
    [],
    {},
  );
  assert.equal(groups.length, 1);
  const g = groups[0];
  assert.equal(g.id, 'quiz-9-physics');
  assert.deepEqual(g.entries.map((e) => e.key), [`quiz:${a.id}`, `quiz:${c.id}`]);
  assert.equal(g.wrong, 2);
  assert.equal(g.blank, 0);
});

test('the latest answer decides: wrong then right leaves the notebook, right then wrong comes back', () => {
  const [a, b] = physics;
  const groups = buildNotebook(
    [
      attempt('2026-12-10T10:00:00+03:00', [[a, 'right'], [b, 'wrong']]),
      attempt('2026-12-08T10:00:00+03:00', [[a, 'wrong'], [b, 'right']]),
    ],
    [],
    {},
  );
  assert.deepEqual(groups.flatMap((g) => g.entries.map((e) => e.key)), [`quiz:${b.id}`]);
});

test('practice exams add wrong and blank questions grouped by exam test (blank counted apart)', () => {
  const result = exam('2026-12-10T12:00:00+03:00', (_id, i) => (i < 5 ? 'wrong' : i < 10 ? 'right' : 'blank'));
  const groups = buildNotebook([], [result], {});
  const total = notebookSize(groups);
  assert.equal(total, result.questionIds.length - 5);
  assert.ok(groups.every((g) => g.source === 'exam' && g.id.startsWith('exam-')));
  const sums = groups.reduce((s, g) => [s[0] + g.wrong, s[1] + g.blank], [0, 0]);
  assert.deepEqual(sums, [5, result.questionIds.length - 10]);
  const ids = groups.map((g) => g.id);
  assert.deepEqual(ids, ['exam-turkce', 'exam-sosyal', 'exam-matematik', 'exam-fen'].filter((id) => ids.includes(id)), 'TYT order');
  const entry = groups[0].entries[0];
  assert.equal(entry.source, 'exam');
  assert.equal(isRight(entry, entry.source === 'exam' ? entry.question.answer : undefined), true);
  assert.equal(isRight(entry, undefined), false);
});

test('a round has at most 10 questions; solving them correctly removes them until a later wrong answer', () => {
  assert.equal(MISTAKES_ROUND_SIZE, 10);
  const result = exam('2026-12-10T12:00:00+03:00', () => 'blank', 'tyt-full');
  const exams = [result];
  let groups = buildNotebook([], exams, {});
  const big = groups.find((g) => g.entries.length > 10)!;
  assert.ok(big, 'a test with more than 10 blanks');
  const round = roundOf(big);
  assert.equal(round.length, 10);
  const now = new Date('2026-12-11T09:00:00+03:00');
  const data = markSolved({ version: 1, solved: { 'quiz:gone-1': now.toISOString() } }, round.map((e) => e.key), now, [], exams);
  assert.equal(Object.keys(data.solved).length, 10, 'keys of questions no longer saved are dropped');
  groups = buildNotebook([], exams, data.solved);
  assert.equal(notebookSize(groups), result.questionIds.length - 10);
  // A newer exam with the same question answered wrong puts it back.
  const later = exam('2026-12-12T12:00:00+03:00', () => 'wrong', 'tyt-full');
  const again = buildNotebook([], [later, result], data.solved);
  assert.equal(notebookSize(again), later.questionIds.length);
});

test('saved notebook data: shape check, unreadable values are never overwritten', () => {
  assert.equal(MISTAKES_STORAGE_KEY, 'ai-exam-survival:mistakes:v1');
  assert.deepEqual(readMistakes(null), { data: { version: 1, solved: {} }, canSave: true });
  assert.equal(readMistakes('{"version":1,"solved":{"quiz:9-physics-meb-1":"2026-12-10T10:00:00.000Z"}}').canSave, true);
  for (const bad of ['{oops', '[]', '{"version":2,"solved":{}}', '{"version":1,"solved":{"x":"2026-12-10"}}', '{"version":1,"solved":{"quiz:a":"soon"}}']) {
    assert.equal(readMistakes(bad).canSave, false, bad);
  }
  assert.ok((APP_STORAGE_KEYS as readonly string[]).includes(MISTAKES_STORAGE_KEY), '"Delete my data" removes it');
  const store = { getItem: (k: string) => (k === MISTAKES_STORAGE_KEY ? '{}' : null) };
  assert.equal(shouldAutoOpen(store, '/'), false, 'a notebook record means the student is not new');
});

test('texts exist in both languages; only the notebook writes the new key', () => {
  const keys = Object.keys(EN).filter((k) => k.startsWith('mistakes.'));
  assert.ok(keys.length >= 30);
  for (const k of keys) assert.ok((TR as Record<string, string>)[k]?.trim(), `TR ${k}`);
  assert.equal(TR['mistakes.title'], 'Yanlış defterim');
  const ui = readFileSync(join(SRC, 'pages/mistakes-notebook.tsx'), 'utf8');
  assert.equal((ui.match(/localStorage\.setItem/g) ?? []).length, 1);
  assert.match(ui, /setItem\(MISTAKES_STORAGE_KEY/);
  const model = readFileSync(join(SRC, 'pages/mistakes-model.ts'), 'utf8');
  assert.doesNotMatch(model, /localStorage/);
});
