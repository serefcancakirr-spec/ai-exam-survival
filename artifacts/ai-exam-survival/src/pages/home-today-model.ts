// Home page "Bugün" band (Stage 28A): days left to LGS / YKS, the nearest exam in the Exam Calendar,
// and the study streak.
//
// READ ONLY. Everything comes from data that is already saved (Quiz Center, Smart Flashcards, Study Planner,
// exam preparation steps, Exam Calendar and exam mode). Nothing new is saved and nothing is estimated.

import { daysBetween, isSavedExamCalendarData, type Exam } from './exam-calendar-model';
import { EXAM_STORAGE_KEY, readExamData } from './exam-mode-model';
import { buildActivity, localDateOf, readAllSources, SOURCE_KEYS, type SourceName } from './progress-tracker-model';

/**
 * Official dates (checked 10 Dec 2026):
 * - LGS: MEB, "LGS Kapsamındaki Merkezî Sınavın Tarihi Belli Oldu" (meb.gov.tr, odsgm.meb.gov.tr): 13 June 2027.
 * - YKS: ÖSYM 2027 Yılı Sınav Takvimi (dokuman.osym.gov.tr): TYT 19 June 2027, AYT and YDT 20 June 2027.
 * Change them here if MEB or ÖSYM moves a date; add the next year's dates when they are announced.
 */
export type BigExamId = 'lgs' | 'yks';
export const BIG_EXAMS: ReadonlyArray<{ id: BigExamId; date: string; secondDay?: string }> = [
  { id: 'lgs', date: '2027-06-13' },
  { id: 'yks', date: '2027-06-19', secondDay: '2027-06-20' },
];

/** Days left until each big exam; an exam whose (last) day has passed is left out. 0 = today. */
export function bigExamCountdowns(today: string) {
  return BIG_EXAMS.flatMap((exam) => {
    const days = daysBetween(today, exam.date);
    const last = exam.secondDay ? daysBetween(today, exam.secondDay) : days;
    if (Number.isNaN(days) || last < 0) return [];
    return [{ ...exam, days: Math.max(days, 0) }];
  });
}

/** The nearest exam (today or later) in the student's Exam Calendar, or null. Unreadable data counts as none. */
export function nearestCalendarExam(raw: string | null, today: string): { exam: Exam; days: number } | null {
  if (raw === null) return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!isSavedExamCalendarData(parsed)) return null;
  const next = parsed.exams
    .filter((exam) => exam.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date) || (a.time || '99').localeCompare(b.time || '99'))[0];
  return next ? { exam: next, days: daysBetween(today, next.date) } : null;
}

/** Local days on which a practice exam (exam mode) was finished. */
export function examModeDates(raw: string | null) {
  return readExamData(raw).data.results.map((r) => localDateOf(r.finishedAt)).filter((d): d is string => d !== null);
}

export type StreakTone = 'start' | 'today' | 'keep' | 'restart';

export type StreakSummary = {
  current: number;
  best: number;
  activeToday: boolean;
  /** The last 7 days, oldest first; the last one is today. */
  week: Array<{ date: string; active: boolean }>;
  /** start = no activity saved yet; today = studied today; keep = streak alive, nothing yet today; restart = streak ended. */
  tone: StreakTone;
};

export function buildStreak(raw: Record<SourceName | 'exam', string | null>, today: string): StreakSummary {
  const { exam, ...sourceRaw } = raw;
  const activity = buildActivity(readAllSources(sourceRaw), today, examModeDates(exam));
  const week = activity.week.map((day) => ({ date: day.date, active: day.total > 0 }));
  const activeToday = week[6].active;
  const tone: StreakTone = activity.firstActivity === null
    ? 'start'
    : activeToday
      ? 'today'
      : activity.currentStreak > 0
        ? 'keep'
        : 'restart';
  return { current: activity.currentStreak, best: activity.bestStreak, activeToday, week, tone };
}

/** Reads the saved text of every tool the band needs (getItem only). */
export function readHomeTodayRaw(storage: Pick<Storage, 'getItem'> | null) {
  const get = (key: string) => {
    try {
      return storage ? storage.getItem(key) : null;
    } catch {
      return null;
    }
  };
  const out = { exam: get(EXAM_STORAGE_KEY) } as Record<SourceName | 'exam', string | null>;
  (Object.entries(SOURCE_KEYS) as [SourceName, string][]).forEach(([name, key]) => {
    out[name] = get(key);
  });
  return out;
}

