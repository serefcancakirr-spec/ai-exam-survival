// Stage 33A: "Yazılıya hazırlık" card in Quiz Center (grade 8; Stage 33B adds grades 9–11 with Maarif themes and the
// "Ortak yazılı provası": 7 questions, 40 minutes, 100 points like the ODSGM papers; its timer lives in memory only). The student chooses the units of the coming written exam, then
// - "Test provası": a mixed Quiz Center test from those units (saved like any quiz, so it reaches the unit report and the notebook);
// - "Açık uçlu yazılı provası": open-ended questions one at a time; the student writes an answer (kept only on screen), opens the model
//   answer and ticks the scoring key items their answer has. Nothing of the open-ended round is saved.
import { useEffect, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import { createPortal } from 'react-dom';
import { Link } from 'wouter';
import { CalendarCheck, CheckSquare, ClipboardList, ExternalLink, FileText, ListChecks, PenLine, Printer, Shuffle, Square, Timer } from 'lucide-react';
import { useI18n } from '@/i18n/i18n';
import { topicName } from '@/i18n/content';
import type { QuizGrade, QuizSubject } from './quiz-constants';
import { SUGGESTED_LEVEL } from './quiz-bank-english';
import { unitsOf } from './unit-report-model';
import { openQuestionsFor, pointsOf, prepTestQuestions, type OpenQuestion } from './exam-prep-grade8';
import { commonPaper, englishThemeTr, maarifThemes, PAPER_MINUTES } from './exam-prep-maarif';
import { MEB_BOOKLETS_URL, TERM_PAPER_COUNT, hasTermPapers, termPaper, termTestQuestions, termThemes, termTopics } from './exam-prep-term9';
import { ReportButton } from '@/report/report-error';

const card =
  'rounded-[16px] border border-[#dee8e5] bg-[#ffffff] p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,61,58,.05),0_6px_20px_rgba(15,61,58,.06)]';
const primary =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] bg-[#2b807a] px-4 text-[14px] font-bold text-white transition-colors hover:bg-[#297a75] disabled:cursor-not-allowed disabled:opacity-45';
const secondary =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] border border-[#dbece9] bg-[#ffffff] px-4 text-[14px] font-bold text-[#26726d] transition-colors hover:border-[#a6e1de] disabled:cursor-not-allowed disabled:text-[#596a72]';
const chip = (on: boolean) =>
  `inline-flex min-h-10 items-center gap-1.5 rounded-[10px] border px-3 text-left text-[13px] font-semibold transition-colors ${
    on ? 'border-[#2b807a] bg-[#e5f8f6] text-[#1f4b4c]' : 'border-[#dee8e5] bg-[#fbfdfc] text-[#4d5b61] hover:border-[#a6e1de]'
  }`;

type Round = {
  questions: OpenQuestion[];
  index: number;
  shown: boolean;
  ticks: Record<string, boolean[]>;
  texts: Record<string, string>;
  done: boolean;
  /** Ortak yazılı provası: when the 40 minutes end (in memory only). */
  endsAt?: number;
  /** Stage 46A: the term worksheet number (1 or 2) being solved. */
  term?: number;
};

/** What the hidden print sheet holds: the open questions, the 7-question paper or a term worksheet (Stage 46A). */
type PrintWhat = 'open' | 'paper' | number;

export function ExamPrep({
  grade = '8',
  subject,
  onStartTest,
  onActiveChange,
}: {
  grade?: QuizGrade;
  subject: QuizSubject;
  onStartTest: (topics: string[], questions: ReturnType<typeof prepTestQuestions>) => void;
  onActiveChange: (active: boolean) => void;
}) {
  const { t, lang, subject: subjectName } = useI18n();
  const themed = grade !== '8';
  const units = useMemo(() => (themed ? maarifThemes(grade, subject) : unitsOf(subject)), [themed, grade, subject]);
  const [chosen, setChosen] = useState<string[]>([]);
  const [round, setRound] = useState<Round | null>(null);
  const [withKey, setWithKey] = useState(false);
  const [variant, setVariant] = useState(0);
  const [printWhat, setPrintWhat] = useState<PrintWhat>('open');

  useEffect(() => setChosen([]), [subject, grade]);
  useEffect(() => setVariant(0), [chosen]);
  useEffect(() => onActiveChange(round !== null), [round, onActiveChange]);

  const ordered = units.filter((unit) => chosen.includes(unit));
  const testQuestions = ordered.length ? prepTestQuestions(subject, ordered, grade) : [];
  const open = openQuestionsFor(subject, ordered, grade);
  const paper = themed && open.length ? commonPaper(open, ordered, variant) : [];
  const unitLabel = (unit: string) => (themed && subject === 'English' && lang === 'tr' ? englishThemeTr(grade, unit) ?? unit : topicName(unit, lang));
  const hasTerm = hasTermPapers(grade, subject);
  const termList = hasTerm ? termTopics(grade, subject) : [];
  const termTest = hasTerm ? termTestQuestions(grade, subject) : [];
  const printNow = (what: PrintWhat) => {
    flushSync(() => setPrintWhat(what));
    printSheet();
  };
  const printTerm = typeof printWhat === 'number' && hasTerm ? printWhat : 0;
  const sheetQuestions = printTerm ? termPaper(grade, subject, printTerm) : printWhat === 'paper' && paper.length ? paper : open;
  const toggle = (unit: string) => setChosen((list) => (list.includes(unit) ? list.filter((u) => u !== unit) : [...list, unit]));
  const slug = subject.toLowerCase().replace(/ /g, '-');

  if (round) return <OpenRound round={round} setRound={setRound} />;

  return (
    <section className={card} data-testid="exam-prep" data-subject={slug}>
      <div className="flex items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[12px] bg-[#fdf1e5] text-[#9d5227]">
          <PenLine size={20} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-[#9d5227]">{t('prep.eyebrow')}</p>
          <h2 className="font-display mt-1 text-[20px] font-extrabold tracking-[-.015em] text-[#1f4b4c] sm:text-[22px]" data-testid="exam-prep-title">
            {t('prep.title', { subject: subjectName(subject) })}
          </h2>
        </div>
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-[#4d5b61]">{t(themed ? 'prep.introTheme' : 'prep.intro')}</p>

      {hasTerm && (
        <div className="mt-4 rounded-[12px] border border-[#f1d9c6] bg-[#fffaf5] p-4" data-testid="exam-prep-term">
          <p className="flex items-center gap-2 text-[14px] font-bold text-[#1f4b4c]"><CalendarCheck size={16} aria-hidden="true" /> {t('prep.termTitle')}</p>
          <p className="mt-1 text-[12px] leading-relaxed text-[#4d5b61]" data-testid="exam-prep-term-text">{t('prep.termText')}</p>
          <p className="mt-3 text-[13px] font-bold text-[#1f4b4c]">{t('prep.termTopics')}</p>
          <ul className="mt-1 grid gap-1 text-[12px] text-[#1f4b4c]" data-testid="exam-prep-term-topics">
            {termList.map(({ outcome, topic }) => (
              <li key={`${outcome}|${topic}`} data-testid="exam-prep-term-topic">• {unitLabel(topic)}{outcome ? ` · ${outcome}` : ''}</li>
            ))}
          </ul>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {Array.from({ length: TERM_PAPER_COUNT }, (_, k) => k + 1).map((n) => {
              const questions = termPaper(grade, subject, n);
              return (
                <div key={n} className="rounded-[12px] border border-[#dee8e5] bg-[#ffffff] p-3" data-testid={`exam-prep-term-paper-${n}`}>
                  <p className="text-[14px] font-bold text-[#1f4b4c]">{t('prep.termPaper', { n })}</p>
                  <p className="mt-1 text-[12px] text-[#4d5b61]">{t('prep.termPaperText', { count: questions.length, minutes: PAPER_MINUTES })}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button
                      type="button"
                      className={primary}
                      onClick={() => setRound({ questions, index: 0, shown: false, ticks: {}, texts: {}, done: false, endsAt: Date.now() + PAPER_MINUTES * 60_000, term: n })}
                      data-testid={`button-term-solve-${n}`}
                    >
                      <Timer size={16} aria-hidden="true" /> {t('prep.termSolve')}
                    </button>
                    <button type="button" className={secondary} onClick={() => printNow(n)} data-testid={`button-term-print-${n}`}>
                      <Printer size={16} aria-hidden="true" /> {t('prep.termPrint')}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <label className="mt-3 flex cursor-pointer items-center gap-2 text-[13px] font-semibold text-[#1f4b4c]">
            <input type="checkbox" className="h-4 w-4 accent-[#2b807a]" checked={withKey} onChange={() => setWithKey((on) => !on)} data-testid="term-print-key" />
            {t('prep.printKey')}
          </label>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            {termTest.length > 0 && (
              <button type="button" className={secondary} onClick={() => onStartTest(termThemes(grade, subject), termTest)} data-testid="button-term-test">
                <ListChecks size={16} aria-hidden="true" /> {t('prep.termTest', { count: termTest.length })}
              </button>
            )}
            <a
              href={MEB_BOOKLETS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#26726d] underline underline-offset-2"
              data-testid="link-term-meb"
            >
              {t('prep.termMeb')} <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-[14px] font-bold text-[#1f4b4c]">{t(themed ? 'prep.themes' : 'prep.units')}</h3>
        <div className="flex gap-2">
          <button type="button" className="text-[12px] font-bold text-[#26726d] underline-offset-2 hover:underline" onClick={() => setChosen(units)} data-testid="button-prep-all">
            {t('prep.all')}
          </button>
          <button type="button" className="text-[12px] font-bold text-[#26726d] underline-offset-2 hover:underline" onClick={() => setChosen([])} data-testid="button-prep-clear">
            {t('prep.clear')}
          </button>
        </div>
      </div>
      <div className="mt-2 flex flex-wrap gap-2" data-testid="exam-prep-units">
        {units.map((unit, i) => {
          const on = chosen.includes(unit);
          return (
            <button key={unit} type="button" className={chip(on)} aria-pressed={on} onClick={() => toggle(unit)} data-testid={`button-prep-unit-${i + 1}`}>
              {on ? <CheckSquare size={15} aria-hidden="true" /> : <Square size={15} aria-hidden="true" />}
              {unitLabel(unit)}
            </button>
          );
        })}
      </div>

      {ordered.length === 0 ? (
        <p className="mt-4 rounded-[12px] bg-[#f2f9f7] px-4 py-3 text-[13px] text-[#4d5b61]" data-testid="exam-prep-pick">{t(themed ? 'prep.pickTheme' : 'prep.pick')}</p>
      ) : (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-[12px] border border-[#dee8e5] bg-[#fbfdfc] p-4">
            <p className="flex items-center gap-2 text-[14px] font-bold text-[#1f4b4c]"><ListChecks size={16} aria-hidden="true" /> {t('prep.testTitle')}</p>
            <p className="mt-1 text-[12px] leading-relaxed text-[#4d5b61]" data-testid="exam-prep-test-text">
              {!themed
                ? t('prep.testText', { count: testQuestions.length })
                : grade === '9' || grade === '10' || grade === '11'
                  ? t('prep.testTextOwn', { count: testQuestions.length })
                  : subject === 'English'
                  ? t('prep.testTextLevel', { count: testQuestions.length, level: SUGGESTED_LEVEL[grade] })
                  : t('prep.testTextTheme', { count: testQuestions.length })}
            </p>
            <button type="button" className={`${primary} mt-3 w-full`} onClick={() => onStartTest(ordered, testQuestions)} data-testid="button-prep-test">
              {t('prep.startTest')}
            </button>
          </div>
          <div className="rounded-[12px] border border-[#dee8e5] bg-[#fbfdfc] p-4">
            <p className="flex items-center gap-2 text-[14px] font-bold text-[#1f4b4c]"><FileText size={16} aria-hidden="true" /> {t('prep.openTitle')}</p>
            <p className="mt-1 text-[12px] leading-relaxed text-[#4d5b61]" data-testid="exam-prep-open-count">
              {open.length ? t('prep.openText', { count: open.length }) : t('prep.noOpen')}
            </p>
            <button
              type="button"
              className={`${secondary} mt-3 w-full`}
              disabled={!open.length}
              onClick={() => setRound({ questions: open, index: 0, shown: false, ticks: {}, texts: {}, done: false })}
              data-testid="button-prep-open"
            >
              {t('prep.startOpen')}
            </button>
          </div>
        </div>
      )}
      {paper.length > 0 && (
        <div className="mt-3 rounded-[12px] border border-[#f1d9c6] bg-[#fffaf5] p-4" data-testid="exam-prep-paper">
          <p className="flex items-center gap-2 text-[14px] font-bold text-[#1f4b4c]"><ClipboardList size={16} aria-hidden="true" /> {t('prep.paperTitle')}</p>
          <p className="mt-1 text-[12px] leading-relaxed text-[#4d5b61]" data-testid="exam-prep-paper-text">
            {t('prep.paperText', { count: paper.length, minutes: PAPER_MINUTES })}
          </p>
          <ol className="mt-2 grid gap-1 text-[12px] text-[#1f4b4c]" data-testid="exam-prep-paper-list">
            {paper.map((q, i) => (
              <li key={q.id} className="flex flex-wrap justify-between gap-2" data-testid="exam-prep-paper-item">
                <span className="min-w-0">{i + 1}. {unitLabel(q.topic)}{q.outcome ? ` · ${q.outcome}` : ''}</span>
                <span className="font-bold">{t('prep.max', { points: pointsOf(q) })}</span>
              </li>
            ))}
          </ol>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              className={primary}
              onClick={() => setRound({ questions: paper, index: 0, shown: false, ticks: {}, texts: {}, done: false, endsAt: Date.now() + PAPER_MINUTES * 60_000 })}
              data-testid="button-prep-paper"
            >
              <Timer size={16} aria-hidden="true" /> {t('prep.paperStart')}
            </button>
            <button type="button" className={secondary} onClick={() => setVariant((v) => v + 1)} data-testid="button-prep-paper-other">
              <Shuffle size={16} aria-hidden="true" /> {t('prep.paperOther')}
            </button>
            <button type="button" className={secondary} onClick={() => printNow('paper')} data-testid="button-prep-paper-print">
              <Printer size={16} aria-hidden="true" /> {t('prep.paperPrint')}
            </button>
          </div>
        </div>
      )}
      {open.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-3 rounded-[12px] border border-[#dee8e5] bg-[#fbfdfc] p-4" data-testid="exam-prep-print">
          <div className="min-w-0 flex-1 basis-60">
            <p className="flex items-center gap-2 text-[14px] font-bold text-[#1f4b4c]"><Printer size={16} aria-hidden="true" /> {t('prep.printBox')}</p>
            <p className="mt-1 text-[12px] leading-relaxed text-[#4d5b61]">{t('prep.printText')}</p>
            <label className="mt-2 flex cursor-pointer items-center gap-2 text-[13px] font-semibold text-[#1f4b4c]">
              <input type="checkbox" className="h-4 w-4 accent-[#2b807a]" checked={withKey} onChange={() => setWithKey((on) => !on)} data-testid="prep-print-key" />
              {t('prep.printKey')}
            </label>
          </div>
          <button type="button" className={secondary} onClick={() => printNow('open')} data-testid="button-prep-print">
            <Printer size={16} aria-hidden="true" /> {t('prep.print')}
          </button>
        </div>
      )}
      {(open.length > 0 || hasTerm) &&
        createPortal(
          <PrintSheet
            grade={grade}
            subject={subject}
            units={(printTerm ? termThemes(grade, subject) : ordered).map(unitLabel)}
            questions={sheetQuestions}
            paper={!printTerm && printWhat === 'paper' && paper.length > 0}
            term={printTerm}
            withKey={withKey}
          />,
          document.body,
        )}
      <p className="mt-3 text-[12px] leading-relaxed text-[#586871]">
        {t(themed ? 'prep.moreTheme' : 'prep.more')}{' '}
        <Link href="/flashcards" className="font-bold text-[#26726d] underline underline-offset-2" data-testid="link-prep-decks">{t('prep.decks')}</Link>
      </p>
    </section>
  );
}

/** Shows only the print sheet while the browser prints (class on <html>, removed after printing). */
function printSheet() {
  const root = document.documentElement;
  root.classList.add('prep-printing');
  const done = () => root.classList.remove('prep-printing');
  window.addEventListener('afterprint', done, { once: true });
  window.print();
  window.setTimeout(done, 1000);
}

function PrintSheet({
  grade,
  subject,
  units,
  questions,
  paper,
  term = 0,
  withKey,
}: {
  grade: string;
  subject: QuizSubject;
  units: string[];
  questions: OpenQuestion[];
  paper: boolean;
  /** Stage 46A: term worksheet number (0 = not a term worksheet). */
  term?: number;
  withKey: boolean;
}) {
  const { t, subject: subjectName } = useI18n();
  const total = questions.reduce((s, q) => s + pointsOf(q), 0);
  return (
    <div id="prep-print-sheet" className="prep-print-sheet" aria-hidden="true" data-testid="exam-prep-sheet">
      <header className="pp-head">
        <h1>{grade === '8' ? t('prep.sheetTitle', { subject: subjectName(subject) }) : t('prep.sheetTitleGrade', { grade, subject: subjectName(subject) })}</h1>
        <div className="pp-fields">
          <span>{t('prep.sheetName')} <i /></span>
          <span>{t('prep.sheetClass')} <i /></span>
          <span>{t('prep.sheetDate')} <i /></span>
        </div>
        <p>{t(grade === '8' ? 'prep.sheetUnits' : 'prep.sheetThemes', { units: units.join(', ') })}</p>
        {paper && <p data-testid="exam-prep-sheet-paper">{t('prep.sheetPaper', { minutes: PAPER_MINUTES })}</p>}
        {term > 0 && <p data-testid="exam-prep-sheet-term">{t('prep.sheetTerm', { n: term, minutes: PAPER_MINUTES })}</p>}
        <p data-testid="exam-prep-sheet-total">{t('prep.sheetTotal', { count: questions.length, points: total })}</p>
      </header>
      <ol className="pp-questions">
        {questions.map((q) => (
          <li key={q.id} className="pp-question" data-testid="exam-prep-sheet-question">
            {q.context && <p className="pp-context">{q.context}</p>}
            <p className="pp-prompt">{q.prompt} <b>({t('prep.max', { points: pointsOf(q) })})</b></p>
            {q.outcome && <p className="pp-outcome">{t('quiz.mebOutcome', { code: q.outcome })}</p>}
            <div className={pointsOf(q) > 10 ? 'pp-space pp-space-lg' : 'pp-space'} />
          </li>
        ))}
      </ol>
      {withKey && (
        <section className="pp-key" data-testid="exam-prep-sheet-key">
          <h2>{t('prep.sheetKeyTitle')}</h2>
          <ol>
            {questions.map((q) => (
              <li key={q.id}>
                <p className="pp-answer">{q.answer}</p>
                <ul>
                  {q.rubric.map(([text, points]) => (
                    <li key={text}>{text} <b>({t('prep.max', { points })})</b></li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>
      )}
      <p className="pp-note">{t('prep.sheetNote')}</p>
    </div>
  );
}

function OpenRound({ round, setRound }: { round: Round; setRound: (r: Round | null) => void }) {
  const { t, lang, subject: subjectName } = useI18n();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!round.endsAt || round.done) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [round.endsAt, round.done]);
  const left = round.endsAt ? Math.max(0, Math.ceil((round.endsAt - now) / 1000)) : null;
  const clock = left === null ? '' : `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
  const q = round.questions[round.index];
  const ticks = round.ticks[q.id] ?? q.rubric.map(() => false);
  const scoreOf = (item: OpenQuestion) => (round.ticks[item.id] ?? []).reduce((s, on, i) => s + (on ? item.rubric[i][1] : 0), 0);
  const max = round.questions.reduce((s, item) => s + pointsOf(item), 0);
  const total = round.questions.reduce((s, item) => s + scoreOf(item), 0);
  const last = round.index === round.questions.length - 1;
  const update = (patch: Partial<Round>) => setRound({ ...round, ...patch });

  if (round.done) {
    return (
      <section className={card} data-testid="exam-prep-summary">
        <h2 className="font-display text-[20px] font-extrabold text-[#1f4b4c]">{t('prep.summaryTitle')}</h2>
        <p className="mt-2 text-[16px] font-bold text-[#1a3e3f]" data-testid="exam-prep-score">{t('prep.score', { score: total, max })}</p>
        <p className="mt-1 text-[12px] leading-relaxed text-[#586871]">{t('prep.scoreNote')}</p>
        <ul className="mt-4 grid gap-2">
          {round.questions.map((item, i) => (
            <li key={item.id} className="flex flex-wrap justify-between gap-2 rounded-[12px] border border-[#dee8e5] bg-[#fbfdfc] px-4 py-2.5 text-[13px] text-[#1f4b4c]">
              <span>{t('prep.progress', { n: i + 1, total: round.questions.length })}</span>
              <span className="font-bold" data-testid={`exam-prep-score-${i + 1}`}>{t('prep.points', { score: scoreOf(item), points: pointsOf(item) })}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className={primary} onClick={() => setRound({ ...round, index: 0, shown: false, ticks: {}, texts: {}, done: false })} data-testid="button-prep-again">
            {t('prep.again')}
          </button>
          <button type="button" className={secondary} onClick={() => setRound(null)} data-testid="button-prep-back">{t('prep.back')}</button>
        </div>
      </section>
    );
  }

  return (
    <section className={card} data-testid="exam-prep-round">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[13px] font-semibold text-[#9d5227]" data-testid="exam-prep-progress">
          {round.term
            ? `${t('prep.termRound', { n: round.term, minutes: PAPER_MINUTES })} · `
            : round.endsAt
              ? `${t('prep.paperRound', { minutes: PAPER_MINUTES })} · `
              : ''}
          {t('prep.progress', { n: round.index + 1, total: round.questions.length })}
        </p>
        <button type="button" className="text-[12px] font-bold text-[#26726d] underline-offset-2 hover:underline" onClick={() => setRound(null)} data-testid="button-prep-leave">
          {t('prep.back')}
        </button>
      </div>
      {left !== null && (
        <p
          className={`mt-2 inline-flex items-center gap-1.5 rounded-[10px] px-3 py-1.5 text-[13px] font-bold ${left > 0 ? 'bg-[#f2f9f7] text-[#1f4b4c]' : 'bg-[#fdf1e5] text-[#8a4520]'}`}
          data-testid="exam-prep-timer"
          role={left > 0 ? undefined : 'status'}
        >
          <Timer size={14} aria-hidden="true" /> {left > 0 ? t('prep.timeLeft', { time: clock }) : t('prep.timeUp')}
        </p>
      )}
      {q.context && <p className="mt-3 whitespace-pre-line rounded-[12px] bg-[#f2f9f7] px-4 py-3 text-[14px] leading-relaxed text-[#1f4b4c]" data-testid="exam-prep-context">{q.context}</p>}
      <p className="mt-3 text-[15px] font-bold leading-relaxed text-[#1a3e3f]" data-testid="exam-prep-prompt">
        <span className="whitespace-pre-line">{q.prompt}</span> <span className="whitespace-nowrap font-semibold text-[#586871]">({t('prep.max', { points: pointsOf(q) })})</span>
      </p>
      {q.outcome && (
        <p className="mt-1 text-[12px] font-bold text-[#2f6e4f]" data-testid="exam-prep-outcome">{t('quiz.mebOutcome', { code: q.outcome })}</p>
      )}
      <label className="mt-3 block text-[13px] font-semibold text-[#1f4b4c]" htmlFor="prep-answer">{t('prep.yourAnswer')}</label>
      <textarea
        id="prep-answer"
        className="mt-1 min-h-[120px] w-full rounded-[12px] border border-[#cfdedb] bg-[#ffffff] px-3 py-2 text-[14px] leading-relaxed text-[#1a3e3f] outline-none focus:border-[#2b807a]"
        placeholder={t('prep.placeholder')}
        value={round.texts[q.id] ?? ''}
        onChange={(e) => update({ texts: { ...round.texts, [q.id]: e.target.value } })}
        data-testid="exam-prep-answer"
      />
      {!round.shown ? (
        <button type="button" className={`${primary} mt-3`} onClick={() => update({ shown: true })} data-testid="button-prep-show">{t('prep.show')}</button>
      ) : (
        <div className="mt-4 grid gap-3">
          <div className="rounded-[12px] border border-[#cdeadf] bg-[#f0faf5] px-4 py-3" data-testid="exam-prep-model">
            <p className="text-[13px] font-bold text-[#2b714e]">{t('prep.model')}</p>
            <p className="mt-1 whitespace-pre-line text-[14px] leading-relaxed text-[#1f4b4c]">{q.answer}</p>
            <ReportButton
              number={round.index + 1}
              question={{
                id: q.id,
                place: 'prep',
                grade: q.grade ?? '8',
                subject: subjectName(q.subject),
                topic: topicName(q.topic, lang),
                outcome: q.outcome,
                passage: q.context || undefined,
                prompt: q.prompt,
                modelAnswer: q.answer,
              }}
            />
          </div>
          <div>
            <p className="text-[13px] font-bold text-[#1f4b4c]">{t('prep.key')}</p>
            <ul className="mt-2 grid gap-2">
              {q.rubric.map(([text, points], i) => (
                <li key={text}>
                  <label className={`${chip(ticks[i])} w-full cursor-pointer py-2`} data-testid={`prep-rubric-${i + 1}`}>
                    <input
                      type="checkbox"
                      className="h-4 w-4 accent-[#2b807a]"
                      checked={ticks[i]}
                      onChange={() => update({ ticks: { ...round.ticks, [q.id]: ticks.map((on, j) => (j === i ? !on : on)) } })}
                    />
                    <span className="flex-1">{text}</span>
                    <span className="whitespace-nowrap font-bold">{t('prep.max', { points })}</span>
                  </label>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[14px] font-bold text-[#1a3e3f]" data-testid="exam-prep-question-score">{t('prep.points', { score: scoreOf(q), points: pointsOf(q) })}</p>
          </div>
          <button
            type="button"
            className={primary}
            onClick={() => (last ? update({ done: true }) : update({ index: round.index + 1, shown: false }))}
            data-testid="button-prep-next"
          >
            {last ? t('prep.finish') : t('prep.next')}
          </button>
        </div>
      )}
    </section>
  );
}
