// Stage 33A: "Yazılıya hazırlık" for grade 8 (teacher chose 1A = school written exams, 2B = units + test + open-ended questions,
// then 1B = 3 open-ended questions per unit, plus printing). Data: exam-prep-grade8*.ts.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { OPEN_QUESTIONS_8, openQuestionsFor, pointsOf, prepTestQuestions } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-grade8';
import { REPORT_SUBJECTS, unitsOf } from '../../artifacts/ai-exam-survival/src/pages/unit-report-model';
import type { QuizSubject } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';

const PAGES = join(__dirname, '../../artifacts/ai-exam-survival/src/pages');
const SUBJECTS: QuizSubject[] = ['Turkish', 'Mathematics', 'Science', 'Revolution History', 'Religion', 'English'];

test('156 open-ended questions: exactly 3 for each of the 52 grade 8 units, topics are Quiz Center units', () => {
  assert.equal(OPEN_QUESTIONS_8.length, 156);
  let units = 0;
  for (const subject of SUBJECTS) {
    assert.ok((REPORT_SUBJECTS as readonly string[]).includes(subject), subject);
    for (const unit of unitsOf(subject)) {
      units += 1;
      assert.equal(openQuestionsFor(subject, [unit]).length, 3, `${subject} · ${unit}`);
    }
    for (const q of OPEN_QUESTIONS_8.filter((x) => x.subject === subject)) assert.ok(unitsOf(subject).includes(q.topic), q.topic);
  }
  assert.equal(units, 52);
});

test('ids are unique and follow yazili8-<subject>-<n>; every question has a prompt, an answer and a scoring key of 10 or 15 points', () => {
  assert.equal(new Set(OPEN_QUESTIONS_8.map((q) => q.id)).size, OPEN_QUESTIONS_8.length);
  for (const q of OPEN_QUESTIONS_8) {
    assert.match(q.id, /^yazili8-(turkish|mathematics|science|revolution-history|religion|english)-\d+$/);
    assert.ok(q.prompt.trim().length > 10 && q.answer.trim().length > 5, q.id);
    assert.ok(q.rubric.length >= 2, q.id);
    for (const [text, points] of q.rubric) assert.ok(text.trim() && Number.isInteger(points) && points > 0, q.id);
    assert.ok([10, 15].includes(pointsOf(q)), `${q.id}: ${pointsOf(q)}`);
  }
});

test('approved samples are the first question of their unit', () => {
  const first = (s: QuizSubject, unit: string) => openQuestionsFor(s, [unit])[0].prompt;
  assert.match(first('Mathematics', 'Çarpanlar ve Katlar'), /Sıra sayısının en az/);
  assert.match(first('Science', 'Mevsimler ve İklim'), /eğikliği/);
  assert.match(first('Turkish', 'Fiilimsiler'), /üç fiilimsiyi/);
  assert.match(first('Revolution History', 'Bir Kahraman Doğuyor'), /Selanik/);
  assert.match(first('Religion', 'Kader İnancı'), /fiziksel, biyolojik, toplumsal/);
  assert.match(first('English', 'A2 · LGS · Friendship'), /Refuse politely/);
});

test('no two prompts repeat, no "MEB onaylı", and the model answers never point at an option letter', () => {
  const prompts = OPEN_QUESTIONS_8.map((q) => `${q.context}|${q.prompt}`);
  assert.equal(new Set(prompts).size, prompts.length);
  for (const q of OPEN_QUESTIONS_8) {
    const all = [q.context, q.prompt, q.answer, ...q.rubric.map(([t]) => t)].join(' ');
    assert.ok(!/onaylı/i.test(all), q.id);
    assert.ok(!/\b(şık|seçenek|option) [A-E]\b|\b[A-E] (şıkkı|seçeneği)/.test(all), q.id);
  }
});

test('English questions are in English, model answers and keys in Turkish', () => {
  for (const q of OPEN_QUESTIONS_8.filter((x) => x.subject === 'English')) {
    assert.ok(!/(ınız|iniz|unuz|ünüz)\b/.test(q.prompt) && /\b(the|you|and|Write|Answer|with)\b/.test(q.prompt), q.id);
    assert.ok(/[çğıöşü]/i.test(q.rubric.map(([t]) => t).join(' ')), q.id);
  }
});

test('test provası: one unit → 10 questions of that unit; several units → 20, taken in turn from each unit', () => {
  const one = prepTestQuestions('Science', ['Basınç']);
  assert.equal(one.length, 10);
  assert.ok(one.every((q) => q.topic === 'Basınç' && q.grade === '8'));
  const two = prepTestQuestions('Mathematics', ['Üslü İfadeler', 'Üçgenler']);
  assert.equal(two.length, 20);
  assert.equal(two.filter((q) => q.topic === 'Üslü İfadeler').length, 10);
  assert.equal(new Set(two.map((q) => q.id)).size, 20);
  assert.deepEqual(two.slice(0, 2).map((q) => q.topic), ['Üslü İfadeler', 'Üçgenler']);
  const eng = prepTestQuestions('English', ['A2 · LGS · Tourism', 'A2 · LGS · Chores', 'A2 · LGS · Science']);
  assert.equal(eng.length, 20);
});

test('read only: the exam prep files never touch localStorage (no new storage key)', () => {
  for (const f of readdirSync(PAGES).filter((n) => n === 'exam-prep.tsx' || n.startsWith('exam-prep-grade8'))) {
    const src = readFileSync(join(PAGES, f), 'utf8');
    assert.ok(!/localStorage|setItem|getItem/.test(src), f);
  }
});
