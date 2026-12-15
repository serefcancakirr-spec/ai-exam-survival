// Stage 31A (teacher chose 40 cards per deck and unit buttons instead of the one-deck-per-subject buttons):
// one grade 8 deck per unit for Türkçe, Matematik, Fen Bilimleri, İnkılap Tarihi and Din Kültürü.
// Fen, İnkılap and Din use the units of the 2018 MEB programs; Matematik uses the program's sub-learning areas
// (the LGS topics: Çarpanlar ve Katlar …); Türkçe has no units in its program, so it uses the LGS topics.
// A card marked as from the program has a front found in the program text (stage31a-model checks it); the other cards
// are written for the app from the unit's subject. The older one-deck-per-subject decks (Stage 27C) stay readable.

export type Grade8UnitCard = [front: string, back: string, fromProgram?: true];
/** `short`: a shorter title for the deck name when the unit title would make the name longer than 60 characters. */
export type Grade8UnitDeck = { n: number; tr: string; en: string; short?: { tr?: string; en?: string }; cards: Grade8UnitCard[] };

import type { Flashcard, FlashcardDeck, FlashcardGrade, FlashcardSubject } from './flashcards-model';
import { GRADE8_SUBJECT_DECKS, GRADE8_SUBJECTS, type Grade8Subject } from './flashcards-grade8';
import { TURKISH_UNITS } from './flashcards-grade8-units-turkish';
import { MATH_UNITS } from './flashcards-grade8-units-math';
import { SCIENCE_UNITS } from './flashcards-grade8-units-science';
import { HISTORY_UNITS } from './flashcards-grade8-units-history';
import { RELIGION_UNITS } from './flashcards-grade8-units-religion';

export const GRADE8_UNIT_SUBJECTS: Grade8Subject[] = GRADE8_SUBJECTS;

export const GRADE8_UNIT_DECKS: Record<Grade8Subject, Grade8UnitDeck[]> = {
  Turkish: TURKISH_UNITS,
  Mathematics: MATH_UNITS,
  Science: SCIENCE_UNITS,
  'Revolution History': HISTORY_UNITS,
  Religion: RELIGION_UNITS,
};

/** Program year of each grade 8 program (mufredat.meb.gov.tr). */
const PROGRAM_YEAR: Record<Grade8Subject, number> = {
  Turkish: 2019,
  Mathematics: 2018,
  Science: 2018,
  'Revolution History': 2018,
  Religion: 2018,
};

/** Türkçe and Matematik decks follow topics (Türkçe: LGS topics, Matematik: sub-learning areas); the others follow units. */
const usesTopics = (subject: Grade8Subject) => subject === 'Turkish' || subject === 'Mathematics';

/** Lower-case subject part of ids and test ids: turkish, mathematics, science, revolution-history, religion. */
export const grade8SubjectSlug = (subject: Grade8Subject) => subject.toLowerCase().replace(/ /g, '-');

export const grade8UnitDeckId = (subject: Grade8Subject, n: number) => `${grade8SubjectSlug(subject)}-grade-8-u${n}`;

export function grade8UnitOf(subject: Grade8Subject, n: number) {
  const found = GRADE8_UNIT_DECKS[subject].find((unit) => unit.n === n);
  if (!found) throw new Error(`No grade 8 ${subject} unit ${n}`);
  return found;
}

/** Button label, e.g. "Ünite 3 · Basınç" / "Unit 3 · Pressure", "Konu 1 · Çarpanlar ve Katlar" / "Topic 1 · Factors and Multiples". */
export function grade8UnitLabel(subject: Grade8Subject, n: number, lang: 'tr' | 'en') {
  const unit = grade8UnitOf(subject, n);
  if (lang === 'tr') return `${usesTopics(subject) ? 'Konu' : 'Ünite'} ${n} · ${unit.tr}`;
  return `${usesTopics(subject) ? 'Topic' : 'Unit'} ${n} · ${unit.en}`;
}

/** Deck name, e.g. "8. sınıf Fen Bilimleri – Basınç" / "Science 8 – Pressure". */
export function grade8UnitDeckName(subject: Grade8Subject, n: number, lang: 'tr' | 'en') {
  const unit = grade8UnitOf(subject, n);
  const { short } = GRADE8_SUBJECT_DECKS[subject];
  const title = unit.short?.[lang] ?? unit[lang];
  return lang === 'tr' ? `8. sınıf ${short.tr} – ${title}` : `${short.en} 8 – ${title}`;
}

/** Card explanation: program, grade, unit or topic, and whether the term is from the program text. */
export function grade8UnitNote(subject: Grade8Subject, n: number, fromProgram: boolean, lang: 'tr' | 'en') {
  const unit = grade8UnitOf(subject, n);
  const { program } = GRADE8_SUBJECT_DECKS[subject];
  const year = PROGRAM_YEAR[subject];
  const topics = usesTopics(subject);
  if (lang === 'tr') {
    const part = subject === 'Turkish' ? `LGS konusu ${n}` : topics ? `${n}. konu` : `${n}. ünite`;
    const source = fromProgram ? 'programdan' : topics ? 'konunun içeriğinden' : 'ünitenin konusundan';
    return `MEB ${program.tr} öğretim programı (${year}) · 8. sınıf · ${part}: ${unit.tr} (${source}).`;
  }
  const part = subject === 'Turkish' ? `LGS topic ${n}` : `${topics ? 'Topic' : 'Unit'} ${n}`;
  const source = fromProgram ? 'from the program' : `written for the ${topics ? 'topic' : 'unit'}`;
  return `MEB ${program.en} curriculum (${year}) · Grade 8 · ${part}: ${unit.en} (${source}).`;
}

export function createGrade8UnitDeck(
  subject: Grade8Subject,
  n: number,
  lang: 'tr' | 'en',
  name: string,
  now = new Date().toISOString(),
) {
  const id = grade8UnitDeckId(subject, n);
  const unit = grade8UnitOf(subject, n);
  const deck: FlashcardDeck = {
    id,
    name,
    grade: '8' as FlashcardGrade,
    subject: subject as FlashcardSubject,
    topic: `MEB · ${lang === 'tr' ? unit.tr : unit.en}`,
    starter: false,
    createdAt: now,
  };
  const cards: Flashcard[] = unit.cards.map((card, index) => ({
    id: `${id}-${String(index + 1).padStart(2, '0')}`,
    deckId: id,
    front: card[0],
    answer: card[1],
    explanation: grade8UnitNote(subject, n, Boolean(card[2]), lang),
  }));
  return { deck, cards };
}
