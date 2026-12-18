// Stage 31B-1: grade 8 Quiz Center per unit – Matematik and Fen Bilimleri have 10 questions in every unit.
// The new questions follow the Stage 27A ones (ids continue), and the LGS practice exams stay unchanged.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTION_BANK, getQuizTopics } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import { LGS8_SEEDS } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-lgs8';
import { LGS8_UNIT_SEEDS } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-lgs8-units';
import { LGS_SET_1 } from '../../artifacts/ai-exam-survival/src/pages/lgs-set1';
import { LGS_SETS } from '../../artifacts/ai-exam-survival/src/pages/lgs-bank';
import { GRADE8_UNIT_DECKS } from '../../artifacts/ai-exam-survival/src/pages/flashcards-grade8-units';

const UNITS: Record<'Mathematics' | 'Science', string[]> = {
  Mathematics: ['Çarpanlar ve Katlar', 'Üslü İfadeler', 'Kareköklü İfadeler', 'Veri Analizi', 'Basit Olayların Olma Olasılığı',
    'Cebirsel İfadeler ve Özdeşlikler', 'Doğrusal Denklemler', 'Eşitsizlikler', 'Üçgenler', 'Eşlik ve Benzerlik', 'Dönüşüm Geometrisi',
    'Geometrik Cisimler'],
  Science: ['Mevsimler ve İklim', 'DNA ve Genetik Kod', 'Basınç', 'Madde ve Endüstri', 'Basit Makineler',
    'Enerji Dönüşümleri ve Çevre Bilimi', 'Elektrik Yükleri ve Elektrik Enerjisi'],
};
const slug = { Mathematics: 'mathematics', Science: 'science' } as const;
const g8 = QUIZ_QUESTION_BANK.filter((item) => item.grade === '8');

test('every Matematik and Fen unit has exactly 10 questions in Quiz Center (100 + 50 new)', () => {
  assert.equal(LGS8_UNIT_SEEDS.Mathematics!.length, 100);
  assert.equal(LGS8_UNIT_SEEDS.Science!.length, 50);
  for (const subject of ['Mathematics', 'Science'] as const) {
    const items = g8.filter((item) => item.subject === subject);
    assert.equal(items.length, UNITS[subject].length * 10, subject);
    for (const unit of UNITS[subject]) assert.equal(items.filter((item) => item.topic === unit).length, 10, `${subject}: ${unit}`);
    assert.deepEqual([...getQuizTopics('8', subject)].sort(), [...UNITS[subject]].sort(), subject);
    // every unit has easy, medium and hard questions
    for (const unit of UNITS[subject]) {
      const levels = new Set(items.filter((item) => item.topic === unit).map((item) => item.difficulty));
      assert.equal(levels.size, 3, `${subject}: ${unit}`);
    }
  }
});

test('unit names match the grade 8 unit decks (Fen) and the Matematik deck topics', () => {
  const deckTitles = (subject: string) => GRADE8_UNIT_DECKS[subject as keyof typeof GRADE8_UNIT_DECKS].map((deck) => deck.tr);
  const science = deckTitles('Science');
  for (const unit of UNITS.Science) assert.ok(science.some((t) => t.startsWith(unit.split(' ')[0])), unit);
  assert.equal(deckTitles('Mathematics').length, UNITS.Mathematics.length);
});

test('older ids keep their questions; new ids continue after them', () => {
  for (const subject of ['Mathematics', 'Science'] as const) {
    const old = LGS8_SEEDS[subject]!;
    const fresh = LGS8_UNIT_SEEDS[subject]!;
    old.forEach((seed, i) => assert.equal(g8.find((item) => item.id === `8-${slug[subject]}-lgs-${i + 1}`)!.prompt, seed.prompt));
    fresh.forEach((seed, i) => {
      const item = g8.find((x) => x.id === `8-${slug[subject]}-lgs-${old.length + i + 1}`)!;
      assert.equal(item.prompt, seed.prompt);
      assert.equal(item.options.find((o) => o.id === item.correctOptionId)!.text, seed.options[0], item.id);
    });
  }
});

test('the LGS practice exams are unchanged: set 2 is still the 90 Stage 27A questions', () => {
  assert.equal(LGS_SETS[1].length, 90);
  const newPrompts = new Set(Object.values(LGS8_UNIT_SEEDS).flat().map((s) => s!.prompt));
  for (const set of LGS_SETS) for (const q of set) assert.ok(!newPrompts.has(q.prompt), q.id);
});

test('new questions: 4 different options, no letter in explanations, no "hepsi/hiçbiri", never "onaylı", answers spread over A–D', () => {
  const letters = { A: 0, B: 0, C: 0, D: 0 } as Record<string, number>;
  for (const [subject, seeds] of Object.entries(LGS8_UNIT_SEEDS)) {
    for (const seed of seeds ?? []) {
      assert.equal(new Set(seed.options).size, 4, seed.prompt.slice(0, 50));
      assert.ok(!/(^|\s)[A-D]\)|\b[A-D] seçene|seçenek [A-D]\b|\b[A-D] şıkk|\b[A-D] aynı/.test(seed.explanation), `letter: ${seed.explanation.slice(0, 60)}`);
      assert.ok(seed.options.every((o) => !/^(hepsi|hiçbiri|tümü)\.?$|yukarıdakiler/i.test(o.trim())), seed.prompt.slice(0, 50));
      for (const text of [seed.prompt, seed.explanation, ...seed.options]) assert.ok(!/onaylı/i.test(text));
      assert.ok(seed.explanation.length > 40, seed.prompt.slice(0, 50));
      const item = g8.find((x) => x.subject === subject && x.prompt === seed.prompt)!;
      letters[item.correctOptionId] += 1;
    }
  }
  for (const [letter, n] of Object.entries(letters)) assert.ok(n >= 30, `answer ${letter} only ${n} times`);
});

// Word sets for a rough "look-alike" check (a first 27B draft had too many look-alikes).
const words = (text: string) => new Set(text.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter((w) => w.length > 3));
const similarity = (a: Set<string>, b: Set<string>) => {
  let shared = 0;
  for (const w of a) if (b.has(w)) shared += 1;
  return shared / Math.min(a.size, b.size);
};

test('no repeated or look-alike question: new Matematik and Fen prompts differ from Quiz Center, LGS set 1 and each other', () => {
  // Matematik and Fen only (31B-2 checks the verbal subjects with their options, because their short question stems repeat).
  const fresh = [...LGS8_UNIT_SEEDS.Mathematics!, ...LGS8_UNIT_SEEDS.Science!].map((s) => s.prompt);
  const others = [...Object.values(LGS8_SEEDS).flat().map((s) => s!.prompt), ...LGS_SET_1.map((s) => `${s.passage} ${s.prompt}`)];
  assert.equal(new Set(fresh).size, fresh.length, 'duplicate new prompt');
  for (const prompt of fresh) assert.ok(!others.includes(prompt), prompt.slice(0, 50));
  const all = [...others, ...fresh];
  for (const prompt of fresh) {
    const a = words(prompt);
    if (a.size < 8) continue; // short formula prompts share only the question wording
    for (const other of all) {
      if (other === prompt) continue;
      const b = words(other);
      if (b.size < 8) continue;
      assert.ok(similarity(a, b) < 0.7, `look-alike:\n  ${prompt.slice(0, 80)}\n  ${other.slice(0, 80)}`);
    }
  }
});
