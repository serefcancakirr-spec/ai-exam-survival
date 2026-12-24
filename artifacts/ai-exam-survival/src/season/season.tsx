// Stage 37: New Year theme. SeasonProvider (once in App.tsx) puts the class `season-newyear` on <html> in the season
// (20 Dec – 3 Jan) unless the student turned it off with the ❄ button. Menti's hat and red scarf follow that class
// (index.css); the snow is drawn only on the home hero (SeasonSnow). Saved: only the ❄ choice, only on a tap.
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Snowflake } from 'lucide-react';
import { useI18n } from '@/i18n/i18n';
import { getTodayKey } from '@/pages/exam-calendar-model';
import { isNewYearSeason, saveSeasonChoice, SEASON_CLASS, seasonActive, seasonChoice, seasonGreeting, yearWithDe, type SeasonChoice } from './season-model';

/** The deep teal #1d4748 of the home hero, in the season's red (season-colors.css). */
export const SEASON_THEME_COLOR = '#662927';

const storage = () => {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
};

type SeasonState = { today: string; inSeason: boolean; active: boolean; toggle: () => void };
const SeasonContext = createContext<SeasonState>({ today: '', inSeason: false, active: false, toggle: () => undefined });

export function SeasonProvider({ children }: { children: ReactNode }) {
  const [today, setToday] = useState(getTodayKey);
  const [choice, setChoice] = useState<SeasonChoice>(() => seasonChoice(typeof window === 'undefined' ? null : storage()));

  useEffect(() => {
    const timer = window.setInterval(() => setToday(getTodayKey()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const active = seasonActive(today, choice);
  useEffect(() => {
    document.documentElement.classList.toggle(SEASON_CLASS, active);
    // The phone's top bar follows the site: deep red in the season, the usual deep teal otherwise.
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', active ? SEASON_THEME_COLOR : '#1d4748');
  }, [active]);

  const value = useMemo<SeasonState>(
    () => ({
      today,
      inSeason: isNewYearSeason(today),
      active,
      toggle: () => {
        const next: SeasonChoice = choice === 'on' ? 'off' : 'on';
        const s = storage();
        if (s) saveSeasonChoice(s, next);
        setChoice(next);
      },
    }),
    [today, active, choice],
  );
  return <SeasonContext.Provider value={value}>{children}</SeasonContext.Provider>;
}

export const useSeason = () => useContext(SeasonContext);

/** Menti's home greeting in the season (countdown, or "Mutlu yıllar!" on 31 Dec / 1 Jan); null = the usual one. */
export function useSeasonGreeting() {
  const { t, lang } = useI18n();
  const { today, active } = useSeason();
  const g = seasonGreeting(today, active);
  if (!g) return null;
  if (g.key === 'season.happy') return t('season.happy', { year: lang === 'tr' ? yearWithDe(g.year) : String(g.year) });
  return t('season.countdown', { count: g.count });
}

/** ❄ next to the moon button (tablets and wider) and as a row in the phone menu. Shown only in the season. */
export function SeasonButton({ variant = 'header' }: { variant?: 'header' | 'menu' }) {
  const { t } = useI18n();
  const { inSeason, active, toggle } = useSeason();
  if (!inSeason) return null;
  const label = active ? t('season.turnOff') : t('season.turnOn');
  if (variant === 'menu') {
    return (
      <button
        type="button"
        aria-pressed={active}
        onClick={toggle}
        className="flex min-h-12 w-full items-center justify-between border-b border-[#e1efee] text-left text-sm font-semibold text-[#20605c] sm:hidden"
        data-testid="button-season-mobile"
      >
        <span className="inline-flex items-center gap-2"><Snowflake size={16} aria-hidden="true" /> {t('season.label')}</span>
        <span className="text-[13px] font-bold text-[#586871]">{active ? t('season.isOn') : t('season.isOff')}</span>
      </button>
    );
  }
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={label}
      title={label}
      onClick={toggle}
      className="hidden h-11 w-11 shrink-0 place-items-center rounded-full border border-[#dee8e5] bg-[#ffffff] text-[#26716c] transition-colors hover:border-[#a6e1de] sm:grid"
      data-testid="button-season"
    >
      <Snowflake size={18} aria-hidden="true" className={active ? '' : 'opacity-50'} />
    </button>
  );
}

// Fixed positions (no randomness, so every visit looks the same and tests are stable).
const FLAKES = Array.from({ length: 42 }, (_, i) => ({ left: (i * 37) % 100, top: (i * 53) % 100, size: 3 + (i % 3) * 1.5, delay: (i % 7) * 1.3, slow: i % 2 }));
const BULBS = ['#f4a261', '#7fd6cd', '#ffffff', '#f4d35e'];

/** Light snow and a string of lights on the home hero; drawn behind the text, never clickable. */
export function SeasonSnow() {
  const { active } = useSeason();
  if (!active) return null;
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true" data-testid="season-snow">
      <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className="absolute left-0 top-0 h-[34px] w-full">
        <path d="M0 6 Q75 30 150 6 T300 6 T450 6 T600 6 T750 6 T900 6 T1050 6 T1200 6" fill="none" stroke="#f6e7e6" strokeWidth="2" opacity=".7" />
        {Array.from({ length: 16 }, (_, i) => (
          <ellipse key={i} cx={37.5 + i * 75} cy={(i % 2 ? 9 : 20) + 6} rx={5} ry={7} fill={BULBS[i % 4]} />
        ))}
      </svg>
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className={`season-flake ${f.slow ? 'season-flake-slow' : ''}`}
          style={{ left: `${f.left}%`, top: `${f.top}%`, width: f.size, height: f.size, animationDelay: `-${f.delay}s` }}
        />
      ))}
    </div>
  );
}
