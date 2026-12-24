// Stage 38: study reminders. ReminderBox (Study Planner, under the focus timer), ReminderCard (home page, above the countdown)
// and ReminderKeeper (once in App.tsx: keeps the service worker's summary up to date, or removes it when reminders are off).
// Writes `ai-exam-survival:reminders:v1` only on a tap; the summary in Cache Storage only while reminders are on.

import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { Link, useLocation } from 'wouter';
import { ArrowRight, Bell } from 'lucide-react';
import { useI18n } from '@/i18n/i18n';
import { getTodayKey } from '@/pages/exam-calendar-model';
import { readHomeTodayRaw } from '@/pages/home-today-model';
import { reminderFacts } from './reminder-facts';
import {
  buildSummary,
  cardNow,
  readReminderSettings,
  REMINDER_CACHE,
  REMINDER_HOURS,
  REMINDER_KEY,
  REMINDER_SUMMARY_PATH,
  REMINDER_SYNC_TAG,
  REMINDER_TEXTS,
  saveReminderSettings,
  type ReadSettings,
  type ReminderHour,
  type ReminderSettings,
} from './reminder-model';

// ---------- the saved setting (shared by the box, the card and the keeper) ----------

const listeners = new Set<() => void>();
let cached: { raw: string | null; read: ReadSettings } | null = null;

function storage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}
function readNow(): ReadSettings {
  let raw: string | null = null;
  try {
    raw = storage()?.getItem(REMINDER_KEY) ?? null;
  } catch {
    raw = null;
  }
  if (!cached || cached.raw !== raw) cached = { raw, read: readReminderSettings(raw) };
  return cached.read;
}
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  window.addEventListener('storage', fn);
  return () => {
    listeners.delete(fn);
    window.removeEventListener('storage', fn);
  };
};
export function useReminderSettings() {
  return useSyncExternalStore(subscribe, readNow, readNow);
}
function save(next: ReminderSettings) {
  const s = storage();
  const ok = s ? saveReminderSettings(s, next) : false;
  listeners.forEach((fn) => fn());
  return ok;
}

// ---------- what this device can do ----------

type Support = 'background' | 'install' | 'none';
function isStandalone() {
  try {
    return window.matchMedia('(display-mode: standalone)').matches;
  } catch {
    return false;
  }
}
function support(): Support {
  if (typeof window === 'undefined' || !('Notification' in window) || !('serviceWorker' in navigator) || !('PeriodicSyncManager' in window)) return 'none';
  return isStandalone() ? 'background' : 'install';
}
const permissionNow = () => (typeof window !== 'undefined' && 'Notification' in window ? Notification.permission : 'denied');

const cacheUrl = (path: string) => new URL(import.meta.env.BASE_URL + path, window.location.origin).href;
type SyncRegistration = ServiceWorkerRegistration & { periodicSync?: { register: (tag: string, o: { minInterval: number }) => Promise<void>; unregister: (tag: string) => Promise<void> } };
async function registration(): Promise<SyncRegistration | null> {
  try {
    return ((await navigator.serviceWorker?.getRegistration()) as SyncRegistration | undefined) ?? null;
  } catch {
    return null;
  }
}

/** Writes the summary for the service worker while reminders are on; removes it (and the background sync) otherwise. */
export async function syncReminderSummary(read: ReadSettings, lang: 'tr' | 'en', subjectName: (s: string) => string) {
  if (typeof caches === 'undefined') return;
  const on = read.readable && read.settings.on;
  try {
    if (!on) {
      if (await caches.has(REMINDER_CACHE)) await caches.delete(REMINDER_CACHE);
      await (await registration())?.periodicSync?.unregister(REMINDER_SYNC_TAG).catch(() => {});
      return;
    }
    const today = getTodayKey();
    const facts = reminderFacts(readHomeTodayRaw(storage()), today, subjectName);
    const summary = buildSummary(read.settings, facts, today, lang);
    const cache = await caches.open(REMINDER_CACHE);
    await cache.put(cacheUrl(REMINDER_SUMMARY_PATH), new Response(JSON.stringify(summary), { headers: { 'Content-Type': 'application/json' } }));
    const reg = await registration();
    if (reg?.periodicSync && support() === 'background' && permissionNow() === 'granted') {
      await reg.periodicSync.register(REMINDER_SYNC_TAG, { minInterval: 60 * 60 * 1000 }).catch(() => {});
    }
  } catch {
    /* the browser refused the cache; the home page card still works */
  }
}

/** Once in App.tsx: after every page change, a return to the tab and a setting change. Writes nothing to localStorage. */
export function ReminderKeeper() {
  const { lang, subject } = useI18n();
  const [location] = useLocation();
  const read = useReminderSettings();
  useEffect(() => {
    void syncReminderSummary(read, lang, subject);
  }, [read, lang, subject, location]);
  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === 'hidden') void syncReminderSummary(readNow(), lang, subject);
    };
    document.addEventListener('visibilitychange', onHide);
    return () => document.removeEventListener('visibilitychange', onHide);
  }, [lang, subject]);
  return null;
}

// ---------- Study Planner box ----------

const card = 'rounded-[16px] border border-[#dee8e5] bg-[#ffffff] p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,61,58,.05),0_6px_20px_rgba(15,61,58,.06)]';
const HOUR_SUFFIX_TR: Record<ReminderHour, string> = { 18: 'den', 19: 'dan', 20: 'den', 21: 'den' };

export function ReminderBox() {
  const { t, lang } = useI18n();
  const read = useReminderSettings();
  const [hour, setHour] = useState<ReminderHour>(read.settings.hour);
  const [permission, setPermission] = useState(permissionNow);
  const [testSent, setTestSent] = useState(false);
  const can = useMemo(support, []);
  const on = read.readable && read.settings.on;
  useEffect(() => setHour(read.settings.hour), [read.settings.hour]);

  const turnOn = async () => {
    save({ ...read.settings, on: true, hour });
    if (can !== 'none' && permissionNow() === 'default') {
      try {
        setPermission(await Notification.requestPermission());
      } catch {
        setPermission(permissionNow());
      }
    }
  };
  const chooseHour = (h: ReminderHour) => {
    setHour(h);
    if (on) save({ ...read.settings, hour: h });
  };
  const sendTest = async () => {
    const T = REMINDER_TEXTS[lang];
    const options = { body: T.testBody, icon: `${import.meta.env.BASE_URL}icons/icon-192.png`, tag: 'study-reminder-test' };
    try {
      const reg = await registration();
      if (reg) await reg.showNotification(T.testTitle, options);
      else new Notification(T.testTitle, options);
      setTestSent(true);
    } catch {
      setTestSent(true);
    }
  };

  const hourLabel = (h: number) => `${h}:00`;
  const note = can === 'background' ? 'reminder.noteInstalled' : can === 'install' ? 'reminder.noteInstall' : 'reminder.noteNoNotify';

  return (
    <section className={card} data-testid="reminder-box" data-on={on ? 'true' : 'false'} data-support={can}>
      <div className="flex items-start gap-3.5">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-[#e0f7f4] text-[#26726d]"><Bell size={19} /></span>
        <div className="min-w-0 flex-1">
          <h2 className="font-display no-mark text-[18px] font-bold tracking-[-.015em] text-[#1f4b4c]">{t('reminder.title')}</h2>
          {!read.readable ? (
            <p className="mt-2 text-[14px] leading-relaxed text-[#8a4a1c]" data-testid="reminder-cannot-read">{t('reminder.cannotRead')}</p>
          ) : (
            <>
              {on ? (
                <p className="mt-2">
                  <span className="inline-block rounded-full bg-[#e7f5ee] px-3 py-1 text-[13px] font-bold text-[#24613f]" data-testid="reminder-on">
                    {t('reminder.onBadge', { hour: lang === 'tr' ? `${hourLabel(read.settings.hour)}’${HOUR_SUFFIX_TR[read.settings.hour]}` : hourLabel(read.settings.hour) })}
                  </span>
                </p>
              ) : (
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#4f6068]">{t('reminder.intro')}</p>
              )}
              {on && (
                <>
                  <p className="mt-3 text-[14px] font-bold text-[#1f4b4c]">{t('reminder.whenTitle')}</p>
                  <ul className="mt-1.5 space-y-1 text-[14px] leading-relaxed text-[#4f6068]" data-testid="reminder-when">
                    {(['reminder.when1', 'reminder.when2', 'reminder.when3', 'reminder.when4'] as const).map((key) => (
                      <li key={key}>✓ {t(key)}</li>
                    ))}
                  </ul>
                </>
              )}
              <p className="mt-3 text-[14px] font-bold text-[#1f4b4c]" id="reminder-hour-label">{on ? t('reminder.hour') : t('reminder.hourLabel')}</p>
              <div className="mt-2 flex flex-wrap gap-2" role="group" aria-labelledby="reminder-hour-label">
                {REMINDER_HOURS.map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => chooseHour(h)}
                    aria-pressed={hour === h}
                    data-testid={`button-reminder-hour-${h}`}
                    className={`min-h-[44px] rounded-[10px] border px-4 text-[15px] font-semibold tabular-nums transition ${hour === h ? 'border-[#1f6f6a] bg-[#1f6f6a] text-[#ffffff]' : 'border-[#dee8e5] bg-[#ffffff] text-[#1f4b4c] hover:border-[#9fcfc9]'}`}
                  >
                    {hourLabel(h)}
                  </button>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {on ? (
                  <>
                    {permission === 'granted' && can !== 'none' && (
                      <button type="button" onClick={sendTest} data-testid="button-reminder-test" className="min-h-[44px] rounded-[10px] border border-[#1f6f6a] bg-[#ffffff] px-4 text-[15px] font-bold text-[#1f6f6a] hover:bg-[#eff7f5]">
                        {t('reminder.test')}
                      </button>
                    )}
                    <button type="button" onClick={() => save({ ...read.settings, on: false })} data-testid="button-reminder-off" className="min-h-[44px] rounded-[10px] border border-[#dee8e5] bg-[#ffffff] px-4 text-[15px] font-bold text-[#1f4b4c] hover:border-[#9fcfc9]">
                      {t('reminder.turnOff')}
                    </button>
                  </>
                ) : (
                  <button type="button" onClick={turnOn} data-testid="button-reminder-on" className="min-h-[44px] rounded-[10px] bg-[#a35325] px-5 text-[15px] font-bold text-[#ffffff] hover:bg-[#8e4720]">
                    {t('reminder.turnOn')}
                  </button>
                )}
              </div>
              {testSent && <p className="mt-2 text-[13px] text-[#4f6068]" data-testid="reminder-test-sent" role="status">{t('reminder.testSent')}</p>}
              {on && permission === 'denied' && can !== 'none' && (
                <p className="mt-2 text-[13px] leading-relaxed text-[#8a4a1c]" data-testid="reminder-denied">{t('reminder.denied')}</p>
              )}
              <p className="mt-3 text-[13px] leading-relaxed text-[#4f6068]" data-testid="reminder-note">{t(note)}</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

// ---------- home page card ----------

export function ReminderCard({ today, raw }: { today: string; raw: ReturnType<typeof readHomeTodayRaw> }) {
  const { t, lang, subject } = useI18n();
  const read = useReminderSettings();
  const [hour, setHour] = useState(() => new Date().getHours());
  useEffect(() => {
    const timer = window.setInterval(() => setHour(new Date().getHours()), 60_000);
    return () => window.clearInterval(timer);
  }, []);
  const message = useMemo(
    () => (read.readable ? cardNow(read.settings, reminderFacts(raw, today, subject), today, hour, lang) : null),
    [read, raw, today, hour, lang, subject],
  );
  if (!message) return null;
  return (
    <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-[16px] border border-[#f0d6bd] bg-[#fdf1e5] px-4 py-4 sm:px-5" data-testid="home-reminder" data-kind={message.kind} role="status">
      <Bell size={22} className="shrink-0 text-[#a35325]" aria-hidden="true" />
      <div className="min-w-[200px] flex-1">
        <p className="text-[16px] font-bold text-[#1f4b4c]" data-testid="home-reminder-title">{message.title}</p>
        <p className="mt-0.5 text-[14px] leading-relaxed text-[#4f6068]" data-testid="home-reminder-body">{message.body}</p>
      </div>
      <Link href={`/${message.url}`} className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#a35325] px-4 text-[15px] font-bold text-[#ffffff] hover:bg-[#8e4720]" data-testid="home-reminder-go">
        {message.kind === 'exam' ? t('reminder.goExam') : t('reminder.goQuiz')} <ArrowRight size={16} />
      </Link>
      <button type="button" onClick={() => save({ ...read.settings, hiddenDay: today })} className="min-h-[44px] rounded-[10px] px-3 text-[15px] font-semibold text-[#4f6068] hover:bg-[#f6e3d0]" data-testid="button-home-reminder-hide">
        {t('reminder.hide')}
      </button>
    </div>
  );
}
