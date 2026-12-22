// Stage 33B: open-ended "yazılı" questions for grades 9–11 (Maarif programs), in the style of the ODSGM ortak yazılı booklets:
// one question per learning outcome (Türk Dili ve Edebiyatı: 5 per theme, English: 2 per theme of the MEB English program).
// The theme of a question is found from its outcome code (the same themes as the Quiz Center MEB questions).
// Also the "Ortak yazılı provası": 7 questions, 40 minutes, 100 points, like the ODSGM exams. Nothing here is saved.
import { MEB9_THEMES } from './quiz-bank-meb9';
import { MEB10_THEMES } from './quiz-bank-meb10';
import { MEB11_THEMES } from './quiz-bank-meb11';
import { FEL_DKAB_THEMES } from './quiz-bank-felsefe-din';
import { ENGLISH_GRADE_THEMES } from './flashcards-grade-english';
import type { QuizSubject } from './quiz-question-bank';
import type { OpenQuestion, RubricItem } from './exam-prep-grade8';
import { MATH9_OPEN } from './exam-prep-grade9-math';
import { PHYSICS9_OPEN } from './exam-prep-grade9-physics';
import { CHEMISTRY9_OPEN } from './exam-prep-grade9-chemistry';
import { BIOLOGY9_OPEN } from './exam-prep-grade9-biology';
import { HISTORY9_OPEN } from './exam-prep-grade9-history';
import { GEOGRAPHY9_OPEN } from './exam-prep-grade9-geography';
import { LITERATURE9_OPEN } from './exam-prep-grade9-literature';
import { RELIGION9_OPEN } from './exam-prep-grade9-religion';
import { ENGLISH9_OPEN } from './exam-prep-grade9-english';
import { MATH10_OPEN } from './exam-prep-grade10-math';
import { PHYSICS10_OPEN } from './exam-prep-grade10-physics';
import { CHEMISTRY10_OPEN } from './exam-prep-grade10-chemistry';
import { BIOLOGY10_OPEN } from './exam-prep-grade10-biology';
import { HISTORY10_OPEN } from './exam-prep-grade10-history';
import { GEOGRAPHY10_OPEN } from './exam-prep-grade10-geography';
import { LITERATURE10_OPEN } from './exam-prep-grade10-literature';
import { PHILOSOPHY10_OPEN } from './exam-prep-grade10-philosophy';
import { RELIGION10_OPEN } from './exam-prep-grade10-religion';
import { ENGLISH10_OPEN } from './exam-prep-grade10-english';
import { MATH11_OPEN } from './exam-prep-grade11-math';
import { PHYSICS11_OPEN } from './exam-prep-grade11-physics';
import { CHEMISTRY11_OPEN } from './exam-prep-grade11-chemistry';
import { BIOLOGY11_OPEN } from './exam-prep-grade11-biology';
import { HISTORY11_OPEN } from './exam-prep-grade11-history';
import { GEOGRAPHY11_OPEN } from './exam-prep-grade11-geography';
import { LITERATURE11_OPEN } from './exam-prep-grade11-literature';
import { PHILOSOPHY11_OPEN } from './exam-prep-grade11-philosophy';
import { RELIGION11_OPEN } from './exam-prep-grade11-religion';

export type MaarifSeed = {
  /** Learning outcome code, e.g. "MAT.9.1.3" (TDE: the skill code, e.g. "TDE2.2"; English: empty). */
  outcome: string;
  /** Theme, only where it cannot be found from the outcome code (Türk Dili ve Edebiyatı, English). */
  topic?: string;
  context: string;
  prompt: string;
  answer: string;
  rubric: readonly RubricItem[];
};

export type MaarifGrade = '9' | '10' | '11';
export const MAARIF_PREP_GRADES: readonly MaarifGrade[] = ['9', '10', '11'];

const SEEDS: Record<MaarifGrade, [QuizSubject, string, MaarifSeed[]][]> = {
  '9': [
    ['Literature', 'literature', LITERATURE9_OPEN],
    ['Mathematics', 'mathematics', MATH9_OPEN],
    ['Physics', 'physics', PHYSICS9_OPEN],
    ['Chemistry', 'chemistry', CHEMISTRY9_OPEN],
    ['Biology', 'biology', BIOLOGY9_OPEN],
    ['History', 'history', HISTORY9_OPEN],
    ['Geography', 'geography', GEOGRAPHY9_OPEN],
    ['Religion', 'religion', RELIGION9_OPEN],
    ['English', 'english', ENGLISH9_OPEN],
  ],
  '10': [
    ['Literature', 'literature', LITERATURE10_OPEN],
    ['Mathematics', 'mathematics', MATH10_OPEN],
    ['Physics', 'physics', PHYSICS10_OPEN],
    ['Chemistry', 'chemistry', CHEMISTRY10_OPEN],
    ['Biology', 'biology', BIOLOGY10_OPEN],
    ['History', 'history', HISTORY10_OPEN],
    ['Geography', 'geography', GEOGRAPHY10_OPEN],
    ['Philosophy', 'philosophy', PHILOSOPHY10_OPEN],
    ['Religion', 'religion', RELIGION10_OPEN],
    ['English', 'english', ENGLISH10_OPEN],
  ],
  // Grade 11 has no English: English 11 is not in the ODSGM ortak yazılı.
  '11': [
    ['Literature', 'literature', LITERATURE11_OPEN],
    ['Mathematics', 'mathematics', MATH11_OPEN],
    ['Physics', 'physics', PHYSICS11_OPEN],
    ['Chemistry', 'chemistry', CHEMISTRY11_OPEN],
    ['Biology', 'biology', BIOLOGY11_OPEN],
    ['History', 'history', HISTORY11_OPEN],
    ['Geography', 'geography', GEOGRAPHY11_OPEN],
    ['Philosophy', 'philosophy', PHILOSOPHY11_OPEN],
    ['Religion', 'religion', RELIGION11_OPEN],
  ],
};

/** The Quiz Center theme of an outcome code such as "MAT.9.1.3", "FİZ.10.2.4" or "DKAB.9.2.4". */
export function themeOfOutcome(code: string): string | undefined {
  const [prefix, grade, unit] = code.split('.');
  const key = `${grade}.${unit}`;
  return MEB9_THEMES[prefix]?.[key] ?? MEB10_THEMES[prefix]?.[key] ?? MEB11_THEMES[prefix]?.[key] ?? FEL_DKAB_THEMES[prefix]?.[key];
}

export const OPEN_QUESTIONS_MAARIF: OpenQuestion[] = (Object.keys(SEEDS) as MaarifGrade[]).flatMap((grade) =>
  SEEDS[grade].flatMap(([subject, slug, seeds]) =>
    seeds.map((seed, i) => {
      const topic = seed.topic ?? themeOfOutcome(seed.outcome);
      if (!topic) throw new Error(`No theme for ${seed.outcome}`);
      return {
        id: `yazili${grade}-${slug}-${i + 1}`,
        grade,
        subject,
        topic,
        outcome: seed.outcome || undefined,
        context: seed.context,
        prompt: seed.prompt,
        answer: seed.answer,
        rubric: seed.rubric,
      };
    }),
  ),
);

export const isMaarifPrepGrade = (grade: string): grade is MaarifGrade => (MAARIF_PREP_GRADES as readonly string[]).includes(grade);

/** Themes of a grade 9–11 subject that have open questions, in the program order. */
export function maarifThemes(grade: string, subject: QuizSubject): string[] {
  const topics: string[] = [];
  for (const q of OPEN_QUESTIONS_MAARIF) if (q.grade === grade && q.subject === subject && !topics.includes(q.topic)) topics.push(q.topic);
  return topics;
}

/** English themes have Turkish names (as in the grade decks); other themes use the Quiz Center topic names. */
export function englishThemeTr(grade: string, topic: string): string | undefined {
  return ENGLISH_GRADE_THEMES[grade as MaarifGrade]?.find((theme) => theme.en === topic)?.tr;
}

// ---------- Ortak yazılı provası ----------

export const PAPER_SIZE = 7;
export const PAPER_MINUTES = 40;

/** Points of n questions adding up to 100 in steps of 5, the smaller ones first (7 → 10 + 6 × 15, like the ODSGM papers). */
export function paperPoints(n: number): number[] {
  if (n <= 0) return [];
  const units = 20;
  const base = Math.floor(units / n);
  const extra = units - base * n;
  return Array.from({ length: n }, (_, i) => (base + (i >= n - extra ? 1 : 0)) * 5);
}

/** The scoring key scaled to a new total; whole points, each item at least 1, the sum exactly `total`. */
export function scaleRubric(rubric: readonly RubricItem[], total: number): RubricItem[] {
  const sum = rubric.reduce((s, [, p]) => s + p, 0);
  if (sum === total) return rubric.map(([t, p]) => [t, p] as const);
  const raw = rubric.map(([, p]) => (p * total) / sum);
  const points = raw.map((r) => Math.max(1, Math.floor(r)));
  let left = total - points.reduce((s, p) => s + p, 0);
  const order = raw.map((r, i) => [r - Math.floor(r), i] as const).sort((a, b) => b[0] - a[0]);
  for (let k = 0; left > 0; k = (k + 1) % order.length, left -= 1) points[order[k][1]] += 1;
  for (let k = points.length - 1; left < 0; k = (k - 1 + points.length) % points.length) {
    if (points[k] > 1) {
      points[k] -= 1;
      left += 1;
    }
  }
  return rubric.map(([t], i) => [t, points[i]] as const);
}

/**
 * A 7-question paper from the chosen themes: questions taken in turn from the themes (theme order kept on the paper),
 * `variant` moves to other questions of each theme. Points are set to 100 in total like the ODSGM papers.
 */
export function commonPaper(questions: readonly OpenQuestion[], themes: readonly string[], variant = 0): OpenQuestion[] {
  const pools = themes.map((theme) => questions.filter((q) => q.topic === theme)).filter((pool) => pool.length);
  const picked: OpenQuestion[] = [];
  const total = pools.reduce((s, pool) => s + pool.length, 0);
  for (let round = 0; picked.length < Math.min(PAPER_SIZE, total); round += 1) {
    for (let t = 0; t < pools.length && picked.length < PAPER_SIZE; t += 1) {
      const pool = pools[(t + variant) % pools.length];
      if (round < pool.length) picked.push(pool[(round + variant) % pool.length]);
    }
  }
  const order = new Map(themes.map((theme, i) => [theme, i]));
  picked.sort((a, b) => (order.get(a.topic) ?? 0) - (order.get(b.topic) ?? 0) || questions.indexOf(a) - questions.indexOf(b));
  const points = paperPoints(picked.length);
  return picked.map((q, i) => ({ ...q, rubric: scaleRubric(q.rubric, points[i]) }));
}
