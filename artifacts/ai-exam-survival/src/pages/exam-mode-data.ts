// Stage 36B: the saved practice-exam data (key, shape, reading it safely), kept apart from the question banks so the
// home page (streak) can read it without downloading every exam question. exam-mode-model.ts re-exports all of it.
import type { TytLetter, TytSection } from './tyt-bank';

const EXAM_LETTERS: readonly TytLetter[] = ['A', 'B', 'C', 'D', 'E'];

export const EXAM_STORAGE_KEY = 'ai-exam-survival:exam-mode:v1';
export const MAX_SAVED_EXAMS = 20;

export const EXAM_KINDS = ['tyt-mini', 'tyt-full', 'ayt-say-mini', 'ayt-mat', 'ayt-fen', 'ayt-soz-mini', 'ayt-ea-mini', 'ayt-tde', 'ayt-sos2', 'ayt-full', 'ydt-mini', 'ydt-full', 'lgs-soz-mini', 'lgs-say-mini', 'lgs-soz', 'lgs-say'] as const;
export type ExamKind = (typeof EXAM_KINDS)[number];
// AYT booklet order: Türk Dili ve Edebiyatı–Sosyal Bilimler-1, Sosyal Bilimler-2, Matematik, Fen Bilimleri.
export const SECTION_ORDER: TytSection[] = ['turkce', 'sosyal', 'matematik', 'fen', 'ayttde', 'aytsos2', 'aytmatematik', 'aytfen', 'ydt',
  'lgsturkce', 'lgsinkilap', 'lgsdin', 'lgsingilizce', 'lgsmatematik', 'lgsfen'];

export type RunningExam = {
  id: string;
  kind: ExamKind;
  questionIds: string[];
  answers: Record<string, TytLetter>;
  startedAt: string;
  endsAt: string;
  currentIndex: number;
};

export type SectionResult = { section: TytSection; total: number; correct: number; wrong: number; blank: number; net: number };

export type ExamResult = {
  id: string;
  kind: ExamKind;
  questionIds: string[];
  answers: Record<string, TytLetter>;
  startedAt: string;
  finishedAt: string;
  timedOut: boolean;
  sections: SectionResult[];
  totalNet: number;
};

export type ExamData = { version: 1; results: ExamResult[]; current: RunningExam | null };

export const emptyExamData = (): ExamData => ({ version: 1, results: [], current: null });

// ---------- reading saved data (never trust it blindly) ----------

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isKind = (v: unknown): v is ExamKind => (EXAM_KINDS as readonly unknown[]).includes(v);
const isDate = (v: unknown) => typeof v === 'string' && !Number.isNaN(Date.parse(v));
const isIds = (v: unknown): v is string[] => Array.isArray(v) && v.length > 0 && v.every((x) => typeof x === 'string');
const isAnswers = (v: unknown): v is Record<string, TytLetter> =>
  isRecord(v) && Object.values(v).every((x) => (EXAM_LETTERS as unknown[]).includes(x));

function isSection(v: unknown): v is SectionResult {
  return (
    isRecord(v) &&
    (SECTION_ORDER as unknown[]).includes(v.section) &&
    ['total', 'correct', 'wrong', 'blank', 'net'].every((k) => typeof v[k] === 'number' && Number.isFinite(v[k] as number))
  );
}

export function isExamResult(v: unknown): v is ExamResult {
  return (
    isRecord(v) && typeof v.id === 'string' && isKind(v.kind) && isIds(v.questionIds) && isAnswers(v.answers) &&
    isDate(v.startedAt) && isDate(v.finishedAt) && typeof v.timedOut === 'boolean' &&
    Array.isArray(v.sections) && v.sections.length > 0 && v.sections.every(isSection) &&
    typeof v.totalNet === 'number' && Number.isFinite(v.totalNet)
  );
}

export function isRunningExam(v: unknown): v is RunningExam {
  return (
    isRecord(v) && typeof v.id === 'string' && isKind(v.kind) && isIds(v.questionIds) && isAnswers(v.answers) &&
    isDate(v.startedAt) && isDate(v.endsAt) && typeof v.currentIndex === 'number' &&
    Number.isInteger(v.currentIndex) && v.currentIndex >= 0 && v.currentIndex < v.questionIds.length
  );
}

export function isExamData(v: unknown): v is ExamData {
  return (
    isRecord(v) && v.version === 1 && Array.isArray(v.results) && v.results.length <= MAX_SAVED_EXAMS &&
    v.results.every(isExamResult) && (v.current === null || isRunningExam(v.current))
  );
}

/** canSave is false when something is saved that this version cannot read: then nothing is overwritten. */
export function readExamData(raw: string | null): { data: ExamData; canSave: boolean } {
  if (raw === null) return { data: emptyExamData(), canSave: true };
  try {
    const parsed: unknown = JSON.parse(raw);
    if (isExamData(parsed)) return { data: parsed, canSave: true };
  } catch {
    // fall through
  }
  return { data: emptyExamData(), canSave: false };
}
