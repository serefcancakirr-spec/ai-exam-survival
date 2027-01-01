// Stage 42D-1: grade 12 TYT Tarih by topic in Quiz Center (teacher chose 1A = TYT Fen in three parts, Tarih first part of TYT Sosyal; 3 samples approved).
// 8 topics × 10 = the 5 practice-exam questions + 75 new ones (five options, exam format); AYT Tarih stays one topic.
import { AYT_TARIH_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-tarih';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTION_BANK, getQuizTopics, getQuizQuestionPool } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import { TYT_TARIH_EXTRA, TYT_TARIH_EXISTING, TYT_TARIH_EXTRA_PLACE, TYT_TARIH_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-tarih';
import { TYT_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/tyt-bank';
import { EXAM_BY_ID, EXAM_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/exam-bank';
import { examIdOf, yksSource } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-yks12';

const topic = (konu: string) => `TYT · ${konu}`;
const tytTarih = QUIZ_QUESTION_BANK.filter((q) => q.grade === '12' && q.subject === 'History' && q.topic.startsWith('TYT · '));

test('8 topics, each with 10 questions: 3 easy, 4 medium, 3 hard; listed in order before AYT', () => {
  assert.equal(TYT_TARIH_KONU.length, 8);
  assert.equal(TYT_TARIH_EXTRA.length, 75);
  assert.equal(tytTarih.length, 80);
  assert.deepEqual(getQuizTopics('12', 'History'), [...TYT_TARIH_KONU.map(topic), ...AYT_TARIH_KONU.map((konu) => `AYT · ${konu}`)] /* Stage 44B */);
  for (const konu of TYT_TARIH_KONU) {
    const list = tytTarih.filter((q) => q.topic === topic(konu));
    assert.equal(list.length, 10, konu);
    const d = ['easy', 'medium', 'hard'].map((x) => list.filter((q) => q.difficulty === x).length);
    assert.deepEqual(d, [3, 4, 3], `${konu}: ${d}`);
    assert.equal(getQuizQuestionPool('12', 'History', topic(konu), 'medium').length, 10, konu);
  }
});

test('the 5 practice-exam questions are all placed; TYT set 1 is unchanged (120); since Stage 43 the new questions are in sets 2 and 3', () => {
  assert.equal(Object.keys(TYT_TARIH_EXISTING).length, 5);
  assert.deepEqual(Object.keys(TYT_TARIH_EXISTING).sort(), TYT_QUESTIONS.filter((q) => q.subject === 'tarih').map((q) => q.id).sort());
  assert.equal(TYT_QUESTIONS.length, 120);
  // Stage 43: the topic questions are now in the practice exams too (TYT sets 2 and 3, tyt-sets.ts; stage43-model)
  for (const q of TYT_TARIH_EXTRA) assert.ok(EXAM_BY_ID.get(q.id) === q && EXAM_QUESTIONS.includes(q), q.id);
  assert.equal(Object.keys(TYT_TARIH_EXTRA_PLACE).length, 75);
});

test('new questions: five different options, answers spread, explanations never name a letter, ids and source line', () => {
  const letters = ['A', 'B', 'C', 'D', 'E'].map((l) => TYT_TARIH_EXTRA.filter((q) => q.answer === l).length);
  assert.ok(letters.every((n) => n >= 8), String(letters));
  const quiz = ['A', 'B', 'C', 'D'].map((l) => tytTarih.filter((q) => q.correctOptionId === l).length);
  assert.ok(quiz.every((n) => n >= 16) && Math.max(...quiz) <= 32, String(quiz));
  for (const q of TYT_TARIH_EXTRA) {
    assert.match(q.id, /^tyt-tarih-x\d+$/);
    assert.equal(q.subject, 'tarih');
    assert.equal(q.options.length, 5);
    assert.equal(new Set(q.options).size, 5, q.id);
    assert.ok(q.explanation.length > 30, q.id);
    assert.ok(!/(^|\s)[A-E]\)|\b[A-E] seçene|seçenek [A-E]\b|\b[A-E] şıkk|\b[A-E] aynı/.test(q.explanation), `letter in explanation: ${q.id}`);
    assert.ok(!/seçenek/i.test(q.explanation), `option position in explanation: ${q.id}`);
    assert.ok(!/hepsi|hiçbiri/i.test(q.options.join(' ')), q.id);
    assert.ok(!/onaylı/.test(q.prompt + q.explanation), q.id);
  }
  for (const q of tytTarih) {
    assert.equal(q.options.length, 4);
    assert.match(yksSource(q)!, /^TYT · Tarih · /);
    const exam = examIdOf(q.id)!;
    assert.ok(TYT_TARIH_EXISTING[exam] || TYT_TARIH_EXTRA_PLACE[exam], q.id);
  }
});

test('the three approved samples', () => {
  const find = (part: string) => tytTarih.find((q) => q.prompt.includes(part))!;
  const correct = (q: (typeof tytTarih)[number]) => q.options.find((o) => o.id === q.correctOptionId)!.text;
  const plan = find('Birinci Beş Yıllık Sanayi Planı');
  assert.equal(plan.topic, 'TYT · Atatürk İlkeleri ve İnkılapları');
  assert.equal(plan.difficulty, 'easy');
  assert.equal(correct(plan), 'Devletçilik');
  const talas = find('751’deki Talas Savaşı');
  assert.equal(talas.topic, 'TYT · İslam Medeniyeti ve Türk-İslam Devletleri');
  assert.equal(talas.difficulty, 'medium');
  assert.equal(correct(talas), 'Türklerin İslamiyet’e geçişi hızlanmıştır.');
  const order = find('Bu olayların tarih sırası');
  assert.equal(order.topic, 'TYT · Millî Mücadele');
  assert.equal(order.difficulty, 'hard');
  assert.equal(correct(order), 'III – I – II – IV');
});

const words = (text: string) => new Set(text.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter((w) => w.length > 3));
const similarity = (a: Set<string>, b: Set<string>) => {
  let shared = 0;
  for (const w of a) if (b.has(w)) shared += 1;
  return shared / Math.min(a.size, b.size);
};
const full = (q: { prompt: string; options: readonly string[] }) => `${q.prompt} ${q.options.join(' ')}`;

test('no repeated or look-alike question: different from every TYT / AYT exam question and each other', () => {
  const prompts = TYT_TARIH_EXTRA.map((q) => q.prompt);
  assert.equal(new Set(prompts).size, 75, 'duplicate prompt');
  const others = EXAM_QUESTIONS.filter((q) => /^(tyt|ayt)-/.test(q.id) && !/-x\d+$/.test(q.id)); // Stage 43: the topic questions are in the bank too
  const old = others.map(full).map(words).filter((w) => w.size >= 8);
  const fresh = TYT_TARIH_EXTRA.map((q) => words(full(q)));
  fresh.forEach((a, i) => {
    if (a.size < 8) return;
    for (const b of old) assert.ok(similarity(a, b) < 0.7, `look-alike with an exam question: ${TYT_TARIH_EXTRA[i].id}`);
    fresh.forEach((b, j) => {
      if (j !== i && b.size >= 8) assert.ok(similarity(a, b) < 0.7, `look-alike: ${TYT_TARIH_EXTRA[i].id} ${TYT_TARIH_EXTRA[j].id}`);
    });
  });
});
