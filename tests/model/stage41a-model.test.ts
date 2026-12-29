// Stage 41A: grade 8 "Test provası" (Yazılıya hazırlık) has its own questions, 10 per unit, never the Quiz Center ones.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTION_BANK } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import { LGS_SET_1 } from '../../artifacts/ai-exam-survival/src/pages/lgs-set1';
import { LGS_SETS } from '../../artifacts/ai-exam-survival/src/pages/lgs-bank';
import { PREP_TEST_8, prepTestPool8 } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-test8';
import { prepTestQuestions, openQuestionsFor } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-grade8';
import { unitsOf, buildUnitReport } from '../../artifacts/ai-exam-survival/src/pages/unit-report-model';
import type { QuizSubject } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';

const SUBJECTS: QuizSubject[] = ['Turkish', 'Mathematics', 'Science', 'Revolution History', 'Religion', 'English'];
const g8 = QUIZ_QUESTION_BANK.filter((q) => q.grade === '8');

test('520 questions: every grade 8 unit (52) has exactly 10, with 3 easy, 4 medium and 3 hard', () => {
  assert.equal(PREP_TEST_8.length, 520);
  let units = 0;
  for (const subject of SUBJECTS) {
    for (const unit of unitsOf(subject)) {
      units += 1;
      const items = prepTestPool8(subject, unit);
      assert.equal(items.length, 10, `${subject}: ${unit}`);
      const count = (d: string) => items.filter((q) => q.difficulty === d).length;
      assert.deepEqual([count('easy'), count('medium'), count('hard')], [3, 4, 3], `${subject}: ${unit}`);
      // every unit with a Test provası also has open-ended questions (same unit names)
      assert.ok(openQuestionsFor(subject, [unit]).length > 0, `${subject}: ${unit} open questions`);
    }
  }
  assert.equal(units, 52);
  assert.ok(PREP_TEST_8.every((q) => unitsOf(q.subject).includes(q.topic)), 'every topic is a unit');
});

test('ids are new and unique; none of them is a Quiz Center question; Quiz Center and the LGS exams are unchanged', () => {
  const ids = PREP_TEST_8.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.every((id) => /^8-(turkish|mathematics|science|revolution-history|religion|english)-prep-\d+$/.test(id)), 'id shape');
  const bankIds = new Set(QUIZ_QUESTION_BANK.map((q) => q.id));
  assert.ok(ids.every((id) => !bankIds.has(id)), 'not in the Quiz Center bank');
  assert.deepEqual(LGS_SETS.map((set) => set.length), [90, 90]);
});

test('format: 4 different options, correct answer kept, no letter in explanations, no "hepsi/hiçbiri", never "onaylı", answers spread over A–D', () => {
  const letters: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
  for (const q of PREP_TEST_8) {
    assert.equal(q.options.length, 4, q.id);
    assert.equal(new Set(q.options.map((o) => o.text)).size, 4, q.id);
    assert.ok(q.options.some((o) => o.id === q.correctOptionId), q.id);
    assert.ok(!/(^|\s)[A-D]\)|\b[A-D] seçene|seçenek [A-D]\b|\b[A-D] şıkk|\b[A-D] aynı/.test(q.explanation), `letter: ${q.id}`);
    assert.ok(q.options.every((o) => !/^(hepsi|hiçbiri|tümü)\.?$|yukarıdakiler|all of the above|none of the above/i.test(o.text.trim())), q.id);
    for (const text of [q.prompt, q.explanation, ...q.options.map((o) => o.text)]) assert.ok(!/onaylı/i.test(text), q.id);
    assert.ok(q.explanation.length > 30, q.id);
    letters[q.correctOptionId] += 1;
  }
  for (const [letter, n] of Object.entries(letters)) assert.ok(n >= 520 / 4 - 10, `answer ${letter} only ${n} times`);
  for (const subject of SUBJECTS) {
    for (const unit of unitsOf(subject)) {
      const answers = new Set(prepTestPool8(subject, unit).map((q) => q.correctOptionId));
      assert.ok(answers.size >= 3, `${subject}: ${unit} uses at least 3 answer letters`);
    }
  }
});

test('English: questions in English, explanations in Turkish, topics "A2 · LGS · <unit>"', () => {
  const english = PREP_TEST_8.filter((q) => q.subject === 'English');
  assert.equal(english.length, 100);
  for (const q of english) {
    assert.ok(q.topic.startsWith('A2 · LGS · '), q.id);
    assert.ok(!/[çğışöüÇĞİŞÖÜ]/.test(q.prompt.replace(/Kapadokya|Kaş|Yiğit|Oğuz|Ayşe|Doruk|Kâzım|Safranbolu|Öz/g, '')) || /[a-z]/.test(q.prompt), q.id);
    assert.ok(/[çğışöü]/i.test(q.explanation), `Turkish explanation: ${q.id}`);
  }
});

test('the approved samples are in the bank with their correct answers', () => {
  const find = (start: string) => PREP_TEST_8.find((q) => q.prompt.startsWith(start));
  const correct = (q: (typeof PREP_TEST_8)[number] | undefined) => q?.options.find((o) => o.id === q.correctOptionId)?.text;
  const math = find('Elif 6 günde bir, Can 8 günde bir kütüphaneye gidiyor.');
  assert.equal(math?.topic, 'Çarpanlar ve Katlar');
  assert.equal(correct(math), '27 Ocak Perşembe');
  const science = find('Duru, katı basıncı ile cismin yere değen yüzeyinin alanı');
  assert.equal(science?.topic, 'Basınç');
  assert.equal(correct(science), 'Ağırlıkları eşit, yere değen yüzeyleri farklı iki cismi una koyup izlerin derinliğini karşılaştırmak');
  const english = find('Hi Ela,');
  assert.equal(english?.topic, 'A2 · LGS · Friendship');
  assert.equal(english?.difficulty, 'easy');
  assert.equal(correct(english), 'To apologize and suggest another day');
});

const words = (text: string) => new Set(text.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter((w) => w.length > 3));
const similarity = (a: Set<string>, b: Set<string>) => {
  let shared = 0;
  for (const w of a) if (b.has(w)) shared += 1;
  return shared / Math.min(a.size, b.size);
};
const full = (s: { prompt: string; options: readonly ({ text: string } | string)[]; passage?: string }) =>
  `${s.passage ?? ''} ${s.prompt} ${s.options.map((o) => (typeof o === 'string' ? o : o.text)).join(' ')}`;

test('no repeated or look-alike question: different from every grade 8 Quiz Center question, LGS set 1 and each other', () => {
  const prompts = PREP_TEST_8.map((q) => q.prompt);
  assert.equal(new Set(prompts).size, prompts.length, 'duplicate prompt');
  const oldPrompts = new Set([...g8.map((q) => q.prompt), ...LGS_SET_1.map((s) => s.prompt)]);
  // Türkçe stems such as "Aşağıdaki cümlelerin hangisinde …" repeat on purpose (as in stage31b2); the options carry the question.
  for (const q of PREP_TEST_8) if (q.subject !== 'Turkish') assert.ok(!oldPrompts.has(q.prompt), `same prompt as Quiz Center / LGS: ${q.id}`);
  const oldFull = new Set([...g8.map(full), ...LGS_SET_1.map(full)]);
  for (const q of PREP_TEST_8) assert.ok(!oldFull.has(full(q)), `same question as Quiz Center / LGS: ${q.id}`);
  const others = [...g8.map(full), ...LGS_SET_1.map(full)].map(words).filter((w) => w.size >= 8);
  const fresh = PREP_TEST_8.map((q) => words(full(q)));
  fresh.forEach((a, i) => {
    if (a.size < 8) return;
    for (const b of others) assert.ok(similarity(a, b) < 0.7, `look-alike with an older question: ${PREP_TEST_8[i].id}`);
    fresh.forEach((b, j) => {
      if (j !== i && b.size >= 8) assert.ok(similarity(a, b) < 0.7, `look-alike: ${PREP_TEST_8[i].id} ${PREP_TEST_8[j].id}`);
    });
  });
});

test('Test provası grade 8 uses only the new questions: one unit → its 10 (easy, medium, hard mixed), several → 20 in turn', () => {
  const one = prepTestQuestions('Science', ['Basınç']);
  assert.equal(one.length, 10);
  assert.ok(one.every((q) => q.id.startsWith('8-science-prep-') && q.topic === 'Basınç'));
  assert.deepEqual(one.slice(0, 3).map((q) => q.difficulty), ['easy', 'medium', 'hard']);
  for (const subject of SUBJECTS) {
    const units = unitsOf(subject);
    const all = prepTestQuestions(subject, units);
    assert.equal(all.length, 20, subject);
    assert.ok(all.every((q) => q.id.includes('-prep-')), subject);
    assert.equal(new Set(all.map((q) => q.difficulty)).size, 3, `${subject}: mixed difficulty`);
  }
  const two = prepTestQuestions('Mathematics', ['Üslü İfadeler', 'Üçgenler']);
  assert.deepEqual(two.slice(0, 2).map((q) => q.topic), ['Üslü İfadeler', 'Üçgenler']);
  // grade 11 is unchanged (Quiz Center questions until 41D); grades 9 and 10 have their own since 41B / 41C
  const eleven = prepTestQuestions('Chemistry', ['Etkileşim'], '11');
  assert.ok(eleven.length > 0 && eleven.every((q) => !q.id.includes('-prep-')));
});

test('a saved prep attempt reaches the unit report by its topic (no new storage key, same saved shape)', () => {
  const questions = prepTestQuestions('Science', ['Basınç']);
  const attempt = {
    id: 'a1', grade: '8', subject: 'Science', topic: 'Basınç', difficulty: 'medium', questionCount: 10, score: 10, percentage: 100,
    completedAt: '2026-11-05T10:00:00.000Z',
    review: questions.map((question) => ({ question, selectedOptionId: question.correctOptionId })),
  };
  const report = buildUnitReport('Science', [attempt as never], []);
  const row = report.find((r) => r.topic === 'Basınç');
  assert.equal(row?.total, 10);
  assert.equal(row?.correct, 10);
});
