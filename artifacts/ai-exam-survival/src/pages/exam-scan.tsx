// Stage 34: "Yazılı takvimini fotoğraftan ekle" on the Exam Calendar page (teacher chose 1A = on-device reading, 2A = calendar + plan,
// 1B = also a link on the Study Planner, 3A = choose the class when the photo has several).
// Steps: choose a photo (or type the rows) → check screen (nothing saved yet) → exams added to the calendar
// → optional: a new Study Planner plan from them (asks before replacing a plan; never writes over a plan it cannot read).
import { useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';
import { Camera, CheckCircle2, Keyboard, Plus, ScanText, X } from 'lucide-react';
import { useI18n } from '@/i18n/i18n';
import {
  EXAM_GRADES,
  EXAM_SUBJECT_CHOICES,
  createExamId,
  type Exam,
  type ExamGrade,
  type ExamSubject,
} from './exam-calendar-model';
import {
  examsFromRows,
  isRowReady,
  parseSchedule,
  planFromExams,
  type ScanResult,
  type ScanRow,
} from './exam-scan-model';
import { readSchedulePhoto } from './exam-scan-ocr';
import { STUDY_PLANNER_STORAGE_KEY, createPlannerId, isSavedStudyPlannerData } from './study-planner-model';

const card =
  'min-w-0 scroll-mt-24 rounded-[16px] border border-[#dee8e5] bg-[#ffffff] p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,61,58,.05),0_6px_20px_rgba(15,61,58,.06)]';
const primary =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] bg-[#2b807a] px-5 text-[13px] font-extrabold text-white transition-colors hover:bg-[#297a75] disabled:cursor-not-allowed disabled:opacity-45';
const secondary =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] border border-[#dee8e5] bg-[#ffffff] px-4 text-[13px] font-bold text-[#26726d] transition-colors hover:border-[#a6e1de]';
const orange =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] bg-[#b14f1b] px-5 text-[13px] font-extrabold text-white transition-colors hover:bg-[#9d4617]';
const field = (warn: boolean) =>
  `min-h-10 min-w-0 rounded-[8px] border px-2.5 text-[13px] text-[#1a3e3f] outline-none focus:border-[#37aea6] ${
    warn ? 'border-[#d9894f] bg-[#fff8f1]' : 'border-[#cfdedb] bg-[#ffffff]'
  }`;

type Step =
  | { kind: 'idle'; error: string }
  | { kind: 'reading'; progress: number; preview: string }
  | { kind: 'check'; result: ScanResult; group: string; grade: ExamGrade | ''; note: string; tried: boolean }
  | { kind: 'added'; added: number; skipped: number; exams: Exam[]; grade: ExamGrade }
  | { kind: 'planned' };

type PlannerState = { status: 'none' | 'empty' | 'has-plan' | 'unreadable'; dailyMinutes: number };

function readPlannerState(): PlannerState {
  try {
    const raw = window.localStorage.getItem(STUDY_PLANNER_STORAGE_KEY);
    if (!raw) return { status: 'none', dailyMinutes: 60 };
    const parsed: unknown = JSON.parse(raw);
    if (!isSavedStudyPlannerData(parsed)) return { status: 'unreadable', dailyMinutes: 60 };
    const has = parsed.subjects.length > 0 || parsed.tasks.length > 0;
    return { status: has ? 'has-plan' : 'empty', dailyMinutes: parsed.dailyMinutes };
  } catch {
    return { status: 'unreadable', dailyMinutes: 60 };
  }
}

const gradeOfGroup = (group: string): ExamGrade | '' => {
  const g = group.split('-')[0];
  return (EXAM_GRADES as readonly string[]).includes(g) ? (g as ExamGrade) : '';
};

let rowCounter = 0;
const emptyRow = (): ScanRow => ({ id: `typed-${(rowCounter += 1)}`, date: '', subject: '', slot: '', label: '', group: '', unsure: [] });

export function ExamScan({
  exams,
  today,
  defaultGrade,
  onAdd,
  onPlannerSaved,
}: {
  exams: readonly Exam[];
  today: string;
  defaultGrade: string;
  onAdd: (exams: Exam[]) => void;
  onPlannerSaved: () => void;
}) {
  const { t, subject: subjectName } = useI18n();
  const [step, setStep] = useState<Step>({ kind: 'idle', error: '' });
  const [minutes, setMinutes] = useState(60);
  const [planner, setPlanner] = useState<PlannerState>({ status: 'none', dailyMinutes: 60 });
  const fileRef = useRef<HTMLInputElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const fallbackGrade = (EXAM_GRADES as readonly string[]).includes(defaultGrade) ? (defaultGrade as ExamGrade) : '';

  // Opened from the Study Planner link (…/exam-calendar#scan).
  useEffect(() => {
    if (window.location.hash === '#scan') sectionRef.current?.scrollIntoView({ block: 'start' });
  }, []);

  // Each new step starts at the top of the box (the page does not jump while the student edits rows).
  const firstStep = useRef(true);
  useEffect(() => {
    if (firstStep.current) {
      firstStep.current = false;
      return;
    }
    sectionRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }, [step.kind]);

  async function readPhoto(file: File) {
    const preview = URL.createObjectURL(file);
    setStep({ kind: 'reading', progress: 0, preview });
    try {
      const text = await readSchedulePhoto(file, (progress) =>
        setStep((current) => (current.kind === 'reading' ? { ...current, progress } : current)),
      );
      const result = parseSchedule(text, today);
      const rows = result.rows.length ? result.rows : [emptyRow()];
      setStep({
        kind: 'check',
        result: { ...result, rows },
        group: '',
        grade: result.grade || fallbackGrade,
        note: result.rows.length ? '' : t('scan.nothingFound'),
        tried: false,
      });
    } catch {
      setStep({ kind: 'idle', error: t('scan.readError') });
    } finally {
      URL.revokeObjectURL(preview);
    }
  }

  function typeRows() {
    setStep({ kind: 'check', result: { rows: [emptyRow()], groups: [], grade: '', round: '', fixedYear: null }, group: '', grade: fallbackGrade, note: '', tried: false });
  }

  const titleFor = (round: string) => (subject: ExamSubject, label: string) => {
    const name = subject === 'Other' && label ? label : subjectName(subject);
    return round ? t('scan.titleRound', { subject: name, round }) : t('scan.title', { subject: name });
  };

  if (step.kind === 'reading') {
    return (
      <section ref={sectionRef} id="scan" className={card} data-testid="exam-scan" data-step="reading">
        <Header />
        <div className="mt-4 overflow-hidden rounded-[12px] border border-[#dee8e5]">
          <img src={step.preview} alt="" className="max-h-[260px] w-full object-contain" />
        </div>
        <p className="mt-3 text-[13px] font-bold text-[#1f4b4c]" data-testid="exam-scan-progress">
          {t('scan.reading', { percent: Math.round(step.progress * 100) })}
        </p>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#e5f2ef]" aria-hidden="true">
          <div className="h-full bg-[#2b807a] transition-[width]" style={{ width: `${Math.round(step.progress * 100)}%` }} />
        </div>
        <p className="mt-2 text-[12px] text-[#586871]">{t('scan.readingNote')}</p>
      </section>
    );
  }

  if (step.kind === 'check') {
    const check = step;
    const { result, group } = check;
    const needGroup = result.groups.length > 1;
    const visible = result.rows.filter((row) => !needGroup || !row.group || row.group === group);
    const ready = needGroup && !group ? [] : visible.filter(isRowReady);
    const grade = step.grade;
    const setRows = (rows: ScanRow[]) => setStep({ ...step, result: { ...result, rows } });
    const patch = (id: string, change: Partial<ScanRow>, clear: 'date' | 'subject' | null) =>
      setRows(result.rows.map((row) => (row.id === id ? { ...row, ...change, unsure: clear ? row.unsure.filter((u) => u !== clear) : row.unsure } : row)));

    function save() {
      if (!grade || ready.length === 0) {
        setStep({ ...check, tried: true });
        return;
      }
      const { added, skipped } = examsFromRows(ready, grade, exams, titleFor(result.round), createExamId, new Date().toISOString());
      onAdd(added);
      const keys = new Set(ready.map((row) => `${row.subject}|${row.date}`));
      const all = [...added, ...exams.filter((e) => e.grade === grade && keys.has(`${e.subject}|${e.date}`))];
      const state = readPlannerState();
      setPlanner(state);
      setMinutes([30, 45, 60, 90, 120].includes(state.dailyMinutes) ? state.dailyMinutes : 60);
      setStep({ kind: 'added', added: added.length, skipped, exams: all, grade });
    }

    return (
      <section ref={sectionRef} id="scan" className={card} data-testid="exam-scan" data-step="check">
        <h2 className="font-display text-[20px] font-extrabold tracking-[-.015em] text-[#1f4b4c]" data-testid="exam-scan-found">
          {t('scan.found', { count: ready.length })}
        </h2>
        <p className="mt-1 text-[13px] leading-relaxed text-[#4d5b61]">{t('scan.checkIntro')}</p>
        {result.fixedYear && (
          <p className="mt-2 rounded-[12px] bg-[#fff8f1] px-3 py-2 text-[13px] text-[#7a4320]" data-testid="exam-scan-year-fixed">
            {t('scan.yearFixed', { from: result.fixedYear.from, to: result.fixedYear.to })}
          </p>
        )}
        {step.note && <p className="mt-2 rounded-[12px] bg-[#fff8f1] px-3 py-2 text-[13px] text-[#7a4320]" data-testid="exam-scan-note">{step.note}</p>}

        {needGroup && (
          <div className="mt-4" data-testid="exam-scan-groups">
            <p className="text-[13px] font-bold text-[#1f4b4c]">{t('scan.whichClass')}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {result.groups.map((g, i) => (
                <button
                  key={g}
                  type="button"
                  aria-pressed={g === group}
                  onClick={() => setStep({ ...step, group: g, grade: gradeOfGroup(g) || step.grade })}
                  className={`min-h-10 rounded-[10px] border px-3 text-[13px] font-bold ${g === group ? 'border-[#2b807a] bg-[#e5f8f6] text-[#1f4b4c]' : 'border-[#dee8e5] bg-[#fbfdfc] text-[#4d5b61]'}`}
                  data-testid={`button-scan-group-${i + 1}`}
                >
                  {g.includes('-') ? g : t('common.grade', { grade: g })}
                </button>
              ))}
            </div>
          </div>
        )}

        <label className="mt-4 flex flex-wrap items-center gap-2 text-[13px] font-bold text-[#1f4b4c]">
          {t('scan.grade')}
          <select
            value={grade}
            onChange={(e) => setStep({ ...step, grade: e.target.value as ExamGrade })}
            className={field(!grade)}
            data-testid="select-scan-grade"
          >
            <option value="">{t('scan.chooseGrade')}</option>
            {EXAM_GRADES.map((g) => <option key={g} value={g}>{t('common.grade', { grade: g })}</option>)}
          </select>
        </label>

        {!(needGroup && !group) && (
          <>
            <div className="mt-4 hidden grid-cols-[150px_1fr_96px_40px] gap-2 text-[12px] font-bold text-[#586871] sm:grid">
              <span>{t('scan.date')}</span><span>{t('scan.subject')}</span><span>{t('scan.slot')}</span><span />
            </div>
            <ul className="mt-2 grid gap-3 sm:gap-2" data-testid="exam-scan-rows">
              {visible.map((row, i) => (
                <li key={row.id} className="grid grid-cols-[1fr_96px_40px] gap-2 rounded-[12px] border border-[#e7f3f0] p-2 sm:grid-cols-[150px_1fr_96px_40px] sm:border-0 sm:p-0" data-testid={`scan-row-${i + 1}`}>
                  <input
                    type="date"
                    aria-label={t('scan.date')}
                    value={row.date}
                    onChange={(e) => patch(row.id, { date: e.target.value }, 'date')}
                    className={`${field(row.unsure.includes('date') || !row.date)} col-span-3 w-full sm:col-span-1`}
                    data-testid={`scan-date-${i + 1}`}
                  />
                  <div className="min-w-0">
                    <select
                      aria-label={t('scan.subject')}
                      value={row.subject}
                      onChange={(e) => patch(row.id, { subject: e.target.value as ExamSubject }, 'subject')}
                      className={`${field(row.unsure.includes('subject') || !row.subject)} w-full`}
                      data-testid={`scan-subject-${i + 1}`}
                    >
                      <option value="">{row.label ? t('scan.chooseFor', { label: row.label }) : t('scan.chooseSubject')}</option>
                      {EXAM_SUBJECT_CHOICES.map((s) => <option key={s} value={s}>{subjectName(s)}</option>)}
                    </select>
                  </div>
                  <input
                    aria-label={t('scan.slot')}
                    value={row.slot}
                    maxLength={20}
                    placeholder={t('scan.slotHint')}
                    onChange={(e) => patch(row.id, { slot: e.target.value }, null)}
                    className={`${field(false)} w-full`}
                    data-testid={`scan-slot-${i + 1}`}
                  />
                  <button
                    type="button"
                    aria-label={t('scan.remove')}
                    onClick={() => setRows(result.rows.filter((r) => r.id !== row.id))}
                    className="grid min-h-10 place-items-center rounded-[8px] text-[#8a4a2a] hover:bg-[#fdf1e5]"
                    data-testid={`button-scan-remove-${i + 1}`}
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
            {visible.some((row) => row.unsure.length || !isRowReady(row)) && (
              <p className="mt-2 text-[12px] text-[#8a4a2a]" data-testid="exam-scan-unsure">{t('scan.unsure')}</p>
            )}
          </>
        )}
        {step.tried && (
          <p role="alert" className="mt-3 text-[13px] font-bold text-[#8a4a2a]" data-testid="exam-scan-error">
            {!grade ? t('scan.needGrade') : needGroup && !group ? t('scan.needGroup') : t('scan.needRow')}
          </p>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          {!(needGroup && !group) && (
            <button type="button" className={secondary} onClick={() => setRows([...result.rows, { ...emptyRow(), group }])} data-testid="button-scan-add-row">
              <Plus size={16} aria-hidden="true" /> {t('scan.addRow')}
            </button>
          )}
          <button type="button" className={primary} onClick={save} data-testid="button-scan-save">
            {t('scan.save', { count: ready.length })}
          </button>
          <button type="button" className={secondary} onClick={() => setStep({ kind: 'idle', error: '' })} data-testid="button-scan-cancel">
            {t('scan.cancel')}
          </button>
        </div>
      </section>
    );
  }

  if (step.kind === 'added') {
    const plan = planFromExams(step.exams, step.grade, minutes, today, t('scan.planTopics'), () => createPlannerId('subject'), new Date().toISOString());
    function makePlan() {
      if (!plan || planner.status === 'unreadable') return;
      try {
        // Checked again right before writing: never write over a plan this page cannot read.
        if (readPlannerState().status === 'unreadable') {
          setPlanner({ ...planner, status: 'unreadable' });
          return;
        }
        window.localStorage.setItem(STUDY_PLANNER_STORAGE_KEY, JSON.stringify(plan));
        onPlannerSaved();
        setStep({ kind: 'planned' });
      } catch {
        setPlanner({ ...planner, status: 'unreadable' });
      }
    }
    return (
      <section ref={sectionRef} id="scan" className={card} data-testid="exam-scan" data-step="added">
        <p className="flex items-center gap-2 rounded-[12px] border border-[#cdeadf] bg-[#f0faf5] px-4 py-3 text-[13px] font-bold text-[#2b714e]" data-testid="exam-scan-added">
          <CheckCircle2 size={18} aria-hidden="true" />
          {t('scan.added', { count: step.added })}
          {step.skipped > 0 && ` ${t('scan.skipped', { count: step.skipped })}`}
        </p>
        {plan ? (
          <>
            <h2 className="font-display mt-4 text-[20px] font-extrabold tracking-[-.015em] text-[#1f4b4c]">{t('scan.planTitle')}</h2>
            <p className="mt-1 text-[13px] leading-relaxed text-[#4d5b61]">{t('scan.planText', { count: plan.subjects.length })}</p>
            <label className="mt-3 flex flex-wrap items-center gap-2 text-[13px] font-bold text-[#1f4b4c]">
              {t('scan.minutes')}
              <select value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} className={field(false)} data-testid="select-scan-minutes">
                {[30, 45, 60, 90, 120].map((m) => <option key={m} value={m}>{t('scan.minutesValue', { minutes: m })}</option>)}
              </select>
            </label>
            {planner.status === 'has-plan' && (
              <p className="mt-3 rounded-[12px] bg-[#fff8f1] px-4 py-3 text-[13px] leading-relaxed text-[#7a4320]" data-testid="exam-scan-replace">{t('scan.replace')}</p>
            )}
            {planner.status === 'unreadable' ? (
              <p role="alert" className="mt-3 rounded-[12px] bg-[#fef7f7] px-4 py-3 text-[13px] leading-relaxed text-[#865454]" data-testid="exam-scan-planner-unreadable">{t('scan.plannerUnreadable')}</p>
            ) : (
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" className={orange} onClick={makePlan} data-testid="button-scan-plan">
                  {planner.status === 'has-plan' ? t('scan.planReplace') : t('scan.planYes')}
                </button>
                <button type="button" className={secondary} onClick={() => setStep({ kind: 'idle', error: '' })} data-testid="button-scan-no-plan">{t('scan.planNo')}</button>
              </div>
            )}
          </>
        ) : (
          <>
            <p className="mt-3 text-[13px] text-[#4d5b61]" data-testid="exam-scan-no-future">{t('scan.noFuture')}</p>
            <button type="button" className={`${secondary} mt-3`} onClick={() => setStep({ kind: 'idle', error: '' })}>{t('scan.done')}</button>
          </>
        )}
      </section>
    );
  }

  if (step.kind === 'planned') {
    return (
      <section ref={sectionRef} id="scan" className={card} data-testid="exam-scan" data-step="planned">
        <p className="flex items-center gap-2 rounded-[12px] border border-[#cdeadf] bg-[#f0faf5] px-4 py-3 text-[13px] font-bold text-[#2b714e]" data-testid="exam-scan-planned">
          <CheckCircle2 size={18} aria-hidden="true" /> {t('scan.planned')}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/study-planner" className={primary} data-testid="link-scan-planner">{t('scan.toPlanner')}</Link>
          <button type="button" className={secondary} onClick={() => setStep({ kind: 'idle', error: '' })}>{t('scan.done')}</button>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} id="scan" className={card} data-testid="exam-scan" data-step="idle">
      <Header />
      <p className="mt-3 text-[13px] leading-relaxed text-[#4d5b61]">{t('scan.intro')}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className={primary} onClick={() => fileRef.current?.click()} data-testid="button-scan-photo">
          <Camera size={17} aria-hidden="true" /> {t('scan.choose')}
        </button>
        <button type="button" className={secondary} onClick={typeRows} data-testid="button-scan-type">
          <Keyboard size={16} aria-hidden="true" /> {t('scan.type')}
        </button>
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (file) void readPhoto(file);
        }}
        data-testid="input-scan-photo"
      />
      {step.error && <p role="alert" className="mt-3 rounded-[12px] bg-[#fef7f7] px-4 py-3 text-[13px] text-[#865454]" data-testid="exam-scan-read-error">{step.error}</p>}
      <p className="mt-3 rounded-[12px] bg-[#f2f9f7] px-4 py-3 text-[12px] leading-relaxed text-[#4d5b61]">{t('scan.privacy')}</p>
    </section>
  );
}

function Header() {
  const { t } = useI18n();
  return (
    <div className="flex items-start gap-3">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[12px] bg-[#fdf1e5] text-[#9d5227]">
        <ScanText size={20} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-[13px] font-semibold text-[#9d5227]">{t('scan.eyebrow')}</p>
        <h2 className="font-display mt-1 text-[20px] font-extrabold tracking-[-.015em] text-[#1f4b4c] sm:text-[22px]" data-testid="exam-scan-title">
          {t('scan.heading')}
        </h2>
      </div>
    </div>
  );
}
