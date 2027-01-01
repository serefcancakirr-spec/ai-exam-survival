// Stage 42D-4: grade 12 TYT Din Kültürü ve Ahlak Bilgisi by topic in Quiz Center (teacher chose 1A = TYT Sosyal in four parts, Din Kültürü the fourth; 3 samples approved).
// 6 topics × 10 = the 5 practice-exam questions + 55 new ones (five options, exam format); AYT Din Kültürü stays one topic, the 5 Maarif themes stay.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTION_BANK, getQuizTopics, getQuizQuestionPool } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import { TYT_DIN_EXTRA, TYT_DIN_EXISTING, TYT_DIN_EXTRA_PLACE, TYT_DIN_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-din';
import { TYT_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/tyt-bank';
import { AYT_DIN_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-din'; // Stage 44C
import { EXAM_BY_ID, EXAM_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/exam-bank';
import { examIdOf, yksSource } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-yks12';

const topic = (konu: string) => `TYT · ${konu}`;
const tytDin = QUIZ_QUESTION_BANK.filter((q) => q.grade === '12' && q.subject === 'Religion' && q.topic.startsWith('TYT · '));

test('6 topics, each with 10 questions: 3 easy, 4 medium, 3 hard; listed in order before AYT', () => {
  assert.equal(TYT_DIN_KONU.length, 6);
  assert.equal(TYT_DIN_EXTRA.length, 55);
  assert.equal(tytDin.length, 60);
  assert.deepEqual(getQuizTopics('12', 'Religion').filter((t) => /^(TYT|AYT) · /.test(t)), [...TYT_DIN_KONU.map(topic), ...AYT_DIN_KONU.map((konu) => `AYT · ${konu}`)]);
  for (const konu of TYT_DIN_KONU) {
    const list = tytDin.filter((q) => q.topic === topic(konu));
    assert.equal(list.length, 10, konu);
    const d = ['easy', 'medium', 'hard'].map((x) => list.filter((q) => q.difficulty === x).length);
    assert.deepEqual(d, [3, 4, 3], `${konu}: ${d}`);
    assert.equal(getQuizQuestionPool('12', 'Religion', topic(konu), 'medium').length, 10, konu);
  }
});

test('the 5 practice-exam questions are all placed; TYT set 1 is unchanged (120); since Stage 43 the new questions are in sets 2 and 3', () => {
  assert.equal(Object.keys(TYT_DIN_EXISTING).length, 5);
  assert.deepEqual(Object.keys(TYT_DIN_EXISTING).sort(), TYT_QUESTIONS.filter((q) => q.subject === 'din').map((q) => q.id).sort());
  assert.equal(TYT_QUESTIONS.length, 120);
  // Stage 43: the topic questions are now in the practice exams too (TYT sets 2 and 3, tyt-sets.ts; stage43-model)
  for (const q of TYT_DIN_EXTRA) assert.ok(EXAM_BY_ID.get(q.id) === q && EXAM_QUESTIONS.includes(q), q.id);
  assert.equal(Object.keys(TYT_DIN_EXTRA_PLACE).length, 55);
});

test('new questions: five different options, answers spread, explanations never name a letter, ids and source line', () => {
  const letters = ['A', 'B', 'C', 'D', 'E'].map((l) => TYT_DIN_EXTRA.filter((q) => q.answer === l).length);
  assert.ok(letters.every((n) => n >= 8), String(letters));
  const quiz = ['A', 'B', 'C', 'D'].map((l) => tytDin.filter((q) => q.correctOptionId === l).length);
  assert.ok(quiz.every((n) => n >= 10) && Math.max(...quiz) <= 22, String(quiz));
  for (const q of TYT_DIN_EXTRA) {
    assert.match(q.id, /^tyt-din-x\d+$/);
    assert.equal(q.subject, 'din');
    assert.equal(q.options.length, 5);
    assert.equal(new Set(q.options).size, 5, q.id);
    assert.ok(q.explanation.length > 30, q.id);
    assert.ok(!/(^|\s)[A-E]\)|\b[A-E] seçene|seçenek [A-E]\b|\b[A-E] şıkk|\b[A-E] aynı/.test(q.explanation), `letter in explanation: ${q.id}`);
    assert.ok(!/seçenek/i.test(q.explanation), `option position in explanation: ${q.id}`);
    assert.ok(!/hepsi|hiçbiri/i.test(q.options.join(' ')), q.id);
    assert.ok(!/onaylı/.test(q.prompt + q.explanation), q.id);
  }
  for (const q of tytDin) {
    assert.equal(q.options.length, 4);
    assert.match(yksSource(q)!, /^TYT · Din Kültürü ve Ahlak Bilgisi · /);
    const exam = examIdOf(q.id)!;
    assert.ok(TYT_DIN_EXISTING[exam] || TYT_DIN_EXTRA_PLACE[exam], q.id);
  }
});

test('the three approved samples', () => {
  const find = (part: string) => tytDin.find((q) => q.prompt.includes(part))!;
  const correct = (q: (typeof tytDin)[number]) => q.options.find((o) => o.id === q.correctOptionId)!.text;
  const semi = find('her şeyi işitmesini');
  assert.equal(semi.topic, 'TYT · Bilgi ve İnanç');
  assert.equal(semi.difficulty, 'easy');
  assert.equal(correct(semi), 'Semi');
  const fast = find('orucun hangi yönünü');
  assert.equal(fast.topic, 'TYT · İslam ve İbadet');
  assert.equal(fast.difficulty, 'medium');
  assert.match(correct(fast), /^Yoksulların durumunu anlamayı/);
  const easy = find('bu hadise en uygundur');
  assert.equal(easy.topic, 'TYT · Hz. Muhammed’in Örnekliği');
  assert.equal(easy.difficulty, 'hard');
  assert.match(correct(easy), /sabırla ve cesaret vererek/);
});

const words = (text: string) => new Set(text.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter((w) => w.length > 3));
const similarity = (a: Set<string>, b: Set<string>) => {
  let shared = 0;
  for (const w of a) if (b.has(w)) shared += 1;
  return shared / Math.min(a.size, b.size);
};
const full = (q: { prompt: string; options: readonly string[] }) => `${q.prompt} ${q.options.join(' ')}`;

test('no repeated or look-alike question: different from every TYT / AYT exam question and each other', () => {
  const prompts = TYT_DIN_EXTRA.map((q) => q.prompt);
  assert.equal(new Set(prompts).size, 55, 'duplicate prompt');
  const others = EXAM_QUESTIONS.filter((q) => /^(tyt|ayt)-/.test(q.id) && !/-x\d+$/.test(q.id)); // Stage 43: the topic questions are in the bank too
  const old = others.map(full).map(words).filter((w) => w.size >= 8);
  const fresh = TYT_DIN_EXTRA.map((q) => words(full(q)));
  fresh.forEach((a, i) => {
    if (a.size < 8) return;
    for (const b of old) assert.ok(similarity(a, b) < 0.7, `look-alike with an exam question: ${TYT_DIN_EXTRA[i].id}`);
    fresh.forEach((b, j) => {
      if (j !== i && b.size >= 8) assert.ok(similarity(a, b) < 0.7, `look-alike: ${TYT_DIN_EXTRA[i].id} ${TYT_DIN_EXTRA[j].id}`);
    });
  });
});
