import { useI18n } from '@/i18n/i18n';
import type { MessageKey } from '@/i18n/translations-en';
import type { QuizTab } from './quiz-tabs-model';

const LABEL: Record<QuizTab, MessageKey> = {
  test: 'quiz.tab.test',
  deneme: 'quiz.tab.deneme',
  yazili: 'quiz.tab.yazili',
  karne: 'quiz.tab.karne',
  defter: 'quiz.tab.defter',
  gecmis: 'quiz.tab.gecmis',
};

/** Stage 36C: the tab row above the Quiz Center sections (one row, scrolls sideways on narrow screens). */
export function QuizTabs({ tabs, active, mistakes, onChange }: { tabs: QuizTab[]; active: QuizTab; mistakes: number; onChange: (tab: QuizTab) => void }) {
  const { t } = useI18n();
  return (
    <nav
      aria-label={t('quiz.tab.label')}
      className="max-w-full overflow-x-auto rounded-[16px] border border-[#dee8e5] bg-[#ffffff] p-1.5 shadow-[0_1px_2px_rgba(15,61,58,.05),0_6px_20px_rgba(15,61,58,.06)] [scrollbar-width:none]"
      data-testid="quiz-tabs"
    >
      <div role="tablist" className="flex w-max min-w-full gap-2">
        {tabs.map((tab) => {
          const on = tab === active;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls={`quiz-panel-${tab}`}
              onClick={() => onChange(tab)}
              className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[10px] border px-4 text-[13px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b807a] ${
                on ? 'border-[#1d4748] bg-[#1d4748] text-[#ffffff]' : 'border-transparent bg-transparent text-[#1f4b4c] hover:bg-[#eef6f4]'
              }`}
              data-testid={`button-quiz-tab-${tab}`}
            >
              {t(LABEL[tab])}
              {tab === 'defter' && mistakes > 0 && (
                <span
                  className={`rounded-full px-2 py-px text-[12px] ${on ? 'bg-[#ffffff] text-[#1d4748]' : 'bg-[#fde9dc] text-[#8a3d12]'}`}
                  data-testid="quiz-tab-mistakes-count"
                >
                  {mistakes}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
