// Stage 35B: offline English–Turkish dictionary (teacher chose 1A = own page, 2A = both ways, 3A = "Desteme ekle"; samples approved).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  DICTIONARY,
  DICTIONARY_DECK_ID,
  DICTIONARY_SOURCE_LINES,
  addWordToDeck,
  dictionaryCard,
  dictionaryCardId,
  entryByKey,
  fold,
  readSavedCards,
  savedDictionaryCardIds,
  searchDictionary,
  sourceLabel,
} from '../../artifacts/ai-exam-survival/src/pages/dictionary-model';
import { LEVEL_WORDS } from '../../artifacts/ai-exam-survival/src/pages/flashcards-english-levels';
import { YDT_WORDS } from '../../artifacts/ai-exam-survival/src/pages/flashcards-ydt-words';
import { ENGLISH_GRADE_THEMES } from '../../artifacts/ai-exam-survival/src/pages/flashcards-grade-english';
import { GRADE8_ENGLISH_UNITS } from '../../artifacts/ai-exam-survival/src/pages/flashcards-grade8';
import { LIMITS, createInitialFlashcardsData, isSavedFlashcardsData } from '../../artifacts/ai-exam-survival/src/pages/flashcards-model';

const SRC = join(__dirname, '../../artifacts/ai-exam-survival/src');
const allLists = [
  ...Object.values(LEVEL_WORDS).flat(),
  ...Object.values(YDT_WORDS).flat(),
  ...Object.values(ENGLISH_GRADE_THEMES).flat().flatMap((t) => t.words),
  ...GRADE8_ENGLISH_UNITS.flatMap((u) => u.words),
];

test('made only from the app’s word decks: every word line is in, no word is new', () => {
  assert.equal(DICTIONARY_SOURCE_LINES, allLists.length);
  assert.equal(DICTIONARY_SOURCE_LINES, 1600);
  const words = new Set(allLists.map((w) => fold(w[0])));
  assert.equal(DICTIONARY.length, words.size);
  assert.equal(DICTIONARY.length, 1432);
  for (const entry of DICTIONARY) assert.ok(words.has(entry.key), entry.word);
  for (const [word, tr, example] of allLists) {
    const entry = entryByKey(fold(word))!;
    assert.ok(entry, word);
    const parts = (text: string) => fold(text).replace(/\([^)]*\)/g, '').split(/[,;]/).map((p) => p.trim()).filter(Boolean);
    assert.ok(entry.senses.some((s) => parts(tr).some((p) => parts(s.tr).includes(p))), `${word}: ${tr}`);
    assert.ok(allLists.some((w) => entry.senses.some((s) => s.example === w[2].trim())), `${word}: example`);
    void example;
  }
});

test('each word once (alphabetical), with its meanings, an example per meaning and the decks it is in', () => {
  const keys = DICTIONARY.map((e) => e.key);
  assert.equal(new Set(keys).size, keys.length);
  assert.deepEqual(keys, [...keys].sort((a, b) => a.localeCompare(b, 'en')));
  for (const e of DICTIONARY) {
    assert.ok(e.senses.length >= 1 && e.senses.length <= 3, e.word);
    assert.ok(e.sources.length >= 1, e.word);
    for (const s of e.senses) assert.ok(s.tr && s.example, e.word);
  }
  // Approved samples
  const impact = entryByKey('impact')!;
  assert.deepEqual(impact.senses.map((s) => s.tr).sort(), ['etki', 'etkilemek']);
  assert.deepEqual(impact.sources.map((s) => sourceLabel(s, 'tr')), ['11. sınıf · Sınıf Hayatı ve Öğrenme', 'B2 kelimeleri', 'YDT – İsimler']);
  const cope = entryByKey('cope with')!;
  assert.deepEqual(cope.senses.map((s) => s.tr), ['başa çıkmak']);
  assert.equal(cope.sources.length, 3);
  // The same meaning in another order or with fewer parts is one meaning.
  assert.equal(entryByKey('achieve')!.senses.length, 1);
  assert.equal(entryByKey('consequence')!.senses.length, 1);
});

test('search both ways: English first, then Turkish meanings; Turkish letters and capitals do not matter', () => {
  assert.equal(searchDictionary('impact')[0].entry.word, 'impact');
  assert.equal(searchDictionary('  IMPACT ')[0].entry.word, 'impact');
  assert.deepEqual(searchDictionary('başar').map((r) => r.entry.word).sort(), ['accomplish', 'achieve', 'achievement', 'succeed', 'successfully']);
  assert.deepEqual(searchDictionary('BASAR').map((r) => r.entry.word), searchDictionary('başar').map((r) => r.entry.word));
  assert.ok(searchDictionary('başar').every((r) => r.via === 'tr'));
  const imp = searchDictionary('imp');
  assert.ok(imp.length > 1 && imp.every((r) => r.entry.key.startsWith('imp') || r.via === 'tr' || r.entry.key.includes(' imp')));
  const up = searchDictionary('give up').map((r) => r.entry.word);
  assert.equal(up[0], 'give up');
  assert.ok(searchDictionary('up').some((r) => r.entry.word === 'give up'), 'a later word of a phrase');
  assert.equal(searchDictionary('çevre')[0].entry.word, 'environment');
  assert.equal(searchDictionary('cafe')[0].entry.word, 'café');
  assert.deepEqual(searchDictionary(''), []);
  assert.deepEqual(searchDictionary('zzzqx'), []);
  assert.equal(searchDictionary('e').length, 30);
  assert.equal(fold('İSTANBUL Işık ÇĞÖŞÜ'), 'istanbul isik cgosu');
});

test('cards: one id per word, the card fits the Smart Flashcards limits', () => {
  const ids = DICTIONARY.map(dictionaryCardId);
  assert.equal(new Set(ids).size, ids.length);
  for (const entry of DICTIONARY) {
    for (const lang of ['tr', 'en'] as const) {
      const card = dictionaryCard(entry, lang);
      assert.equal(card.deckId, DICTIONARY_DECK_ID);
      assert.ok(card.front.length <= LIMITS.front && card.answer.length <= LIMITS.answer && card.explanation.length <= LIMITS.explanation, entry.word);
      assert.ok(card.front.startsWith(`${entry.word} — “`));
    }
  }
  const card = dictionaryCard(entryByKey('impact')!, 'tr');
  assert.equal(card.id, 'dictionary-words-impact');
  assert.equal(card.answer, 'etkilemek; etki');
  assert.match(card.explanation, /^Sözlükten eklendi\. Geçtiği desteler: /);
});

test('"Desteme ekle": the first word makes the deck (chosen grade, English), the next ones join it; nothing else changes', () => {
  const base = createInitialFlashcardsData();
  const first = addWordToDeck(base, entryByKey('impact')!, 'tr', '10', '2026-11-05T10:00:00.000Z')!;
  assert.ok(first.createdDeck);
  assert.deepEqual(first.createdDeck, { id: 'dictionary-words', name: 'Sözlüğümden kelimeler', grade: '10', subject: 'English', topic: 'Sözlük', starter: false, createdAt: '2026-11-05T10:00:00.000Z' });
  assert.ok(isSavedFlashcardsData(first.data));
  assert.deepEqual(first.data.decks.slice(0, -1), base.decks);
  assert.deepEqual(first.data.cards.slice(0, -1), base.cards);
  assert.equal(first.data.selectedDeckId, base.selectedDeckId);
  assert.deepEqual(first.data.progress, base.progress);
  const second = addWordToDeck(first.data, entryByKey('cope with')!, 'en', '12')!;
  assert.equal(second.createdDeck, null);
  assert.equal(second.data.decks.length, first.data.decks.length);
  assert.equal(second.data.decks.find((d) => d.id === DICTIONARY_DECK_ID)!.grade, '10');
  assert.deepEqual([...savedDictionaryCardIds(second.data)], ['dictionary-words-impact', 'dictionary-words-cope-with']);
  assert.equal(addWordToDeck(second.data, entryByKey('impact')!, 'tr', '9'), null, 'a word is added once');
  // A deck with the same name made by the student: the new deck gets "2".
  const named = { ...base, decks: [...base.decks, { ...base.decks[0], id: 'mine', name: 'Sözlüğümden kelimeler', starter: false }] };
  assert.equal(addWordToDeck(named, entryByKey('impact')!, 'tr', '9')!.createdDeck!.name, 'Sözlüğümden kelimeler 2');
  assert.equal(addWordToDeck(base, entryByKey('impact')!, 'en', '9')!.createdDeck!.name, 'Words from my dictionary');
});

test('saved cards are read without change; unreadable or blocked storage is reported, never repaired', () => {
  const store = (value: string | null) => ({ getItem: () => value });
  assert.deepEqual(readSavedCards(store(null), 'k'), { status: 'ok', data: null });
  const data = createInitialFlashcardsData();
  assert.deepEqual(readSavedCards(store(JSON.stringify(data)), 'k'), { status: 'ok', data });
  assert.deepEqual(readSavedCards(store('{broken'), 'k'), { status: 'unreadable' });
  assert.deepEqual(readSavedCards(store(JSON.stringify({ version: 2 })), 'k'), { status: 'unreadable' });
  assert.deepEqual(readSavedCards({ getItem: () => { throw new Error('blocked'); } }, 'k'), { status: 'blocked' });
});

test('the page: route /dictionary, top bar and menu links, home link; no new storage key; never "MEB onaylı"', () => {
  const app = readFileSync(join(SRC, 'App.tsx'), 'utf8');
  assert.match(app, /<Route path="\/dictionary" component=\{DictionaryPage\} \/>/);
  assert.match(app, /data-testid="link-home-dictionary"/);
  const header = readFileSync(join(SRC, 'components/site-header.tsx'), 'utf8');
  assert.equal((header.match(/id: 'dictionary', label: 'nav.dictionary', href: '\/dictionary'/g) ?? []).length, 2);
  const page = readFileSync(join(SRC, 'pages/dictionary-page.tsx'), 'utf8') + readFileSync(join(SRC, 'pages/dictionary-model.ts'), 'utf8');
  assert.ok(!/ai-exam-survival:[a-z-]+:v\d/.test(page), 'uses only FLASHCARDS_STORAGE_KEY');
  assert.ok(!/fetch\(|XMLHttpRequest|onaylı/i.test(page));
});
