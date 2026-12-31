// Stage 42B: grade 12 TYT Türkçe by topic in Quiz Center (teacher chose 1A = 13 topics × 10, 2A = every paragraph question with its own
// short text; 3 samples approved). 13 topics × 10 = the 40 practice-exam questions + 90 new ones (five options, exam format).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTION_BANK, getQuizTopics, getQuizQuestionPool } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import { TYT_TURKCE_EXTRA, TYT_TURKCE_EXISTING, TYT_TURKCE_EXTRA_PLACE, TYT_TURKCE_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-turkce';
import { TYT_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/tyt-bank';
import { EXAM_BY_ID, EXAM_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/exam-bank';
import { examIdOf, yksSource } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-yks12';

const topic = (konu: string) => `TYT · ${konu}`;
const tytTurkce = QUIZ_QUESTION_BANK.filter((q) => q.grade === '12' && q.subject === 'Turkish');

test('13 topics, each with 10 questions: 3 easy, 4 medium, 3 hard; listed in order', () => {
  assert.equal(TYT_TURKCE_KONU.length, 13);
  assert.equal(TYT_TURKCE_EXTRA.length, 90);
  assert.equal(tytTurkce.length, 130);
  assert.deepEqual(getQuizTopics('12', 'Turkish'), TYT_TURKCE_KONU.map(topic));
  for (const konu of TYT_TURKCE_KONU) {
    const list = tytTurkce.filter((q) => q.topic === topic(konu));
    assert.equal(list.length, 10, konu);
    const d = ['easy', 'medium', 'hard'].map((x) => list.filter((q) => q.difficulty === x).length);
    assert.deepEqual(d, [3, 4, 3], `${konu}: ${d}`);
    assert.equal(getQuizQuestionPool('12', 'Turkish', topic(konu), 'medium').length, 10, konu);
  }
});

test('the 40 practice-exam questions are all placed; TYT set 1 is unchanged (120); since Stage 43 the new questions are in sets 2 and 3', () => {
  assert.equal(Object.keys(TYT_TURKCE_EXISTING).length, 40);
  assert.deepEqual(Object.keys(TYT_TURKCE_EXISTING).sort(), TYT_QUESTIONS.filter((q) => q.subject === 'turkce').map((q) => q.id).sort());
  assert.equal(TYT_QUESTIONS.length, 120);
  // Stage 43: the topic questions are now in the practice exams too (TYT sets 2 and 3, tyt-sets.ts; stage43-model)
  for (const q of TYT_TURKCE_EXTRA) assert.ok(EXAM_BY_ID.get(q.id) === q && EXAM_QUESTIONS.includes(q), q.id);
  assert.equal(Object.keys(TYT_TURKCE_EXTRA_PLACE).length, 90);
});

test('new questions: five different options, answers spread, explanations never name a letter, paragraph topics have a text', () => {
  const letters = ['A', 'B', 'C', 'D', 'E'].map((l) => TYT_TURKCE_EXTRA.filter((q) => q.answer === l).length);
  assert.ok(letters.every((n) => n >= 5), String(letters));
  const quiz = ['A', 'B', 'C', 'D'].map((l) => tytTurkce.filter((q) => q.correctOptionId === l).length);
  assert.ok(quiz.every((n) => n >= 20) && Math.max(...quiz) <= 52, String(quiz));
  for (const q of TYT_TURKCE_EXTRA) {
    assert.match(q.id, /^tyt-turkce-x\d+$/);
    assert.equal(q.subject, 'turkce');
    assert.equal(q.options.length, 5);
    assert.equal(new Set(q.options).size, 5, q.id);
    assert.ok(q.explanation.length > 30, q.id);
    assert.ok(!/(^|\s)[A-E]\)|\b[A-E] seçene|seçenek [A-E]\b|\b[A-E] şıkk|\b[A-E] aynı/.test(q.explanation), `letter in explanation: ${q.id}`);
    assert.ok(!/(^|\s)(ilk|ikinci|üçüncü|dördüncü|beşinci|son) seçenek/i.test(q.explanation), `option position in explanation: ${q.id}`);
    assert.ok(!/hepsi|hiçbiri/i.test(q.options.join(' ')), q.id);
    assert.ok(!/onaylı/.test(q.prompt + q.explanation), q.id);
    // 2A: every paragraph question (topics 3–6) has its own short text
    const konu = TYT_TURKCE_EXTRA_PLACE[q.id][0];
    if (konu >= 3 && konu <= 6) assert.ok((q.passage ?? '').length > 120, `paragraph without a text: ${q.id}`);
  }
  for (const q of tytTurkce) {
    assert.equal(q.options.length, 4);
    assert.match(yksSource(q)!, /^TYT · Türkçe · /);
    const exam = examIdOf(q.id)!;
    assert.ok(TYT_TURKCE_EXISTING[exam] || TYT_TURKCE_EXTRA_PLACE[exam], q.id);
  }
});

test('the three approved samples', () => {
  const find = (part: string) => tytTurkce.find((q) => q.prompt.includes(part))!;
  const correct = (q: (typeof tytTurkce)[number]) => q.options.find((o) => o.id === q.correctOptionId)!.text;
  const acik = find('“Açık” sözcüğü aşağıdaki cümlelerin hangisinde “anlaşılır, belirgin”');
  assert.equal(acik.topic, 'TYT · Sözcükte Anlam');
  assert.equal(acik.difficulty, 'easy');
  assert.equal(correct(acik), 'Öğretmenin açık anlatımı sayesinde konuyu hemen kavradık.');
  const sleep = find('Bu yüzden sınavdan önceki gece uykusuz kalmak');
  assert.equal(sleep.topic, 'TYT · Paragrafın Yapısı');
  assert.equal(sleep.difficulty, 'medium');
  assert.equal(correct(sleep), 'IV');
  const ortak = find('ortak kullanılan bir ögeden kaynaklanan anlatım bozukluğu');
  assert.equal(ortak.topic, 'TYT · Anlatım Bozuklukları');
  assert.equal(ortak.difficulty, 'hard');
  assert.equal(correct(ortak), 'Öğrencilerimize güveniyor ve destekliyoruz.');
});

const words = (text: string) => new Set(text.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter((w) => w.length > 3));
const similarity = (a: Set<string>, b: Set<string>) => {
  let shared = 0;
  for (const w of a) if (b.has(w)) shared += 1;
  return shared / Math.min(a.size, b.size);
};
// Türkçe stems repeat on purpose ("… düşüncenin akışını bozmaktadır?"): the text, the prompt and the options are compared together
const full = (q: { passage?: string; prompt: string; options: readonly string[] }) => `${q.passage ?? ''} ${q.prompt} ${q.options.join(' ')}`;

test('no repeated or look-alike question: different from every TYT / AYT exam question and each other', () => {
  const keys = TYT_TURKCE_EXTRA.map((q) => `${q.passage ?? ''}|${q.prompt}`);
  assert.equal(new Set(keys).size, 90, 'duplicate question');
  const others = EXAM_QUESTIONS.filter((q) => /^(tyt|ayt)-/.test(q.id) && !/-x\d+$/.test(q.id)); // Stage 43: the topic questions are in the bank too
  const old = others.map(full).map(words).filter((w) => w.size >= 8);
  const fresh = TYT_TURKCE_EXTRA.map((q) => words(full(q)));
  fresh.forEach((a, i) => {
    if (a.size < 8) return;
    for (const b of old) assert.ok(similarity(a, b) < 0.7, `look-alike with an exam question: ${TYT_TURKCE_EXTRA[i].id}`);
    fresh.forEach((b, j) => {
      if (j !== i && b.size >= 8) assert.ok(similarity(a, b) < 0.7, `look-alike: ${TYT_TURKCE_EXTRA[i].id} ${TYT_TURKCE_EXTRA[j].id}`);
    });
  });
});
