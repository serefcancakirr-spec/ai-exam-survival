// Stage 27C: grade 8 decks (10 English unit decks + 5 LGS subject decks, 40 cards each) from the 2018 MEB programs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  GRADE8_ENGLISH_UNITS,
  GRADE8_SUBJECTS,
  GRADE8_SUBJECT_DECKS,
  createGrade8EnglishDeck,
  createGrade8SubjectDeck,
  grade8ConceptNote,
  grade8EnglishDeckId,
  grade8EnglishDeckName,
  grade8EnglishLabel,
  grade8EnglishNote,
  grade8SubjectDeckId,
  grade8SubjectDeckName,
  type Grade8Subject,
} from '../../artifacts/ai-exam-survival/src/pages/flashcards-grade8';
import { createLevelDeck } from '../../artifacts/ai-exam-survival/src/pages/flashcards-english-levels';
import { FLASHCARD_SUBJECTS, LIMITS } from '../../artifacts/ai-exam-survival/src/pages/flashcards-model';
import official from '../data/meb8-2018-lists.json';

type Loc = 'tr-TR' | 'en';
const lower = (s: string, loc: Loc = 'tr-TR') => s.toLocaleLowerCase(loc).replace(/[’']/g, "'");
const bare = (s: string, loc: Loc = 'tr-TR') => lower(s, loc).replace(/\s*\([^)]*\)/g, '').trim();
/** Letters only, words separated by one space ("I’m sorry, but I can’t." → "i'm sorry but i can't"). */
const words = (s: string, loc: Loc = 'tr-TR') => lower(s, loc).replace(/[^\p{L}\p{N}']+/gu, ' ').trim();
/** Each word of the phrase may end differently (refuse → refusing, inquiry → inquiries, bozukluğu → bozuklukları). */
function occurs(phrase: string, text: string, loc: Loc = 'tr-TR') {
  const stems = words(bare(phrase, loc) || phrase, loc).split(' ').map((w) => (w.length > 5 ? w.slice(0, -2) : w.length > 4 ? w.slice(0, -1) : w));
  const escaped = stems.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return new RegExp(`(^| )${escaped.join("[\\p{L}']* ")}`, 'u').test(words(text, loc));
}

const SUBJECT_DATA: Record<Grade8Subject, { units: Record<string, string>; content: string; concepts?: unknown }> = {
  Turkish: official.turkish,
  Mathematics: official.mathematics,
  Science: official.science,
  'Revolution History': official.revolutionHistory,
  Religion: official.religion,
};

function officialConcepts(subject: Grade8Subject, unit: number): string[] {
  const c = SUBJECT_DATA[subject].concepts;
  if (!c) return [];
  if (Array.isArray(c)) return c as string[]; // İnkılap: one list for the whole program
  return ((c as Record<string, string[]>)[String(unit)] ?? []);
}

test('15 decks of 40 different cards: 10 English units and 5 LGS subjects; 600 cards', () => {
  assert.deepEqual(GRADE8_ENGLISH_UNITS.map((u) => u.unit), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  assert.deepEqual(GRADE8_SUBJECTS, ['Turkish', 'Mathematics', 'Science', 'Revolution History', 'Religion']);
  let n = 0;
  for (const u of GRADE8_ENGLISH_UNITS) {
    assert.equal(u.words.length, 40, `English unit ${u.unit}`);
    assert.equal(new Set(u.words.map((w) => lower(w[0], 'en'))).size, 40, `English unit ${u.unit} duplicates`);
    n += u.words.length;
  }
  for (const s of GRADE8_SUBJECTS) {
    const { concepts } = GRADE8_SUBJECT_DECKS[s];
    assert.equal(concepts.length, 40, s);
    assert.equal(new Set(concepts.map((c) => bare(c[0]))).size, 40, `${s} duplicates`);
    n += concepts.length;
  }
  assert.equal(n, 600);
  for (const s of GRADE8_SUBJECTS) assert.ok((FLASHCARD_SUBJECTS as readonly string[]).includes(s), `${s} is a saved subject`);
});

test('English: unit titles, the official vocabulary first, and the rest from the unit’s own language examples', () => {
  for (const u of GRADE8_ENGLISH_UNITS) {
    const o = official.english.find((e) => e.unit === u.unit)!;
    assert.equal(lower(u.en, 'en'), lower(o.title, 'en'), `unit ${u.unit} title`);
    // the transcription of the unit's "Functions & Useful Language" column uses only words of the program page
    const page = words(o.text, 'en').split(' ');
    for (const w of words(o.language, 'en').split(' ')) assert.ok(page.includes(w), `unit ${u.unit}: “${w}” is not on the program page`);
    const vocab = u.words.filter((w) => !w[3]);
    assert.deepEqual(vocab.map((w) => lower(w[0], 'en')), o.vocabulary.map((v) => lower(v, 'en')), `unit ${u.unit}: every official word, in the program order`);
    assert.deepEqual(u.words.slice(0, vocab.length), vocab, `unit ${u.unit}: official words come first`);
    for (const w of u.words.filter((x) => x[3])) {
      assert.ok(occurs(w[0], o.language + ' ' + o.text, 'en'), `unit ${u.unit}: “${w[0]}” is not in the unit’s language examples or outcomes`);
    }
    for (const [word, tr, example] of u.words) {
      assert.ok(tr.length >= 2 && lower(tr, 'en') !== lower(word, 'en'), `unit ${u.unit} ${word}: Turkish meaning “${tr}”`);
      assert.ok(/[.!?]”?$/.test(example) && example.length >= 8, `unit ${u.unit} ${word}: example “${example}”`);
    }
  }
});

test('subjects: every concept is in the program’s concept list, or (marked) in the grade 8 outcomes', () => {
  const counts: Record<string, [number, number]> = {};
  for (const s of GRADE8_SUBJECTS) {
    const data = SUBJECT_DATA[s];
    const deck = GRADE8_SUBJECT_DECKS[s];
    assert.deepEqual(deck.units, Object.fromEntries(Object.entries(data.units).map(([k, v]) => [Number(k), v])), `${s} units`);
    let listed = 0;
    let content = 0;
    for (const [concept, , unit, fromContent] of deck.concepts) {
      assert.ok(deck.units[unit], `${s}: “${concept}” unit ${unit}`);
      if (!fromContent) {
        listed += 1;
        assert.ok(officialConcepts(s, unit).map(bare).includes(bare(concept)), `${s}: “${concept}” is not in the concept list of unit ${unit}`);
      } else {
        content += 1;
        assert.ok(occurs(concept, data.content), `${s}: “${concept}” is not in the grade 8 outcomes`);
      }
    }
    counts[s] = [listed, content];
  }
  // Türkçe has no list; Matematik has 40 terms (one replaced by a Veri İşleme term); İnkılap names 8; Din Kültürü lists 26.
  assert.deepEqual(counts, {
    Turkish: [0, 40],
    Mathematics: [39, 1],
    Science: [40, 0],
    'Revolution History': [8, 32],
    Religion: [26, 14],
  });
  assert.equal(new Set(official.revolutionHistory.concepts).size, 8);
});

test('every card is within the card limits and has a real definition', () => {
  for (const s of GRADE8_SUBJECTS) {
    for (const lang of ['tr', 'en'] as const) {
      const { cards } = createGrade8SubjectDeck(s, lang, grade8SubjectDeckName(s, lang));
      cards.forEach((card) => {
        assert.ok(card.answer.length >= 20 && /[.)”]$/.test(card.answer), `${s} ${card.front}: ${card.answer}`);
        assert.ok(card.front.length <= LIMITS.front && card.answer.length <= LIMITS.answer && card.explanation.length <= LIMITS.explanation, card.front);
      });
    }
  }
  for (const u of GRADE8_ENGLISH_UNITS) {
    for (const lang of ['tr', 'en'] as const) {
      const { cards } = createGrade8EnglishDeck(u.unit, lang, grade8EnglishDeckName(u.unit, lang));
      cards.forEach((card) => assert.ok(card.front.length <= LIMITS.front && card.answer.length <= LIMITS.answer && card.explanation.length <= LIMITS.explanation, card.front));
    }
  }
});

test('decks have the same saved shape as a level deck; ids, names, topics and notes', () => {
  const level = createLevelDeck('A2', 'tr', '8', 'x', '2026-11-05T10:00:00.000Z');
  const sci = createGrade8SubjectDeck('Science', 'tr', grade8SubjectDeckName('Science', 'tr'), '2026-11-05T10:00:00.000Z');
  const eng = createGrade8EnglishDeck(1, 'tr', grade8EnglishDeckName(1, 'tr'), '2026-11-05T10:00:00.000Z');
  for (const d of [sci, eng]) {
    assert.deepEqual(Object.keys(d.deck).sort(), Object.keys(level.deck).sort());
    assert.deepEqual(Object.keys(d.cards[0]).sort(), Object.keys(level.cards[0]).sort());
  }
  assert.deepEqual(
    [sci.deck.id, sci.deck.name, sci.deck.topic, sci.deck.grade, sci.deck.subject, sci.deck.starter],
    ['science-grade-8', '8. sınıf Fen Bilimleri – anahtar kavramlar', 'MEB · Anahtar kavramlar', '8', 'Science', false],
  );
  assert.equal(sci.cards[0].id, 'science-grade-8-01');
  assert.equal(sci.cards[0].explanation, 'MEB Fen Bilimleri öğretim programı · 8. sınıf · 1. ünite: Mevsimler ve İklim (programın kavram listesinden).');
  assert.deepEqual(
    [eng.deck.id, eng.deck.name, eng.deck.topic, eng.deck.grade, eng.deck.subject],
    ['english-grade-8-u1', '8. sınıf İngilizce – Arkadaşlık', 'MEB · Arkadaşlık', '8', 'English'],
  );
  assert.equal(eng.cards[0].front, 'back up — “My friends always back me up when I am in trouble.”');
  assert.equal(eng.cards[0].answer, 'desteklemek, arka çıkmak');
  assert.equal(eng.cards[0].explanation, 'MEB İngilizce öğretim programı (2018) · 8. sınıf · Ünite 1: Friendship (ünitenin kelime listesinden).');
  const filler = GRADE8_ENGLISH_UNITS[0].words.find((w) => w[0] === 'accept')!;
  assert.equal(grade8EnglishNote(1, filler, 'tr'), 'MEB İngilizce öğretim programı (2018) · 8. sınıf · Ünite 1: Friendship (ünitenin dil örneklerinden).');
  assert.equal(grade8EnglishNote(1, filler, 'en'), 'MEB English curriculum (2018) · Grade 8 · Unit 1: Friendship (from the unit’s language examples).');
  const tc = GRADE8_SUBJECT_DECKS.Turkish.concepts[0];
  assert.equal(grade8ConceptNote('Turkish', tc, 'tr'), 'MEB Türkçe öğretim programı · 8. sınıf · 3. öğrenme alanı: Okuma (kazanımlardan).');
  assert.equal(grade8ConceptNote('Turkish', tc, 'en'), 'MEB Turkish curriculum · Grade 8 · Learning area 3: Okuma (from the learning outcomes).');
  assert.equal(grade8SubjectDeckName('Revolution History', 'en'), 'Revolution History 8 – key concepts');
  assert.equal(grade8SubjectDeckName('Religion', 'tr'), '8. sınıf Din Kültürü – anahtar kavramlar');
  assert.equal(grade8SubjectDeckId('Revolution History'), 'revolution-history-grade-8');
  assert.equal(grade8EnglishLabel(10, 'tr'), 'Ünite 10 · Doğa Olayları');
  assert.equal(grade8EnglishLabel(10, 'en'), 'Unit 10 · Natural Forces');
  const ids = new Set<string>();
  for (const s of GRADE8_SUBJECTS) {
    ids.add(grade8SubjectDeckId(s));
    for (const lang of ['tr', 'en'] as const) assert.ok(grade8SubjectDeckName(s, lang).length <= LIMITS.deckName, grade8SubjectDeckName(s, lang));
  }
  for (const u of GRADE8_ENGLISH_UNITS) {
    ids.add(grade8EnglishDeckId(u.unit));
    for (const lang of ['tr', 'en'] as const) assert.ok(grade8EnglishDeckName(u.unit, lang).length <= LIMITS.deckName);
  }
  assert.equal(ids.size, 15);
  assert.ok([...ids].every((id) => id.includes('-grade-8')), 'no id can clash with a grade 9–12 deck');
});

test('never says "MEB onaylı"', () => {
  assert.ok(!/onaylı|approved/i.test(JSON.stringify([GRADE8_ENGLISH_UNITS, GRADE8_SUBJECT_DECKS])));
});
