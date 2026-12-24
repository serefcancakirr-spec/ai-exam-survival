import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Menu,
  X,
} from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { scrollToSectionSoon } from '@/components/scroll-manager';
import LanguageSwitch from '@/components/language-switch';
import ThemeSwitch from '@/theme/theme-switch';
import { SeasonButton } from '@/season/season';
import { useI18n } from '@/i18n/i18n';
import type { MessageKey } from '@/i18n/translations-en';

const desktopLinks = [
  { id: 'study-planner', label: 'nav.studyPlanner', href: '/study-planner' },
  { id: 'quiz-center', label: 'nav.quizCenter', href: '/quiz-center' },
  { id: 'smart-flashcards', label: 'nav.flashcardsShort', href: '/smart-flashcards' },
  { id: 'dictionary', label: 'nav.dictionary', href: '/dictionary' },
] satisfies Array<{ id: string; label: MessageKey; href: string }>;

const toolLinks = [
  { id: 'study-planner', label: 'nav.studyPlanner', href: '/study-planner' },
  { id: 'quiz-center', label: 'nav.quizCenter', href: '/quiz-center' },
  { id: 'smart-flashcards', label: 'nav.smartFlashcards', href: '/smart-flashcards' },
  { id: 'ai-study-coach', label: 'nav.aiStudyCoach', href: '/ai-study-coach' },
  { id: 'progress-tracker', label: 'nav.progressTracker', href: '/progress-tracker' },
  { id: 'exam-calendar', label: 'nav.examCalendar', href: '/exam-calendar' },
  { id: 'dictionary', label: 'nav.dictionary', href: '/dictionary' },
] satisfies Array<{ id: string; label: MessageKey; href: string }>;

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();
  const { t } = useI18n();
  const closeMenu = () => setMenuOpen(false);
  const goToAllTools = () => {
    setMenuOpen(false);
    scrollToSectionSoon('all-tools');
  };

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e1efee] bg-[#ffffff]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[74px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          onClick={closeMenu}
          aria-label={t('nav.homeAria')}
          className="flex items-center gap-3"
          data-testid="link-home"
        >
          <span className="grid h-10 w-10 place-items-center rounded-[12px] bg-[#1e5956] text-white">
            <GraduationCap size={22} strokeWidth={1.8} />
          </span>
          <span className="font-display text-[17px] font-extrabold tracking-[-.015em] text-[#1d4748]">
            AI Exam<span className="text-[#24716c]"> Survival</span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label={t('nav.main')}
        >
          {desktopLinks.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="whitespace-nowrap text-[13px] font-semibold text-[#586871] transition-colors hover:text-[#26726d]"
              data-testid={`link-nav-${item.id}`}
            >
              {t(item.label)}
            </Link>
          ))}
          <Link
            href="/#all-tools"
            onClick={goToAllTools}
            className="whitespace-nowrap text-[13px] font-semibold text-[#586871] transition-colors hover:text-[#26726d]"
            data-testid="link-nav-all-tools"
          >
            {t('nav.moreTools')}
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <SeasonButton />
          <ThemeSwitch />
          <LanguageSwitch />
          <Link
            href="/#all-tools"
            onClick={goToAllTools}
            // Stage 35B (teacher's choice): hidden on 1024–1279 px screens so "Sözlük" fits in the top bar; "Diğer araçlar" goes to the same place.
            className="hidden items-center gap-2 rounded-full bg-[#2b807a] px-5 py-3 text-[13px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#297a75] sm:inline-flex lg:hidden xl:inline-flex"
            data-testid="link-explore-tools"
          >
            {t('nav.exploreTools')} <ArrowRight size={15} />
          </Link>
          <button
            type="button"
            aria-label={menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid h-11 w-11 place-items-center rounded-[12px] border border-[#dee8e5] bg-[#ffffff] text-[#214f51] lg:hidden"
            data-testid="button-mobile-menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-[#e1efee] bg-[#ffffff] px-5 pb-5 pt-3 lg:hidden"
          aria-label={t('nav.mobile')}
        >
          <Link
            href="/"
            onClick={closeMenu}
            className="flex min-h-12 items-center justify-between border-b border-[#e1efee] text-sm font-bold text-[#214f51]"
            data-testid="link-mobile-home"
          >
            {t('nav.home')} <ArrowUpRight size={16} />
          </Link>
          {toolLinks.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              onClick={closeMenu}
              className="flex min-h-12 items-center justify-between border-b border-[#e1efee] text-sm font-semibold text-[#20605c]"
              data-testid={`link-mobile-${item.id}`}
            >
              {t(item.label)} <ArrowUpRight size={16} />
            </Link>
          ))}
          <SeasonButton variant="menu" />
          <Link
            href="/#all-tools"
            onClick={goToAllTools}
            className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-[12px] bg-[#2b807a] text-sm font-bold text-white"
            data-testid="link-mobile-explore"
          >
            {t('nav.browseAll')} <ArrowRight size={16} />
          </Link>
        </nav>
      )}
    </header>
  );
}
