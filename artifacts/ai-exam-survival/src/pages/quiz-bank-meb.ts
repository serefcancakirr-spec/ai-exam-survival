// Stages 15–19: the MEB (Türkiye Yüzyılı Maarif Modeli) questions of every grade that has them.
// Grade 9: quiz-bank-meb9.ts, grade 10: quiz-bank-meb10.ts, grade 11: quiz-bank-meb11.ts; Felsefe and Din Kültürü (all grades):
// quiz-bank-felsefe-din.ts (Stage 22B-2b). Other grades/subjects use the shared sample bank.
import type { QuizSubject } from './quiz-constants';
import { MEB9_SEEDS, type MebSeed } from './quiz-bank-meb9';
import { MEB10_SEEDS } from './quiz-bank-meb10';
import { MEB11_SEEDS } from './quiz-bank-meb11';
import { FEL_DKAB_SEEDS } from './quiz-bank-felsefe-din';
import { PREP9_OUTCOMES } from './exam-prep-test9';
import { PREP10_OUTCOMES } from './exam-prep-test10';
import { PREP11_OUTCOMES } from './exam-prep-test11';

export const MEB_SEEDS: Record<string, Partial<Record<QuizSubject, MebSeed[]>>> = {
  '9': { ...MEB9_SEEDS, ...FEL_DKAB_SEEDS['9'] },
  '10': { ...MEB10_SEEDS, ...FEL_DKAB_SEEDS['10'] },
  '11': { ...MEB11_SEEDS, ...FEL_DKAB_SEEDS['11'] },
  // Grade 12: only Din Kültürü has MEB questions; the other subjects keep the shared samples.
  '12': { ...FEL_DKAB_SEEDS['12'] },
};

const OUTCOME_BY_PROMPT = new Map<string, string>(
  Object.entries(MEB_SEEDS).flatMap(([grade, bySubject]) =>
    Object.entries(bySubject).flatMap(([subject, seeds]) =>
      (seeds ?? []).map((seed) => [`${grade}|${subject}|${seed.prompt}`, seed.outcome] as const),
    ),
  ),
);
// Stage 41B (2A): the grade 9 Test provası questions show their learning outcome too.
for (const [key, outcome] of PREP9_OUTCOMES) OUTCOME_BY_PROMPT.set(key, outcome);
// Stage 41C (2A): grade 10 Test provası questions too.
for (const [key, outcome] of PREP10_OUTCOMES) OUTCOME_BY_PROMPT.set(key, outcome);
// Stage 41D (2A): grade 11 Test provası questions too.
for (const [key, outcome] of PREP11_OUTCOMES) OUTCOME_BY_PROMPT.set(key, outcome);

/** The MEB learning outcome of a question (also of a saved one), or undefined for other questions. */
export function mebOutcome(question: { grade: string; subject: string; prompt: string }) {
  return OUTCOME_BY_PROMPT.get(`${question.grade}|${question.subject}|${question.prompt}`);
}

/** True when this grade of this subject uses MEB questions. */
export function usesMeb(grade: string, subject: string) {
  return Boolean(MEB_SEEDS[grade]?.[subject as QuizSubject]);
}
