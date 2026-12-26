// Stage 36E: the "Çalışma haftan" card on the home hero, made real (it was a fixed example before).
// This week's days, the last 7 days' activities, the next planner session and the nearest exam.
// READ ONLY: the same saved data and rules as Progress Tracker and the study streak; nothing is written.

import { useMemo } from 'react';
import { Link } from 'wouter';
import { ArrowRight, ArrowUpRight, BarChart3, CalendarDays, CheckCircle2, NotebookPen, Sparkles } from 'lucide-react';
import { useI18n } from '@/i18n/i18n';
import { parseDateKey } from './exam-calendar-model';
import { buildHomeWeek } from './home-today-model';
import { useHomeTodayData } from './home-today';

const dayIndex = (key: string) => {
  const date = parseDateKey(key);
  return date ? (date.getDay() + 6) % 7 : 0;
};

export function HomeWeekCard() {
  const { t, subject, locale } = useI18n();
  const { today, raw } = useHomeTodayData();
  const week = useMemo(() => buildHomeWeek(raw, today), [raw, today]);
  const short = t('home.week.days').split(',');
  const names = t('home.week.dayNames').split(',');
  const todayDate = parseDateKey(today);
  const dateChip = todayDate ? new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', weekday: 'long' }).format(todayDate) : '';
  const max = Math.max(1, ...week.last7.map((d) => d.total));

  const when = (days: number, date: string) =>
    days === 0 ? t('home.week.today') : days === 1 ? t('home.week.tomorrow') : days < 7 ? names[dayIndex(date)] : t('home.week.inDays', { count: days });
  const examLeft = (days: number) => (days === 0 ? t('home.week.examToday') : days === 1 ? t('home.week.examOne') : t('home.week.examDays', { count: days }));

  return (
    <div data-testid="home-week">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2f0ef] pb-4">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-[12px] bg-[#e0f7f4] text-[#26726d]"><NotebookPen size={19} /></div>
          <div>
            <p className="text-[13px] font-extrabold tracking-[-.02em]">{t('home.cardWeek')}</p>
            <p className="mt-0.5 text-[12px] font-medium text-[#596a72]">{t('home.cardWeekSub')}</p>
          </div>
        </div>
        <span className="rounded-full bg-[#eff7f5] px-2.5 py-1.5 text-[12px] font-bold text-[#26716c]" data-testid="home-week-date">{dateChip}</span>
      </div>

      <div className="grid grid-cols-[1fr_1.1fr] gap-3 pt-4">
        <div className="min-w-0 rounded-[16px] bg-[#eff7f5] p-3 sm:p-4">
          <div className="flex items-center justify-between text-[12px] font-bold text-[#596a72]"><span>{t('home.cardThisWeek')}</span><CalendarDays size={14} /></div>
          <ol className="mt-3 grid grid-cols-7 text-center text-[12px] font-semibold text-[#586871]" data-testid="home-week-days">
            {week.thisWeek.map((day, i) => (
              <li
                key={day.date}
                className="flex flex-col items-center gap-1"
                data-date={day.date}
                data-active={day.total > 0 ? 'true' : 'false'}
                data-today={day.isToday ? 'true' : 'false'}
                aria-label={t('home.week.dayActive', { day: names[i], count: day.total })}
              >
                <span className="py-0.5">{short[i]}</span>
                <span className={`grid h-6 w-6 place-items-center rounded-full text-[12px] sm:h-7 sm:w-7 ${day.isToday ? 'bg-[#2b807a] text-white' : 'text-[#516068]'}`}>
                  {Number(day.date.slice(8))}
                </span>
                <span className={`h-[5px] w-[5px] rounded-full ${day.total > 0 ? 'bg-[#318058]' : 'bg-transparent'}`} />
              </li>
            ))}
          </ol>
          <div className="mt-3 border-t border-[#d5e9e5] pt-3" data-testid="home-week-next">
            <p className="text-[12px] font-bold text-[#586871]">{t('home.cardNextUp')}</p>
            {week.nextSession && (
              <div className="mt-2 flex items-start gap-2" data-testid="home-week-session">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#318058]" />
                <span className="min-w-0 text-[12px] font-bold leading-snug">
                  {t('home.week.session', { subject: subject(week.nextSession.subject), minutes: week.nextSession.duration })}
                  <span className="block font-medium text-[#586871]">
                    {when(week.nextSession.days, week.nextSession.date)}{week.nextSession.startTime ? ` · ${week.nextSession.startTime}` : ''}
                  </span>
                </span>
              </div>
            )}
            {week.nextExam && (
              <div className="mt-2 flex items-start gap-2" data-testid="home-week-exam">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#a35325]" />
                <span className="min-w-0 text-[12px] font-bold leading-snug">
                  {week.nextExam.exam.title || subject(week.nextExam.exam.subject)}
                  <span className="block font-medium text-[#586871]">{examLeft(week.nextExam.days)}</span>
                </span>
              </div>
            )}
            {!week.nextSession && (
              <div className="mt-2">
                <p className="text-[12px] leading-snug text-[#586871]">{t(week.hasPlan ? 'home.week.planDone' : 'home.week.noPlan')}</p>
                <Link href="/study-planner" className="mt-1 inline-flex min-h-8 items-center gap-1 text-[12px] font-bold text-[#26726d] underline underline-offset-2" data-testid="home-week-make-plan">
                  {t('home.week.makePlan')} <ArrowRight size={12} />
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="min-w-0 rounded-[16px] border border-[#dee8e5] bg-[#ffffff] p-3 sm:p-4 shadow-[0_1px_2px_rgba(15,61,58,.05),0_6px_20px_rgba(15,61,58,.06)]">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold text-[#596a72]">{t('home.week.last7')}</span>
            <span className="grid h-6 w-6 place-items-center rounded-full bg-[#eafaf8] text-[#26726d]"><BarChart3 size={13} /></span>
          </div>
          {week.hasActivity ? (
            <>
              <ol className="mt-2 flex h-[84px] items-end gap-1.5 border-b border-[#e9f3f1] pb-1" data-testid="home-week-bars">
                {week.last7.map((day, i) => (
                  <li
                    key={day.date}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-[3px]"
                    data-total={day.total}
                    aria-label={t('home.week.dayActive', { day: names[dayIndex(day.date)], count: day.total })}
                  >
                    <span className="text-[12px] font-bold text-[#516068]">{day.total > 0 ? day.total : ''}</span>
                    <span
                      className={`w-full rounded-t-[5px] ${day.total === 0 ? 'bg-[#dee8e5]' : i === 6 ? 'bg-[#297f7a]' : 'bg-[#7fcfc6]'}`}
                      style={{ height: day.total === 0 ? 3 : Math.max(6, Math.round((day.total / max) * 56)) }}
                    />
                  </li>
                ))}
              </ol>
              <div className="mt-1 flex gap-1.5 text-[12px] text-[#586871]" aria-hidden="true">
                {week.last7.map((day) => <span key={day.date} className="flex-1 text-center">{short[dayIndex(day.date)]}</span>)}
              </div>
              {week.events7 > 0 ? (
                <p className="mt-2 text-[12px] font-semibold leading-snug text-[#1f4b4c]" data-testid="home-week-summary">
                  {t(week.events7 === 1 ? 'home.week.summaryOne' : 'home.week.summary', { days: week.activeDays7, count: week.events7 })}
                </p>
              ) : (
                <p className="mt-2 text-[12px] font-semibold leading-snug text-[#1f4b4c]" data-testid="home-week-summary">{t('home.week.none7')}</p>
              )}
              <p className="mt-0.5 text-[12px] leading-snug text-[#586871]">{t('home.week.counts')}</p>
              {week.plan && (
                <div className="mt-2.5 flex items-center gap-1.5 rounded-lg bg-[#f0fbfa] px-2.5 py-2 text-[12px] font-bold text-[#26716c]" data-testid="home-week-plan">
                  <CheckCircle2 size={12} className="shrink-0" /> {t('home.week.plan', { done: week.plan.done, planned: week.plan.planned })}
                </div>
              )}
            </>
          ) : (
            <div data-testid="home-week-empty">
              <p className="mt-3 text-[12px] font-bold leading-snug text-[#1f4b4c]">{t('home.week.emptyTitle')}</p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-[#586871]">{t('home.week.emptyText')}</p>
              <Link href="/quiz-center" className="mt-3 inline-flex min-h-10 items-center gap-1 rounded-[10px] bg-[#2b807a] px-3 text-[12px] font-bold text-white hover:bg-[#256f6a]" data-testid="home-week-solve">
                {t('home.week.solve')} <ArrowRight size={13} />
              </Link>
            </div>
          )}
        </div>
      </div>

      <Link href="/progress-tracker" className="mt-3 flex items-center gap-3 rounded-[16px] bg-[#235556] px-4 py-3 text-white hover:bg-[#1f4b4c]" data-testid="home-week-progress">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[16px] bg-white/10 text-[#dfa37f]"><Sparkles size={16} /></span>
        <p className="min-w-0 text-[12px] font-medium leading-relaxed text-white/80">
          <span className="block text-[12px] font-bold text-white">{t('home.week.toProgress')}</span>
          {t('home.week.toProgressSub')}
        </p>
        <ArrowUpRight className="ml-auto shrink-0 text-[#dfa37f]" size={16} />
      </Link>
    </div>
  );
}
