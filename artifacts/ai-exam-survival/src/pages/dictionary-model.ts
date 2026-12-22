// Stage 35B: offline English–Turkish dictionary (teacher chose 1A = own page, 2A = both ways, 3A = "Desteme ekle").
// Built only from the app's own English word lists (level decks A1–C1, grade 8 unit decks, grade 9–12 theme decks,
// YDT word decks): no new words, no network, no live AI. Pure and tested; the page is dictionary-page.tsx.
import { LEVEL_WORDS } from './flashcards-english-levels';
import { ENGLISH_LEVELS, type EnglishLevel } from './quiz-bank-english';
import { YDT_DECK_KEYS, YDT_WORDS, ydtDeckName, type YdtDeckKey } from './flashcards-ydt-words';
import { ENGLISH_GRADE_THEMES, GRADE_DECK_GRADES, type GradeDeckGrade } from './flashcards-grade-english';
import { GRADE8_ENGLISH_UNITS } from './flashcards-grade8';
import { LIMITS, isSavedFlashcardsData, type Flashcard, type FlashcardDeck, type FlashcardGrade, type FlashcardsData } from './flashcards-model';
import { findDuplicateDeck } from './flashcards-guide';

type Lang = 'tr' | 'en';

/** Where a word comes from (one of the app's word decks). */
export type DictSource =
  | { kind: 'grade8'; unit: number }
  | { kind: 'grade'; grade: GradeDeckGrade; theme: number }
  | { kind: 'level'; level: EnglishLevel }
  | { kind: 'ydt'; deck: YdtDeckKey };

export type DictSense = { tr: string; example: string };
export type DictEntry = { key: string; word: string; senses: DictSense[]; sources: DictSource[] };

/** Lower case with Turkish letters folded (İ/ı, ç, ğ, ö, ş, ü) and extra spaces removed, so "BAŞARMAK" = "basarmak". */
export function fold(text: string) {
  return text
    .toLocaleLowerCase('tr')
    .replace(/i̇/g, 'i')
    .replace(/[ıİ]/g, 'i')
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(/ö/g, 'o')
    .replace(/ş/g, 's')
    .replace(/ü/g, 'u')
    .replace(/[âà]/g, 'a')
    .replace(/[éè]/g, 'e')
    .replace(/[’']/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

/** The parts of a Turkish meaning ("başarmak, elde etmek" → başarmak, elde etmek), folded; brackets are left out. */
const senseParts = (tr: string) => fold(tr).replace(/\([^)]*\)/g, '').split(/\s*[,;]\s*/).map((p) => p.trim()).filter(Boolean);
/** One meaning covers another when all the other's parts are in it ("sonuç, netice" covers "sonuç"). */
const covers = (a: string[], b: string[]) => b.length > 0 && b.every((p) => a.includes(p));

type Raw = { word: string; tr: string; example: string; source: DictSource };

function rawWords(): Raw[] {
  const out: Raw[] = [];
  for (const unit of GRADE8_ENGLISH_UNITS) for (const [word, tr, example] of unit.words) out.push({ word, tr, example, source: { kind: 'grade8', unit: unit.unit } });
  for (const grade of GRADE_DECK_GRADES) {
    for (const theme of ENGLISH_GRADE_THEMES[grade]) for (const [word, tr, example] of theme.words) out.push({ word, tr, example, source: { kind: 'grade', grade, theme: theme.theme } });
  }
  for (const level of ENGLISH_LEVELS) for (const [word, tr, example] of LEVEL_WORDS[level]) out.push({ word, tr, example, source: { kind: 'level', level } });
  for (const deck of YDT_DECK_KEYS) for (const [word, tr, example] of YDT_WORDS[deck]) out.push({ word, tr, example, source: { kind: 'ydt', deck } });
  return out;
}

const sourceId = (s: DictSource) =>
  s.kind === 'grade8' ? `g8-${s.unit}` : s.kind === 'grade' ? `g${s.grade}-${s.theme}` : s.kind === 'level' ? `lv-${s.level}` : `ydt-${s.deck}`;

function buildEntries(): DictEntry[] {
  const byKey = new Map<string, DictEntry & { parts: string[][] }>();
  for (const raw of rawWords()) {
    const key = fold(raw.word);
    let entry = byKey.get(key);
    if (!entry) {
      entry = { key, word: raw.word.trim(), senses: [], sources: [], parts: [] };
      byKey.set(key, entry);
    }
    // Same meaning again (any order, or fewer parts) = one sense; a meaning with more parts replaces a shorter one.
    const parts = senseParts(raw.tr);
    const same = entry.parts.findIndex((p) => covers(p, parts) || covers(parts, p));
    if (same < 0) {
      entry.parts.push(parts);
      entry.senses.push({ tr: raw.tr.trim(), example: raw.example.trim() });
    } else if (parts.length > entry.parts[same].length) {
      entry.parts[same] = parts;
      entry.senses[same] = { tr: raw.tr.trim(), example: entry.senses[same].example };
    }
    if (!entry.sources.some((s) => sourceId(s) === sourceId(raw.source))) entry.sources.push(raw.source);
  }
  return [...byKey.values()]
    .map(({ parts: _unused, ...entry }) => entry)
    .sort((a, b) => a.key.localeCompare(b.key, 'en'));
}

/** Every word of the dictionary, in alphabetical order (one entry per English word or phrase). */
export const DICTIONARY: DictEntry[] = buildEntries();
const ENTRY_BY_KEY = new Map(DICTIONARY.map((entry) => [entry.key, entry]));
export const entryByKey = (key: string) => ENTRY_BY_KEY.get(key) ?? null;

/** Number of word lines in the app's decks the dictionary is made from (before joining the same words). */
export const DICTIONARY_SOURCE_LINES = rawWords().length;

export type DictResult = { entry: DictEntry; via: 'en' | 'tr' };
export const MAX_RESULTS = 30;

const startsAWord = (text: string, q: string) => text.startsWith(q) || text.includes(` ${q}`) || text.includes(`(${q}`) || text.includes(`/${q}`);

/**
 * Search both ways: English words first (exact, then beginning, then a later word starts with it, e.g. "up" → "give up"),
 * then words whose Turkish meaning has a word starting with the text ("başar" → achieve …). At most MAX_RESULTS.
 */
export function searchDictionary(query: string, limit = MAX_RESULTS): DictResult[] {
  const q = fold(query);
  if (!q) return [];
  const rank = new Map<string, { entry: DictEntry; via: 'en' | 'tr'; score: number }>();
  for (const entry of DICTIONARY) {
    let score = -1;
    let via: 'en' | 'tr' = 'en';
    if (entry.key === q) score = 0;
    else if (entry.key.startsWith(q)) score = 1;
    else if (startsAWord(entry.key, q)) score = 2;
    else {
      const meanings = entry.senses.map((s) => fold(s.tr));
      if (meanings.some((m) => m.split(/\s*[,;]\s*/).includes(q))) score = 3;
      else if (q.length >= 2 && meanings.some((m) => startsAWord(m, q))) score = 4;
      via = 'tr';
    }
    if (score >= 0) rank.set(entry.key, { entry, via, score });
  }
  return [...rank.values()]
    .sort((a, b) => a.score - b.score || a.entry.key.length - b.entry.key.length || a.entry.key.localeCompare(b.entry.key, 'en'))
    .slice(0, limit)
    .map(({ entry, via }) => ({ entry, via }));
}

/** Name of a source deck in the language in use, e.g. "8. sınıf · Arkadaşlık", "10. sınıf · Okul Hayatı", "B2 kelimeleri", "YDT – İsimler". */
export function sourceLabel(source: DictSource, lang: Lang) {
  if (source.kind === 'grade8') {
    const unit = GRADE8_ENGLISH_UNITS.find((u) => u.unit === source.unit)!;
    return lang === 'tr' ? `8. sınıf · ${unit.tr}` : `Grade 8 · ${unit.en}`;
  }
  if (source.kind === 'grade') {
    const theme = ENGLISH_GRADE_THEMES[source.grade].find((t) => t.theme === source.theme)!;
    return lang === 'tr' ? `${source.grade}. sınıf · ${theme.tr}` : `Grade ${source.grade} · ${theme.en}`;
  }
  if (source.kind === 'level') return lang === 'tr' ? `${source.level} kelimeleri` : `${source.level} words`;
  return ydtDeckName(source.deck, lang);
}

// ---------- "Desteme ekle": one ordinary deck "Sözlüğümden kelimeler" in Smart Flashcards ----------

export const DICTIONARY_DECK_ID = 'dictionary-words';
/** Card id from the word: letters and digits, other characters as their code ("is … there?" ≠ "is there"). */
export const dictionaryCardId = (entry: DictEntry) =>
  `${DICTIONARY_DECK_ID}-${[...entry.key].map((ch) => (/[a-z0-9]/.test(ch) ? ch : ch === ' ' ? '-' : `_${ch.codePointAt(0)!.toString(36)}`)).join('')}`;
export const dictionaryDeckName = (lang: Lang) => (lang === 'tr' ? 'Sözlüğümden kelimeler' : 'Words from my dictionary');

const cut = (text: string, max: number) => (text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`);

/** The card of a word: front "word — “first example”", answer the Turkish meanings, explanation where it comes from. */
export function dictionaryCard(entry: DictEntry, lang: Lang): Flashcard {
  const front = cut(`${entry.word} — “${entry.senses[0].example}”`, LIMITS.front);
  const answer = cut(entry.senses.map((s) => s.tr).join('; '), LIMITS.answer);
  const where = entry.sources.map((s) => sourceLabel(s, lang)).join(', ');
  const explanation = cut(lang === 'tr' ? `Sözlükten eklendi. Geçtiği desteler: ${where}.` : `Added from the dictionary. In these decks: ${where}.`, LIMITS.explanation);
  return { id: dictionaryCardId(entry), deckId: DICTIONARY_DECK_ID, front, answer, explanation };
}

export type SavedCardsState =
  | { status: 'ok'; data: FlashcardsData | null } // null = nothing saved yet
  | { status: 'unreadable' }
  | { status: 'blocked' };

/** Read the saved Smart Flashcards data without changing it. */
export function readSavedCards(storage: Pick<Storage, 'getItem'>, key: string): SavedCardsState {
  let raw: string | null;
  try {
    raw = storage.getItem(key);
  } catch {
    return { status: 'blocked' };
  }
  if (raw === null) return { status: 'ok', data: null };
  try {
    const parsed: unknown = JSON.parse(raw);
    return isSavedFlashcardsData(parsed) ? { status: 'ok', data: parsed } : { status: 'unreadable' };
  } catch {
    return { status: 'unreadable' };
  }
}

/** Ids of the dictionary words already in the student's dictionary deck. */
export function savedDictionaryCardIds(data: FlashcardsData | null) {
  return new Set((data?.cards ?? []).filter((c) => c.deckId === DICTIONARY_DECK_ID).map((c) => c.id));
}

/**
 * The flashcards data with this word added to the dictionary deck (the deck is made on the first word).
 * `base` = the saved data, or the starter data Smart Flashcards would make when nothing is saved yet.
 * Returns null when the word is already there. Nothing else in the data changes; the selected deck stays.
 */
export function addWordToDeck(base: FlashcardsData, entry: DictEntry, lang: Lang, grade: FlashcardGrade, now = new Date().toISOString()) {
  const card = dictionaryCard(entry, lang);
  if (base.cards.some((c) => c.id === card.id)) return null;
  let decks = base.decks;
  let createdDeck: FlashcardDeck | null = null;
  if (!decks.some((d) => d.id === DICTIONARY_DECK_ID)) {
    let name = dictionaryDeckName(lang);
    if (findDuplicateDeck(name, decks, null)) name = `${name} 2`;
    createdDeck = { id: DICTIONARY_DECK_ID, name, grade, subject: 'English', topic: lang === 'tr' ? 'Sözlük' : 'Dictionary', starter: false, createdAt: now };
    decks = [...decks, createdDeck];
  }
  return { data: { ...base, decks, cards: [...base.cards, card] }, card, createdDeck };
}
