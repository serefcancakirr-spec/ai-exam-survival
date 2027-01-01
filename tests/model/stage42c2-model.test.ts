// Stage 42C-2: grade 12 TYT Kimya by topic in Quiz Center (teacher chose 1A = TYT Fen in three parts, Kimya second; 3 samples approved).
// 8 topics × 10 = the 7 practice-exam questions + 73 new ones (five options, exam format); AYT Kimya stays one topic.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTION_BANK, getQuizTopics, getQuizQuestionPool } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import { TYT_KIMYA_EXTRA, TYT_KIMYA_EXISTING, TYT_KIMYA_EXTRA_PLACE, TYT_KIMYA_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-kimya';
import { TYT_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/tyt-bank';
import { EXAM_BY_ID, EXAM_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/exam-bank';
import { examIdOf, yksSource } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-yks12';
import { AYT_KIMYA_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-kimya';

const topic = (konu: string) => `TYT · ${konu}`;
const tytKimya = QUIZ_QUESTION_BANK.filter((q) => q.grade === '12' && q.subject === 'Chemistry' && q.topic.startsWith('TYT · '));

test('8 topics, each with 10 questions: 3 easy, 4 medium, 3 hard; listed in order before AYT', () => {
  assert.equal(TYT_KIMYA_KONU.length, 8);
  assert.equal(TYT_KIMYA_EXTRA.length, 73);
  assert.equal(tytKimya.length, 80);
  assert.deepEqual(getQuizTopics('12', 'Chemistry'), [...TYT_KIMYA_KONU.map(topic), ...AYT_KIMYA_KONU.map((konu) => `AYT · ${konu}`)] /* Stage 44A */);
  for (const konu of TYT_KIMYA_KONU) {
    const list = tytKimya.filter((q) => q.topic === topic(konu));
    assert.equal(list.length, 10, konu);
    const d = ['easy', 'medium', 'hard'].map((x) => list.filter((q) => q.difficulty === x).length);
    assert.deepEqual(d, [3, 4, 3], `${konu}: ${d}`);
    assert.equal(getQuizQuestionPool('12', 'Chemistry', topic(konu), 'medium').length, 10, konu);
  }
});

test('the 7 practice-exam questions are all placed; TYT set 1 is unchanged (120); since Stage 43 the new questions are in sets 2 and 3', () => {
  assert.equal(Object.keys(TYT_KIMYA_EXISTING).length, 7);
  assert.deepEqual(Object.keys(TYT_KIMYA_EXISTING).sort(), TYT_QUESTIONS.filter((q) => q.subject === 'kimya').map((q) => q.id).sort());
  assert.equal(TYT_QUESTIONS.length, 120);
  // Stage 43: the topic questions are now in the practice exams too (TYT sets 2 and 3, tyt-sets.ts; stage43-model)
  for (const q of TYT_KIMYA_EXTRA) assert.ok(EXAM_BY_ID.get(q.id) === q && EXAM_QUESTIONS.includes(q), q.id);
  assert.equal(Object.keys(TYT_KIMYA_EXTRA_PLACE).length, 73);
});

test('new questions: five different options, answers spread, explanations never name a letter, ids and source line', () => {
  const letters = ['A', 'B', 'C', 'D', 'E'].map((l) => TYT_KIMYA_EXTRA.filter((q) => q.answer === l).length);
  assert.ok(letters.every((n) => n >= 8), String(letters));
  const quiz = ['A', 'B', 'C', 'D'].map((l) => tytKimya.filter((q) => q.correctOptionId === l).length);
  assert.ok(quiz.every((n) => n >= 16) && Math.max(...quiz) <= 32, String(quiz));
  for (const q of TYT_KIMYA_EXTRA) {
    assert.match(q.id, /^tyt-kimya-x\d+$/);
    assert.equal(q.subject, 'kimya');
    assert.equal(q.options.length, 5);
    assert.equal(new Set(q.options).size, 5, q.id);
    assert.ok(q.explanation.length > 30, q.id);
    assert.ok(!/(^|\s)[A-E]\)|\b[A-E] seçene|seçenek [A-E]\b|\b[A-E] şıkk|\b[A-E] aynı/.test(q.explanation), `letter in explanation: ${q.id}`);
    assert.ok(!/seçenek/i.test(q.explanation), `option position in explanation: ${q.id}`);
    assert.ok(!/hepsi|hiçbiri/i.test(q.options.join(' ')), q.id);
    assert.ok(!/onaylı/.test(q.prompt + q.explanation), q.id);
  }
  for (const q of tytKimya) {
    assert.equal(q.options.length, 4);
    assert.match(yksSource(q)!, /^TYT · Kimya · /);
    const exam = examIdOf(q.id)!;
    assert.ok(TYT_KIMYA_EXISTING[exam] || TYT_KIMYA_EXTRA_PLACE[exam], q.id);
  }
});

test('the three approved samples', () => {
  const find = (part: string) => tytKimya.find((q) => q.prompt.includes(part))!;
  const correct = (q: (typeof tytKimya)[number]) => q.options.find((o) => o.id === q.correctOptionId)!.text;
  const sign = find('etiketinde alev resmi olan');
  assert.equal(sign.topic, 'TYT · Kimya Bilimi');
  assert.equal(sign.difficulty, 'easy');
  assert.equal(correct(sign), 'Kolay tutuşabilen (yanıcı) bir maddedir.');
  const oxide = find('12 g magnezyum ile 10 g oksijen');
  assert.equal(oxide.topic, 'TYT · Kimyanın Temel Kanunları ve Mol');
  assert.equal(oxide.difficulty, 'medium');
  assert.equal(correct(oxide), '20');
  assert.ok(oxide.options.some((o) => o.text === '22'), 'the misconception option stays');
  const sugar = find('200 g şekerli suya 50 g şeker');
  assert.equal(sugar.topic, 'TYT · Karışımlar');
  assert.equal(sugar.difficulty, 'hard');
  assert.equal(correct(sugar), '36');
  assert.ok(sugar.options.some((o) => o.text === '45'), 'the misconception option stays');
});

const words = (text: string) => new Set(text.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter((w) => w.length > 3));
const similarity = (a: Set<string>, b: Set<string>) => {
  let shared = 0;
  for (const w of a) if (b.has(w)) shared += 1;
  return shared / Math.min(a.size, b.size);
};
const full = (q: { prompt: string; options: readonly string[] }) => `${q.prompt} ${q.options.join(' ')}`;

test('no repeated or look-alike question: different from every TYT / AYT exam question and each other', () => {
  const prompts = TYT_KIMYA_EXTRA.map((q) => q.prompt);
  assert.equal(new Set(prompts).size, 73, 'duplicate prompt');
  const others = EXAM_QUESTIONS.filter((q) => /^(tyt|ayt)-/.test(q.id) && !/-x\d+$/.test(q.id)); // Stage 43: the topic questions are in the bank too
  const old = others.map(full).map(words).filter((w) => w.size >= 8);
  const fresh = TYT_KIMYA_EXTRA.map((q) => words(full(q)));
  fresh.forEach((a, i) => {
    if (a.size < 8) return;
    for (const b of old) assert.ok(similarity(a, b) < 0.7, `look-alike with an exam question: ${TYT_KIMYA_EXTRA[i].id}`);
    fresh.forEach((b, j) => {
      if (j !== i && b.size >= 8) assert.ok(similarity(a, b) < 0.7, `look-alike: ${TYT_KIMYA_EXTRA[i].id} ${TYT_KIMYA_EXTRA[j].id}`);
    });
  });
});
