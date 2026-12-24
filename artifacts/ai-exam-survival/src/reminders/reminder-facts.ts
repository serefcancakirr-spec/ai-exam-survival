// Stage 38: the facts the reminders need, read from data that is already saved (same rules as the streak and Progress Tracker).
// PURE and read only.

import { BIG_EXAMS, examModeDates } from '../pages/home-today-model';
import { readExamData } from '../pages/exam-mode-data';
import { collectActivity, currentStreak, readAllSources, type SourceName } from '../pages/progress-tracker-model';
import { bigExamFor, type ReminderFacts } from './reminder-model';

/** The student's grade as the saved data shows it: the newest quiz, then the newest practice exam (LGS → 8, YKS → 12), then the calendar. */
export function gradeHint(raw: Record<SourceName | 'exam', string | null>, today: string): string | null {
  const { exam, ...sourceRaw } = raw;
  const sources = readAllSources(sourceRaw);
  const quiz = (sources.quiz.data ?? [])[0];
  if (quiz) return quiz.grade;
  const result = readExamData(exam).data.results[0];
  if (result) return result.kind.startsWith('lgs') ? '8' : '12';
  const next = (sources.calendar.data?.exams ?? []).filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date))[0];
  return next ? next.grade : null;
}

export function reminderFacts(raw: Record<SourceName | 'exam', string | null>, today: string, subjectName: (saved: string) => string): ReminderFacts {
  const { exam, ...sourceRaw } = raw;
  const sources = readAllSources(sourceRaw);
  const active = new Set(collectActivity(sources, today, examModeDates(exam)).map((e) => e.date));
  const lastActive = [...active].sort().at(-1) ?? null;
  const exams = (sources.calendar.data?.exams ?? [])
    .filter((e) => e.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date) || (a.time || '99').localeCompare(b.time || '99'))
    .map((e) => ({ date: e.date, subject: subjectName(e.subject) }));
  return {
    lastActive,
    streakAtLastActive: lastActive ? currentStreak(active, lastActive) : 0,
    exams,
    bigExam: bigExamFor(gradeHint(raw, today), today, BIG_EXAMS),
  };
}
