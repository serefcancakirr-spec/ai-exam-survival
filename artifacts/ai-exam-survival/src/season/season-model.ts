// Stage 37: New Year theme (teacher chose 1A = on by date, 2A = the ❄ choice is remembered, 3A = snow on the home page only).
// Pure logic, tested in tests/model/stage37-model.test.ts.
// Saved value: plain text 'off' or 'on' under SEASON_KEY, written only when the student taps the ❄ button.
// Like the language and light/dark choice it is a setting, not student data.

export const SEASON_KEY = 'ai-exam-survival:season:v1';
export const SEASON_CLASS = 'season-newyear';
export type SeasonChoice = 'on' | 'off';

type Reader = Pick<Storage, 'getItem'>;

export const isSeasonChoice = (v: unknown): v is SeasonChoice => v === 'on' || v === 'off';

/** "YYYY-MM-DD" → [month, day], or null. */
function monthDay(today: string): [number, number] | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(today);
  return m ? [Number(m[2]), Number(m[3])] : null;
}

/** The New Year season: 20 December – 3 January (every year). */
export function isNewYearSeason(today: string) {
  const md = monthDay(today);
  if (!md) return false;
  const [month, day] = md;
  return (month === 12 && day >= 20) || (month === 1 && day <= 3);
}

/** 31 December and 1 January: Menti says "Mutlu yıllar!". */
export function isNewYearDay(today: string) {
  const md = monthDay(today);
  return md !== null && ((md[0] === 12 && md[1] === 31) || (md[0] === 1 && md[1] === 1));
}

/** The year being welcomed: next year in December, this year in January. */
export function newYear(today: string) {
  const year = Number(today.slice(0, 4));
  return today.slice(5, 7) === '12' ? year + 1 : year;
}

/** Days until 1 January (only in December; 0 in January). */
export function daysToNewYear(today: string) {
  const md = monthDay(today);
  if (!md || md[0] !== 12) return 0;
  return 32 - md[1];
}

/** "2027’de", "2029’da", "2030’da": the year with the Turkish ending (by the last spoken word of the number, up to 2039). */
export function yearWithDe(year: number) {
  const ends = ['da', 'de', 'de', 'te', 'te', 'te', 'da', 'de', 'de', 'da'];
  return `${year}’${ends[year % 10]}`;
}

export type SeasonGreeting = { key: 'season.happy'; year: number } | { key: 'season.countdown'; count: number } | null;

/** Menti's home greeting while the theme is on; null = the usual greeting by time of day. */
export function seasonGreeting(today: string, active: boolean): SeasonGreeting {
  if (!active || !isNewYearSeason(today)) return null;
  if (isNewYearDay(today)) return { key: 'season.happy', year: newYear(today) };
  const count = daysToNewYear(today);
  return count > 1 ? { key: 'season.countdown', count } : null;
}

/** The saved choice; nothing (or something unreadable) = on. */
export function seasonChoice(storage: Reader | null): SeasonChoice {
  try {
    return storage?.getItem(SEASON_KEY) === 'off' ? 'off' : 'on';
  } catch {
    return 'on';
  }
}

/** Is the theme shown today? Only in the season and only when the student did not turn it off. */
export const seasonActive = (today: string, choice: SeasonChoice) => isNewYearSeason(today) && choice === 'on';

/** Saves the student's choice; an unreadable saved value is never overwritten. Returns whether it was saved. */
export function saveSeasonChoice(storage: Pick<Storage, 'getItem' | 'setItem'>, choice: SeasonChoice) {
  try {
    const raw = storage.getItem(SEASON_KEY);
    if (raw !== null && !isSeasonChoice(raw)) return false;
    storage.setItem(SEASON_KEY, choice);
    return true;
  } catch {
    return false;
  }
}
