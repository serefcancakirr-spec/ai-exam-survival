import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Check, Clipboard, Lightbulb, RotateCcw, Sparkles, Target } from 'lucide-react';
import { Link } from 'wouter';
import { FooterAboutLink } from './about-shared';
import { formatExamDate, getCountdown, getTodayKey } from './exam-calendar-model';
import {
  COACH_DIFFICULTIES,
  COACH_PROBLEMS,
  COACH_SUBJECTS,
  DIFFICULTY_LABELS,
  PROBLEM_LABELS,
  SUBJECT_GUIDES,
  type CoachSubject,
} from './study-coach-content';
import {
  COACH_GRADES,
  EXAM_CALENDAR_KEY_READ_ONLY,
  STUDY_COACH_STORAGE_KEY,
  TOPIC_LIMIT,
  buildCoachPlan,
  createExampleRequest,
  isSavedStudyCoachData,
  readUpcomingCalendarExams,
  requestFromExam,
  validateCoachRequest,
  type CoachRequest,
  type StudyCoachData,
} from './study-coach-model';
import { Menti, MentiArt } from '@/components/menti';
import { useI18n } from '@/i18n/i18n';

// ---------- shared styles (match the other tools) ----------

const inputClassName =
  'mt-2 w-full rounded-[12px] border border-[#dee8e5] bg-[#ffffff] px-3.5 py-3 text-[13px] text-[#235355] outline-none transition placeholder:text-[#a6b3b9] focus:border-[#37aea6] focus:ring-2 focus:ring-[#37aea6]/10';
const primaryButton =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] bg-[#2b807a] px-5 text-[12px] font-extrabold text-white transition-colors hover:bg-[#297a75]';
const secondaryButton =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] border border-[#dee8e5] bg-[#ffffff] px-4 text-[12px] font-bold text-[#5a6b73] transition-colors hover:border-[#a6e1de] hover:text-[#26726d]';

const blankRequest: CoachRequest = { grade: '9', subject: 'English', topic: '', difficulty: 'somewhat-hard', problem: 'none', examDate: '' };

type LoadResult = { request: CoachRequest; isExample: boolean; message: string; canPersist: boolean; notice: string };

function loadCoach(today: string, phrase: (text: string) => string = (text) => text): LoadResult {
  // The example is new text, so its topic is shown in the language the student is using.
  const exampleRequest = createExampleRequest(today);
  const example = { ...exampleRequest, topic: phrase(exampleRequest.topic) };
  if (typeof window === 'undefined') return { request: example, isExample: true, message: '', canPersist: false, notice: '' };
  try {
    const saved = window.localStorage.getItem(STUDY_COACH_STORAGE_KEY);
    if (!saved) return { request: example, isExample: true, message: '', canPersist: true, notice: '' };
    const parsed: unknown = JSON.parse(saved);
    if (!isSavedStudyCoachData(parsed)) {
      return {
        request: example,
        isExample: true,
        message: 'Your last coaching request could not be read, so it was left untouched. New requests on this visit will not be saved.',
        canPersist: false,
        notice: '',
      };
    }
    if (!parsed.request || validateCoachRequest({ ...parsed.request, examDate: '' }, today).length > 0) {
      return { request: example, isExample: true, message: '', canPersist: true, notice: '' };
    }
    if (parsed.request.examDate && parsed.request.examDate < today) {
      return {
        request: { ...parsed.request, examDate: '' },
        isExample: false,
        message: '',
        canPersist: true,
        notice: 'The exam date from your last visit has passed, so it was cleared. Add a new date for an updated plan.',
      };
    }
    return { request: parsed.request, isExample: false, message: '', canPersist: true, notice: '' };
  } catch {
    return {
      request: example,
      isExample: true,
      message: 'This browser blocked saving. The coach works for this visit but will not remember your request.',
      canPersist: false,
      notice: '',
    };
  }
}

function readCalendarRaw() {
  try {
    return window.localStorage.getItem(EXAM_CALENDAR_KEY_READ_ONLY);
  } catch {
    return null;
  }
}

// ---------- page layout pieces ----------

function CoachFrame({ children }: { children: ReactNode }) {
  const { t, tx } = useI18n();
  return (
    <div className="page-shell min-h-[100dvh] bg-[#f2f9f7]">
      <main className="mx-auto max-w-[1240px] px-5 pb-16 pt-7 sm:px-8 sm:pb-24 sm:pt-10">
        <Link
          href="/"
          className="inline-flex min-h-10 items-center gap-2 rounded-[10px] border border-[#dee8e5] bg-[#ffffff] px-4 text-[12px] font-bold text-[#20605c] transition-colors hover:border-[#a6e1de] hover:text-[#26726d]"
          data-testid="link-back-home"
        >
          <ArrowLeft size={15} /> {tx('Back to home')}
        </Link>

        <section className="relative mt-6 overflow-hidden rounded-[16px] border border-[#dee8e5] border-l-[6px] border-l-[#2a7f7a] bg-[#f4f9f8] px-6 py-8 text-[#1a3e3f] sm:px-9 sm:py-10">
          <div className="hero-grid absolute inset-0 opacity-40" />
          <Menti
            pose="think"
            size={128}
            bubble="left"
            message={t('menti.coach')}
            testId="menti-coach"
            className="absolute bottom-6 right-8 z-10 hidden lg:flex"
          />
          <div className="relative flex max-w-[760px] items-start gap-4 sm:gap-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-[12px] bg-[#d6f3f0] p-1 sm:h-14 sm:w-14 lg:hidden" data-testid="menti-coach-face">
              <MentiArt pose="think" faceOnly title={t('menti.label')} />
            </span>
            <div>
              <p className="text-[13px] font-semibold text-[#9b5227]">
                {tx('A supportive place to get unstuck')}
              </p>
              <h1 className="font-display mt-2 text-[32px] font-extrabold leading-tight tracking-[-.015em] sm:text-[44px]">
                {tx('AI Study Coach')}
              </h1>
              <p className="mt-3 max-w-[620px] text-[13px] leading-[1.75] text-[#4d5b61] sm:text-[15px]">
                {tx('Tell the coach your grade, subject, topic and exam date. You get a short, practical study plan with strategies that fit how hard the topic feels.')}
              </p>
            </div>
          </div>
        </section>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-semibold text-[#596a72]" data-testid="text-coach-status">
            {tx('Rule-based study advice · no live AI · nothing leaves this device')}
          </p>
          <span className="rounded-full bg-[#daf5f2] px-3 py-1.5 text-[10px] font-bold text-[#26716c]">{tx('Saved on this device')}</span>
        </div>

        <div className="mt-4 space-y-5 sm:space-y-6">{children}</div>
      </main>

      <footer className="border-t border-[#dbece9] bg-[#eff7f5]">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-3 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="text-[11px] text-[#596a72]">{tx('AI Exam Survival · AI Study Coach')}<FooterAboutLink /></p>
          <Link
            href="/"
            className="inline-flex min-h-9 items-center gap-2 text-[11px] font-bold text-[#26726d] hover:text-[#20605c]"
            data-testid="link-footer-home"
          >
            <ArrowLeft size={13} /> {tx('Return to the homepage')}
          </Link>
        </div>
      </footer>
    </div>
  );
}

function Panel({
  eyebrow,
  title,
  children,
  trailing,
  testId,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  trailing?: ReactNode;
  testId?: string;
}) {
  return (
    <section
      className="min-w-0 rounded-[16px] border border-[#dee8e5] bg-[#ffffff] p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,61,58,.05),0_6px_20px_rgba(15,61,58,.06)]"
      data-testid={testId}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-[#26716c]">{eyebrow}</p>
          <h2 className="font-display mt-1.5 text-[20px] font-extrabold tracking-[-.015em] text-[#1f4b4c] sm:text-[22px]">{title}</h2>
        </div>
        {trailing}
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

// ---------- the page ----------

export default function AiStudyCoachPage() {
  const { t, tx, phrase, subject: subjectLabel, locale } = useI18n();
  const [today] = useState(getTodayKey);
  const [initial] = useState(() => loadCoach(today, phrase));
  const [request, setRequest] = useState<CoachRequest>(initial.request);
  const [isExample, setIsExample] = useState(initial.isExample);
  const [form, setForm] = useState<CoachRequest>(initial.request);
  const [errors, setErrors] = useState<string[]>([]);
  const [notice, setNotice] = useState(initial.notice);
  const [storageMessage, setStorageMessage] = useState(initial.message);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'manual'>('idle');
  const [chosenExamId, setChosenExamId] = useState('');
  const canPersist = useRef(initial.canPersist);
  const promptRef = useRef<HTMLTextAreaElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const calendarExams = useMemo(
    () => (typeof window === 'undefined' ? [] : readUpcomingCalendarExams(readCalendarRaw(), today)),
    [today],
  );
  const plan = useMemo(() => buildCoachPlan(request, today), [request, today]);

  function save(next: CoachRequest) {
    if (!canPersist.current) return;
    try {
      const data: StudyCoachData = { version: 1, request: next };
      window.localStorage.setItem(STUDY_COACH_STORAGE_KEY, JSON.stringify(data));
    } catch {
      canPersist.current = false;
      setStorageMessage('This browser blocked saving. The coach works for this visit but will not remember your request.');
    }
  }

  useEffect(() => setCopyState('idle'), [request]);

  function showResults() {
    window.requestAnimationFrame(() => {
      if (window.innerWidth < 1024) resultsRef.current?.scrollIntoView({ block: 'start' });
    });
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const problems = validateCoachRequest(form, today);
    if (problems.length > 0) {
      setErrors(problems);
      return;
    }
    const next = { ...form, topic: form.topic.trim() };
    setErrors([]);
    setNotice('');
    setRequest(next);
    setIsExample(false);
    save(next);
    showResults();
  }

  function applyExam(examId: string) {
    setChosenExamId(examId);
    const exam = calendarExams.find((item) => item.id === examId);
    if (!exam) return;
    const next = requestFromExam(exam, form);
    setForm(next);
    setErrors([]);
    setRequest(next);
    setIsExample(false);
    setNotice(`Filled in from “${exam.title}” in your Exam Calendar.`);
    save(next);
    showResults();
  }

  function startOver() {
    setForm(blankRequest);
    setChosenExamId('');
    setErrors([]);
    setNotice('');
  }

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(phrase(plan.prompt));
      setCopyState('copied');
    } catch {
      promptRef.current?.focus();
      promptRef.current?.select();
      setCopyState('manual');
    }
  }

  const topicListId = 'coach-topic-ideas';
  const topicIdeas = SUBJECT_GUIDES[(COACH_SUBJECTS as readonly string[]).includes(form.subject) ? (form.subject as CoachSubject) : 'Other'].topics;

  return (
    <CoachFrame>
      {storageMessage && (
        <div role="alert" className="rounded-[12px] border border-[#f4d3bf] bg-[#ffffff] px-4 py-3 text-[12px] leading-relaxed text-[#824420]" data-testid="message-coach-storage">
          {phrase(storageMessage)}
        </div>
      )}
      {notice && (
        <div role="status" className="rounded-[12px] border border-[#bcece6] bg-[#f0fbfa] px-4 py-3 text-[12px] font-bold text-[#26726c]" data-testid="coach-notice">
          {phrase(notice)}
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
        {/* ---------- the form ---------- */}
        <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <Panel eyebrow={tx('Tell the coach')} title={tx('What are you studying?')} testId="panel-coach-form">
          {calendarExams.length > 0 && (
            <label className="mb-4 block rounded-[12px] bg-[#f1fcfa] p-3 text-[11px] font-bold text-[#20605c]" htmlFor="coach-from-exam">
              {tx('Start from one of my exams')}
              <select
                id="coach-from-exam"
                value={chosenExamId}
                onChange={(event) => applyExam(event.currentTarget.value)}
                className={inputClassName}
                data-testid="select-coach-exam"
              >
                <option value="">{tx('Choose an exam from your calendar…')}</option>
                {calendarExams.map((exam) => (
                  <option key={exam.id} value={exam.id}>
                    {exam.title} · {subjectLabel(exam.subject)} · {phrase(getCountdown(exam.date, today).label)}
                  </option>
                ))}
              </select>
            </label>
          )}

          <form onSubmit={submit} noValidate data-testid="form-coach">
            {errors.length > 0 && (
              <div role="alert" className="mb-4 rounded-[12px] border border-[#ebd6d6] bg-[#fef7f7] px-4 py-3 text-[12px] leading-relaxed text-[#865454]" data-testid="coach-errors">
                <p className="font-bold">{tx('Check these details:')}</p>
                <ul className="mt-1.5 list-disc space-y-1 pl-5">
                  {errors.map((error) => (
                    <li key={error}>{phrase(error)}</li>
                  ))}
                </ul>
              </div>
            )}
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-[11px] font-bold text-[#20605c]" htmlFor="coach-grade">
                {tx('Grade')}
                <select id="coach-grade" value={form.grade} onChange={(event) => setForm({ ...form, grade: event.currentTarget.value })} className={inputClassName} data-testid="select-coach-grade">
                  {COACH_GRADES.map((grade) => (
                    <option key={grade} value={grade}>
                      {t('common.grade', { grade })}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-[11px] font-bold text-[#20605c]" htmlFor="coach-subject">
                {tx('Subject')}
                <select id="coach-subject" value={form.subject} onChange={(event) => setForm({ ...form, subject: event.currentTarget.value })} className={inputClassName} data-testid="select-coach-subject">
                  {COACH_SUBJECTS.map((subject) => (
                    <option key={subject} value={subject}>
                      {subjectLabel(subject)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-[11px] font-bold text-[#20605c] sm:col-span-2" htmlFor="coach-topic">
                {tx('Topic')} <span className="font-semibold text-[#596a72]">{tx('(optional)')}</span>
                <input
                  id="coach-topic"
                  value={form.topic}
                  maxLength={TOPIC_LIMIT}
                  list={topicListId}
                  onChange={(event) => setForm({ ...form, topic: event.currentTarget.value })}
                  placeholder={topicIdeas[0] ? tx('For example: {topic}', { topic: phrase(topicIdeas[0]) }) : tx('For example: Chapter 4')}
                  className={inputClassName}
                  data-testid="input-coach-topic"
                />
                <datalist id={topicListId}>
                  {topicIdeas.map((idea) => (
                    <option key={idea} value={phrase(idea)} />
                  ))}
                </datalist>
              </label>
            </div>

            <fieldset className="mt-4">
              <legend className="text-[11px] font-bold text-[#20605c]">{tx('How hard does it feel?')}</legend>
              <div className="mt-2 grid grid-cols-3 gap-1 rounded-[12px] bg-[#eff7f6] p-1">
                {COACH_DIFFICULTIES.map((difficulty) => {
                  const selected = form.difficulty === difficulty;
                  return (
                    <label
                      key={difficulty}
                      className={`flex min-h-11 cursor-pointer items-center justify-center rounded-[16px] px-2 text-center text-[11px] font-extrabold transition-colors ${
                        selected ? 'bg-[#ffffff] text-[#26726d]' : 'text-[#586871] hover:text-[#26726d]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="coach-difficulty"
                        value={difficulty}
                        checked={selected}
                        onChange={() => setForm({ ...form, difficulty })}
                        className="sr-only"
                        data-testid={`radio-difficulty-${difficulty}`}
                      />
                      {phrase(DIFFICULTY_LABELS[difficulty])}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <label className="block text-[11px] font-bold text-[#20605c]" htmlFor="coach-problem">
                {tx('What gets in the way?')}
                <select id="coach-problem" value={form.problem} onChange={(event) => setForm({ ...form, problem: event.currentTarget.value })} className={inputClassName} data-testid="select-coach-problem">
                  {COACH_PROBLEMS.map((problem) => (
                    <option key={problem} value={problem}>
                      {phrase(PROBLEM_LABELS[problem])}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-[11px] font-bold text-[#20605c]" htmlFor="coach-date">
                {tx('Exam date')} <span className="font-semibold text-[#596a72]">{tx('(optional)')}</span>
                <input id="coach-date" type="date" min={today} value={form.examDate} onChange={(event) => setForm({ ...form, examDate: event.currentTarget.value })} className={inputClassName} data-testid="input-coach-date" />
              </label>
            </div>

            <div className="mt-5 flex flex-wrap justify-end gap-2">
              <button type="button" onClick={startOver} className={secondaryButton} data-testid="button-coach-reset">
                <RotateCcw size={15} /> {tx('Start over')}
              </button>
              <button type="submit" className={primaryButton} data-testid="button-coach-submit">
                <Sparkles size={15} /> {tx('Get my study plan')}
              </button>
            </div>
          </form>
        </Panel>
        </div>

        {/* ---------- the plan ---------- */}
        <div ref={resultsRef} className="grid min-w-0 content-start gap-5" data-testid="coach-results">
          <Panel
            eyebrow={isExample ? tx('Example plan') : tx('Your study plan')}
            title={phrase(plan.focus)}
            testId="panel-plan"
            trailing={
              isExample ? (
                <span className="rounded-full bg-[#fdf1e5] px-3 py-1.5 text-[10px] font-bold text-[#a05326]" data-testid="badge-example">
                  {tx('Example · fill in the form for yours')}
                </span>
              ) : undefined
            }
          >
            <ul className="flex flex-wrap gap-1.5" data-testid="plan-summary">
              {plan.summary.map((item, index) => (
                <li key={`${index}-${item}`} className="rounded-full bg-[#f1f8f6] px-3 py-1.5 text-[10px] font-bold text-[#5a6b73]">
                  {index === 1 ? subjectLabel(item) : phrase(item)}
                </li>
              ))}
            </ul>

            <dl className="mt-4 grid grid-cols-3 gap-2">
              <div className="rounded-[12px] border border-[#e7f3f0] px-3 py-2.5" data-testid="stat-days-left">
                <dt className="text-[10px] font-bold text-[#596a72]">{tx('Days left')}</dt>
                <dd className="font-display mt-1 text-[22px] font-extrabold tracking-[-.015em] text-[#1f4b4c] tabular-nums">{plan.daysLeft === null ? '—' : plan.daysLeft}</dd>
              </div>
              <div className="rounded-[12px] border border-[#e7f3f0] px-3 py-2.5" data-testid="stat-minutes">
                <dt className="text-[10px] font-bold text-[#596a72]">{tx('Minutes a day')}</dt>
                <dd className="font-display mt-1 text-[22px] font-extrabold tracking-[-.015em] text-[#1f4b4c] tabular-nums">{plan.minutesPerDay}</dd>
              </div>
              <div className="rounded-[12px] border border-[#e7f3f0] px-3 py-2.5" data-testid="stat-sessions">
                <dt className="text-[10px] font-bold text-[#596a72]">{tx('Sessions a day')}</dt>
                <dd className="font-display mt-1 text-[22px] font-extrabold tracking-[-.015em] text-[#1f4b4c] tabular-nums">{plan.sessionsPerDay}</dd>
              </div>
            </dl>
            <p className="mt-2 text-[10px] leading-relaxed text-[#596a72]" data-testid="text-session-note">
              {tx(
                plan.sessionsPerDay === 1
                  ? '{minutes}-minute session with a 5-minute break in between.'
                  : '{minutes}-minute sessions with a 5-minute break in between.',
                { minutes: plan.sessionLength },
              )}
              {request.examDate ? ` ${tx('Exam: {date}.', { date: formatExamDate(request.examDate, locale ?? 'en').long })}` : ''}
            </p>

            <h3 className="mt-5 text-[12px] font-extrabold text-[#235355]">{tx('Do these next')}</h3>
            <ol className="mt-2 space-y-2" data-testid="plan-actions">
              {plan.actions.map((action, index) => (
                <li key={`${index}-${action.text}`} className="flex gap-3 rounded-[12px] border border-[#e7f3f0] p-3" data-testid="plan-action">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-[16px] bg-[#e5f8f6] text-[10px] font-extrabold text-[#26726d]">{index + 1}</span>
                  <div className="min-w-0">
                    <p className="break-words text-[12px] leading-relaxed text-[#20605c]">{phrase(action.text)}</p>
                    {action.link && (
                      <Link
                        href={action.link.href}
                        className="mt-1 inline-flex min-h-9 items-center gap-1 text-[11px] font-extrabold text-[#26726d] hover:text-[#20605c]"
                        data-testid="plan-action-link"
                      >
                        {tx(action.link.label)} <ArrowRight size={13} />
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </Panel>

          <Panel eyebrow={tx('{subject} strategies', { subject: subjectLabel(request.subject) })} title={tx('Strategies that fit')} testId="panel-strategies">
            <ul className="grid gap-3 md:grid-cols-3" data-testid="plan-strategies">
              {plan.strategies.map((strategy) => (
                <li key={strategy.id} className="flex flex-col rounded-[16px] border border-[#d6f0ec] bg-[#fbfcfe] p-4" data-testid="plan-strategy">
                  <span className="grid h-9 w-9 place-items-center rounded-[12px] bg-[#e5f8f6] text-[#26716c]">
                    <Target size={17} />
                  </span>
                  <p className="mt-3 text-[13px] font-extrabold text-[#235355]">{phrase(strategy.title)}</p>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#5a6b73]">{phrase(strategy.how)}</p>
                  <p className="mt-2 text-[10px] leading-relaxed text-[#596a72]">{tx('Why it works: {why}', { why: phrase(strategy.why) })}</p>
                </li>
              ))}
            </ul>
          </Panel>

          <div className="grid gap-5 md:grid-cols-2">
            <Panel eyebrow={t('common.grade', { grade: request.grade })} title={tx('A tip for your year')} testId="panel-grade-tip">
              <p className="flex gap-2 text-[12px] leading-[1.75] text-[#5a6b73]" data-testid="text-grade-tip">
                <Lightbulb size={16} className="mt-0.5 shrink-0 text-[#9f5328]" /> {phrase(plan.gradeTip)}
              </p>
            </Panel>
            <Panel eyebrow={phrase(PROBLEM_LABELS[request.problem as keyof typeof PROBLEM_LABELS])} title={tx('When you get stuck')} testId="panel-problem-tip">
              <p className="flex gap-2 text-[12px] leading-[1.75] text-[#5a6b73]" data-testid="text-problem-tip">
                <Lightbulb size={16} className="mt-0.5 shrink-0 text-[#2b724e]" /> {phrase(plan.problemTip)}
              </p>
            </Panel>
          </div>

          <Panel eyebrow={tx('Optional')} title={tx('Practise with a school-approved AI tool')} testId="panel-prompt">
            <p className="text-[11px] leading-relaxed text-[#596a72]">
              {tx('If your school allows an AI tool, copy this question into it. Only use tools your school approves, and never share personal information.')}
            </p>
            <label htmlFor="coach-prompt" className="sr-only">
              {tx('Practice question to copy')}
            </label>
            <textarea
              id="coach-prompt"
              ref={promptRef}
              readOnly
              rows={3}
              value={phrase(plan.prompt)}
              className={`${inputClassName} min-h-[132px] resize-none text-[12px] leading-relaxed sm:min-h-0`}
              data-testid="text-prompt"
            />
            <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
              {copyState === 'copied' && (
                <span className="text-[11px] font-bold text-[#286d4b]" role="status" data-testid="copy-status">
                  {tx('Copied')}
                </span>
              )}
              {copyState === 'manual' && (
                <span className="text-[11px] font-bold text-[#824420]" role="status" data-testid="copy-status">
                  {tx('Text selected. Press and hold to copy it.')}
                </span>
              )}
              <button type="button" onClick={copyPrompt} className={secondaryButton} data-testid="button-copy-prompt">
                {copyState === 'copied' ? <Check size={15} /> : <Clipboard size={15} />} {tx('Copy question')}
              </button>
            </div>
          </Panel>
        </div>
      </div>
    </CoachFrame>
  );
}
