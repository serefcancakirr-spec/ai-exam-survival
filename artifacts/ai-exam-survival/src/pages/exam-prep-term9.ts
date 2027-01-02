// Stage 46A (teacher's plan 1A 2B): "1. dönem 2. yazılı çalışma kâğıdı" for grade 9 in Yazılıya hazırlık.
// MEB's "Yazılıya Hazırlanıyorum" booklets (ogmmateryal.eba.gov.tr) give, for each subject, which learning outcome every question
// number measures and its points. `TERM9_SLOTS` copies only that plan (outcome + points per question number); the two papers per
// subject are ORIGINAL questions written for the app in the same layout (1A: MEB's questions are never copied). Not approved by MEB.
// Nothing is saved: a paper is solved like the open-ended round (timer in memory), printed like the other prep sheets, and the
// "Test provası" uses the grade 9 prep test questions (Stage 41B) of the same outcomes.
import type { QuizQuestion, QuizSubject } from './quiz-question-bank';
import type { OpenQuestion } from './exam-prep-grade8';
import { themeOfOutcome, type MaarifSeed } from './exam-prep-maarif';
import { PREP9_OUTCOMES, prepTestPool9 } from './exam-prep-test9';
import { TERM9_LITERATURE } from './exam-prep-term9-literature';
import { TERM9_MATH } from './exam-prep-term9-math';
import { TERM9_PHYSICS } from './exam-prep-term9-physics';
import { TERM9_CHEMISTRY } from './exam-prep-term9-chemistry';
import { TERM9_BIOLOGY } from './exam-prep-term9-biology';
import { TERM9_HISTORY } from './exam-prep-term9-history';
import { TERM9_GEOGRAPHY } from './exam-prep-term9-geography';
import { TERM9_ENGLISH } from './exam-prep-term9-english';

/** One question number of the MEB booklet: outcome code (English: none), points, theme when the code does not give it. */
export type TermSlot = readonly [outcome: string, points: number, topic?: string];

const EN_PERSONAL = 'Personal Life: Physical Appearance & Personality';

/** MEB "Yazılıya Hazırlanıyorum" 9. sınıf 1. dönem 2. yazılı: outcome and points of each question number (2026-2027). */
export const TERM9_SLOTS: [QuizSubject, string, TermSlot[]][] = [
  ['Literature', 'literature', [['TDE2.2', 15, 'Sözün İnceliği'], ['TDE2.2', 15, 'Sözün İnceliği'], ['TDE2.2', 15, 'Anlam Arayışı'], ['TDE2.2', 15, 'Anlam Arayışı'], ['TDE2.2', 15, 'Anlam Arayışı'], ['TDE4.3', 25, 'Anlam Arayışı']]],
  ['Mathematics', 'mathematics', [['MAT.9.1.3', 12], ['MAT.9.1.4', 14], ['MAT.9.2.1', 14], ['MAT.9.2.1', 12], ['MAT.9.2.1', 12], ['MAT.9.2.2', 12], ['MAT.9.2.3', 12], ['MAT.9.2.3', 12]]],
  ['Physics', 'physics', [['FİZ.9.2.1', 10], ['FİZ.9.2.2', 14], ['FİZ.9.2.3', 20], ['FİZ.9.2.4', 14], ['FİZ.9.2.5', 14], ['FİZ.9.2.6', 14], ['FİZ.9.2.6', 14]]],
  ['Chemistry', 'chemistry', [['KİM.9.1.5', 11], ['KİM.9.1.6', 11], ['KİM.9.1.7', 12], ['KİM.9.1.8', 11], ['KİM.9.1.8', 11], ['KİM.9.2.1', 11], ['KİM.9.2.2', 11], ['KİM.9.2.2', 11], ['KİM.9.2.3', 11]]],
  ['Biology', 'biology', [['BİY.9.1.1', 20], ['BİY.9.1.2', 20], ['BİY.9.1.4', 20], ['BİY.9.1.4', 10], ['BİY.9.1.4', 10], ['BİY.9.1.5', 10], ['BİY.9.1.5', 10]]],
  ['History', 'history', [['TAR.9.1.3', 15], ['TAR.9.1.4', 15], ['TAR.9.2.1', 15], ['TAR.9.2.1', 20], ['TAR.9.2.2', 15], ['TAR.9.2.2', 20]]],
  ['Geography', 'geography', [['COĞ.9.2.2', 20], ['COĞ.9.2.3', 20], ['COĞ.9.3.1', 15], ['COĞ.9.3.2', 12], ['COĞ.9.3.2', 18], ['COĞ.9.3.3', 15]]],
  ['English', 'english', [['', 14, 'School Life'], ['', 14, 'School Life'], ['', 14, 'Classroom Life'], ['', 16, 'Classroom Life'], ['', 20, 'Classroom Life'], ['', 10, EN_PERSONAL], ['', 12, EN_PERSONAL]]],
];

const PAPERS: Record<string, readonly [MaarifSeed[], MaarifSeed[]]> = {
  Literature: TERM9_LITERATURE,
  Mathematics: TERM9_MATH,
  Physics: TERM9_PHYSICS,
  Chemistry: TERM9_CHEMISTRY,
  Biology: TERM9_BIOLOGY,
  History: TERM9_HISTORY,
  Geography: TERM9_GEOGRAPHY,
  English: TERM9_ENGLISH,
};

export const TERM_PAPER_COUNT = 2;
/** The MEB booklet page (EBA), linked from the box. */
export const MEB_BOOKLETS_URL = 'https://ogmmateryal.eba.gov.tr/yaziliya-hazirlaniyorum';

const slotsOf = (subject: QuizSubject) => TERM9_SLOTS.find(([s]) => s === subject);

/** Only grade 9 has term worksheets for now (grades 10 and 11 come in their own stages). */
export const hasTermPapers = (grade: string, subject: QuizSubject) => grade === '9' && Boolean(slotsOf(subject));

const topicOf = (slot: TermSlot) => slot[2] ?? themeOfOutcome(slot[0]) ?? '';

/** All term paper questions (ids "donem9-<subject>-<paper>-<n>"). */
export const TERM9_QUESTIONS: OpenQuestion[] = TERM9_SLOTS.flatMap(([subject, slug, slots]) =>
  PAPERS[subject].flatMap((paper, p) =>
    paper.map((seed, i) => ({
      id: `donem9-${slug}-${p + 1}-${i + 1}`,
      grade: '9',
      subject,
      topic: seed.topic ?? topicOf(slots[i] ?? ['', 0]),
      outcome: seed.outcome || undefined,
      context: seed.context,
      prompt: seed.prompt,
      answer: seed.answer,
      rubric: seed.rubric,
    })),
  ),
);

/** Paper n (1 or 2) of a subject, in the booklet's question order. */
export function termPaper(grade: string, subject: QuizSubject, n: number): OpenQuestion[] {
  if (!hasTermPapers(grade, subject)) return [];
  const slug = slotsOf(subject)![1];
  return TERM9_QUESTIONS.filter((q) => q.id.startsWith(`donem9-${slug}-${n}-`));
}

/** "Bu yazılının konuları": the distinct outcome + theme pairs of the plan, in booklet order. */
export function termTopics(grade: string, subject: QuizSubject): { outcome: string; topic: string }[] {
  if (!hasTermPapers(grade, subject)) return [];
  const out: { outcome: string; topic: string }[] = [];
  for (const slot of slotsOf(subject)![2]) {
    const item = { outcome: slot[0], topic: topicOf(slot) };
    if (!out.some((o) => o.outcome === item.outcome && o.topic === item.topic)) out.push(item);
  }
  return out;
}

/** The themes of the plan, in booklet order. */
export function termThemes(grade: string, subject: QuizSubject): string[] {
  return [...new Set(termTopics(grade, subject).map((t) => t.topic))];
}

const PREP_OUTCOME = new Map(PREP9_OUTCOMES);

/**
 * Test provası for the term: grade 9 prep test questions (Stage 41B) of the plan's themes; where the plan names outcome codes
 * (not Türk Dili ve Edebiyatı, whose skill codes repeat in every theme, and not English) only questions of those outcomes.
 * Themes taken in turn, at most 20 questions.
 */
export function termTestQuestions(grade: string, subject: QuizSubject): QuizQuestion[] {
  if (!hasTermPapers(grade, subject)) return [];
  const byCode = subject !== 'Literature' && subject !== 'English';
  const codes = new Set(termTopics(grade, subject).map((t) => t.outcome));
  const pools = termThemes(grade, subject).map((theme) =>
    prepTestPool9(subject, theme).filter((q) => !byCode || codes.has(PREP_OUTCOME.get(`9|${subject}|${q.prompt}`) ?? '')),
  );
  const out: QuizQuestion[] = [];
  for (let i = 0; out.length < 20 && pools.some((pool) => i < pool.length); i += 1) {
    for (const pool of pools) if (i < pool.length && out.length < 20) out.push(pool[i]);
  }
  return out;
}
