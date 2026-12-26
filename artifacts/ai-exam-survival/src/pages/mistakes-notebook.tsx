// Stage 29A: "Yanlış defterim" box in Quiz Center (logic in mistakes-model.ts). Lists the questions whose latest answer was
// wrong (or blank in a practice exam), grouped by grade + subject or exam test, and lets the student solve them again.
// Writes only MISTAKES_STORAGE_KEY, and only after a round in which at least one question was solved correctly.
import { useEffect, useMemo, useRef, useState } from 'react';
import { BookMarked, CheckCircle2, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { useI18n } from '@/i18n/i18n';
import type { MessageKey } from '@/i18n/translations-en';
import { localizeQuestion, topicName } from '@/i18n/content';
import { splitYksPrompt } from './quiz-bank-yks12';
import { PassageBlock } from './english-passage-view';
import { TYT_LETTERS } from './tyt-bank';
import { ReportButton } from '@/report/report-error';
import { quizReportQuestion } from '@/report/quiz-report';
import { EXAM_STORAGE_KEY, readExamData, type ExamResult } from './exam-mode-model';
import {
  MISTAKES_ROUND_SIZE,
  MISTAKES_STORAGE_KEY,
  buildNotebook,
  isRight,
  markSolved,
  notebookSize,
  readMistakes,
  roundOf,
  type MistakeEntry,
  type MistakeGroup,
  type MistakesData,
  type SavedAttempt,
} from './mistakes-model';

const card =
  'rounded-[16px] border border-[#dee8e5] bg-[#ffffff] p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,61,58,.05),0_6px_20px_rgba(15,61,58,.06)]';
const button =
  'inline-flex min-h-10 items-center justify-center gap-1.5 rounded-[10px] border border-[#dbece9] bg-[#ffffff] px-4 text-[12px] font-bold text-[#26726d] transition-colors hover:border-[#a6e1de] disabled:cursor-not-allowed disabled:opacity-40';
const primary =
  'inline-flex min-h-10 items-center justify-center gap-1.5 rounded-[10px] bg-[#2b807a] px-4 text-[12px] font-bold text-white transition-colors hover:bg-[#297a75]';

function loadSources(): { exams: ExamResult[]; mistakes: MistakesData; canSave: boolean } {
  try {
    const exams = readExamData(window.localStorage.getItem(EXAM_STORAGE_KEY)).data.results;
    const { data, canSave } = readMistakes(window.localStorage.getItem(MISTAKES_STORAGE_KEY));
    return { exams, mistakes: data, canSave };
  } catch {
    return { exams: [], mistakes: { version: 1, solved: {} }, canSave: false };
  }
}

function useGroupLabel() {
  const { t, subject } = useI18n();
  return (group: MistakeGroup) =>
    group.source === 'quiz'
      ? t('quiz.subjectGrade', { subject: subject(group.subject), grade: group.grade })
      : t(`mistakes.exam.${group.section}` as MessageKey);
}

type Shown = { prompt: string; passage: string; options: { letter: string; text: string }[]; answer: string; explanation: string; topic: string };

function useShown() {
  const { lang } = useI18n();
  return (entry: MistakeEntry): Shown => {
    if (entry.source === 'quiz') {
      const q = localizeQuestion(entry.question, lang);
      const split = splitYksPrompt(q); // Stage 30: grade 12 YKS questions show their reading text like the exams
      return {
        prompt: split.prompt,
        passage: split.passage ?? '',
        options: q.options.map((o) => ({ letter: o.id, text: o.text })),
        answer: q.correctOptionId,
        explanation: q.explanation,
        topic: topicName(q.topic, lang),
      };
    }
    const q = entry.question;
    return {
      prompt: q.prompt,
      passage: q.passage,
      options: q.options.map((text, k) => ({ letter: TYT_LETTERS[k], text })),
      answer: q.answer,
      explanation: q.explanation,
      topic: q.topic,
    };
  };
}

type Round = { group: MistakeGroup; entries: MistakeEntry[] };

export function MistakeNotebook({ attempts, onActiveChange }: { attempts: SavedAttempt[]; onActiveChange: (active: boolean) => void }) {
  const { t, tn } = useI18n();
  const label = useGroupLabel();
  const [sources, setSources] = useState(loadSources);
  const groups = useMemo(() => buildNotebook(attempts, sources.exams, sources.mistakes.solved), [attempts, sources]);
  const [round, setRound] = useState<Round | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => {
    onActiveChange(round !== null);
  }, [round, onActiveChange]);

  const scrollTop = () => top.current?.scrollIntoView({ block: 'start' });

  function start(group: MistakeGroup) {
    setRound({ group, entries: roundOf(group) });
    setAnswers({});
    setIndex(0);
    setFinished(false);
    window.setTimeout(scrollTop, 0);
  }

  function finish() {
    if (!round) return;
    const right = round.entries.filter((e) => isRight(e, answers[e.key])).map((e) => e.key);
    if (right.length > 0 && sources.canSave) {
      const next = markSolved(sources.mistakes, right, new Date(), attempts, sources.exams);
      try {
        window.localStorage.setItem(MISTAKES_STORAGE_KEY, JSON.stringify(next));
        setSources((s) => ({ ...s, mistakes: next }));
      } catch {
        setSources((s) => ({ ...s, canSave: false }));
      }
    }
    setFinished(true);
    window.setTimeout(scrollTop, 0);
  }

  function back() {
    setRound(null);
    setFinished(false);
    setSources(loadSources());
  }

  return (
    <div ref={top} className="scroll-mt-4" data-testid="mistakes-notebook">
      {round === null ? (
        <NotebookList groups={groups} canSave={sources.canSave} onStart={start} label={label} t={t} tn={tn} />
      ) : finished ? (
        <RoundResult round={round} answers={answers} onBack={back} label={label} />
      ) : (
        <RoundQuestion
          round={round}
          index={index}
          chosen={answers[round.entries[index].key]}
          onChoose={(letter) => setAnswers((a) => ({ ...a, [round.entries[index].key]: letter }))}
          onPrevious={() => setIndex((i) => Math.max(0, i - 1))}
          onNext={() => setIndex((i) => Math.min(round.entries.length - 1, i + 1))}
          onFinish={finish}
          onCancel={back}
          label={label}
        />
      )}
    </div>
  );
}

function NotebookList({
  groups,
  canSave,
  onStart,
  label,
  t,
  tn,
}: {
  groups: MistakeGroup[];
  canSave: boolean;
  onStart: (group: MistakeGroup) => void;
  label: (group: MistakeGroup) => string;
  t: ReturnType<typeof useI18n>['t'];
  tn: ReturnType<typeof useI18n>['tn'];
}) {
  const total = notebookSize(groups);
  return (
    <section className={card}>
      <div className="flex items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[12px] bg-[#fdf3e8] text-[#9d5227]">
          <BookMarked size={20} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-[#26716c]">{t('mistakes.eyebrow')}</p>
          <h2 className="font-display mt-1 text-[20px] font-extrabold tracking-[-.015em] text-[#1f4b4c] sm:text-[22px]">{t('mistakes.title')}</h2>
        </div>
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-[#4d5b61]">{t('mistakes.intro')}</p>
      {!canSave && (
        <p className="mt-3 rounded-[12px] border border-[#bcece6] bg-[#f0fbfa] px-3 py-2 text-[12px] font-semibold text-[#26726c]" role="status" data-testid="mistakes-cannot-save">
          {t('mistakes.cannotSave')}
        </p>
      )}
      {total === 0 ? (
        <p className="mt-4 rounded-[12px] bg-[#f2f9f7] px-4 py-3 text-[13px] leading-relaxed text-[#4d5b61]" data-testid="mistakes-empty">
          {t('mistakes.empty')}
        </p>
      ) : (
        <>
          <p className="mt-4 text-[14px] font-bold text-[#1a3e3f]" data-testid="mistakes-total">{tn('mistakes.total', total)}</p>
          <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {groups.map((group) => (
              <li
                key={group.id}
                className="flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#dee8e5] bg-[#fbfdfc] px-4 py-3"
                data-testid={`mistakes-group-${group.id}`}
              >
                <div className="min-w-0">
                  <p className="text-[13px] font-bold text-[#1f4b4c]">{label(group)}</p>
                  <p className="mt-0.5 text-[12px] text-[#586871]" data-testid={`mistakes-count-${group.id}`}>
                    {group.blank === 0
                      ? t('mistakes.countsWrong', { wrong: group.wrong })
                      : group.wrong === 0
                        ? t('mistakes.countsBlank', { blank: group.blank })
                        : t('mistakes.counts', { wrong: group.wrong, blank: group.blank })}
                  </p>
                </div>
                <button type="button" className={primary} onClick={() => onStart(group)} data-testid={`button-mistakes-start-${group.id}`}>
                  <RotateCcw size={14} aria-hidden="true" /> {t('mistakes.start')}
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[12px] text-[#586871]">{t('mistakes.roundNote', { size: MISTAKES_ROUND_SIZE })}</p>
        </>
      )}
    </section>
  );
}

function RoundQuestion({
  round,
  index,
  chosen,
  onChoose,
  onPrevious,
  onNext,
  onFinish,
  onCancel,
  label,
}: {
  round: Round;
  index: number;
  chosen: string | undefined;
  onChoose: (letter: string) => void;
  onPrevious: () => void;
  onNext: () => void;
  onFinish: () => void;
  onCancel: () => void;
  label: (group: MistakeGroup) => string;
}) {
  const { t } = useI18n();
  const shown = useShown();
  const entry = round.entries[index];
  const q = shown(entry);
  const total = round.entries.length;
  const last = index === total - 1;
  return (
    <section className={card} data-testid="mistakes-question">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-[#26716c]">{t('mistakes.title')} · {label(round.group)}</p>
          <h2 className="font-display mt-1 text-[20px] font-extrabold text-[#1f4b4c]" data-testid="mistakes-question-number">
            {t('mistakes.questionOf', { number: index + 1, total })}
          </h2>
        </div>
        <span className="rounded-full bg-[#fdf3e8] px-3 py-1.5 text-[12px] font-bold text-[#9d5227]" data-testid="mistakes-was">
          {entry.status === 'blank' ? t('mistakes.wasBlank') : t('mistakes.wasWrong')}
        </span>
      </div>
      <p className="mt-2 text-[12px] text-[#586871]">{q.topic}</p>
      {entry.source === 'quiz' && <PassageBlock question={entry.question} mode="quiz" />}
      {q.passage && <p className="mt-3 whitespace-pre-line text-[15px] leading-[1.75] text-[#1a3e3f]">{q.passage}</p>}
      <p className="mt-4 whitespace-pre-line text-[16px] font-bold leading-[1.65] text-[#235355]" data-content="quiz">{q.prompt}</p>
      <div className="mt-4 grid gap-2.5">
        {q.options.map((o) => {
          const selected = chosen === o.letter;
          return (
            <button
              key={o.letter}
              type="button"
              aria-pressed={selected}
              onClick={() => onChoose(o.letter)}
              className={`flex min-h-[50px] items-center gap-3 rounded-[14px] border px-3.5 text-left text-[13px] font-semibold leading-relaxed transition-colors ${
                selected ? 'border-[#3dbeb6] bg-[#f0fbfa] text-[#26726d]' : 'border-[#dee8e5] bg-[#ffffff] text-[#5a6b73] hover:border-[#a6e1de]'
              }`}
              data-testid={`button-mistakes-answer-${o.letter}`}
            >
              <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[12px] font-extrabold ${selected ? 'bg-[#2b807a] text-white' : 'bg-[#eff7f6] text-[#58676f]'}`}>
                {o.letter}
              </span>
              <span data-content="quiz">{o.text}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#e9f3f1] pt-4">
        <div className="flex flex-wrap gap-2">
          <button type="button" className={button} onClick={onPrevious} disabled={index === 0} data-testid="button-mistakes-previous">
            <ChevronLeft size={15} aria-hidden="true" /> {t('quiz.previous')}
          </button>
          <button type="button" className={button} onClick={onCancel} data-testid="button-mistakes-cancel">
            {t('mistakes.cancel')}
          </button>
        </div>
        {last ? (
          <button type="button" className={primary} onClick={onFinish} data-testid="button-mistakes-finish">
            {t('mistakes.finish')} <CheckCircle2 size={15} aria-hidden="true" />
          </button>
        ) : (
          <button type="button" className={primary} onClick={onNext} data-testid="button-mistakes-next">
            {t('quiz.next')} <ChevronRight size={15} aria-hidden="true" />
          </button>
        )}
      </div>
    </section>
  );
}

function RoundResult({
  round,
  answers,
  onBack,
  label,
}: {
  round: Round;
  answers: Record<string, string>;
  onBack: () => void;
  label: (group: MistakeGroup) => string;
}) {
  const { t, lang } = useI18n();
  const shown = useShown();
  const right = round.entries.filter((e) => isRight(e, answers[e.key])).length;
  const total = round.entries.length;
  const blanks = round.entries.some((e) => answers[e.key] === undefined);
  return (
    <section className={card} data-testid="mistakes-result">
      <p className="text-[13px] font-semibold text-[#26716c]">{t('mistakes.title')} · {label(round.group)}</p>
      <h2 className="font-display mt-1 text-[20px] font-extrabold text-[#1f4b4c]">{t('mistakes.resultTitle')}</h2>
      <div className="mt-3 rounded-[12px] bg-[#f2f9f7] px-4 py-3 text-[14px] leading-relaxed text-[#1a3e3f]" data-testid="mistakes-result-summary">
        <p className="font-bold">{t('mistakes.resultSummary', { right, total })}</p>
        <p>{right === total ? t('mistakes.resultAllRight') : t('mistakes.resultLeft', { right, left: total - right })}</p>
        {blanks && <p className="mt-1 text-[12px] text-[#586871]">{t('mistakes.resultBlankNote')}</p>}
      </div>
      <div className="mt-4 space-y-3">
        {round.entries.map((entry, i) => {
          const q = shown(entry);
          const chosen = answers[entry.key];
          const ok = isRight(entry, chosen);
          return (
            <article key={entry.key} className="rounded-[12px] border border-[#dee8e5] p-4" data-testid="mistakes-review-item">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[12px] font-semibold text-[#26716c]">{t('mistakes.questionOf', { number: i + 1, total })} · {q.topic}</p>
                <span className={`rounded-full px-2.5 py-1 text-[12px] font-bold ${ok ? 'bg-[#e9f6f0] text-[#236e49]' : 'bg-[#fdf3e8] text-[#9d5227]'}`}>
                  {ok ? t('mistakes.correctNow') : t('mistakes.stillWrong')}
                </span>
              </div>
              {entry.source === 'quiz' && <PassageBlock question={entry.question} mode="review" />}
              {(
                q.passage && (
                  <details className="mt-2">
                    <summary className="cursor-pointer text-[12px] font-bold text-[#26726d]">{t('exam.showPassage')}</summary>
                    <p className="mt-2 whitespace-pre-line text-[14px] leading-[1.7] text-[#1a3e3f]">{q.passage}</p>
                  </details>
                )
              )}
              <p className="mt-2 whitespace-pre-line text-[14px] font-bold leading-relaxed text-[#1a3e3f]" data-content="quiz">{q.prompt}</p>
              <ul className="mt-2 grid gap-1.5">
                {q.options.map((o) => {
                  const isAnswer = o.letter === q.answer;
                  const chosenWrong = o.letter === chosen && !isAnswer;
                  return (
                    <li
                      key={o.letter}
                      className={`rounded-[12px] border px-3 py-2 text-[13px] ${
                        isAnswer ? 'border-[#9ad4b7] bg-[#ebf7f1] font-semibold text-[#206d47]' : chosenWrong ? 'border-[#f0c1a5] bg-[#fdf3e8] text-[#9d5227]' : 'border-[#dee8e5] text-[#4d5b61]'
                      }`}
                    >
                      <span className="font-bold">{o.letter})</span> <span data-content="quiz">{o.text}</span>
                      {isAnswer && <span className="ml-1 font-bold">{t('quiz.correctMark')}</span>}
                      {chosenWrong && <span className="ml-1 font-bold">{t('quiz.yourAnswerMark')}</span>}
                    </li>
                  );
                })}
              </ul>
              <p className="mt-2 text-[13px] leading-relaxed text-[#4d5b61]">
                <span className="font-bold text-[#1a3e3f]">{t('quiz.explanation')}</span> <span data-content="quiz">{q.explanation}</span>
              </p>
              <ReportButton
                number={i + 1}
                question={
                  entry.source === 'quiz'
                    ? quizReportQuestion(localizeQuestion(entry.question, lang), chosen, 'notebook', { subject: label(round.group), topic: q.topic })
                    : { id: entry.question.id, place: 'notebook', subject: label(round.group), topic: q.topic, passage: q.passage || undefined, prompt: q.prompt, options: q.options, answer: q.answer, chosen }
                }
              />
            </article>
          );
        })}
      </div>
      <div className="mt-4">
        <button type="button" className={primary} onClick={onBack} data-testid="button-mistakes-back">
          {t('mistakes.back')}
        </button>
      </div>
    </section>
  );
}
