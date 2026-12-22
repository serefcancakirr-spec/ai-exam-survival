// Stage 35C: focus mode (teacher chose 1B = focus timer + Quiz Center + practice exam, 2A = nothing saved, 3A = screen pinning
// steps inside the focus mode box). Pure and tested. A web page cannot lock the tablet: focus mode asks for full screen,
// keeps the screen on (Screen Wake Lock) and counts how often the student left the page. Nothing is saved.

/** Where focus mode was started; it ends by itself when that block, quiz or exam ends. */
export type FocusSource = 'timer' | 'quiz' | 'exam';
export type FocusEnd = FocusSource | 'manual';

export type FocusModeState = {
  active: boolean;
  source: FocusSource | null;
  /** Times the page was hidden (another app or tab) while focus mode was on. */
  leaves: number;
  /** The page was hidden and the student has come back: show "Tekrar hoş geldin!". */
  welcomeBack: boolean;
  /** Shown after focus mode ends, until closed. */
  summary: { end: FocusEnd; leaves: number; minutes?: number } | null;
};

export type FocusEvent =
  | { type: 'start'; source: FocusSource }
  | { type: 'hidden' }
  | { type: 'visible' }
  | { type: 'continue' }
  | { type: 'stop'; end: FocusEnd; minutes?: number }
  | { type: 'closeSummary' };

export const INITIAL_FOCUS_MODE: FocusModeState = { active: false, source: null, leaves: 0, welcomeBack: false, summary: null };

export function focusModeReducer(state: FocusModeState, event: FocusEvent): FocusModeState {
  switch (event.type) {
    case 'start':
      return state.active ? state : { active: true, source: event.source, leaves: 0, welcomeBack: false, summary: null };
    case 'hidden':
      return state.active ? { ...state, leaves: state.leaves + 1, welcomeBack: false } : state;
    case 'visible':
      return state.active && state.leaves > 0 ? { ...state, welcomeBack: true } : state;
    case 'continue':
      return { ...state, welcomeBack: false };
    case 'stop':
      // A block, quiz or exam that ends only stops focus mode it started itself; "Odaktan çık" always stops it.
      if (!state.active || (event.end !== 'manual' && event.end !== state.source)) return state;
      return { ...INITIAL_FOCUS_MODE, summary: { end: event.end, leaves: state.leaves, ...(event.minutes ? { minutes: event.minutes } : {}) } };
    case 'closeSummary':
      return { ...state, summary: null };
    default:
      return state;
  }
}

/** Translation key and values of the end message, e.g. "25 dakikalık odak bloğu bitti. Bu blokta odaktan 0 kez çıktın. Harika!" */
export function summaryMessage(summary: NonNullable<FocusModeState['summary']>) {
  const key =
    summary.end === 'timer' && summary.minutes
      ? 'focusMode.summaryTimer'
      : summary.end === 'quiz'
        ? 'focusMode.summaryQuiz'
        : summary.end === 'exam'
          ? 'focusMode.summaryExam'
          : 'focusMode.summaryManual';
  return { key, vars: { count: summary.leaves, minutes: summary.minutes ?? 0 }, great: summary.leaves === 0 } as const;
}

/** The Android screen pinning steps shown in the box "Tableti tamamen kilitlemek ister misin?" (translation keys, in order). */
export const PINNING_STEPS = ['focusMode.pin1', 'focusMode.pin2', 'focusMode.pin3', 'focusMode.pin4'] as const;
