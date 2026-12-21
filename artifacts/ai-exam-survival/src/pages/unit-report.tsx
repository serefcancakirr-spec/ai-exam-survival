// Stage 32: "Ünite karnem" card in Quiz Center (grade 8 only). Read only: shows, per unit of the chosen subject, how many
// questions were answered and how many were right (Quiz Center attempts + LGS practice exams; logic in unit-report-model.ts).
// "Bu üniteyi çalış" only chooses the unit in the quiz setup; nothing is saved.
import { useMemo, useState } from 'react';
import { ClipboardList, Play } from 'lucide-react';
import { useI18n } from '@/i18n/i18n';
import type { MessageKey } from '@/i18n/translations-en';
import { topicName } from '@/i18n/content';
import type { QuizSubject } from './quiz-question-bank';
import { EXAM_STORAGE_KEY, readExamData, type ExamResult } from './exam-mode-model';
import { NEEDS_WORK_BELOW, STRONG_AT, TOPIC_MIN_ANSWERS } from './progress-tracker-model';
import { buildUnitReport, type ReportAttempt, type UnitRow } from './unit-report-model';

const card =
  'rounded-[16px] border border-[#dee8e5] bg-[#ffffff] p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,61,58,.05),0_6px_20px_rgba(15,61,58,.06)]';
const button =
  'inline-flex min-h-10 items-center justify-center gap-1.5 rounded-[10px] border border-[#dbece9] bg-[#ffffff] px-3.5 text-[12px] font-bold text-[#26726d] transition-colors hover:border-[#a6e1de]';

const CHIP: Record<Exclude<UnitRow['status'], 'none'>, string> = {
  strong: 'bg-[#e4f5ec] text-[#2b714e]',
  'needs-work': 'bg-[#fdf1e5] text-[#9d5227]',
  'in-between': 'bg-[#e5f8f6] text-[#26726d]',
  'not-enough': 'bg-[#f1f8f6] text-[#596a72]',
};
const BAR: Record<Exclude<UnitRow['status'], 'none'>, string> = {
  strong: 'bg-[#3f9a6c]',
  'needs-work': 'bg-[#d9824a]',
  'in-between': 'bg-[#2b807a]',
  'not-enough': 'bg-[#9fb3b0]',
};

function loadExams(): ExamResult[] {
  try {
    return readExamData(window.localStorage.getItem(EXAM_STORAGE_KEY)).data.results;
  } catch {
    return [];
  }
}

export function UnitReport({
  subject,
  attempts,
  onStudy,
}: {
  subject: QuizSubject;
  attempts: ReportAttempt[];
  onStudy: (topic: string) => void;
}) {
  const { t, lang, locale, subject: subjectName } = useI18n();
  const [exams] = useState(loadExams);
  const rows = useMemo(() => buildUnitReport(subject, attempts, exams), [subject, attempts, exams]);
  const answered = rows.some((row) => row.total > 0);
  const date = (iso: string) => new Date(iso).toLocaleDateString(locale, { day: 'numeric', month: 'long' });
  const slug = subject.toLowerCase().replace(/ /g, '-');

  return (
    <section className={card} data-testid="unit-report" data-subject={slug}>
      <div className="flex items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[12px] bg-[#e5f8f6] text-[#26726d]">
          <ClipboardList size={20} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-[#26716c]">{t('report.eyebrow')}</p>
          <h2 className="font-display mt-1 text-[20px] font-extrabold tracking-[-.015em] text-[#1f4b4c] sm:text-[22px]" data-testid="unit-report-title">
            {t('report.title', { subject: subjectName(subject) })}
          </h2>
        </div>
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-[#4d5b61]">{t('report.intro')}</p>
      {!answered && (
        <p className="mt-3 rounded-[12px] bg-[#f2f9f7] px-4 py-3 text-[13px] leading-relaxed text-[#4d5b61]" data-testid="unit-report-empty">
          {t('report.empty')}
        </p>
      )}
      <ul className="mt-4 grid gap-2.5">
        {rows.map((row, i) => (
          <li
            key={row.topic}
            className="flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#dee8e5] bg-[#fbfdfc] px-4 py-3"
            data-testid={`unit-report-row-${i + 1}`}
            data-status={row.status}
          >
            <div className="min-w-0 flex-1 basis-[220px]">
              <p className="text-[13px] font-bold text-[#1f4b4c]">{topicName(row.topic, lang)}</p>
              {row.rate === null ? (
                <p className="mt-0.5 text-[12px] text-[#586871]" data-testid={`unit-report-counts-${i + 1}`}>{t('report.none')}</p>
              ) : (
                <>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-[12px] font-semibold text-[#1a3e3f]" data-testid={`unit-report-counts-${i + 1}`}>
                      {t('report.counts', { total: row.total, correct: row.correct, rate: row.rate })}
                    </span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${CHIP[row.status as keyof typeof CHIP]}`} data-testid={`unit-report-status-${i + 1}`}>
                      {t(`report.status.${row.status}` as MessageKey)}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full max-w-[260px] overflow-hidden rounded-full bg-[#e9f3f1]" aria-hidden="true">
                    <div className={`h-full rounded-full ${BAR[row.status as keyof typeof BAR]}`} style={{ width: `${row.rate}%` }} />
                  </div>
                  {row.lastAt && <p className="mt-1 text-[11px] text-[#586871]">{t('report.last', { date: date(row.lastAt) })}</p>}
                </>
              )}
            </div>
            <button type="button" className={button} onClick={() => onStudy(row.topic)} data-testid={`button-unit-report-study-${i + 1}`}>
              <Play size={13} aria-hidden="true" /> {t('report.study')}
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[12px] text-[#586871]">{t('report.rule', { strong: STRONG_AT, weak: NEEDS_WORK_BELOW, min: TOPIC_MIN_ANSWERS })}</p>
    </section>
  );
}
