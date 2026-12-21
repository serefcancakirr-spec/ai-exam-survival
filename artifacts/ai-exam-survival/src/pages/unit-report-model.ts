// Stage 32: "Ünite karnem" in Quiz Center for grade 8 (teacher chose 1A = grade 8 only, 2A = LGS practice exams count too).
// Pure and read only: works out, per unit of one grade 8 subject, how many questions were answered and how many were right,
// from the saved Quiz Center attempts (last 30) and the finished LGS practice exams (last 20). Nothing is saved.
// The labels follow the Progress Tracker rule (classify, TOPIC_MIN_ANSWERS): only real answers, no estimates.
import { QUIZ_QUESTION_BANK, getQuizTopics, type QuizOptionId, type QuizQuestion, type QuizSubject } from './quiz-question-bank';
import { LGS8_ENGLISH_UNITS, lgsEnglishUnitTopic } from './quiz-bank-lgs8-units-english';
import { EXAM_BY_ID } from './exam-bank';
import type { ExamResult } from './exam-mode-model';
import type { TytSubject } from './tyt-bank';
import { TOPIC_MIN_ANSWERS, classify, type Classification } from './progress-tracker-model';

/** The parts of a saved Quiz Center attempt the report needs. */
export type ReportAttempt = {
  grade: string;
  subject: string;
  completedAt: string;
  review: { question: QuizQuestion; selectedOptionId: QuizOptionId }[];
};

export type UnitRow = {
  topic: string;
  total: number;
  correct: number;
  /** null when nothing was answered in this unit */
  rate: number | null;
  /** ISO date of the newest answer in this unit */
  lastAt: string | null;
  status: Classification | 'none';
};

/** Grade 8 subjects with a unit report, in the Quiz Center order. */
export const REPORT_SUBJECTS: QuizSubject[] = ['Turkish', 'Mathematics', 'Science', 'Revolution History', 'Religion', 'English'];

const LGS_SUBJECT: Partial<Record<TytSubject, QuizSubject>> = {
  lgsturkce: 'Turkish',
  lgsmatematik: 'Mathematics',
  lgsfen: 'Science',
  lgsinkilap: 'Revolution History',
  lgsdin: 'Religion',
  lgsingilizce: 'English',
};

export const hasUnitReport = (grade: string, subject: QuizSubject) => grade === '8' && REPORT_SUBJECTS.includes(subject);

/** The units of a grade 8 subject = its Quiz Center topics (English: the 10 LGS units, not the A1–C1 level topics). */
export function unitsOf(subject: QuizSubject): string[] {
  if (subject === 'English') return LGS8_ENGLISH_UNITS.map(lgsEnglishUnitTopic);
  return getQuizTopics('8', subject);
}

const BANK_TOPIC = new Map(QUIZ_QUESTION_BANK.map((q) => [q.id, q.topic]));
const G8_TOPIC_BY_PROMPT = new Map(QUIZ_QUESTION_BANK.filter((q) => q.grade === '8').map((q) => [`${q.subject}::${q.prompt}`, q.topic]));

/** The unit a saved Quiz Center answer belongs to: today's topic of that question (the older English LGS questions moved to units). */
const quizUnit = (question: QuizQuestion) => BANK_TOPIC.get(question.id) ?? question.topic;

/** The Quiz Center subject and unit of an LGS practice-exam question, or null for other exams. */
export function examUnit(id: string): { subject: QuizSubject; topic: string } | null {
  const q = EXAM_BY_ID.get(id);
  const subject = q ? LGS_SUBJECT[q.subject] : undefined;
  if (!q || !subject) return null;
  // Set 2 = the Quiz Center questions (its English topic is only "A2"): use the unit of the same Quiz Center question.
  const same = G8_TOPIC_BY_PROMPT.get(`${subject}::${q.prompt}`);
  const topic = same ?? (subject === 'English' ? lgsEnglishUnitTopic(q.topic as (typeof LGS8_ENGLISH_UNITS)[number]) : q.topic);
  return { subject, topic };
}

const later = (a: string | null, b: string) => (a === null || Date.parse(b) > Date.parse(a) ? b : a);

/** One row per unit, in the unit order. A blank in a practice exam counts as answered but not right. */
export function buildUnitReport(subject: QuizSubject, attempts: ReportAttempt[], exams: ExamResult[]): UnitRow[] {
  const units = unitsOf(subject);
  const rows = new Map(units.map((topic) => [topic, { topic, total: 0, correct: 0, lastAt: null as string | null }]));
  const add = (topic: string, right: boolean, at: string) => {
    const row = rows.get(topic);
    if (!row) return; // a topic that is not a unit of this subject (e.g. an A1–C1 level topic)
    row.total += 1;
    if (right) row.correct += 1;
    row.lastAt = later(row.lastAt, at);
  };
  for (const attempt of attempts) {
    if (attempt.grade !== '8' || attempt.subject !== subject) continue;
    for (const item of attempt.review) add(quizUnit(item.question), item.selectedOptionId === item.question.correctOptionId, attempt.completedAt);
  }
  for (const exam of exams) {
    for (const id of exam.questionIds) {
      const unit = examUnit(id);
      if (!unit || unit.subject !== subject) continue;
      add(unit.topic, exam.answers[id] === EXAM_BY_ID.get(id)!.answer, exam.finishedAt);
    }
  }
  return units.map((topic) => {
    const row = rows.get(topic)!;
    if (row.total === 0) return { ...row, rate: null, status: 'none' as const };
    const rate = Math.round((row.correct / row.total) * 100);
    return { ...row, rate, status: classify(rate, row.total >= TOPIC_MIN_ANSWERS) };
  });
}
