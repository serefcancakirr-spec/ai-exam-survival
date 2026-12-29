// Stage 41C: helpers for the grade 10 Test provası data files (same shape as grade 9, Stage 41B).
// Light file: only the theme tables.
import { MEB10_THEMES } from './quiz-bank-meb10';
import { FEL_DKAB_THEMES } from './quiz-bank-felsefe-din';
import type { Prep9Difficulty, Prep9Seed } from './exam-prep-test9-seed';

export type Prep10Seed = Prep9Seed;

/** A question whose theme comes from its outcome code (MAT, FİZ, KİM, BİY, TAR, COĞ, FEL, DKAB). */
export function p10(
  outcome: string,
  difficulty: Prep9Difficulty,
  prompt: string,
  options: [string, string, string, string],
  explanation: string,
): Prep10Seed {
  const [prefix, grade, unit] = outcome.split('.');
  const topic = MEB10_THEMES[prefix]?.[`${grade}.${unit}`] ?? FEL_DKAB_THEMES[prefix]?.[`${grade}.${unit}`];
  if (!topic || grade !== '10') throw new Error(`Unknown grade 10 outcome ${outcome}`);
  return { outcome, topic, difficulty, prompt, options, explanation };
}

/** A question with its theme given (Türk Dili ve Edebiyatı with a skill code, English with no code). */
export function t10(
  topic: string,
  outcome: string,
  difficulty: Prep9Difficulty,
  prompt: string,
  options: [string, string, string, string],
  explanation: string,
): Prep10Seed {
  return { outcome, topic, difficulty, prompt, options, explanation };
}
