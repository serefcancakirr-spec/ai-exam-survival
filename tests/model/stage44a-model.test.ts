// Stage 44A: grade 12 AYT Sayısal by topic in Quiz Center (teacher chose 1A = AYT in three parts, Sayısal first; 2A = new full AYT exams later;
// 4 samples approved). Matematik 16, Fizik 10, Kimya 9, Biyoloji 9 topics × 10 = the 40 + 14 + 13 + 13 practice-exam questions + 360 new ones
// (five options, exam format). Since Stage 45 the new questions are also in AYT practice exams 2 and 3 (stage45-model).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTION_BANK, getQuizTopics, getQuizQuestionPool } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import { AYT_MAT_EXTRA, AYT_MAT_EXISTING, AYT_MAT_EXTRA_PLACE, AYT_MAT_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-matematik';
import { AYT_FIZIK_EXTRA, AYT_FIZIK_EXISTING, AYT_FIZIK_EXTRA_PLACE, AYT_FIZIK_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-fizik';
import { AYT_KIMYA_EXTRA, AYT_KIMYA_EXISTING, AYT_KIMYA_EXTRA_PLACE, AYT_KIMYA_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-kimya';
import { AYT_BIYOLOJI_EXTRA, AYT_BIYOLOJI_EXISTING, AYT_BIYOLOJI_EXTRA_PLACE, AYT_BIYOLOJI_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-biyoloji';
import { AYT_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/ayt-bank';
import { TYT_EXTRA_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/tyt-sets';
import { EXAM_BY_ID, EXAM_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/exam-bank';
import { examIdOf, yksSource } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-yks12';
import type { TytQuestion } from '../../artifacts/ai-exam-survival/src/pages/tyt-bank';

type Part = { subject: string; key: string; source: string; tyt: number; konu: readonly string[]; extra: TytQuestion[]; existing: Record<string, unknown>; place: Record<string, unknown>; exam: number; fresh: number };
const PARTS: Part[] = [
  { subject: 'Mathematics', key: 'matematik', source: 'AYT · Matematik', tyt: 16, konu: AYT_MAT_KONU, extra: AYT_MAT_EXTRA, existing: AYT_MAT_EXISTING, place: AYT_MAT_EXTRA_PLACE, exam: 40, fresh: 120 },
  { subject: 'Physics', key: 'fizik', source: 'AYT · Fizik', tyt: 9, konu: AYT_FIZIK_KONU, extra: AYT_FIZIK_EXTRA, existing: AYT_FIZIK_EXISTING, place: AYT_FIZIK_EXTRA_PLACE, exam: 14, fresh: 86 },
  { subject: 'Chemistry', key: 'kimya', source: 'AYT · Kimya', tyt: 8, konu: AYT_KIMYA_KONU, extra: AYT_KIMYA_EXTRA, existing: AYT_KIMYA_EXISTING, place: AYT_KIMYA_EXTRA_PLACE, exam: 13, fresh: 77 },
  { subject: 'Biology', key: 'biyoloji', source: 'AYT · Biyoloji', tyt: 8, konu: AYT_BIYOLOJI_KONU, extra: AYT_BIYOLOJI_EXTRA, existing: AYT_BIYOLOJI_EXISTING, place: AYT_BIYOLOJI_EXTRA_PLACE, exam: 13, fresh: 77 },
];
const topic = (konu: string) => `AYT · ${konu}`;
const aytOf = (p: Part) => QUIZ_QUESTION_BANK.filter((q) => q.grade === '12' && q.subject === p.subject && q.topic.startsWith('AYT · '));
const ALL_EXTRA = PARTS.flatMap((p) => p.extra);

test('44 topics, each with 10 questions: 3 easy, 4 medium, 3 hard; listed in order after the TYT topics', () => {
  assert.equal(ALL_EXTRA.length, 360);
  for (const p of PARTS) {
    assert.equal(p.extra.length, p.fresh, p.key);
    const ayt = aytOf(p);
    assert.equal(ayt.length, p.konu.length * 10, p.key);
    const topics = getQuizTopics('12', p.subject);
    assert.equal(topics.length, p.tyt + p.konu.length, p.key);
    assert.ok(topics.slice(0, p.tyt).every((t) => t.startsWith('TYT · ')), p.key);
    assert.deepEqual(topics.slice(p.tyt), p.konu.map(topic));
    for (const konu of p.konu) {
      const list = ayt.filter((q) => q.topic === topic(konu));
      assert.equal(list.length, 10, konu);
      const d = ['easy', 'medium', 'hard'].map((x) => list.filter((q) => q.difficulty === x).length);
      assert.deepEqual(d, [3, 4, 3], `${konu}: ${d}`);
      assert.equal(getQuizQuestionPool('12', p.subject, topic(konu), 'medium').length, 10, konu);
    }
  }
});

test('the 80 AYT Sayısal practice-exam questions are all placed; set 1 of the exams is unchanged; the new questions are in the exam bank (Stage 45)', () => {
  for (const p of PARTS) {
    assert.equal(Object.keys(p.existing).length, p.exam, p.key);
    assert.deepEqual(Object.keys(p.existing).sort(), AYT_QUESTIONS.filter((q) => q.subject === `ayt${p.key}`).map((q) => q.id).sort(), p.key);
    assert.equal(Object.keys(p.place).length, p.fresh, p.key);
  }
  assert.equal(AYT_QUESTIONS.length, 80);
  for (const q of ALL_EXTRA) assert.ok(EXAM_BY_ID.get(q.id) === q && EXAM_QUESTIONS.includes(q), q.id); // Stage 45: AYT practice exams 2 and 3
});

test('new questions: five different options, answers spread, explanations never name a letter, ids and source line', () => {
  for (const p of PARTS) {
    const letters = ['A', 'B', 'C', 'D', 'E'].map((l) => p.extra.filter((q) => q.answer === l).length);
    assert.ok(letters.every((n) => n >= p.fresh / 10), `${p.key} ${letters}`);
    const ayt = aytOf(p);
    const quiz = ['A', 'B', 'C', 'D'].map((l) => ayt.filter((q) => q.correctOptionId === l).length);
    assert.ok(quiz.every((n) => n >= ayt.length / 6) && Math.max(...quiz) <= ayt.length * 0.37, `${p.key} ${quiz}`);
    for (const q of p.extra) {
      assert.match(q.id, new RegExp(`^ayt-${p.key}-x\\d+$`));
      assert.equal(q.subject, `ayt${p.key}`);
      assert.equal(q.options.length, 5);
      assert.equal(new Set(q.options).size, 5, q.id);
      assert.ok(q.explanation.length > 30, q.id);
      assert.ok(!/(^|\s)[A-E]\)|\b[A-E] seçene|seçenek [A-E]\b|\b[A-E] şıkk|\b[A-E] aynı/.test(q.explanation), `letter in explanation: ${q.id}`);
      assert.ok(!/seçenek/i.test(q.explanation), `option position in explanation: ${q.id}`);
      assert.ok(!/hepsi|hiçbiri/i.test(q.options.join(' ')), q.id);
      assert.ok(!/onaylı/.test(q.prompt + q.explanation), q.id);
    }
    for (const q of ayt) {
      assert.equal(q.options.length, 4);
      assert.ok(yksSource(q)!.startsWith(`${p.source} · `), q.id);
      const exam = examIdOf(q.id)!;
      assert.ok(p.existing[exam] || p.place[exam], q.id);
    }
  }
});

test('the four approved samples', () => {
  const bank = PARTS.flatMap(aytOf);
  const find = (part: string) => bank.find((q) => q.prompt.includes(part))!;
  const correct = (q: (typeof bank)[number]) => q.options.find((o) => o.id === q.correctOptionId)!.text;
  const ball = find('h(t) = −5t² + 20t + 1');
  assert.equal(ball.topic, 'AYT · Parabol ve Eşitsizlikler');
  assert.equal(ball.difficulty, 'medium');
  assert.equal(correct(ball), '21');
  const spring = find('Aynı yaya kütlesi 4 katı olan bir cisim asılırsa');
  assert.equal(spring.topic, 'AYT · Basit Harmonik Hareket');
  assert.equal(spring.difficulty, 'medium');
  assert.equal(correct(spring), '2T');
  const sulfur = find('₁₆S atomunun elektron diziliminde kaç tane yarı dolu orbital');
  assert.equal(sulfur.topic, 'AYT · Modern Atom Teorisi');
  assert.equal(sulfur.difficulty, 'medium');
  assert.equal(correct(sulfur), '2');
  const fish = find('iki balık türü aynı küçük kabukluları');
  assert.equal(fish.topic, 'AYT · Komünite ve Popülasyon Ekolojisi');
  assert.equal(fish.difficulty, 'medium');
  assert.equal(correct(fish), 'Rekabet');
  assert.match(fish.explanation, /rekabetçi dışlama/);
});

const words = (text: string) => new Set(text.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter((w) => w.length > 3));
const similarity = (a: Set<string>, b: Set<string>) => {
  let shared = 0;
  for (const w of a) if (b.has(w)) shared += 1;
  return shared / Math.min(a.size, b.size);
};
const full = (q: { prompt: string; options: readonly string[] }) => `${q.prompt} ${q.options.join(' ')}`;

test('no repeated or look-alike question: different from every TYT / AYT exam question, the TYT topic questions and each other', () => {
  const prompts = ALL_EXTRA.map((q) => q.prompt);
  assert.equal(new Set(prompts).size, 360, 'duplicate prompt');
  const others = [...EXAM_QUESTIONS.filter((q) => /^(tyt|ayt)-/.test(q.id) && !/-x\d+$/.test(q.id)), ...TYT_EXTRA_QUESTIONS];
  const old = others.map(full).map(words).filter((w) => w.size >= 8);
  const fresh = ALL_EXTRA.map((q) => words(full(q)));
  fresh.forEach((a, i) => {
    if (a.size < 8) return;
    for (const b of old) assert.ok(similarity(a, b) < 0.7, `look-alike with an exam question: ${ALL_EXTRA[i].id}`);
    fresh.forEach((b, j) => {
      if (j !== i && b.size >= 8) assert.ok(similarity(a, b) < 0.7, `look-alike: ${ALL_EXTRA[i].id} ${ALL_EXTRA[j].id}`);
    });
  });
});
