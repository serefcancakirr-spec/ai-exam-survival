// Stage 35C: focus mode. `FocusModeProvider` (once in App.tsx) keeps the state for every page; `FocusModeBox` is the
// "Odak modunu başlat" button with the screen pinning steps (focus timer, quiz in progress, practice exam);
// `FocusModeLayer` shows the bar while focus mode is on, "Tekrar hoş geldin!" after leaving, and the end message.
// Full screen and the screen wake lock are asked for only after a tap; when the browser refuses, focus mode still works.
// Nothing is saved.
import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from 'react';
import { Lock, Maximize2, ShieldCheck, X } from 'lucide-react';
import { Menti } from '@/components/menti';
import { useI18n } from '@/i18n/i18n';
import type { MessageKey } from '@/i18n/translations-en';
import { INITIAL_FOCUS_MODE, PINNING_STEPS, focusModeReducer, summaryMessage, type FocusEnd, type FocusModeState, type FocusSource } from './focus-mode-model';

type WakeLockLike = { release: () => Promise<void> };
type FocusModeApi = {
  state: FocusModeState;
  start: (source: FocusSource) => void;
  stop: (end: FocusEnd, minutes?: number) => void;
};

const FocusModeContext = createContext<FocusModeApi>({ state: INITIAL_FOCUS_MODE, start: () => {}, stop: () => {} });
export const useFocusMode = () => useContext(FocusModeContext);

function enterFullscreen() {
  const root = document.documentElement as HTMLElement & { webkitRequestFullscreen?: () => void };
  try {
    if (document.fullscreenElement) return;
    if (root.requestFullscreen) root.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
    else root.webkitRequestFullscreen?.();
  } catch {
    // not offered (e.g. iPhone): focus mode works without it
  }
}
function leaveFullscreen() {
  try {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  } catch {
    // nothing to do
  }
}

export function FocusModeProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(focusModeReducer, INITIAL_FOCUS_MODE);
  const wakeLock = useRef<WakeLockLike | null>(null);

  const askWakeLock = useCallback(() => {
    const nav = navigator as Navigator & { wakeLock?: { request: (type: 'screen') => Promise<WakeLockLike> } };
    if (!nav.wakeLock || wakeLock.current) return;
    nav.wakeLock
      .request('screen')
      .then((lock) => {
        wakeLock.current = lock;
      })
      .catch(() => {});
  }, []);
  const dropWakeLock = useCallback(() => {
    wakeLock.current?.release().catch(() => {});
    wakeLock.current = null;
  }, []);

  const start = useCallback(
    (source: FocusSource) => {
      dispatch({ type: 'start', source });
      enterFullscreen();
      askWakeLock();
    },
    [askWakeLock],
  );
  const stop = useCallback(
    (end: FocusEnd, minutes?: number) => {
      dispatch({ type: 'stop', end, minutes });
    },
    [],
  );

  // Leaving the page (another app or tab) is counted; the screen lock is asked for again on return (the browser drops it).
  useEffect(() => {
    if (!state.active) return undefined;
    const onChange = () => {
      if (document.visibilityState === 'hidden') {
        wakeLock.current = null;
        dispatch({ type: 'hidden' });
      } else {
        dispatch({ type: 'visible' });
        askWakeLock();
      }
    };
    document.addEventListener('visibilitychange', onChange);
    return () => document.removeEventListener('visibilitychange', onChange);
  }, [state.active, askWakeLock]);

  // When focus mode ends: leave full screen and let the screen sleep again.
  useEffect(() => {
    if (state.active) return;
    leaveFullscreen();
    dropWakeLock();
  }, [state.active, dropWakeLock]);

  const api = useMemo(() => ({ state, start, stop }), [state, start, stop]);
  return (
    <FocusModeContext.Provider value={api}>
      {children}
      <FocusModeLayer dispatchContinue={() => dispatch({ type: 'continue' })} closeSummary={() => dispatch({ type: 'closeSummary' })} />
    </FocusModeContext.Provider>
  );
}

function FocusModeLayer({ dispatchContinue, closeSummary }: { dispatchContinue: () => void; closeSummary: () => void }) {
  const { t } = useI18n();
  const { state, stop } = useFocusMode();
  const [fullscreen, setFullscreen] = useState(false);
  useEffect(() => {
    const on = () => setFullscreen(Boolean(document.fullscreenElement));
    on();
    document.addEventListener('fullscreenchange', on);
    return () => document.removeEventListener('fullscreenchange', on);
  }, []);
  const canFullscreen = typeof document !== 'undefined' && Boolean(document.documentElement.requestFullscreen) && document.fullscreenEnabled !== false;

  return (
    <>
      {state.active && (
        <div
          className="fixed left-1/2 top-[82px] z-40 flex max-w-[calc(100vw-2rem)] -translate-x-1/2 flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-full border border-[#dee8e5] bg-[#ffffff] px-4 py-2 text-[12px] font-bold text-[#1d4547] shadow-[0_6px_20px_rgba(15,61,58,.12)]"
          role="status"
          data-testid="focus-mode-bar"
        >
          <span className="inline-flex items-center gap-1.5 text-[#26716c]"><ShieldCheck size={15} aria-hidden="true" /> {t('focusMode.on')}</span>
          <span data-testid="focus-mode-leaves">{t('focusMode.leaves', { count: state.leaves })}</span>
          {canFullscreen && !fullscreen && (
            <button type="button" onClick={enterFullscreen} className="inline-flex min-h-9 items-center gap-1 rounded-full px-2 text-[#26726d] underline-offset-2 hover:underline" data-testid="button-focus-mode-fullscreen">
              <Maximize2 size={13} aria-hidden="true" /> {t('focusMode.fullscreen')}
            </button>
          )}
          <button type="button" onClick={() => stop('manual')} className="inline-flex min-h-9 items-center gap-1 rounded-full bg-[#f2f9f7] px-3 text-[#20605c] hover:bg-[#e5f8f6]" data-testid="button-focus-mode-stop">
            <X size={13} aria-hidden="true" /> {t('focusMode.stop')}
          </button>
        </div>
      )}

      {(state.welcomeBack || state.summary) && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#0f2f30]/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="focus-mode-dialog-title"
            className="w-full max-w-[420px] rounded-[16px] border border-[#dee8e5] bg-[#ffffff] p-5 text-[#1d4547] shadow-[0_16px_36px_rgba(15,61,58,.2)]"
            data-testid={state.welcomeBack ? 'focus-mode-return' : 'focus-mode-summary'}
          >
            <h2 id="focus-mode-dialog-title" className="font-display text-[19px] font-extrabold text-[#1f4b4c]">
              {state.welcomeBack ? t('focusMode.returnTitle') : t('focusMode.summaryTitle')}
            </h2>
            <div className="mt-3">
              {state.welcomeBack ? (
                <Menti pose="encourage" size={72} message={t('focusMode.returnText', { count: state.leaves })} testId="menti-focus-mode" />
              ) : (
                (() => {
                  const m = summaryMessage(state.summary!);
                  const text = `${t(m.key as MessageKey, m.vars)}${m.great ? ` ${t('focusMode.great')}` : ''}`;
                  return <Menti pose={m.great ? 'cheer' : 'encourage'} size={72} message={text} testId="menti-focus-mode" />;
                })()
              )}
            </div>
            <button
              type="button"
              autoFocus
              onClick={state.welcomeBack ? dispatchContinue : closeSummary}
              className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-[10px] bg-[#2b807a] px-5 text-[13px] font-extrabold text-white hover:bg-[#297a75]"
              data-testid={state.welcomeBack ? 'button-focus-mode-continue' : 'button-focus-mode-close'}
            >
              {state.welcomeBack ? t('focusMode.continue') : t('focusMode.close')}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/** "Odak modunu başlat" + the Android screen pinning steps. Shown in the focus timer, a quiz in progress and a practice exam. */
export function FocusModeBox({ source, onStart, compact = false }: { source: FocusSource; onStart?: () => void; compact?: boolean }) {
  const { t } = useI18n();
  const { state, start } = useFocusMode();
  // The steps are put on the page only while the box is open (a closed box's hidden text would still take up room).
  const [pinOpen, setPinOpen] = useState(false);
  return (
    <div className={`${compact ? '' : 'mt-4 rounded-[12px] border border-[#dee8e5] bg-[#fbfdfc] p-4'}`} data-testid={`focus-mode-box-${source}`}>
      {!compact && <p className="text-[13px] font-bold text-[#1f4b4c]">{t('focusMode.title')}</p>}
      {!compact && <p className="mt-1 text-[12px] leading-relaxed text-[#4d5b61]">{t(`focusMode.intro.${source}` as MessageKey)}</p>}
      <div className={`${compact ? '' : 'mt-3'} flex flex-wrap items-center gap-2`}>
        <button
          type="button"
          disabled={state.active}
          onClick={() => {
            start(source);
            onStart?.();
          }}
          className="inline-flex min-h-10 items-center gap-2 rounded-[10px] border border-[#2f8e87] bg-[#ffffff] px-4 text-[12px] font-extrabold text-[#20605c] hover:bg-[#f0fbfa] disabled:cursor-not-allowed disabled:opacity-60"
          data-testid={`button-focus-mode-start-${source}`}
        >
          <ShieldCheck size={15} aria-hidden="true" /> {state.active ? t('focusMode.on') : t('focusMode.start')}
        </button>
      </div>
      <details className="mt-3 text-[12px] text-[#4d5b61]" onToggle={(event) => setPinOpen(event.currentTarget.open)} data-testid={`focus-pinning-guide-${source}`}>
        <summary className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 font-bold text-[#26726d]">
          <Lock size={13} aria-hidden="true" /> {t('focusMode.pinTitle')}
        </summary>
        {pinOpen && (
          <>
            <p className="mt-2 leading-relaxed">{t('focusMode.pinIntro')}</p>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5 leading-relaxed">
              {PINNING_STEPS.map((key) => (
                <li key={key}>{t(key)}</li>
              ))}
            </ol>
            <p className="mt-2 leading-relaxed text-[#586871]">{t('focusMode.pinNote')}</p>
          </>
        )}
      </details>
    </div>
  );
}
