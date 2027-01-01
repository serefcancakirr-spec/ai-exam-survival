// Stage 42D-2: grade 12 TYT Coğrafya by topic in Quiz Center (teacher chose 1A = TYT Fen in three parts, Coğrafya second part of TYT Sosyal; 3 samples approved).
// 8 topics × 10 = the 5 practice-exam questions + 75 new ones (five options, exam format); AYT Coğrafya stays one topic.
import { AYT_COGRAFYA_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-cografya';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTION_BANK, getQuizTopics, getQuizQuestionPool } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import { TYT_COGRAFYA_EXTRA, TYT_COGRAFYA_EXISTING, TYT_COGRAFYA_EXTRA_PLACE, TYT_COGRAFYA_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-cografya';
import { TYT_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/tyt-bank';
import { EXAM_BY_ID, EXAM_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/exam-bank';
import { examIdOf, yksSource } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-yks12';

const topic = (konu: string) => `TYT · ${konu}`;
const tytCografya = QUIZ_QUESTION_BANK.filter((q) => q.grade === '12' && q.subject === 'Geography' && q.topic.startsWith('TYT · '));

test('8 topics, each with 10 questions: 3 easy, 4 medium, 3 hard; listed in order before AYT', () => {
  assert.equal(TYT_COGRAFYA_KONU.length, 8);
  assert.equal(TYT_COGRAFYA_EXTRA.length, 75);
  assert.equal(tytCografya.length, 80);
  assert.deepEqual(getQuizTopics('12', 'Geography'), [...TYT_COGRAFYA_KONU.map(topic), ...AYT_COGRAFYA_KONU.map((konu) => `AYT · ${konu}`)] /* Stage 44B */);
  for (const konu of TYT_COGRAFYA_KONU) {
    const list = tytCografya.filter((q) => q.topic === topic(konu));
    assert.equal(list.length, 10, konu);
    const d = ['easy', 'medium', 'hard'].map((x) => list.filter((q) => q.difficulty === x).length);
    assert.deepEqual(d, [3, 4, 3], `${konu}: ${d}`);
    assert.equal(getQuizQuestionPool('12', 'Geography', topic(konu), 'medium').length, 10, konu);
  }
});

test('the 5 practice-exam questions are all placed; TYT set 1 is unchanged (120); since Stage 43 the new questions are in sets 2 and 3', () => {
  assert.equal(Object.keys(TYT_COGRAFYA_EXISTING).length, 5);
  assert.deepEqual(Object.keys(TYT_COGRAFYA_EXISTING).sort(), TYT_QUESTIONS.filter((q) => q.subject === 'cografya').map((q) => q.id).sort());
  assert.equal(TYT_QUESTIONS.length, 120);
  // Stage 43: the topic questions are now in the practice exams too (TYT sets 2 and 3, tyt-sets.ts; stage43-model)
  for (const q of TYT_COGRAFYA_EXTRA) assert.ok(EXAM_BY_ID.get(q.id) === q && EXAM_QUESTIONS.includes(q), q.id);
  assert.equal(Object.keys(TYT_COGRAFYA_EXTRA_PLACE).length, 75);
});

test('new questions: five different options, answers spread, explanations never name a letter, ids and source line', () => {
  const letters = ['A', 'B', 'C', 'D', 'E'].map((l) => TYT_COGRAFYA_EXTRA.filter((q) => q.answer === l).length);
  assert.ok(letters.every((n) => n >= 8), String(letters));
  const quiz = ['A', 'B', 'C', 'D'].map((l) => tytCografya.filter((q) => q.correctOptionId === l).length);
  assert.ok(quiz.every((n) => n >= 16) && Math.max(...quiz) <= 32, String(quiz));
  for (const q of TYT_COGRAFYA_EXTRA) {
    assert.match(q.id, /^tyt-cografya-x\d+$/);
    assert.equal(q.subject, 'cografya');
    assert.equal(q.options.length, 5);
    assert.equal(new Set(q.options).size, 5, q.id);
    assert.ok(q.explanation.length > 30, q.id);
    assert.ok(!/(^|\s)[A-E]\)|\b[A-E] seçene|seçenek [A-E]\b|\b[A-E] şıkk|\b[A-E] aynı/.test(q.explanation), `letter in explanation: ${q.id}`);
    assert.ok(!/seçenek/i.test(q.explanation), `option position in explanation: ${q.id}`);
    assert.ok(!/hepsi|hiçbiri/i.test(q.options.join(' ')), q.id);
    assert.ok(!/onaylı/.test(q.prompt + q.explanation), q.id);
  }
  for (const q of tytCografya) {
    assert.equal(q.options.length, 4);
    assert.match(yksSource(q)!, /^TYT · Coğrafya · /);
    const exam = examIdOf(q.id)!;
    assert.ok(TYT_COGRAFYA_EXISTING[exam] || TYT_COGRAFYA_EXTRA_PLACE[exam], q.id);
  }
});

test('the three approved samples', () => {
  const find = (part: string) => tytCografya.find((q) => q.prompt.includes(part))!;
  const correct = (q: (typeof tytCografya)[number]) => q.options.find((o) => o.id === q.correctOptionId)!.text;
  const day = find('kendi ekseni etrafında dönmesinin (günlük hareket)');
  assert.equal(day.topic, 'TYT · Doğa, İnsan ve Dünya’nın Hareketleri');
  assert.equal(day.difficulty, 'easy');
  assert.equal(correct(day), 'Gece ile gündüzün birbirini izlemesi');
  const karst = find('karstik şekiller');
  assert.equal(karst.topic, 'TYT · Yer Şekilleri');
  assert.equal(karst.difficulty, 'medium');
  assert.match(correct(karst), /Kireç taşı/);
  const density = find('tarımsal nüfus yoğunluğu kaç');
  assert.equal(density.topic, 'TYT · Nüfus, Göç ve Yerleşme');
  assert.equal(density.difficulty, 'hard');
  assert.equal(correct(density), '200');
  assert.ok(density.options.some((o) => o.text === '80' || o.text === '400'), 'a misconception option stays');
});

const words = (text: string) => new Set(text.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter((w) => w.length > 3));
const similarity = (a: Set<string>, b: Set<string>) => {
  let shared = 0;
  for (const w of a) if (b.has(w)) shared += 1;
  return shared / Math.min(a.size, b.size);
};
const full = (q: { prompt: string; options: readonly string[] }) => `${q.prompt} ${q.options.join(' ')}`;

test('no repeated or look-alike question: different from every TYT / AYT exam question and each other', () => {
  const prompts = TYT_COGRAFYA_EXTRA.map((q) => q.prompt);
  assert.equal(new Set(prompts).size, 75, 'duplicate prompt');
  const others = EXAM_QUESTIONS.filter((q) => /^(tyt|ayt)-/.test(q.id) && !/-x\d+$/.test(q.id)); // Stage 43: the topic questions are in the bank too
  const old = others.map(full).map(words).filter((w) => w.size >= 8);
  const fresh = TYT_COGRAFYA_EXTRA.map((q) => words(full(q)));
  fresh.forEach((a, i) => {
    if (a.size < 8) return;
    for (const b of old) assert.ok(similarity(a, b) < 0.7, `look-alike with an exam question: ${TYT_COGRAFYA_EXTRA[i].id}`);
    fresh.forEach((b, j) => {
      if (j !== i && b.size >= 8) assert.ok(similarity(a, b) < 0.7, `look-alike: ${TYT_COGRAFYA_EXTRA[i].id} ${TYT_COGRAFYA_EXTRA[j].id}`);
    });
  });
});
