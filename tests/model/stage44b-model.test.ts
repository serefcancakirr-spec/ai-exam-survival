// Stage 44B: grade 12 AYT Edebiyat, Tarih and Coğrafya by topic in Quiz Center (teacher chose 1A = AYT in three parts; plan and 3 samples approved).
// Edebiyat 12, Tarih 10, Coğrafya 9 topics × 10 = the 24 + 21 + 17 practice-exam questions + 248 new ones (five options, exam format).
// Since Stage 45 the new questions are also in AYT practice exams 2 and 3 (stage45-model).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTION_BANK, getQuizTopics, getQuizQuestionPool } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import { AYT_EDEBIYAT_EXTRA, AYT_EDEBIYAT_EXISTING, AYT_EDEBIYAT_EXTRA_PLACE, AYT_EDEBIYAT_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-edebiyat';
import { AYT_TARIH_EXTRA, AYT_TARIH_EXISTING, AYT_TARIH_EXTRA_PLACE, AYT_TARIH_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-tarih';
import { AYT_COGRAFYA_EXTRA, AYT_COGRAFYA_EXISTING, AYT_COGRAFYA_EXTRA_PLACE, AYT_COGRAFYA_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-cografya';
import { AYT_MAT_EXTRA } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-matematik';
import { AYT_FIZIK_EXTRA } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-fizik';
import { AYT_KIMYA_EXTRA } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-kimya';
import { AYT_BIYOLOJI_EXTRA } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-biyoloji';
import { AYT_SOZEL_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/ayt-sozel-bank';
import { TYT_EXTRA_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/tyt-sets';
import { EXAM_BY_ID, EXAM_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/exam-bank';
import { examIdOf, yksSource } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-yks12';
import type { TytQuestion } from '../../artifacts/ai-exam-survival/src/pages/tyt-bank';

type Part = { subject: string; keys: RegExp; ids: RegExp; source: RegExp; tyt: number; konu: readonly string[]; extra: TytQuestion[]; existing: Record<string, unknown>; place: Record<string, unknown>; exam: number; fresh: number };
const PARTS: Part[] = [
  { subject: 'Literature', keys: /^aytedebiyat$/, ids: /^ayt-edebiyat-x\d+$/, source: /^AYT · Türk Dili ve Edebiyatı · /, tyt: 0, konu: AYT_EDEBIYAT_KONU, extra: AYT_EDEBIYAT_EXTRA, existing: AYT_EDEBIYAT_EXISTING, place: AYT_EDEBIYAT_EXTRA_PLACE, exam: 24, fresh: 96 },
  { subject: 'History', keys: /^ayttarih[12]$/, ids: /^ayt-tarih[12]-x\d+$/, source: /^AYT · Tarih-[12] · /, tyt: 8, konu: AYT_TARIH_KONU, extra: AYT_TARIH_EXTRA, existing: AYT_TARIH_EXISTING, place: AYT_TARIH_EXTRA_PLACE, exam: 21, fresh: 79 },
  { subject: 'Geography', keys: /^aytcografya[12]$/, ids: /^ayt-cografya[12]-x\d+$/, source: /^AYT · Coğrafya-[12] · /, tyt: 8, konu: AYT_COGRAFYA_KONU, extra: AYT_COGRAFYA_EXTRA, existing: AYT_COGRAFYA_EXISTING, place: AYT_COGRAFYA_EXTRA_PLACE, exam: 17, fresh: 73 },
];
const topic = (konu: string) => `AYT · ${konu}`;
const aytOf = (p: Part) => QUIZ_QUESTION_BANK.filter((q) => q.grade === '12' && q.subject === p.subject && q.topic.startsWith('AYT · '));
const ALL_EXTRA = PARTS.flatMap((p) => p.extra);

test('31 topics, each with 10 questions: 3 easy, 4 medium, 3 hard; listed in order after the TYT topics', () => {
  assert.equal(ALL_EXTRA.length, 248);
  for (const p of PARTS) {
    assert.equal(p.extra.length, p.fresh, p.subject);
    const ayt = aytOf(p);
    assert.equal(ayt.length, p.konu.length * 10, p.subject);
    const topics = getQuizTopics('12', p.subject);
    assert.equal(topics.length, p.tyt + p.konu.length, `${p.subject}: ${topics.join(' | ')}`);
    assert.ok(topics.slice(0, p.tyt).every((t) => t.startsWith('TYT · ')), p.subject);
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

test('the 62 practice-exam questions are all placed; set 1 of the exams is unchanged; the new questions are in the exam bank (Stage 45)', () => {
  for (const p of PARTS) {
    assert.equal(Object.keys(p.existing).length, p.exam, p.subject);
    assert.deepEqual(Object.keys(p.existing).sort(), AYT_SOZEL_QUESTIONS.filter((q) => p.keys.test(q.subject)).map((q) => q.id).sort(), p.subject);
    assert.equal(Object.keys(p.place).length, p.fresh, p.subject);
  }
  assert.equal(AYT_SOZEL_QUESTIONS.length, 80);
  for (const q of ALL_EXTRA) assert.ok(EXAM_BY_ID.get(q.id) === q && EXAM_QUESTIONS.includes(q), q.id); // Stage 45: AYT practice exams 2 and 3
});

test('new questions: five different options, answers spread, explanations never name a letter, ids and source line', () => {
  for (const p of PARTS) {
    const letters = ['A', 'B', 'C', 'D', 'E'].map((l) => p.extra.filter((q) => q.answer === l).length);
    assert.ok(letters.every((n) => n >= p.fresh / 10), `${p.subject} ${letters}`);
    const ayt = aytOf(p);
    const quiz = ['A', 'B', 'C', 'D'].map((l) => ayt.filter((q) => q.correctOptionId === l).length);
    assert.ok(quiz.every((n) => n >= ayt.length / 6) && Math.max(...quiz) <= ayt.length * 0.37, `${p.subject} ${quiz}`);
    for (const q of p.extra) {
      assert.match(q.id, p.ids);
      assert.match(q.subject, p.keys);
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
      assert.match(yksSource(q)!, p.source, q.id);
      const exam = examIdOf(q.id)!;
      assert.ok(p.existing[exam] || p.place[exam], q.id);
    }
  }
});

test('the three approved samples', () => {
  const bank = PARTS.flatMap(aytOf);
  const find = (part: string) => bank.find((q) => q.prompt.includes(part))!;
  const correct = (q: (typeof bank)[number]) => q.options.find((o) => o.id === q.correctOptionId)!.text;
  const haşim = find('“Sanat şahsî ve muhteremdir.” ilkesini benimseyen Fecr-i Âti');
  assert.equal(haşim.topic, 'AYT · Servet-i Fünun ve Fecr-i Âti');
  assert.equal(haşim.difficulty, 'medium');
  assert.equal(correct(haşim), 'Ahmet Haşim');
  const esasi = find('Kanun-i Esasi’nin ilanıyla Osmanlı Devleti’nde ilk kez');
  assert.equal(esasi.topic, 'AYT · Osmanlı’da Yenileşme');
  assert.equal(esasi.difficulty, 'medium');
  assert.equal(correct(esasi), 'Üyelerinin bir bölümü halk tarafından seçilen bir meclisin açılması');
  const nufus = find('Doğum oranı çok düşen ve yaşlı nüfus oranı hızla artan');
  assert.equal(nufus.topic, 'AYT · Nüfus ve Nüfus Politikaları');
  assert.equal(nufus.difficulty, 'medium');
  assert.equal(correct(nufus), 'Çocuk sahibi olan ailelere doğum yardımı ve vergi indirimi yapılması');
});

const words = (text: string) => new Set(text.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter((w) => w.length > 3));
const similarity = (a: Set<string>, b: Set<string>) => {
  let shared = 0;
  for (const w of a) if (b.has(w)) shared += 1;
  return shared / Math.min(a.size, b.size);
};
const full = (q: { prompt: string; options: readonly string[] }) => `${q.prompt} ${q.options.join(' ')}`;

test('no repeated or look-alike question: different from every TYT / AYT exam question, the TYT and AYT topic questions and each other', () => {
  const prompts = ALL_EXTRA.map((q) => q.prompt);
  assert.equal(new Set(prompts).size, 248, 'duplicate prompt');
  const others = [...EXAM_QUESTIONS.filter((q) => /^(tyt|ayt)-/.test(q.id) && !/-x\d+$/.test(q.id)), ...TYT_EXTRA_QUESTIONS, ...AYT_MAT_EXTRA, ...AYT_FIZIK_EXTRA, ...AYT_KIMYA_EXTRA, ...AYT_BIYOLOJI_EXTRA];
  const fresh = ALL_EXTRA.map((q) => words(full(q)));
  const bad: string[] = [];
  fresh.forEach((a, i) => {
    if (a.size < 8) return;
    others.forEach((o, k) => {
      const b = words(full(o));
      if (b.size >= 8 && similarity(a, b) >= 0.7) bad.push(`${ALL_EXTRA[i].id}~${o.id}`);
    });
    fresh.forEach((b, j) => {
      if (j > i && b.size >= 8 && similarity(a, b) >= 0.7) bad.push(`${ALL_EXTRA[i].id}~${ALL_EXTRA[j].id}`);
    });
  });
  assert.deepEqual(bad, []);
});
