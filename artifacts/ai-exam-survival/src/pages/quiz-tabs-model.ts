// Stage 36C: Quiz Center tabs (pure, tested). Teacher chose 1A = one row that scrolls sideways on phones,
// 2B = the open tab is written in the address (/quiz-center#deneme), 3B = "Deneme sınavı" second. Nothing is saved.
export const QUIZ_TABS = ['test', 'deneme', 'yazili', 'karne', 'defter', 'gecmis'] as const;
export type QuizTab = (typeof QUIZ_TABS)[number];

export const isQuizTab = (value: string): value is QuizTab => (QUIZ_TABS as readonly string[]).includes(value);

/** The tabs shown: "Yazılıya hazırlık" and "Ünite karnem" only when the chosen grade and subject have them. */
export function visibleTabs(has: { prep: boolean; report: boolean }): QuizTab[] {
  return QUIZ_TABS.filter((tab) => (tab === 'yazili' ? has.prep : tab === 'karne' ? has.report : true));
}

/** The tab named in the address (#deneme), else "Test çöz"; an unfinished practice exam always opens "Deneme sınavı". */
export function initialTab(hash: string, examInProgress: boolean): QuizTab {
  if (examInProgress) return 'deneme';
  const key = decodeURIComponent(hash.replace(/^#/, '')).trim().toLowerCase();
  return isQuizTab(key) ? key : 'test';
}

/** A tab that is not shown for the chosen grade and subject falls back to "Test çöz". */
export const shownTab = (tab: QuizTab, tabs: QuizTab[]): QuizTab => (tabs.includes(tab) ? tab : 'test');

/** The address part for a tab: "Test çöz" has none. */
export const hashOf = (tab: QuizTab) => (tab === 'test' ? '' : `#${tab}`);
