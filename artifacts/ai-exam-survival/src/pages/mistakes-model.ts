// Stage 29A: "Yanlış defterim" (wrong-answer notebook) in Quiz Center. Pure logic, tested in tests/model/stage29a-model.test.ts.
// The notebook is worked out from what is already saved: Quiz Center attempts (last 30, with every answer) and finished
// practice exams (last 20). A question is in the notebook when the latest time it was answered was wrong (or, in a practice
// exam, left blank). Its own key (teacher approved, choice 1A) only remembers which questions were later solved correctly
// in the notebook: `{version: 1, solved: {"quiz:<id>" | "exam:<id>": ISO date}}`.
import type { QuizOptionId, QuizQuestion } from './quiz-question-bank';
import type { QuizGrade, QuizSubject } from './quiz-constants';
import { QUIZ_GRADES, QUIZ_SUBJECTS } from './quiz-constants';
import { SECTION_OF, type TytLetter, type TytQuestion, type TytSection } from './tyt-bank';
import { EXAM_BY_ID } from './exam-bank';
import { SECTION_ORDER, type ExamResult } from './exam-mode-model';

export const MISTAKES_STORAGE_KEY = 'ai-exam-survival:mistakes:v1';
/** At most this many questions in one notebook round (newest mistakes first). */
export const MISTAKES_ROUND_SIZE = 10;

export type MistakesData = { version: 1; solved: Record<string, string> };
export const emptyMistakes = (): MistakesData => ({ version: 1, solved: {} });

/** The parts of a saved Quiz Center attempt the notebook needs. */
export type SavedAttempt = {
  completedAt: string;
  review: { question: QuizQuestion; selectedOptionId: QuizOptionId }[];
};

export type MistakeEntry =
  | { key: string; source: 'quiz'; status: 'wrong'; at: string; question: QuizQuestion; chosen: QuizOptionId }
  | { key: string; source: 'exam'; status: 'wrong' | 'blank'; at: string; question: TytQuestion; chosen: TytLetter | null };

export type MistakeGroup =
  | { id: string; source: 'quiz'; grade: QuizGrade; subject: QuizSubject; entries: MistakeEntry[]; wrong: number; blank: number }
  | { id: string; source: 'exam'; section: TytSection; entries: MistakeEntry[]; wrong: number; blank: number };

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isDate = (v: unknown): v is string => typeof v === 'string' && !Number.isNaN(Date.parse(v));

export function isMistakesData(v: unknown): v is MistakesData {
  return (
    isRecord(v) && v.version === 1 && isRecord(v.solved) &&
    Object.entries(v.solved).every(([k, d]) => /^(quiz|exam):./.test(k) && isDate(d))
  );
}

/** canSave is false when something is saved that this version cannot read: then nothing is overwritten. */
export function readMistakes(raw: string | null): { data: MistakesData; canSave: boolean } {
  if (raw === null) return { data: emptyMistakes(), canSave: true };
  try {
    const parsed: unknown = JSON.parse(raw);
    if (isMistakesData(parsed)) return { data: parsed, canSave: true };
  } catch {
    // fall through
  }
  return { data: emptyMistakes(), canSave: false };
}

type Event = { at: number; entry: MistakeEntry | null };

/** Every answered question with its latest result; null entry = answered correctly. */
function latestEvents(attempts: SavedAttempt[], exams: ExamResult[], solved: Record<string, string>) {
  const latest = new Map<string, Event>();
  const put = (key: string, at: string, entry: MistakeEntry | null) => {
    const time = Date.parse(at);
    if (Number.isNaN(time)) return;
    const before = latest.get(key);
    if (!before || time >= before.at) latest.set(key, { at: time, entry });
  };
  for (const attempt of attempts) {
    for (const { question, selectedOptionId } of attempt.review) {
      const key = `quiz:${question.id}`;
      put(key, attempt.completedAt, selectedOptionId === question.correctOptionId ? null
        : { key, source: 'quiz', status: 'wrong', at: attempt.completedAt, question, chosen: selectedOptionId });
    }
  }
  for (const result of exams) {
    for (const id of result.questionIds) {
      const question = EXAM_BY_ID.get(id);
      if (!question) continue;
      const key = `exam:${id}`;
      const chosen = result.answers[id] ?? null;
      put(key, result.finishedAt, chosen === question.answer ? null
        : { key, source: 'exam', status: chosen ? 'wrong' : 'blank', at: result.finishedAt, question, chosen });
    }
  }
  // A question solved correctly in the notebook leaves it, until it is answered wrong again in a later quiz or exam.
  for (const [key, at] of Object.entries(solved)) {
    const before = latest.get(key);
    if (before && Date.parse(at) >= before.at) latest.set(key, { at: Date.parse(at), entry: null });
  }
  return latest;
}

/** The notebook: groups (Quiz Center grade + subject, then practice exam tests), newest mistakes first in each. */
export function buildNotebook(attempts: SavedAttempt[], exams: ExamResult[], solved: Record<string, string>): MistakeGroup[] {
  const groups = new Map<string, MistakeGroup>();
  for (const { entry } of latestEvents(attempts, exams, solved).values()) {
    if (!entry) continue;
    let id: string;
    if (entry.source === 'quiz') {
      id = `quiz-${entry.question.grade}-${entry.question.subject.toLowerCase().replace(/\s+/g, '-')}`;
      if (!groups.has(id)) {
        groups.set(id, { id, source: 'quiz', grade: entry.question.grade, subject: entry.question.subject, entries: [], wrong: 0, blank: 0 });
      }
    } else {
      const section = SECTION_OF[entry.question.subject];
      id = `exam-${section}`;
      if (!groups.has(id)) groups.set(id, { id, source: 'exam', section, entries: [], wrong: 0, blank: 0 });
    }
    const group = groups.get(id)!;
    group.entries.push(entry);
    if (entry.status === 'blank') group.blank += 1;
    else group.wrong += 1;
  }
  const order = (g: MistakeGroup) =>
    g.source === 'quiz'
      ? QUIZ_GRADES.indexOf(g.grade) * 100 + QUIZ_SUBJECTS.indexOf(g.subject)
      : 10_000 + SECTION_ORDER.indexOf(g.section);
  const list = [...groups.values()].sort((a, b) => order(a) - order(b));
  for (const g of list) g.entries.sort((a, b) => Date.parse(b.at) - Date.parse(a.at) || a.key.localeCompare(b.key));
  return list;
}

export const notebookSize = (groups: MistakeGroup[]) => groups.reduce((sum, g) => sum + g.entries.length, 0);

/** The questions of one notebook round. */
export const roundOf = (group: MistakeGroup) => group.entries.slice(0, MISTAKES_ROUND_SIZE);

export const isRight = (entry: MistakeEntry, answer: string | undefined) =>
  answer !== undefined && (entry.source === 'quiz' ? answer === entry.question.correctOptionId : answer === entry.question.answer);

/**
 * Saves the questions answered right in a finished round. Keys of questions that are no longer in any saved
 * attempt or exam are dropped, so the key stays small.
 */
export function markSolved(
  data: MistakesData,
  keys: string[],
  now: Date,
  attempts: SavedAttempt[],
  exams: ExamResult[],
): MistakesData {
  const known = new Set<string>();
  for (const a of attempts) for (const r of a.review) known.add(`quiz:${r.question.id}`);
  for (const e of exams) for (const id of e.questionIds) known.add(`exam:${id}`);
  const solved: Record<string, string> = {};
  for (const [k, d] of Object.entries(data.solved)) if (known.has(k)) solved[k] = d;
  for (const k of keys) if (known.has(k)) solved[k] = now.toISOString();
  return { version: 1, solved };
}
