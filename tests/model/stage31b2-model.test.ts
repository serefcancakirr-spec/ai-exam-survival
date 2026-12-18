// Stage 31B-2: grade 8 Quiz Center per unit – Türkçe, T.C. İnkılap Tarihi and Din Kültürü have 10 questions in every unit.
// The new questions follow the Stage 27A ones (ids continue), and the LGS practice exams stay unchanged.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTION_BANK, getQuizTopics } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import { LGS8_SEEDS } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-lgs8';
import { LGS8_UNIT_SEEDS } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-lgs8-units';
import { LGS_SET_1 } from '../../artifacts/ai-exam-survival/src/pages/lgs-set1';
import { LGS_SETS } from '../../artifacts/ai-exam-survival/src/pages/lgs-bank';

type Verbal = 'Turkish' | 'Revolution History' | 'Religion';
const SUBJECTS: Verbal[] = ['Turkish', 'Revolution History', 'Religion'];
const UNITS: Record<Verbal, string[]> = {
  Turkish: ['Paragraf', 'Cümlede Anlam', 'Sözcükte Anlam', 'Söz Sanatları', 'Fiilimsiler', 'Cümlenin Ögeleri', 'Fiilde Çatı',
    'Cümle Türleri', 'Yazım Kuralları', 'Noktalama İşaretleri', 'Sözel Mantık'],
  'Revolution History': ['Bir Kahraman Doğuyor', 'Millî Uyanış: Bağımsızlık Yolunda Atılan Adımlar', 'Millî Bir Destan: Ya İstiklal Ya Ölüm!',
    'Atatürkçülük ve Çağdaşlaşan Türkiye', 'Demokratikleşme Çabaları', 'Atatürk Dönemi Türk Dış Politikası', 'Atatürk’ün Ölümü ve Sonrası'],
  Religion: ['Kader İnancı', 'Zekât ve Sadaka', 'Din ve Hayat', 'Hz. Muhammed’in Örnekliği', 'Kur’an-ı Kerim ve Özellikleri'],
};
const NEW_COUNT: Record<Verbal, number> = { Turkish: 90, 'Revolution History': 60, Religion: 40 };
const slug: Record<Verbal, string> = { Turkish: 'turkish', 'Revolution History': 'revolution-history', Religion: 'religion' };
const g8 = QUIZ_QUESTION_BANK.filter((item) => item.grade === '8');

test('every Türkçe, İnkılap and Din unit has exactly 10 questions in Quiz Center (90 + 60 + 40 new)', () => {
  for (const subject of SUBJECTS) {
    assert.equal(LGS8_UNIT_SEEDS[subject]!.length, NEW_COUNT[subject], subject);
    const items = g8.filter((item) => item.subject === subject);
    assert.equal(items.length, UNITS[subject].length * 10, subject);
    assert.deepEqual([...getQuizTopics('8', subject)].sort(), [...UNITS[subject]].sort(), subject);
    for (const unit of UNITS[subject]) {
      const inUnit = items.filter((item) => item.topic === unit);
      assert.equal(inUnit.length, 10, `${subject}: ${unit}`);
      assert.equal(new Set(inUnit.map((item) => item.difficulty)).size, 3, `${subject}: ${unit} easy, medium and hard`);
    }
  }
});

test('older ids keep their questions; new ids continue after them', () => {
  for (const subject of SUBJECTS) {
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

test('the LGS practice exams are unchanged and hold none of the new questions', () => {
  assert.deepEqual(LGS_SETS.map((set) => set.length), [90, 90]);
  const newPrompts = new Set(SUBJECTS.flatMap((s) => LGS8_UNIT_SEEDS[s]!.map((seed) => seed.prompt)));
  for (const set of LGS_SETS) for (const q of set) assert.ok(!newPrompts.has(q.prompt), q.id);
});

test('new questions: 4 different options, no letter in explanations, no "hepsi/hiçbiri", never "onaylı", answers spread over A–D', () => {
  for (const subject of SUBJECTS) {
    const letters: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
    for (const seed of LGS8_UNIT_SEEDS[subject]!) {
      assert.equal(new Set(seed.options).size, 4, seed.prompt.slice(0, 50));
      assert.ok(!/(^|\s)[A-D]\)|\b[A-D] seçene|seçenek [A-D]\b|\b[A-D] şıkk|\b[A-D] aynı/.test(seed.explanation), `letter: ${seed.explanation.slice(0, 60)}`);
      assert.ok(seed.options.every((o) => !/^(hepsi|hiçbiri|tümü)\.?$|yukarıdakiler/i.test(o.trim())), seed.prompt.slice(0, 50));
      for (const text of [seed.prompt, seed.explanation, ...seed.options]) assert.ok(!/onaylı/i.test(text));
      assert.ok(seed.explanation.length > 40, seed.prompt.slice(0, 50));
      const item = g8.find((x) => x.subject === subject && x.prompt === seed.prompt)!;
      letters[item.correctOptionId] += 1;
    }
    for (const [letter, n] of Object.entries(letters)) assert.ok(n >= NEW_COUNT[subject] / 4 - 2, `${subject}: answer ${letter} only ${n} times`);
  }
});

// Look-alike check on prompt + options: Türkçe stems such as "Aşağıdaki cümlelerin hangisinde …" repeat on purpose,
// the options carry the question. Same word rule as stage31b1 (words longer than 3 letters, sets of 8+ words).
const words = (text: string) => new Set(text.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter((w) => w.length > 3));
const similarity = (a: Set<string>, b: Set<string>) => {
  let shared = 0;
  for (const w of a) if (b.has(w)) shared += 1;
  return shared / Math.min(a.size, b.size);
};
const full = (s: { prompt: string; options: readonly string[]; passage?: string }) => `${s.passage ?? ''} ${s.prompt} ${s.options.join(' ')}`;

test('no repeated or look-alike question: new questions differ from Quiz Center, LGS set 1 and each other', () => {
  const freshSeeds = SUBJECTS.flatMap((s) => LGS8_UNIT_SEEDS[s]!);
  const prompts = freshSeeds.map((s) => s.prompt);
  const oldPrompts = [...Object.values(LGS8_SEEDS).flat().map((s) => s!.prompt), ...LGS_SET_1.map((s) => s.prompt)];
  assert.equal(new Set(prompts).size, prompts.length, 'duplicate new prompt');
  for (const prompt of prompts) assert.ok(!oldPrompts.includes(prompt), prompt.slice(0, 50));
  const fresh = freshSeeds.map(full);
  const all = [...Object.values(LGS8_SEEDS).flat().map((s) => full(s!)), ...LGS_SET_1.map(full),
    ...[...LGS8_UNIT_SEEDS.Mathematics!, ...LGS8_UNIT_SEEDS.Science!].map(full), ...fresh];
  for (const text of fresh) {
    const a = words(text);
    if (a.size < 8) continue;
    for (const other of all) {
      if (other === text) continue;
      const b = words(other);
      if (b.size < 8) continue;
      assert.ok(similarity(a, b) < 0.7, `look-alike:\n  ${text.slice(0, 80)}\n  ${other.slice(0, 80)}`);
    }
  }
});
