// Stage 42A: grade 12 TYT Temel Matematik by topic in Quiz Center (teacher chose 1A = 10 per topic, 2B = new questions with five
// options, 3B = TYT first; 3 samples approved). 16 topics × 10 = the 40 practice-exam questions + 120 new ones.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTION_BANK, getQuizTopics, getQuizQuestionPool } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import { TYT_MATH_EXTRA, TYT_MATH_EXISTING, TYT_MATH_EXTRA_PLACE, TYT_MATH_KONU, tytMathTopic } from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-math';
import { TYT_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/tyt-bank';
import { EXAM_BY_ID, EXAM_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/exam-bank';
import { examIdOf, yksSource } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-yks12';
import { TR } from '../../artifacts/ai-exam-survival/src/i18n/translations-tr';
import { EN } from '../../artifacts/ai-exam-survival/src/i18n/translations-en';
import { AYT_MAT_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-matematik';

const tytMath = QUIZ_QUESTION_BANK.filter((q) => q.grade === '12' && q.subject === 'Mathematics' && q.topic.startsWith('TYT · '));

test('16 topics, each with 10 questions: 3 easy, 4 medium, 3 hard; topics listed in order before AYT', () => {
  assert.equal(TYT_MATH_KONU.length, 16);
  assert.equal(TYT_MATH_EXTRA.length, 120);
  assert.equal(tytMath.length, 160);
  assert.deepEqual(getQuizTopics('12', 'Mathematics'), [...TYT_MATH_KONU.map(tytMathTopic), ...AYT_MAT_KONU.map((konu) => `AYT · ${konu}`)] /* Stage 44A */);
  for (const konu of TYT_MATH_KONU) {
    const list = tytMath.filter((q) => q.topic === tytMathTopic(konu));
    assert.equal(list.length, 10, konu);
    const d = ['easy', 'medium', 'hard'].map((x) => list.filter((q) => q.difficulty === x).length);
    assert.deepEqual(d, [3, 4, 3], `${konu}: ${d}`);
    assert.equal(getQuizQuestionPool('12', 'Mathematics', tytMathTopic(konu), 'medium').length, 10, konu);
  }
});

test('the 40 practice-exam questions are all placed; TYT set 1 is unchanged (120); since Stage 43 the new questions are in sets 2 and 3', () => {
  assert.equal(Object.keys(TYT_MATH_EXISTING).length, 40);
  assert.deepEqual(Object.keys(TYT_MATH_EXISTING).sort(), TYT_QUESTIONS.filter((q) => q.subject === 'matematik').map((q) => q.id).sort());
  assert.equal(TYT_QUESTIONS.length, 120);
  // Stage 43: the topic questions are now in the practice exams too (TYT sets 2 and 3, tyt-sets.ts; stage43-model)
  for (const q of TYT_MATH_EXTRA) assert.ok(EXAM_BY_ID.get(q.id) === q && EXAM_QUESTIONS.includes(q), q.id);
  assert.equal(Object.keys(TYT_MATH_EXTRA_PLACE).length, 120);
});

test('new questions: five different options in exam format, answers spread, explanations never name a letter, ids and source line', () => {
  // exam format: every letter is used (number answers are in increasing order like ÖSYM); in Quiz Center A–D are spread
  const letters = ['A', 'B', 'C', 'D', 'E'].map((l) => TYT_MATH_EXTRA.filter((q) => q.answer === l).length);
  assert.ok(letters.every((n) => n >= 5), String(letters));
  const quiz = ['A', 'B', 'C', 'D'].map((l) => tytMath.filter((q) => q.correctOptionId === l).length);
  assert.ok(quiz.every((n) => n >= 25) && Math.max(...quiz) <= 64, String(quiz));
  for (const q of TYT_MATH_EXTRA) {
    assert.match(q.id, /^tyt-matematik-x\d+$/);
    assert.equal(q.subject, 'matematik');
    assert.equal(q.options.length, 5);
    assert.equal(new Set(q.options).size, 5, q.id);
    assert.ok(q.explanation.length > 30, q.id);
    assert.ok(!/(^|\s)[A-E]\)|\b[A-E] seçene|seçenek [A-E]\b|\b[A-E] şıkk|\b[A-E] aynı/.test(q.explanation), `letter in explanation: ${q.id}`);
    assert.ok(!/hepsi|hiçbiri/i.test(q.options.join(' ')), q.id);
    assert.ok(!/onaylı/.test(q.prompt + q.explanation), q.id);
  }
  for (const q of tytMath) {
    assert.equal(q.options.length, 4);
    assert.match(yksSource(q)!, /^TYT · Temel Matematik · /);
    const exam = examIdOf(q.id)!;
    assert.ok(TYT_MATH_EXISTING[exam] || TYT_MATH_EXTRA_PLACE[exam], q.id);
  }
});

test('the three approved samples', () => {
  const find = (start: string) => tytMath.find((q) => q.prompt.startsWith(start))!;
  const correct = (q: (typeof tytMath)[number]) => q.options.find((o) => o.id === q.correctOptionId)!.text;
  const cake = find('Bir kek tarifinde 3 su bardağı una 2 yumurta');
  assert.equal(cake.topic, 'TYT · Oran ve Orantı');
  assert.equal(cake.difficulty, 'easy');
  assert.equal(correct(cake), '8');
  const coat = find('Bir mağaza 400 TL’ye aldığı bir montu %25 kârla');
  assert.equal(coat.topic, 'TYT · Yüzde, Kâr-Zarar ve Karışım Problemleri');
  assert.equal(coat.difficulty, 'medium');
  assert.equal(correct(coat), 'Ne kâr ne zarar');
  assert.ok(coat.options.some((o) => o.text === '20 TL kâr'), 'the misconception option stays');
  const digits = find('1, 2, 3, 4, 5 rakamları birer kez kullanılarak beş basamaklı');
  assert.equal(digits.topic, 'TYT · Permütasyon, Kombinasyon ve Olasılık');
  assert.equal(digits.difficulty, 'hard');
  assert.equal(correct(digits), '1/10');
});

const words = (text: string) => new Set(text.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter((w) => w.length > 3));
const similarity = (a: Set<string>, b: Set<string>) => {
  let shared = 0;
  for (const w of a) if (b.has(w)) shared += 1;
  return shared / Math.min(a.size, b.size);
};
const full = (q: { prompt: string; options: readonly string[] }) => `${q.prompt} ${q.options.join(' ')}`;

test('no repeated or look-alike question: different from every TYT / AYT exam question and each other', () => {
  const prompts = TYT_MATH_EXTRA.map((q) => q.prompt);
  assert.equal(new Set(prompts).size, 120, 'duplicate prompt');
  const others = EXAM_QUESTIONS.filter((q) => /^(tyt|ayt)-/.test(q.id) && !/-x\d+$/.test(q.id)); // Stage 43: the topic questions are in the bank too
  const otherPrompts = new Set(others.map((q) => q.prompt));
  for (const q of TYT_MATH_EXTRA) assert.ok(!otherPrompts.has(q.prompt), q.id);
  const old = others.map(full).map(words).filter((w) => w.size >= 8);
  const fresh = TYT_MATH_EXTRA.map((q) => words(full(q)));
  fresh.forEach((a, i) => {
    if (a.size < 8) return;
    for (const b of old) assert.ok(similarity(a, b) < 0.7, `look-alike with an exam question: ${TYT_MATH_EXTRA[i].id}`);
    fresh.forEach((b, j) => {
      if (j !== i && b.size >= 8) assert.ok(similarity(a, b) < 0.7, `look-alike: ${TYT_MATH_EXTRA[i].id} ${TYT_MATH_EXTRA[j].id}`);
    });
  });
});

test('the grade 12 note mentions the new topic questions and still says they are not approved', () => {
  assert.match(TR['quiz.yksNote'], /konu konu/);
  assert.match(EN['quiz.yksNote'], /topic by topic/);
  assert.ok(!/ÖSYM onaylı|MEB onaylı/.test(TR['quiz.yksNote'] + EN['quiz.yksNote']));
});
