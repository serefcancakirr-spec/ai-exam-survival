// Stage 41D: helpers for the grade 11 Test provası data files (same shape as grades 9 and 10, Stages 41B and 41C).
// Light file: only the theme tables.
import { MEB11_THEMES } from './quiz-bank-meb11';
import { FEL_DKAB_THEMES } from './quiz-bank-felsefe-din';
import type { Prep9Difficulty, Prep9Seed } from './exam-prep-test9-seed';

export type Prep11Seed = Prep9Seed;

/** A question whose theme comes from its outcome code (MAT, FİZ, KİM, BİY, TAR, COĞ, FEL, DKAB). */
export function p11(
  outcome: string,
  difficulty: Prep9Difficulty,
  prompt: string,
  options: [string, string, string, string],
  explanation: string,
): Prep11Seed {
  const [prefix, grade, unit] = outcome.split('.');
  const topic = MEB11_THEMES[prefix]?.[`${grade}.${unit}`] ?? FEL_DKAB_THEMES[prefix]?.[`${grade}.${unit}`];
  if (!topic || grade !== '11') throw new Error(`Unknown grade 11 outcome ${outcome}`);
  return { outcome, topic, difficulty, prompt, options, explanation };
}

/** A question with its theme given (Türk Dili ve Edebiyatı with a skill code). */
export function t11(
  topic: string,
  outcome: string,
  difficulty: Prep9Difficulty,
  prompt: string,
  options: [string, string, string, string],
  explanation: string,
): Prep11Seed {
  return { outcome, topic, difficulty, prompt, options, explanation };
}
