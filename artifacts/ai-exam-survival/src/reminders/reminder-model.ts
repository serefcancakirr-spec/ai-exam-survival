// Stage 38: study reminders "Çalışma hatırlatmaları" (teacher chose 1A = notifications in the installed Android app and a card on
// the home page everywhere, 2A = four kinds of message, 3A = 18:00 by default; samples approved).
//
// PURE: no browser objects here, so everything is tested.
// Saved (teacher approved): `ai-exam-survival:reminders:v1` = {version: 1, on, hour, hiddenDay}, written only when the student taps
// "Hatırlatmaları aç / kapat", an hour or "Bugün gizle". A setting like the theme: not student data.
// While reminders are on, the page also keeps a small summary for the service worker in the browser cache (REMINDER_CACHE):
// the message of each of the next 14 days, worked out here from the saved data. Nothing ever leaves the device.

export const REMINDER_KEY = 'ai-exam-survival:reminders:v1';
/** Cache Storage (the service worker cannot read localStorage). Kept by sw.js; removed when reminders are turned off. */
export const REMINDER_CACHE = 'ai-exam-survival-reminders-v1';
export const REMINDER_SUMMARY_PATH = '__reminders/summary.json';
export const REMINDER_STATE_PATH = '__reminders/state.json';
export const REMINDER_SYNC_TAG = 'study-reminder';
export const REMINDER_HOURS = [18, 19, 20, 21] as const;
export type ReminderHour = (typeof REMINDER_HOURS)[number];
export const DEFAULT_HOUR: ReminderHour = 18;
/** No notification from 22:00 to 08:00. */
export const QUIET_FROM = 22;
export const QUIET_UNTIL = 8;
export const SCHEDULE_DAYS = 14;

export type ReminderSettings = { version: 1; on: boolean; hour: ReminderHour; hiddenDay: string | null };
export const DEFAULT_SETTINGS: ReminderSettings = { version: 1, on: false, hour: DEFAULT_HOUR, hiddenDay: null };

const isDay = (v: unknown) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);

export function isReminderSettings(v: unknown): v is ReminderSettings {
  if (typeof v !== 'object' || v === null) return false;
  const r = v as Record<string, unknown>;
  return r.version === 1 && typeof r.on === 'boolean' && (REMINDER_HOURS as readonly unknown[]).includes(r.hour) && (r.hiddenDay === null || isDay(r.hiddenDay));
}

export type ReadSettings = { readable: true; settings: ReminderSettings; saved: boolean } | { readable: false; settings: ReminderSettings; saved: true };

/** The saved settings; nothing saved = the defaults (off, 18:00). An unreadable value is reported and never overwritten. */
export function readReminderSettings(raw: string | null): ReadSettings {
  if (raw === null) return { readable: true, settings: DEFAULT_SETTINGS, saved: false };
  try {
    const parsed: unknown = JSON.parse(raw);
    if (isReminderSettings(parsed)) return { readable: true, settings: parsed, saved: true };
  } catch {
    /* unreadable */
  }
  return { readable: false, settings: DEFAULT_SETTINGS, saved: true };
}

/** Writes the settings, but never over a value it cannot read. Returns true when written. */
export function saveReminderSettings(storage: Pick<Storage, 'getItem' | 'setItem'>, settings: ReminderSettings) {
  try {
    if (!readReminderSettings(storage.getItem(REMINDER_KEY)).readable) return false;
    storage.setItem(REMINDER_KEY, JSON.stringify(settings));
    return true;
  } catch {
    return false;
  }
}

// ---------- the messages ----------

export type ReminderKind = 'exam' | 'streak' | 'today';
export type ReminderMessage = { kind: ReminderKind; title: string; body: string; url: string };
export type Lang = 'tr' | 'en';

export const REMINDER_TEXTS = {
  tr: {
    examTitle: 'Yarın {subject} yazılın var',
    examBody: 'Kısa bir tekrar yapalım mı? Yazılıya hazırlık seni bekliyor.',
    streakTitle: 'Çalışma serin {count} gün!',
    streakBody: 'Bugün de çalışırsan {next} olur. Seriyi bozmayalım.',
    todayTitle: 'Bugün henüz çalışmadın',
    todayBody: '10 dakikalık kısa bir test çözelim mi?',
    todayBodyCount: '{exam}’ye {count} gün kaldı. 10 dakikalık kısa bir test çözelim mi?',
    testTitle: 'Hatırlatmalar çalışıyor',
    testBody: 'Bildirimler böyle görünecek. O gün çalıştıysan hiç gelmez.',
  },
  en: {
    examTitle: 'You have a {subject} exam tomorrow',
    examBody: 'How about a short review? Written exam prep is ready for you.',
    streakTitle: 'Your study streak is {count} days!',
    streakBody: 'Study today too and it becomes {next}. Let’s keep it going.',
    todayTitle: 'You haven’t studied yet today',
    todayBody: 'How about a short 10-minute quiz?',
    todayBodyCount: '{count} days to the {exam}. How about a short 10-minute quiz?',
    testTitle: 'Reminders are working',
    testBody: 'Notifications will look like this. None comes on a day you have studied.',
  },
} as const;

const fill = (text: string, vars: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ''));

export type ReminderFacts = {
  /** The last day with any activity (Progress Tracker rule), or null. */
  lastActive: string | null;
  /** Days in a row ending on lastActive. */
  streakAtLastActive: number;
  /** Exam Calendar exams from today on: date and subject display name. */
  exams: ReadonlyArray<{ date: string; subject: string }>;
  /** The big exam that fits the student's grade (8 → LGS, 12 → YKS), with its date, or null. */
  bigExam: { name: 'LGS' | 'YKS'; date: string } | null;
};

const DAY_MS = 86_400_000;
const toUtc = (day: string) => Date.UTC(+day.slice(0, 4), +day.slice(5, 7) - 1, +day.slice(8, 10));
export const addDay = (day: string, n: number) => new Date(toUtc(day) + n * DAY_MS).toISOString().slice(0, 10);
const daysBetween = (a: string, b: string) => Math.round((toUtc(b) - toUtc(a)) / DAY_MS);

/**
 * The message for `day`, if the student does not study before then (a day with activity has none).
 * Order: an exam tomorrow, then a streak that ends today, then "not yet today" (with the LGS / YKS countdown).
 */
export function messageFor(day: string, facts: ReminderFacts, lang: Lang): ReminderMessage | null {
  const T = REMINDER_TEXTS[lang];
  if (facts.lastActive !== null && facts.lastActive >= day) return null;
  const tomorrow = addDay(day, 1);
  const exam = facts.exams.find((e) => e.date === tomorrow);
  if (exam) return { kind: 'exam', title: fill(T.examTitle, { subject: exam.subject }), body: T.examBody, url: 'quiz-center#yazili' };
  if (facts.lastActive === addDay(day, -1) && facts.streakAtLastActive >= 2) {
    const count = facts.streakAtLastActive;
    return { kind: 'streak', title: fill(T.streakTitle, { count }), body: fill(T.streakBody, { next: count + 1 }), url: 'quiz-center' };
  }
  const left = facts.bigExam ? daysBetween(day, facts.bigExam.date) : -1;
  const body = left > 0 ? fill(T.todayBodyCount, { exam: facts.bigExam!.name, count: left }) : T.todayBody;
  return { kind: 'today', title: T.todayTitle, body, url: 'quiz-center' };
}

export type ReminderSummary = {
  version: 1;
  hour: ReminderHour;
  /** One entry per day from today on (null = nothing to say that day). */
  days: Record<string, ReminderMessage | null>;
};

export function buildSummary(settings: ReminderSettings, facts: ReminderFacts, today: string, lang: Lang): ReminderSummary {
  const days: Record<string, ReminderMessage | null> = {};
  for (let i = 0; i < SCHEDULE_DAYS; i++) {
    const day = addDay(today, i);
    days[day] = messageFor(day, facts, lang);
  }
  return { version: 1, hour: settings.hour, days };
}

/** Whether a reminder may show at this local hour (after the chosen hour, before the quiet hours). */
export function inWindow(hour: number, chosen: ReminderHour) {
  return hour >= chosen && hour < QUIET_FROM && hour >= QUIET_UNTIL;
}

/**
 * The service worker's choice (sw.js has the same code, checked by stage38-model): today's message when it is inside the
 * window and none was shown today. `lastShown` = the day of the last notification.
 */
export function notificationNow(summary: ReminderSummary | null, lastShown: string | null, today: string, hour: number): ReminderMessage | null {
  if (!summary || summary.version !== 1) return null;
  if (lastShown === today || !inWindow(hour, summary.hour)) return null;
  return summary.days[today] ?? null;
}

/** The home page card: reminders on, after the chosen hour, not hidden today, and nothing studied today. */
export function cardNow(settings: ReminderSettings, facts: ReminderFacts, today: string, hour: number, lang: Lang): ReminderMessage | null {
  if (!settings.on || settings.hiddenDay === today || hour < settings.hour) return null;
  return messageFor(today, facts, lang);
}

/** The big exam for a grade: 8 → LGS, 12 → YKS (first day); other grades or no grade → none. Passed exams are left out. */
export function bigExamFor(grade: string | null, today: string, exams: ReadonlyArray<{ id: 'lgs' | 'yks'; date: string }>) {
  const id = grade === '8' ? 'lgs' : grade === '12' ? 'yks' : null;
  const exam = exams.find((e) => e.id === id);
  return exam && exam.date >= today ? { name: id === 'lgs' ? ('LGS' as const) : ('YKS' as const), date: exam.date } : null;
}
