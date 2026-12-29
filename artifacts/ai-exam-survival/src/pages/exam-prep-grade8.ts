// Stage 33A: open-ended "yazılı" practice questions for grade 8 (written for the app, in the style of MEB's ülke geneli ortak yazılı
// booklets: a short context, an open-ended or short-answer question with its points, a model answer and a scoring key).
// The student checks their own answer against the key; nothing is saved. Topics = the grade 8 Quiz Center units.
import { getQuizQuestionPool, type QuizGrade, type QuizQuestion, type QuizSubject } from './quiz-question-bank';
import { SUGGESTED_LEVEL } from './quiz-bank-english';
import { OPEN_QUESTIONS_MAARIF } from './exam-prep-maarif';
import { ENGLISH_OPEN } from './exam-prep-grade8-english';
import { HISTORY_OPEN } from './exam-prep-grade8-history';
import { MATH_OPEN } from './exam-prep-grade8-math';
import { RELIGION_OPEN } from './exam-prep-grade8-religion';
import { SCIENCE_OPEN } from './exam-prep-grade8-science';
import { TURKISH_OPEN } from './exam-prep-grade8-turkish';
import { prepTestPool8 } from './exam-prep-test8';
import { prepTestPool9 } from './exam-prep-test9';
import { prepTestPool10 } from './exam-prep-test10';
import { prepTestPool11 } from './exam-prep-test11';

export type RubricItem = readonly [text: string, points: number];

export type OpenQuestion = {
  id: string;
  /** Stage 33B: grade 9–11 questions say their grade; grade 8 questions have none. */
  grade?: string;
  subject: QuizSubject;
  topic: string;
  /** Context (may contain line breaks); empty when the question needs none. */
  context: string;
  prompt: string;
  /** Model answer / solution shown after the student's own attempt. */
  answer: string;
  rubric: readonly RubricItem[];
  /** Stage 33B: learning outcome code shown under the question (grades 9–11). */
  outcome?: string;
};

export type OpenSeed = Omit<OpenQuestion, 'id' | 'subject' | 'grade' | 'outcome'>;

const BY_SUBJECT: [QuizSubject, string, OpenSeed[]][] = [
  ['Turkish', 'turkish', TURKISH_OPEN],
  ['Mathematics', 'mathematics', MATH_OPEN],
  ['Science', 'science', SCIENCE_OPEN],
  ['Revolution History', 'revolution-history', HISTORY_OPEN],
  ['Religion', 'religion', RELIGION_OPEN],
  ['English', 'english', ENGLISH_OPEN],
];

export const OPEN_QUESTIONS_8: OpenQuestion[] = BY_SUBJECT.flatMap(([subject, slug, seeds]) =>
  seeds.map((seed, i) => ({ ...seed, id: `yazili8-${slug}-${i + 1}`, subject })),
);

export const pointsOf = (q: OpenQuestion) => q.rubric.reduce((sum, [, p]) => sum + p, 0);

export function openQuestionsFor(subject: QuizSubject, topics: readonly string[], grade = '8'): OpenQuestion[] {
  const chosen = new Set(topics);
  const all = grade === '8' ? OPEN_QUESTIONS_8 : OPEN_QUESTIONS_MAARIF.filter((q) => q.grade === grade);
  return all.filter((q) => q.subject === subject && chosen.has(q.topic));
}

/** Test provası: the chosen units' questions taken in turn (grades 8–11: their own prep questions, Stages 41A–41D) (one unit → 10 questions, more units → 20). */
export function prepTestQuestions(subject: QuizSubject, topics: readonly string[], grade: QuizGrade = '8'): QuizQuestion[] {
  // Stage 33B: English in grades 10–11 has no Quiz Center questions per program theme; the test uses the grade's suggested level.
  // Stage 41B: grade 9 (English included) uses its own Test provası questions (Stage 35A's Quiz Center themes before).
  // Stage 41C: grade 10 too; Stage 41D: grade 11 (it has no English in Yazılıya hazırlık).
  const level = grade !== '8' && grade !== '9' && grade !== '10' && subject === 'English' ? SUGGESTED_LEVEL[grade] : null;
  // Stage 41A: grade 8 uses its own Test provası questions (never the Quiz Center ones).
  const pools = grade === '8'
    // Each further unit starts one difficulty later (easy, medium, hard …), so a 20-question test of many units stays mixed.
    ? topics.map((topic, k) => { const pool = prepTestPool8(subject, topic); return [...pool.slice(k % 3), ...pool.slice(0, k % 3)]; })
    // Stage 41B: grade 9 uses its own Test provası questions too (English included), the same way.
    : grade === '9'
    ? topics.map((topic, k) => { const pool = prepTestPool9(subject, topic); return [...pool.slice(k % 3), ...pool.slice(0, k % 3)]; })
    // Stage 41C: grade 10 (Felsefe and English included) the same way.
    : grade === '10'
    ? topics.map((topic, k) => { const pool = prepTestPool10(subject, topic); return [...pool.slice(k % 3), ...pool.slice(0, k % 3)]; })
    // Stage 41D: grade 11 the same way.
    : grade === '11'
    ? topics.map((topic, k) => { const pool = prepTestPool11(subject, topic); return [...pool.slice(k % 3), ...pool.slice(0, k % 3)]; })
    : level
    ? [`${level} · Grammar`, `${level} · Vocabulary`].map((topic) => getQuizQuestionPool(grade, subject, topic, 'medium', level))
    : topics.map((topic) => getQuizQuestionPool(grade, subject, topic, 'medium'));
  const count = topics.length > 1 ? 20 : 10;
  const out: QuizQuestion[] = [];
  for (let i = 0; out.length < count && pools.some((pool) => i < pool.length); i += 1) {
    for (const pool of pools) if (i < pool.length && out.length < count) out.push(pool[i]);
  }
  return out.length >= count ? out : out.slice(0, out.length >= 10 ? 10 : 5);
}
