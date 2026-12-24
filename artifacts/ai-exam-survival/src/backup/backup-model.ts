// Stage 29B: back up all saved data to a file on the device and restore it (teacher chose 1B, 2A: the backup replaces
// the data on this device after a warning). Pure logic, tested in tests/model/stage29b-model.test.ts.
// The file keeps every saved value exactly as it is stored (raw text), so shapes never change. Nothing is sent anywhere.
import { APP_STORAGE_KEYS } from '@/pages/about-shared';
import { readReminderSettings, REMINDER_KEY } from '../reminders/reminder-model';

export const BACKUP_APP = 'ai-exam-survival';
/** Larger files are not read (all saved data together is far smaller). */
export const MAX_BACKUP_BYTES = 5_000_000;

export type Backup = { app: typeof BACKUP_APP; version: 1; createdAt: string; data: Record<string, string> };
export type BackupSummary = { quizzes: number; exams: number; decks: number; calendarExams: number; plan: boolean; other: number };

type Reader = Pick<Storage, 'getItem'>;
/** Read when used (about-page imports the backup panel, so this must not run while modules load). */
const keys = (): readonly string[] => APP_STORAGE_KEYS;
const LANGUAGE_KEY = 'ai-exam-survival:language:v1';
const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Every saved value of this app, unchanged. */
export function makeBackup(storage: Reader, now: Date): Backup {
  const data: Record<string, string> = {};
  for (const key of keys()) {
    const value = storage.getItem(key);
    if (value !== null) data[key] = value;
  }
  return { app: BACKUP_APP, version: 1, createdAt: now.toISOString(), data };
}

/** Only the language choice or the guide note is not worth a backup file. */
// Settings alone (language, light/dark theme, New Year theme, the guide note) are not something to back up.
const SETTING_KEYS = [LANGUAGE_KEY, 'ai-exam-survival:guide:v1', 'ai-exam-survival:theme:v1', 'ai-exam-survival:season:v1', 'ai-exam-survival:reminders:v1'];
export const hasData = (backup: Backup) => Object.keys(backup.data).some((key) => !SETTING_KEYS.includes(key));

/** "ai-exam-survival-yedek-2026-12-11.json" (the device's own date). */
export function backupFileName(now: Date) {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `ai-exam-survival-yedek-${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}.json`;
}

function validValue(key: string, value: unknown) {
  if (typeof value !== 'string') return false;
  if (key === LANGUAGE_KEY) return value === 'tr' || value === 'en';
  if (key === 'ai-exam-survival:theme:v1') return value === 'light' || value === 'dark'; // Stage 29C: plain text, not JSON
  if (key === 'ai-exam-survival:season:v1') return value === 'on' || value === 'off'; // Stage 37: plain text, not JSON
  if (key === REMINDER_KEY) return readReminderSettings(value).readable; // Stage 38: only a readable setting
  try {
    JSON.parse(value);
    return true;
  } catch {
    return false;
  }
}

/** Reads a backup file; null when it is not a readable backup of this app (then nothing is changed). */
export function parseBackup(text: string): Backup | null {
  if (text.length > MAX_BACKUP_BYTES) return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return null;
  }
  if (!isRecord(parsed) || parsed.app !== BACKUP_APP || parsed.version !== 1) return null;
  if (typeof parsed.createdAt !== 'string' || Number.isNaN(Date.parse(parsed.createdAt)) || !isRecord(parsed.data)) return null;
  const entries = Object.entries(parsed.data);
  if (entries.length === 0) return null;
  if (!entries.every(([key, value]) => keys().includes(key) && validValue(key, value))) return null;
  return { app: BACKUP_APP, version: 1, createdAt: parsed.createdAt, data: Object.fromEntries(entries) as Record<string, string> };
}

function count(raw: string | undefined, pick: (v: unknown) => unknown) {
  if (raw === undefined) return 0;
  try {
    const list = pick(JSON.parse(raw));
    return Array.isArray(list) ? list.length : 0;
  } catch {
    return 0;
  }
}

/** What the backup holds, shown before restoring. Only real counts from the file. */
export function summarize(backup: Backup): BackupSummary {
  const d = backup.data;
  const main = [
    'ai-exam-survival:quiz-center:v1',
    'ai-exam-survival:exam-mode:v1',
    'ai-exam-survival:flashcards:v1',
    'ai-exam-survival:exam-calendar:v1',
    'ai-exam-survival:study-planner:v1',
  ];
  return {
    quizzes: count(d['ai-exam-survival:quiz-center:v1'], (v) => v),
    exams: count(d['ai-exam-survival:exam-mode:v1'], (v) => (isRecord(v) ? v.results : null)),
    decks: count(d['ai-exam-survival:flashcards:v1'], (v) => (isRecord(v) ? v.decks : null)),
    calendarExams: count(d['ai-exam-survival:exam-calendar:v1'], (v) => (isRecord(v) ? v.exams : null)),
    plan: d['ai-exam-survival:study-planner:v1'] !== undefined,
    other: Object.keys(d).filter((k) => !main.includes(k)).length,
  };
}

/**
 * Replaces this app's saved data on this device with the backup (other sites' data is never touched).
 * If the browser refuses part of it, everything is put back as it was and false is returned.
 */
export function restoreBackup(storage: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>, backup: Backup): boolean {
  let before: Record<string, string | null>;
  try {
    before = Object.fromEntries(keys().map((k) => [k, storage.getItem(k)]));
  } catch {
    return false;
  }
  try {
    for (const key of keys()) storage.removeItem(key);
    for (const [key, value] of Object.entries(backup.data)) storage.setItem(key, value);
    return true;
  } catch {
    try {
      for (const key of keys()) {
        const value = before[key];
        if (value === null) storage.removeItem(key);
        else storage.setItem(key, value);
      }
    } catch {
      // nothing more can be done
    }
    return false;
  }
}
