// Stage 29C: dark mode (teacher chose 1A: a moon/sun button next to TR/EN; the first visit follows the device setting,
// a tap is remembered). Pure logic, tested in tests/model/stage29c-model.test.ts.
// Saved value: 'light' or 'dark' under THEME_KEY, written only when the student taps the button.
export const THEME_KEY = 'ai-exam-survival:theme:v1';
export const DARK_CLASS = 'theme-dark';
export type Theme = 'light' | 'dark';

type Reader = Pick<Storage, 'getItem'>;

export const isTheme = (v: unknown): v is Theme => v === 'light' || v === 'dark';

/** The saved choice, or the device setting when nothing (or something unreadable) is saved. */
export function themeFor(storage: Reader | null, prefersDark: boolean): Theme {
  try {
    const saved = storage?.getItem(THEME_KEY) ?? null;
    if (isTheme(saved)) return saved;
  } catch {
    // storage blocked: follow the device
  }
  return prefersDark ? 'dark' : 'light';
}

/** True when a saved choice exists (then the device setting no longer changes the look). */
export function hasSavedTheme(storage: Reader | null) {
  try {
    return isTheme(storage?.getItem(THEME_KEY) ?? null);
  } catch {
    return false;
  }
}

/** Saves the student's choice; an unreadable saved value is never overwritten. Returns whether it was saved. */
export function saveTheme(storage: Pick<Storage, 'getItem' | 'setItem'>, theme: Theme) {
  try {
    const raw = storage.getItem(THEME_KEY);
    if (raw !== null && !isTheme(raw)) return false;
    storage.setItem(THEME_KEY, theme);
    return true;
  } catch {
    return false;
  }
}

export const nextTheme = (theme: Theme): Theme => (theme === 'dark' ? 'light' : 'dark');
