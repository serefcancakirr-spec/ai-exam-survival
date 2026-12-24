// Home page band under the hero (Stage 28A): days left to LGS / YKS and the study streak.
// Read only: it never writes to browser storage.

import { useEffect, useMemo, useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight, CalendarDays, Flame, Hourglass } from 'lucide-react';
import { MentiArt } from '@/components/menti';
import { useI18n } from '@/i18n/i18n';
import { ReminderCard } from '@/reminders/reminders';
import { getTodayKey, parseDateKey } from './exam-calendar-model';
import { bigExamCountdowns, buildStreak, nearestCalendarExam, readHomeTodayRaw, type StreakTone } from './home-today-model';

const TONE_POSE: Record<StreakTone, 'wave' | 'cheer' | 'encourage' | 'comfort'> = {
  start: 'wave',
  today: 'cheer',
  keep: 'encourage',
  restart: 'comfort',
};

const card = 'rounded-[16px] border border-[#dee8e5] bg-[#ffffff] p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,61,58,.05),0_6px_20px_rgba(15,61,58,.06)]';

/** Today's date and the saved text of every tool, read again on a new day, focus or a return to the tab (read only). */
export function useHomeTodayData() {
  const [today, setToday] = useState(getTodayKey);
  const [raw, setRaw] = useState(() => readHomeTodayRaw(typeof window === 'undefined' ? null : window.localStorage));

  // A new day, or data changed in another tab: read again (still read only).
  useEffect(() => {
    const refresh = () => {
      setToday(getTodayKey());
      setRaw(readHomeTodayRaw(window.localStorage));
    };
    const timer = window.setInterval(() => setToday(getTodayKey()), 60_000);
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);
  return { today, raw };
}

export function HomeToday() {
  const { t, subject, locale } = useI18n();
  const { today, raw } = useHomeTodayData();

  const countdowns = useMemo(() => bigExamCountdowns(today), [today]);
  const nextExam = useMemo(() => nearestCalendarExam(raw.calendar, today), [raw, today]);
  const streak = useMemo(() => buildStreak(raw, today), [raw, today]);
  const days = (n: number) => (n === 0 ? t('home.today.isToday') : n === 1 ? t('home.today.dayOne') : t('home.today.days', { count: n }));
  const weekday = (key: string) => {
    const date = parseDateKey(key);
    return date ? new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(date) : '';
  };

  return (
    <section className="mx-auto max-w-[1240px] px-5 pt-10 sm:px-8 sm:pt-12" data-testid="home-today">
      <ReminderCard today={today} raw={raw} />
      <div className="grid gap-4 md:grid-cols-2">
        <div className={`${card} min-w-0`} data-testid="home-countdown">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-[12px] bg-[#e0f7f4] text-[#26726d]"><Hourglass size={19} /></span>
            <h2 className="font-display no-mark text-[18px] font-bold tracking-[-.015em] text-[#1f4b4c]">{t('home.today.countTitle')}</h2>
          </div>
          {countdowns.length > 0 && (
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {countdowns.map((exam) => (
                <li key={exam.id} className="rounded-[12px] bg-[#eff7f5] p-3.5" data-testid={`countdown-${exam.id}`}>
                  <p className="text-[13px] font-bold text-[#1f4b4c]">{exam.id.toUpperCase()}</p>
                  <p className="font-display mt-1 text-[28px] font-extrabold leading-none tracking-[-.015em] text-[#1f6f6a] tabular-nums" data-testid={`countdown-${exam.id}-days`}>
                    {days(exam.days)}
                  </p>
                  <p className="mt-2 text-[12px] leading-snug text-[#4f6068]">{t(exam.id === 'lgs' ? 'home.today.lgsDate' : 'home.today.yksDate')}</p>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-[12px] border border-[#e2eeeb] px-3.5 py-3" data-testid="countdown-calendar">
            <CalendarDays size={17} className="shrink-0 text-[#26726d]" />
            {nextExam ? (
              <p className="min-w-0 text-[13px] text-[#4f6068]">
                <span className="block text-[12px]">{t('home.today.nextExam')}</span>
                <span className="font-bold text-[#1f4b4c]">{nextExam.exam.title || subject(nextExam.exam.subject)} · {days(nextExam.days)}</span>
              </p>
            ) : (
              <p className="min-w-0 text-[13px] leading-snug text-[#4f6068]">{t('home.today.addExam')}</p>
            )}
            <Link href="/exam-calendar" className="ml-auto inline-flex min-h-10 shrink-0 items-center gap-1 text-[13px] font-bold text-[#26726d] hover:text-[#20605c]" data-testid="countdown-calendar-link">
              {t('home.today.openCalendar')} <ArrowRight size={14} />
            </Link>
          </div>
          <p className="mt-3 text-[12px] text-[#596a72]">{t('home.today.source')}</p>
        </div>

        <div className={`${card} min-w-0`} data-testid="home-streak">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-[12px] bg-[#fdf1e5] text-[#9f5328]"><Flame size={19} /></span>
            <h2 className="font-display no-mark text-[18px] font-bold tracking-[-.015em] text-[#1f4b4c]">{t('home.today.streakTitle')}</h2>
          </div>
          <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="font-display text-[28px] font-extrabold leading-none tracking-[-.015em] text-[#1f6f6a] tabular-nums" data-testid="home-streak-value">
              {t('home.today.streakDays', { count: streak.current })}
            </p>
            {streak.best > 0 && (
              <p className="text-[12px] text-[#596a72]" data-testid="home-streak-best">
                {streak.best === 1 ? t('home.today.bestOne') : t('home.today.best', { count: streak.best })}
              </p>
            )}
          </div>
          <ol className="mt-4 grid grid-cols-7 gap-1" aria-label={t('home.today.streakTitle')} data-testid="home-streak-week">
            {streak.week.map((day, i) => (
              <li key={day.date} className="flex flex-col items-center gap-1">
                <span
                  className={`grid h-7 w-7 place-items-center rounded-full text-[11px] font-bold ${day.active ? 'bg-[#2b807a] text-white' : 'border border-[#cfe2de] bg-[#f6fbfa] text-[#5f7077]'} ${i === 6 ? 'ring-2 ring-[#ae5c2c]/60 ring-offset-1' : ''}`}
                  data-active={day.active ? 'true' : 'false'}
                >
                  {day.active ? '✓' : ''}
                </span>
                <span className="text-[11px] font-semibold text-[#5a6b73]">{weekday(day.date)}</span>
              </li>
            ))}
          </ol>
          <div className="mt-4 flex items-center gap-3 rounded-[12px] bg-[#eff7f5] px-3.5 py-3" data-testid="home-streak-message">
            <span className="block h-10 w-12 shrink-0" aria-hidden="true"><MentiArt pose={TONE_POSE[streak.tone]} faceOnly /></span>
            <p className="text-[13px] font-semibold leading-snug text-[#1f4b4c]">{t(`home.today.${streak.tone}`)}</p>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href="/quiz-center" className="inline-flex min-h-10 items-center gap-1 text-[13px] font-bold text-[#26726d] hover:text-[#20605c]" data-testid="home-streak-quiz">
              {t('home.today.quiz')} <ArrowRight size={14} />
            </Link>
            <Link href="/progress-tracker" className="inline-flex min-h-10 items-center gap-1 text-[13px] font-bold text-[#26726d] hover:text-[#20605c]" data-testid="home-streak-details">
              {t('home.today.details')} <ArrowRight size={14} />
            </Link>
          </div>
          <p className="mt-1 text-[12px] leading-snug text-[#596a72]">{t('home.today.streakNote')}</p>
        </div>
      </div>
    </section>
  );
}
