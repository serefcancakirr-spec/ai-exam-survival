// Stage 35B: offline English–Turkish dictionary page (/dictionary). Search both ways in the app's own word lists;
// "Desteme ekle" adds a word to one ordinary Smart Flashcards deck "Sözlüğümden kelimeler" (same saved key and shape).
// The page reads the saved cards and writes them only when a word is added; unreadable cards are never overwritten.
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'wouter';
import { ArrowLeft, ArrowRight, BookOpen, Check, Plus, Search, X } from 'lucide-react';
import { useI18n } from '@/i18n/i18n';
import { FooterAboutLink } from './about-shared';
import {
  DICTIONARY,
  DICTIONARY_DECK_ID,
  MAX_RESULTS,
  addWordToDeck,
  dictionaryCardId,
  dictionaryDeckName,
  readSavedCards,
  savedDictionaryCardIds,
  searchDictionary,
  sourceLabel,
  type DictEntry,
  type SavedCardsState,
} from './dictionary-model';
import { FLASHCARD_GRADES, FLASHCARDS_STORAGE_KEY, createInitialFlashcardsData, type FlashcardGrade } from './flashcards-model';

const TRY_WORDS = ['impact', 'cope with', 'environment', 'başarmak', 'give up'];
const slugOf = (entry: DictEntry) => dictionaryCardId(entry).slice(DICTIONARY_DECK_ID.length + 1);

function readCards(): SavedCardsState {
  if (typeof window === 'undefined') return { status: 'blocked' };
  try {
    return readSavedCards(window.localStorage, FLASHCARDS_STORAGE_KEY);
  } catch {
    return { status: 'blocked' };
  }
}

export default function DictionaryPage() {
  const { t, lang } = useI18n();
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState<SavedCardsState>(() => readCards());
  const [grade, setGrade] = useState<FlashcardGrade>('9');
  const [notice, setNotice] = useState<string | null>(null);

  // Cards may change in another tab (or in Smart Flashcards): read again when the page is shown again.
  useEffect(() => {
    const again = () => setSaved(readCards());
    window.addEventListener('focus', again);
    window.addEventListener('storage', again);
    return () => {
      window.removeEventListener('focus', again);
      window.removeEventListener('storage', again);
    };
  }, []);

  const results = useMemo(() => searchDictionary(query, MAX_RESULTS + 1), [query]);
  const shown = results.slice(0, MAX_RESULTS);
  const data = saved.status === 'ok' ? saved.data : null;
  const inDeck = savedDictionaryCardIds(data);
  const deck = data?.decks.find((d) => d.id === DICTIONARY_DECK_ID) ?? null;
  const deckName = deck?.name ?? dictionaryDeckName(lang);
  const canAdd = saved.status === 'ok';

  function add(entry: DictEntry) {
    const current = readCards(); // the latest saved cards, so nothing written elsewhere is lost
    setSaved(current);
    if (current.status !== 'ok') return;
    const result = addWordToDeck(current.data ?? createInitialFlashcardsData(), entry, lang, grade);
    if (!result) return;
    try {
      window.localStorage.setItem(FLASHCARDS_STORAGE_KEY, JSON.stringify(result.data));
    } catch {
      setSaved({ status: 'blocked' });
      return;
    }
    setSaved({ status: 'ok', data: result.data });
    const name = result.data.decks.find((d) => d.id === DICTIONARY_DECK_ID)!.name;
    setNotice(t('dict.addedNotice', { word: entry.word, deck: name }));
  }

  return (
    <div className="min-h-screen bg-[#f4f9f8] text-[#1d4547]" data-testid="dictionary-page">
      <main className="mx-auto max-w-[1240px] px-5 pb-16 pt-7 sm:px-8 sm:pb-24 sm:pt-10">
        <Link
          href="/"
          className="inline-flex min-h-10 items-center gap-2 rounded-[10px] border border-[#dee8e5] bg-[#ffffff] px-4 text-[12px] font-bold text-[#20605c] transition-colors hover:border-[#a6e1de] hover:text-[#26726d]"
          data-testid="link-back-home"
        >
          <ArrowLeft size={15} /> {t('common.returnHome')}
        </Link>

        <section className="relative mt-6 overflow-hidden rounded-[16px] border border-[#dee8e5] border-l-[6px] border-l-[#2a7f7a] bg-[#f4f9f8] px-6 py-8 text-[#1a3e3f] sm:px-9 sm:py-10">
          <div className="relative flex max-w-[760px] items-start gap-4 sm:gap-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[12px] bg-[#d6f3f0] text-[#26716c] sm:h-14 sm:w-14">
              <BookOpen size={22} />
            </span>
            <div>
              <p className="text-[13px] font-semibold text-[#9b5227]">{t('dict.eyebrow')}</p>
              <h1 className="font-display mt-2 text-[32px] font-extrabold leading-tight tracking-[-.015em] sm:text-[44px]">{t('dict.title')}</h1>
              <p className="mt-3 max-w-[620px] text-[13px] leading-[1.75] text-[#4d5b61] sm:text-[15px]">
                {t('dict.heroText', { count: DICTIONARY.length.toLocaleString(lang === 'tr' ? 'tr-TR' : 'en-US') })}
              </p>
            </div>
          </div>
        </section>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_340px] lg:items-start">
          <section className="min-w-0 rounded-[16px] border border-[#dee8e5] bg-[#ffffff] p-5 shadow-[0_1px_2px_rgba(15,61,58,.05),0_6px_20px_rgba(15,61,58,.06)] sm:p-6" data-testid="dict-search">
            <label htmlFor="dictionary-search" className="text-[13px] font-bold text-[#1f4b4c]">{t('dict.searchLabel')}</label>
            <div className="relative mt-2">
              <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#586871]" aria-hidden="true" />
              <input
                id="dictionary-search"
                type="text"
                inputMode="search"
                enterKeyHint="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setNotice(null);
                }}
                placeholder={t('dict.searchPlaceholder')}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                maxLength={60}
                className="min-h-12 w-full rounded-[12px] border border-[#cfe0dc] bg-[#ffffff] pl-10 pr-11 text-[15px] text-[#1f4b4c] placeholder:text-[#586871] focus:border-[#2a7f7a] focus:outline-none focus:ring-2 focus:ring-[#2a7f7a]/20"
                data-testid="input-dictionary-search"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={t('dict.clear')}
                  className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-[10px] text-[#586871] hover:bg-[#f2f9f7]"
                  data-testid="button-dict-clear"
                >
                  <X size={17} />
                </button>
              )}
            </div>

            {notice && (
              <p className="mt-3 rounded-[12px] bg-[#e4f5ec] px-4 py-3 text-[13px] font-semibold text-[#2b724e]" role="status" data-testid="dict-notice">{notice}</p>
            )}

            {!query.trim() ? (
              <div className="mt-4" data-testid="dict-hint">
                <p className="text-[13px] text-[#4d5b61]">{t('dict.hint')}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {TRY_WORDS.map((word, i) => (
                    <button
                      key={word}
                      type="button"
                      onClick={() => setQuery(word)}
                      className="min-h-10 rounded-full border border-[#dee8e5] bg-[#f2f9f7] px-4 text-[13px] font-semibold text-[#20605c] hover:border-[#a6e1de]"
                      data-testid={`button-dict-try-${i}`}
                    >
                      {word}
                    </button>
                  ))}
                </div>
              </div>
            ) : shown.length === 0 ? (
              <p className="mt-4 rounded-[12px] bg-[#f2f9f7] px-4 py-3 text-[13px] text-[#4d5b61]" data-testid="dict-none">{t('dict.none', { query: query.trim() })}</p>
            ) : (
              <>
                <p className="mt-4 text-[12px] font-semibold text-[#586871]" aria-live="polite" data-testid="dict-count">
                  {results.length > MAX_RESULTS ? t('dict.resultsMore', { count: MAX_RESULTS }) : t('dict.resultsCount', { count: shown.length })}
                </p>
                <ul className="mt-3 space-y-3" data-testid="dict-results">
                  {shown.map(({ entry, via }) => {
                    const slug = slugOf(entry);
                    const added = inDeck.has(dictionaryCardId(entry));
                    return (
                      <li key={entry.key} className="rounded-[12px] border border-[#dee8e5] bg-[#fbfdfc] p-4" data-testid={`dict-entry-${slug}`}>
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h2 className="font-display text-[19px] font-extrabold text-[#1f4b4c]" lang="en">{entry.word}</h2>
                            {via === 'tr' && <p className="text-[12px] font-semibold text-[#586871]">{t('dict.viaTr')}</p>}
                          </div>
                          {canAdd && (
                            <button
                              type="button"
                              onClick={() => add(entry)}
                              disabled={added}
                              className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-[10px] px-3.5 text-[12px] font-bold ${added ? 'border border-[#dee8e5] bg-[#e4f5ec] text-[#2b724e]' : 'bg-[#2b807a] text-white hover:bg-[#297a75]'}`}
                              data-testid={`button-dict-add-${slug}`}
                            >
                              {added ? <Check size={15} /> : <Plus size={15} />} {added ? t('dict.added') : t('dict.add')}
                            </button>
                          )}
                        </div>
                        <ol className="mt-2 space-y-2">
                          {entry.senses.map((sense, i) => (
                            <li key={i} className="text-[14px] leading-[1.6]">
                              <span className="font-bold text-[#204e4f]">{entry.senses.length > 1 ? `${i + 1}. ` : ''}{sense.tr}</span>
                              <span className="mt-0.5 block text-[13px] italic text-[#4d5b61]" lang="en">“{sense.example}”</span>
                            </li>
                          ))}
                        </ol>
                        <p className="mt-2 text-[12px] leading-relaxed text-[#586871]" data-testid={`dict-sources-${slug}`}>
                          {t('dict.sources')} {entry.sources.map((s) => sourceLabel(s, lang)).join(' · ')}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
          </section>

          <aside className="min-w-0 space-y-5">
            <section className="rounded-[16px] border border-[#dee8e5] bg-[#ffffff] p-5 shadow-[0_1px_2px_rgba(15,61,58,.05),0_6px_20px_rgba(15,61,58,.06)]" data-testid="dict-deck">
              <h2 className="font-display text-[18px] font-extrabold text-[#1f4b4c]">{t('dict.deckTitle')}</h2>
              {saved.status === 'unreadable' && <p className="mt-2 rounded-[12px] bg-[#fdf1e5] px-3 py-2.5 text-[12px] leading-relaxed text-[#8a4a22]" data-testid="dict-cannot-read">{t('dict.cannotRead')}</p>}
              {saved.status === 'blocked' && <p className="mt-2 rounded-[12px] bg-[#fdf1e5] px-3 py-2.5 text-[12px] leading-relaxed text-[#8a4a22]" data-testid="dict-blocked">{t('dict.blocked')}</p>}
              {canAdd && deck && (
                <p className="mt-2 text-[13px] leading-relaxed text-[#4d5b61]" data-testid="dict-deck-text">{t('dict.deckText', { deck: deck.name, count: inDeck.size })}</p>
              )}
              {canAdd && !deck && (
                <div className="mt-2">
                  <label htmlFor="dict-grade" className="text-[13px] leading-relaxed text-[#4d5b61]">{t('dict.deckNew', { deck: deckName })}</label>
                  <select
                    id="dict-grade"
                    value={grade}
                    onChange={(event) => setGrade(event.target.value as FlashcardGrade)}
                    className="mt-2 min-h-11 w-full rounded-[10px] border border-[#cfe0dc] bg-[#ffffff] px-3 text-[14px] text-[#1f4b4c]"
                    data-testid="select-dict-grade"
                  >
                    {FLASHCARD_GRADES.map((g) => (
                      <option key={g} value={g}>{t('common.grade', { grade: g })}</option>
                    ))}
                  </select>
                </div>
              )}
              <Link
                href="/smart-flashcards"
                className="mt-4 inline-flex min-h-10 items-center gap-2 text-[13px] font-extrabold text-[#26726d] hover:text-[#20605c]"
                data-testid="link-dict-cards"
              >
                {t('dict.openCards')} <ArrowRight size={15} />
              </Link>
            </section>
            <p className="px-1 text-[12px] leading-relaxed text-[#586871]" data-testid="dict-note">{t('dict.note')}</p>
          </aside>
        </div>
      </main>
      <footer className="border-t border-[#dbece9] bg-[#eff7f5]">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-3 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="text-[12px] text-[#596a72]">{t('dict.footer')}<FooterAboutLink /></p>
          <Link href="/" className="inline-flex min-h-9 items-center gap-2 text-[12px] font-bold text-[#26726d] hover:text-[#20605c]" data-testid="link-footer-home">
            <ArrowLeft size={13} /> {t('common.returnHome')}
          </Link>
        </div>
      </footer>
    </div>
  );
}
