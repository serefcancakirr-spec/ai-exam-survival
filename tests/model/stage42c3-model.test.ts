// Stage 42C-3: grade 12 TYT Biyoloji by topic in Quiz Center (teacher chose 1A = TYT Fen in three parts, Biyoloji third; 3 samples approved).
// 8 topics × 10 = the 6 practice-exam questions + 74 new ones (five options, exam format); AYT Biyoloji stays one topic.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTION_BANK, getQuizTopics, getQuizQuestionPool } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import { TYT_BIYOLOJI_EXTRA, TYT_BIYOLOJI_EXISTING, TYT_BIYOLOJI_EXTRA_PLACE, TYT_BIYOLOJI_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-biyoloji';
import { TYT_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/tyt-bank';
import { EXAM_BY_ID, EXAM_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/exam-bank';
import { examIdOf, yksSource } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-yks12';
import { AYT_BIYOLOJI_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-biyoloji';

const topic = (konu: string) => `TYT · ${konu}`;
const tytBiyoloji = QUIZ_QUESTION_BANK.filter((q) => q.grade === '12' && q.subject === 'Biology' && q.topic.startsWith('TYT · '));

test('8 topics, each with 10 questions: 3 easy, 4 medium, 3 hard; listed in order before AYT', () => {
  assert.equal(TYT_BIYOLOJI_KONU.length, 8);
  assert.equal(TYT_BIYOLOJI_EXTRA.length, 74);
  assert.equal(tytBiyoloji.length, 80);
  assert.deepEqual(getQuizTopics('12', 'Biology'), [...TYT_BIYOLOJI_KONU.map(topic), ...AYT_BIYOLOJI_KONU.map((konu) => `AYT · ${konu}`)] /* Stage 44A */);
  for (const konu of TYT_BIYOLOJI_KONU) {
    const list = tytBiyoloji.filter((q) => q.topic === topic(konu));
    assert.equal(list.length, 10, konu);
    const d = ['easy', 'medium', 'hard'].map((x) => list.filter((q) => q.difficulty === x).length);
    assert.deepEqual(d, [3, 4, 3], `${konu}: ${d}`);
    assert.equal(getQuizQuestionPool('12', 'Biology', topic(konu), 'medium').length, 10, konu);
  }
});

test('the 6 practice-exam questions are all placed; TYT set 1 is unchanged (120); since Stage 43 the new questions are in sets 2 and 3', () => {
  assert.equal(Object.keys(TYT_BIYOLOJI_EXISTING).length, 6);
  assert.deepEqual(Object.keys(TYT_BIYOLOJI_EXISTING).sort(), TYT_QUESTIONS.filter((q) => q.subject === 'biyoloji').map((q) => q.id).sort());
  assert.equal(TYT_QUESTIONS.length, 120);
  // Stage 43: the topic questions are now in the practice exams too (TYT sets 2 and 3, tyt-sets.ts; stage43-model)
  for (const q of TYT_BIYOLOJI_EXTRA) assert.ok(EXAM_BY_ID.get(q.id) === q && EXAM_QUESTIONS.includes(q), q.id);
  assert.equal(Object.keys(TYT_BIYOLOJI_EXTRA_PLACE).length, 74);
});

test('new questions: five different options, answers spread, explanations never name a letter, ids and source line', () => {
  const letters = ['A', 'B', 'C', 'D', 'E'].map((l) => TYT_BIYOLOJI_EXTRA.filter((q) => q.answer === l).length);
  assert.ok(letters.every((n) => n >= 8), String(letters));
  const quiz = ['A', 'B', 'C', 'D'].map((l) => tytBiyoloji.filter((q) => q.correctOptionId === l).length);
  assert.ok(quiz.every((n) => n >= 16) && Math.max(...quiz) <= 32, String(quiz));
  for (const q of TYT_BIYOLOJI_EXTRA) {
    assert.match(q.id, /^tyt-biyoloji-x\d+$/);
    assert.equal(q.subject, 'biyoloji');
    assert.equal(q.options.length, 5);
    assert.equal(new Set(q.options).size, 5, q.id);
    assert.ok(q.explanation.length > 30, q.id);
    assert.ok(!/(^|\s)[A-E]\)|\b[A-E] seçene|seçenek [A-E]\b|\b[A-E] şıkk|\b[A-E] aynı/.test(q.explanation), `letter in explanation: ${q.id}`);
    assert.ok(!/seçenek/i.test(q.explanation), `option position in explanation: ${q.id}`);
    assert.ok(!/hepsi|hiçbiri/i.test(q.options.join(' ')), q.id);
    assert.ok(!/onaylı/.test(q.prompt + q.explanation), q.id);
  }
  for (const q of tytBiyoloji) {
    assert.equal(q.options.length, 4);
    assert.match(yksSource(q)!, /^TYT · Biyoloji · /);
    const exam = examIdOf(q.id)!;
    assert.ok(TYT_BIYOLOJI_EXISTING[exam] || TYT_BIYOLOJI_EXTRA_PLACE[exam], q.id);
  }
});

test('the three approved samples', () => {
  const find = (part: string) => tytBiyoloji.find((q) => q.prompt.includes(part))!;
  const correct = (q: (typeof tytBiyoloji)[number]) => q.options.find((o) => o.id === q.correctOptionId)!.text;
  const energy = find('enerji elde etmek için ilk sırada kullandığı');
  assert.equal(energy.topic, 'TYT · Canlıların Temel Bileşenleri');
  assert.equal(energy.difficulty, 'easy');
  assert.equal(correct(energy), 'Karbonhidratlar');
  const cell = find('hücre içinden daha yoğun bir tuzlu suya');
  assert.equal(cell.topic, 'TYT · Hücre Zarından Madde Geçişleri');
  assert.equal(cell.difficulty, 'medium');
  assert.match(correct(cell), /plazmoliz/);
  const blood = find('babası B kan gruplu (BO)');
  assert.equal(blood.topic, 'TYT · Kalıtım');
  assert.equal(blood.difficulty, 'hard');
  assert.equal(correct(blood), '1/4');
  assert.ok(blood.options.some((o) => o.text === '0'), 'the misconception option stays');
});

const words = (text: string) => new Set(text.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter((w) => w.length > 3));
const similarity = (a: Set<string>, b: Set<string>) => {
  let shared = 0;
  for (const w of a) if (b.has(w)) shared += 1;
  return shared / Math.min(a.size, b.size);
};
const full = (q: { prompt: string; options: readonly string[] }) => `${q.prompt} ${q.options.join(' ')}`;

test('no repeated or look-alike question: different from every TYT / AYT exam question and each other', () => {
  const prompts = TYT_BIYOLOJI_EXTRA.map((q) => q.prompt);
  assert.equal(new Set(prompts).size, 74, 'duplicate prompt');
  const others = EXAM_QUESTIONS.filter((q) => /^(tyt|ayt)-/.test(q.id) && !/-x\d+$/.test(q.id)); // Stage 43: the topic questions are in the bank too
  const old = others.map(full).map(words).filter((w) => w.size >= 8);
  const fresh = TYT_BIYOLOJI_EXTRA.map((q) => words(full(q)));
  fresh.forEach((a, i) => {
    if (a.size < 8) return;
    for (const b of old) assert.ok(similarity(a, b) < 0.7, `look-alike with an exam question: ${TYT_BIYOLOJI_EXTRA[i].id}`);
    fresh.forEach((b, j) => {
      if (j !== i && b.size >= 8) assert.ok(similarity(a, b) < 0.7, `look-alike: ${TYT_BIYOLOJI_EXTRA[i].id} ${TYT_BIYOLOJI_EXTRA[j].id}`);
    });
  });
});
