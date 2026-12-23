// Each tool's page lives in its own file; this file only connects the routes in App.tsx to them.
// Stage 36B: every page is loaded only when it is opened (React.lazy), so the first visit downloads far less.
// While a page loads for the first time, PageLoading ("Yükleniyor…", teacher's choice) stands in its place.
import { lazy } from 'react';
import { useI18n } from '@/i18n/i18n';

export const StudyPlannerPage = lazy(() => import('./study-planner-page'));
export const QuizCenterPage = lazy(() => import('./quiz-center-page'));
export const SmartFlashcardsPage = lazy(() => import('./smart-flashcards-page'));
export const AiStudyCoachPage = lazy(() => import('./ai-study-coach-page'));
export const ProgressTrackerPage = lazy(() => import('./progress-tracker-page'));
export const ExamCalendarPage = lazy(() => import('./exam-calendar-page'));
export const AboutPage = lazy(() => import('./about-page'));
export const DictionaryPage = lazy(() => import('./dictionary-page'));

export function PageLoading() {
  const { t } = useI18n();
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4" role="status" aria-live="polite" data-testid="page-loading">
      <div className="flex items-center gap-3 text-[14px] font-semibold text-[#4d5b61]">
        <span
          className="h-5 w-5 animate-spin rounded-full border-2 border-[#dee8e5] border-t-[#2b807a] motion-reduce:animate-none"
          aria-hidden="true"
        />
        {t('common.loading')}
      </div>
    </div>
  );
}
