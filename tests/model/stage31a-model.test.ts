// Stage 31A: grade 8 unit decks (41 decks × 40 cards) for Türkçe, Matematik, Fen Bilimleri, İnkılap Tarihi and Din Kültürü.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  GRADE8_UNIT_DECKS,
  GRADE8_UNIT_SUBJECTS,
  createGrade8UnitDeck,
  grade8SubjectSlug,
  grade8UnitDeckId,
  grade8UnitDeckName,
  grade8UnitLabel,
  grade8UnitNote,
} from '../../artifacts/ai-exam-survival/src/pages/flashcards-grade8-units';
import {
  GRADE8_ENGLISH_UNITS,
  GRADE8_SUBJECTS,
  grade8EnglishDeckId,
  GRADE8_SUBJECT_DECKS,
  grade8SubjectDeckId,
  type Grade8Subject,
} from '../../artifacts/ai-exam-survival/src/pages/flashcards-grade8';
import { FLASHCARD_SUBJECTS, LIMITS } from '../../artifacts/ai-exam-survival/src/pages/flashcards-model';
import official from '../data/meb8-2018-lists.json';

const lower = (s: string) => s.toLocaleLowerCase('tr-TR').replace(/[’']/g, "'");
const bare = (s: string) => lower(s).replace(/\s*\([^)]*\)/g, '').trim();
const words = (s: string) => lower(s).replace(/[^\p{L}\p{N}']+/gu, ' ').trim();
/** Same matcher as stage27c-model: each word of the phrase may end differently. */
function occurs(phrase: string, text: string) {
  const stems = words(bare(phrase) || phrase).split(' ').map((w) => (w.length > 5 ? w.slice(0, -2) : w.length > 4 ? w.slice(0, -1) : w));
  const escaped = stems.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return new RegExp(`(^| )${escaped.join("[\\p{L}']* ")}`, 'u').test(words(text));
}

const DATA: Record<Grade8Subject, { units: Record<string, string>; content: string; concepts?: unknown }> = {
  Turkish: official.turkish,
  Mathematics: official.mathematics,
  Science: official.science,
  'Revolution History': official.revolutionHistory,
  Religion: official.religion,
};
const programText = (s: Grade8Subject) => `${DATA[s].content} ${JSON.stringify(DATA[s].concepts ?? '')}`;

test('41 decks of 40 different cards: Türkçe 10, Matematik 12, Fen 7, İnkılap 7, Din 5 (1,640 cards)', () => {
  assert.deepEqual(GRADE8_UNIT_SUBJECTS, GRADE8_SUBJECTS);
  const counts = GRADE8_UNIT_SUBJECTS.map((s) => GRADE8_UNIT_DECKS[s].length);
  assert.deepEqual(counts, [10, 12, 7, 7, 5]);
  let total = 0;
  for (const s of GRADE8_UNIT_SUBJECTS) {
    GRADE8_UNIT_DECKS[s].forEach((unit, index) => {
      assert.equal(unit.n, index + 1, `${s} numbering`);
      assert.equal(unit.cards.length, 40, `${s} ${unit.n}`);
      assert.equal(new Set(unit.cards.map((c) => lower(c[0]).trim())).size, 40, `${s} ${unit.n} has two cards with the same front`);
      for (const [front, back] of unit.cards) {
        assert.ok(front.trim() && back.trim(), `${s} ${unit.n} empty card`);
        assert.ok(front.length <= LIMITS.front && back.length <= LIMITS.answer, front);
      }
      total += unit.cards.length;
    });
  }
  assert.equal(total, 1640);
});

test('Fen, İnkılap and Din follow the program units in order, with the official unit titles', () => {
  for (const s of ['Science', 'Revolution History', 'Religion'] as Grade8Subject[]) {
    const titles = Object.values(DATA[s].units).map((t) => t.replace(/[’']/g, '’'));
    assert.deepEqual(GRADE8_UNIT_DECKS[s].map((u) => u.tr.replace(/[’']/g, '’')), titles, s);
  }
});

test('every card marked as from the program has a front found in the program text', () => {
  let marked = 0;
  for (const s of GRADE8_UNIT_SUBJECTS) {
    const text = programText(s);
    for (const unit of GRADE8_UNIT_DECKS[s]) {
      for (const [front, , fromProgram] of unit.cards) {
        if (!fromProgram) continue;
        marked += 1;
        assert.ok(occurs(front, text), `${s} ${unit.n}: "${front}" is not in the program text`);
      }
    }
  }
  assert.ok(marked >= 300, `only ${marked} cards marked`);
});

test('every concept of the Stage 27C one-deck-per-subject decks is a card in the same subject\'s unit decks', () => {
  for (const s of GRADE8_UNIT_SUBJECTS) {
    const fronts = new Set(GRADE8_UNIT_DECKS[s].flatMap((u) => u.cards.map((c) => lower(c[0]).trim())));
    for (const [concept] of GRADE8_SUBJECT_DECKS[s].concepts) assert.ok(fronts.has(lower(concept).trim()), `${s}: ${concept}`);
  }
});

test('the Stage 27C concepts from the program concept lists keep their unit and stay marked as from the program', () => {
  for (const s of ['Science', 'Religion', 'Mathematics'] as Grade8Subject[]) {
    for (const [concept, , unit, fromContent] of GRADE8_SUBJECT_DECKS[s].concepts) {
      if (fromContent || s === 'Mathematics') continue;
      const card = GRADE8_UNIT_DECKS[s][unit - 1].cards.find((c) => lower(c[0]) === lower(concept));
      assert.ok(card && card[2], `${s} ${unit}: ${concept}`);
    }
  }
});

test('ids, labels, deck names and notes in both languages; ids never clash with the Stage 27C decks', () => {
  assert.equal(grade8UnitDeckId('Science', 3), 'science-grade-8-u3');
  assert.equal(grade8UnitDeckId('Revolution History', 2), 'revolution-history-grade-8-u2');
  assert.equal(grade8SubjectSlug('Revolution History'), 'revolution-history');
  assert.equal(grade8UnitLabel('Science', 3, 'tr'), 'Ünite 3 · Basınç');
  assert.equal(grade8UnitLabel('Science', 3, 'en'), 'Unit 3 · Pressure');
  assert.equal(grade8UnitLabel('Mathematics', 1, 'tr'), 'Konu 1 · Çarpanlar ve Katlar');
  assert.equal(grade8UnitLabel('Turkish', 3, 'en'), 'Topic 3 · Paragraph and Texts');
  assert.equal(grade8UnitDeckName('Science', 3, 'tr'), '8. sınıf Fen Bilimleri – Basınç');
  assert.equal(grade8UnitDeckName('Science', 3, 'en'), 'Science 8 – Pressure');
  assert.equal(grade8UnitDeckName('Revolution History', 2, 'tr'), '8. sınıf İnkılap Tarihi – Millî Uyanış');
  assert.equal(grade8UnitDeckName('Revolution History', 3, 'en'), 'Revolution History 8 – Independence or Death!');
  assert.equal(grade8UnitNote('Science', 3, true, 'tr'), 'MEB Fen Bilimleri öğretim programı (2018) · 8. sınıf · 3. ünite: Basınç (programdan).');
  assert.equal(grade8UnitNote('Science', 3, false, 'tr'), 'MEB Fen Bilimleri öğretim programı (2018) · 8. sınıf · 3. ünite: Basınç (ünitenin konusundan).');
  assert.equal(grade8UnitNote('Mathematics', 2, false, 'tr'), 'MEB Matematik öğretim programı (2018) · 8. sınıf · 2. konu: Üslü İfadeler (konunun içeriğinden).');
  assert.equal(grade8UnitNote('Turkish', 4, true, 'tr'), 'MEB Türkçe öğretim programı (2019) · 8. sınıf · LGS konusu 4: Söz Sanatları (programdan).');
  assert.equal(grade8UnitNote('Science', 3, false, 'en'), 'MEB Science curriculum (2018) · Grade 8 · Unit 3: Pressure (written for the unit).');
  const old = new Set([...GRADE8_SUBJECTS.map(grade8SubjectDeckId), ...GRADE8_ENGLISH_UNITS.map((u) => grade8EnglishDeckId(u.unit))]);
  const ids = new Set<string>();
  for (const s of GRADE8_UNIT_SUBJECTS) {
    assert.ok((FLASHCARD_SUBJECTS as readonly string[]).includes(s), s);
    for (const unit of GRADE8_UNIT_DECKS[s]) {
      const id = grade8UnitDeckId(s, unit.n);
      assert.ok(!old.has(id) && !ids.has(id), id);
      ids.add(id);
      for (const lang of ['tr', 'en'] as const) {
        const name = grade8UnitDeckName(s, unit.n, lang);
        assert.ok(name.length <= LIMITS.deckName, `${name} (${name.length})`);
        assert.ok(`MEB · ${lang === 'tr' ? unit.tr : unit.en}`.length <= LIMITS.topic, unit.tr);
        assert.ok(grade8UnitNote(s, unit.n, false, lang).length <= LIMITS.explanation);
      }
    }
  }
  assert.equal(ids.size, 41);
});

test('a created deck has the saved shape of every deck: grade 8, the subject as saved, 40 cards with notes', () => {
  const { deck, cards } = createGrade8UnitDeck('Science', 3, 'tr', '8. sınıf Fen Bilimleri – Basınç', '2026-11-05T10:00:00.000Z');
  assert.deepEqual(deck, {
    id: 'science-grade-8-u3',
    name: '8. sınıf Fen Bilimleri – Basınç',
    grade: '8',
    subject: 'Science',
    topic: 'MEB · Basınç',
    starter: false,
    createdAt: '2026-11-05T10:00:00.000Z',
  });
  assert.equal(cards.length, 40);
  assert.deepEqual(Object.keys(cards[0]).sort(), ['answer', 'deckId', 'explanation', 'front', 'id']);
  assert.equal(cards[0].id, 'science-grade-8-u3-01');
  assert.equal(cards[39].id, 'science-grade-8-u3-40');
  assert.ok(cards.every((c) => c.deckId === deck.id && c.explanation.startsWith('MEB Fen Bilimleri öğretim programı (2018) · 8. sınıf · 3. ünite: Basınç (')));
  assert.ok(cards.some((c) => c.explanation.endsWith('(programdan).')) && cards.some((c) => c.explanation.endsWith('(ünitenin konusundan).')));
  const en = createGrade8UnitDeck('Religion', 1, 'en', 'Religious Culture 8 – Belief in Destiny');
  assert.equal(en.deck.topic, 'MEB · Belief in Destiny');
  assert.equal(en.deck.subject, 'Religion');
});
