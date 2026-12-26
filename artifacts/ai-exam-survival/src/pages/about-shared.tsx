// Stage 36B: parts of the About page that the rest of the app needs right away (the saved-data key list for backups and
// keeping data, and the footer link), kept apart so the About page itself loads only when it is opened.
import { Link } from 'wouter';
import { useI18n } from '@/i18n/i18n';
import { GUIDE_KEY } from '@/guide/guide-model';

/** Contact address (teacher approved, Stage 17). */
export const CONTACT_EMAIL = 'aiexamsurvival@gmail.com';

/** Every key this app saves in the browser (see CLAUDE.md "Saved data"). */
export const APP_STORAGE_KEYS = [
  'ai-exam-survival:study-planner:v1',
  'ai-exam-survival:quiz-center:v1',
  'ai-exam-survival:flashcards:v1',
  'ai-exam-survival:exam-calendar:v1',
  'ai-exam-survival:exam-prep:v1',
  'ai-exam-survival:study-coach:v1',
  'ai-exam-survival:focus:v1',
  'ai-exam-survival:language:v1',
  'ai-exam-survival:exam-mode:v1',
  GUIDE_KEY,
  // Stage 29A: questions solved again in the wrong-answer notebook
  'ai-exam-survival:mistakes:v1',
  // Stage 29C: light / dark choice
  'ai-exam-survival:theme:v1',
  // Stage 37: New Year theme turned off / on with the ❄ button
  'ai-exam-survival:season:v1',
  'ai-exam-survival:reminders:v1',
] as const;

export function FooterAboutLink() {
  const { t } = useI18n();
  return (
    <>
      {' · '}
      <Link href="/about" className="inline-block py-1 font-bold text-[#26726d] underline-offset-2 hover:underline" data-testid="link-footer-about">
        {t('about.footerLink')}
      </Link>
    </>
  );
}
