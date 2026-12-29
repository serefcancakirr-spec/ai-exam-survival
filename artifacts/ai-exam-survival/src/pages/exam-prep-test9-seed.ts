// Stage 41B: the shape of a grade 9 Test provası source question and small helpers for the data files.
// Light file: only the theme tables (no question banks).
import { MEB9_THEMES } from './quiz-bank-meb9';
import { FEL_DKAB_THEMES } from './quiz-bank-felsefe-din';

export type Prep9Difficulty = 'easy' | 'medium' | 'hard';

export type Prep9Seed = {
  /** Learning outcome code ("MAT.9.1.3"; Türk Dili ve Edebiyatı a skill code such as "TDE2.2"; English empty). */
  outcome: string;
  /** Theme = the Quiz Center topic (English: the plain theme name). */
  topic: string;
  difficulty: Prep9Difficulty;
  prompt: string;
  /** The first option is the correct answer. */
  options: [string, string, string, string];
  explanation: string;
};

/** A question of a subject whose theme comes from its outcome code (MAT, FİZ, KİM, BİY, TAR, COĞ, DKAB). */
export function p9(
  outcome: string,
  difficulty: Prep9Difficulty,
  prompt: string,
  options: [string, string, string, string],
  explanation: string,
): Prep9Seed {
  const [prefix, grade, unit] = outcome.split('.');
  const topic = MEB9_THEMES[prefix]?.[`${grade}.${unit}`] ?? FEL_DKAB_THEMES[prefix]?.[`${grade}.${unit}`];
  if (!topic || grade !== '9') throw new Error(`Unknown grade 9 outcome ${outcome}`);
  return { outcome, topic, difficulty, prompt, options, explanation };
}

/** A question with its theme given (Türk Dili ve Edebiyatı with a skill code, English with no code). */
export function t9(
  topic: string,
  outcome: string,
  difficulty: Prep9Difficulty,
  prompt: string,
  options: [string, string, string, string],
  explanation: string,
): Prep9Seed {
  return { outcome, topic, difficulty, prompt, options, explanation };
}
