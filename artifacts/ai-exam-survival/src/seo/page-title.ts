// Stage 36A: each page has its own tab title ("Test Merkezi – AI Exam Survival"), in the language in use.
// The home page keeps the plain name. Pure, tested (stage36a-model).
import type { MessageKey } from '@/i18n/translations-en';

export const SITE_NAME = 'AI Exam Survival';

const PAGE_TITLE_KEYS: Record<string, MessageKey> = {
  '/study-planner': 'nav.studyPlanner',
  '/quiz-center': 'nav.quizCenter',
  '/smart-flashcards': 'nav.smartFlashcards',
  '/ai-study-coach': 'nav.aiStudyCoach',
  '/progress-tracker': 'nav.progressTracker',
  '/exam-calendar': 'nav.examCalendar',
  '/dictionary': 'nav.dictionary',
  '/about': 'about.title',
};

/** The tab title of a page (`path` inside the site, without the base path). */
export function pageTitle(path: string, t: (key: MessageKey) => string): string {
  const clean = path.replace(/\/+$/, '') || '/';
  if (clean === '/') return SITE_NAME;
  const key = PAGE_TITLE_KEYS[clean] ?? 'title.notFound';
  return `${t(key)} – ${SITE_NAME}`;
}
