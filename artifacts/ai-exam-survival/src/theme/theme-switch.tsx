// Stage 29C: moon/sun button next to TR/EN in the header. Applies the theme class on <html>; index.html applies it
// before the first paint so the page never flashes light. While no choice is saved, it follows the device setting.
import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useI18n } from '@/i18n/i18n';
import { DARK_CLASS, hasSavedTheme, nextTheme, saveTheme, themeFor, type Theme } from './theme';

const media = () => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null);
const storage = () => {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
};

export function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle(DARK_CLASS, theme === 'dark');
}

export default function ThemeSwitch() {
  const { t } = useI18n();
  const [theme, setTheme] = useState<Theme>(() => themeFor(storage(), media()?.matches ?? false));

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    const m = media();
    if (!m) return undefined;
    const follow = () => {
      if (!hasSavedTheme(storage())) setTheme(m.matches ? 'dark' : 'light');
    };
    m.addEventListener?.('change', follow);
    return () => m.removeEventListener?.('change', follow);
  }, []);

  const dark = theme === 'dark';
  return (
    <button
      type="button"
      aria-pressed={dark}
      aria-label={dark ? t('theme.toLight') : t('theme.toDark')}
      title={dark ? t('theme.toLight') : t('theme.toDark')}
      onClick={() => {
        const next = nextTheme(theme);
        const s = storage();
        if (s) saveTheme(s, next);
        setTheme(next);
      }}
      className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#dee8e5] bg-[#ffffff] text-[#26716c] transition-colors hover:border-[#a6e1de]"
      data-testid="button-theme"
    >
      {dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
    </button>
  );
}
