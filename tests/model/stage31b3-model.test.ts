// Stage 31B-3: grade 8 English per unit in Quiz Center – 10 units ("A2 · LGS · <unit>"), 10 questions each.
// The 10 Stage 27A English questions move into their unit (Quiz Center only); 90 new ones follow them.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTION_BANK, getQuizTopics, getQuizLevels } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import { LGS8_SEEDS, LGS_ENGLISH_TOPIC } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-lgs8';
import { LGS8_UNIT_SEEDS } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-lgs8-units';
import { ENGLISH_UNITS, LGS8_ENGLISH_UNITS, LGS8_ENGLISH_UNITS_TR, lgsEnglishUnitTopic } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-lgs8-units-english';
import { GRADE8_ENGLISH_UNITS } from '../../artifacts/ai-exam-survival/src/pages/flashcards-grade8';
import { LGS_SET_1 } from '../../artifacts/ai-exam-survival/src/pages/lgs-set1';
import { LGS_SETS } from '../../artifacts/ai-exam-survival/src/pages/lgs-bank';
import { topicName } from '../../artifacts/ai-exam-survival/src/i18n/content';

const g8en = QUIZ_QUESTION_BANK.filter((item) => item.grade === '8' && item.subject === 'English');
const unitItems = g8en.filter((item) => item.id.includes('-lgs-'));

test('every English unit has exactly 10 questions under level A2, with easy, medium and hard ones (90 new)', () => {
  assert.equal(ENGLISH_UNITS.length, 90);
  assert.equal(LGS8_UNIT_SEEDS.English, ENGLISH_UNITS);
  assert.equal(unitItems.length, 100);
  const a2 = getQuizTopics('8', 'English', 'A2');
  for (const unit of LGS8_ENGLISH_UNITS) {
    const topic = lgsEnglishUnitTopic(unit);
    const inUnit = unitItems.filter((item) => item.topic === topic);
    assert.equal(inUnit.length, 10, unit);
    assert.equal(new Set(inUnit.map((item) => item.difficulty)).size, 3, `${unit}: easy, medium and hard`);
    assert.ok(a2.includes(topic), topic);
  }
  assert.ok(!getQuizTopics('8', 'English').includes(LGS_ENGLISH_TOPIC), 'the mixed "A2 · LGS" topic is gone from Quiz Center');
  assert.ok(getQuizLevels('8').includes('A2'));
});

test('units follow the program order and names of the grade 8 English decks; Turkish topic names', () => {
  assert.deepEqual(GRADE8_ENGLISH_UNITS.map((deck) => deck.en), [...LGS8_ENGLISH_UNITS]);
  assert.deepEqual(GRADE8_ENGLISH_UNITS.map((deck) => deck.tr), LGS8_ENGLISH_UNITS.map((u) => LGS8_ENGLISH_UNITS_TR[u]));
  for (const unit of LGS8_ENGLISH_UNITS) {
    assert.equal(topicName(lgsEnglishUnitTopic(unit), 'tr'), `A2 · LGS · ${LGS8_ENGLISH_UNITS_TR[unit]}`);
    assert.equal(topicName(lgsEnglishUnitTopic(unit), 'en'), `A2 · LGS · ${unit}`);
  }
});

test('older ids keep their questions and move to the unit named in their explanation; new ids continue', () => {
  const old = LGS8_SEEDS.English!;
  assert.equal(old.length, 10);
  old.forEach((seed, i) => {
    const item = g8en.find((x) => x.id === `8-english-lgs-${i + 1}`)!;
    assert.equal(item.prompt, seed.prompt);
    const unit = /\(Ünite: ([^)]+)\)/.exec(seed.explanation)![1];
    assert.equal(item.topic, lgsEnglishUnitTopic(unit as (typeof LGS8_ENGLISH_UNITS)[number]), item.id);
  });
  ENGLISH_UNITS.forEach((seed, i) => {
    const item = g8en.find((x) => x.id === `8-english-lgs-${11 + i}`)!;
    assert.equal(item.prompt, seed.prompt);
    assert.equal(item.options.find((o) => o.id === item.correctOptionId)!.text, seed.options[0], item.id);
  });
});

test('the LGS practice exams are unchanged and hold none of the new questions', () => {
  assert.deepEqual(LGS_SETS.map((set) => set.length), [90, 90]);
  const fresh = new Set(ENGLISH_UNITS.map((seed) => seed.prompt));
  for (const set of LGS_SETS) for (const q of set) assert.ok(!fresh.has(q.prompt), q.id);
});

test('new questions: 4 different options, no letter in explanations, no "hepsi/hiçbiri", never "onaylı", answers spread over A–D', () => {
  const letters: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
  for (const seed of ENGLISH_UNITS) {
    assert.equal(new Set(seed.options).size, 4, seed.prompt.slice(0, 50));
    assert.ok(!/(^|\s)[A-D]\)|\b[A-D] seçene|seçenek [A-D]\b|\b[A-D] şıkk|\b[A-D] aynı/.test(seed.explanation), `letter: ${seed.explanation.slice(0, 60)}`);
    assert.ok(seed.options.every((o) => !/^(hepsi|hiçbiri|tümü|all of the above|none of the above)\.?$|yukarıdakiler/i.test(o.trim())), seed.prompt.slice(0, 50));
    for (const text of [seed.prompt, seed.explanation, ...seed.options]) assert.ok(!/onaylı/i.test(text));
    assert.ok(seed.explanation.length > 40, seed.prompt.slice(0, 50));
    assert.match(seed.explanation, /[çğıöşüİ]/, 'explanation in Turkish');
    const item = g8en.find((x) => x.prompt === seed.prompt)!;
    letters[item.correctOptionId] += 1;
  }
  for (const [letter, n] of Object.entries(letters)) assert.ok(n >= 20, `answer ${letter} only ${n} times`);
});

// Look-alike check on prompt + options, like stage31b2 (words longer than 3 letters, sets of 8+ words).
const words = (text: string) => new Set(text.toLocaleLowerCase('en').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter((w) => w.length > 3));
const similarity = (a: Set<string>, b: Set<string>) => {
  let shared = 0;
  for (const w of a) if (b.has(w)) shared += 1;
  return shared / Math.min(a.size, b.size);
};

test('no repeated or look-alike question: new questions differ from grade 8 English, LGS set 1 and each other', () => {
  const freshPrompts = new Set(ENGLISH_UNITS.map((s) => s.prompt));
  assert.equal(freshPrompts.size, ENGLISH_UNITS.length, 'duplicate new prompt');
  const others = [
    ...g8en.filter((item) => !freshPrompts.has(item.prompt)).map((item) => `${item.prompt} ${item.options.map((o) => o.text).join(' ')}`),
    ...LGS_SET_1.map((s) => `${s.passage} ${s.prompt} ${s.options.join(' ')}`),
  ];
  for (const item of g8en) if (!freshPrompts.has(item.prompt)) assert.ok(!freshPrompts.has(item.prompt));
  for (const s of LGS_SET_1) assert.ok(!freshPrompts.has(s.prompt), s.prompt.slice(0, 50));
  const fresh = ENGLISH_UNITS.map((s) => `${s.prompt} ${s.options.join(' ')}`);
  for (const text of fresh) {
    const a = words(text);
    if (a.size < 8) continue;
    for (const other of [...others, ...fresh]) {
      if (other === text) continue;
      const b = words(other);
      if (b.size < 8) continue;
      assert.ok(similarity(a, b) < 0.7, `look-alike:\n  ${text.slice(0, 80)}\n  ${other.slice(0, 80)}`);
    }
  }
});
