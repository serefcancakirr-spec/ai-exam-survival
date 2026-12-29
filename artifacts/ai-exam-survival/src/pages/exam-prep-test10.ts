// Stage 41C (teacher's plan 1A 2A): "Test provası" in Yazılıya hazırlık has its OWN multiple-choice questions for grade 10,
// 10 per Maarif theme (3 easy, 4 medium, 3 hard) in all ten subjects (Felsefe and English included), like grade 9 in Stage 41B.
// They are not in QUIZ_QUESTION_BANK: Quiz Center and its counts are unchanged. Saved like any quiz (same saved shape).
// 2A: each question shows its learning outcome ("Öğrenme çıktısı: MAT.10.1.3") like the Quiz Center questions (`mebOutcome`,
// found by the question text); English (level B1) shows "Seviye B1 · <theme>". Ids "10-<subject>-prep-<n>".
// Original questions written for the app; not approved by MEB. Explanations never name an option by its letter (options move).
// In each source question the FIRST option is the correct one.
import type { QuizDifficulty, QuizGrade, QuizOptionId, QuizQuestion, QuizSubject } from './quiz-question-bank';
import type { Prep10Seed } from './exam-prep-test10-seed';
import { PREP10_MATH } from './exam-prep-test10-math';
import { PREP10_PHYSICS } from './exam-prep-test10-physics';
import { PREP10_CHEMISTRY } from './exam-prep-test10-chemistry';
import { PREP10_BIOLOGY } from './exam-prep-test10-biology';
import { PREP10_HISTORY } from './exam-prep-test10-history';
import { PREP10_GEOGRAPHY } from './exam-prep-test10-geography';
import { PREP10_LITERATURE } from './exam-prep-test10-literature';
import { PREP10_PHILOSOPHY } from './exam-prep-test10-philosophy';
import { PREP10_RELIGION } from './exam-prep-test10-religion';
import { PREP10_ENGLISH } from './exam-prep-test10-english';

const OPTION_IDS: QuizOptionId[] = ['A', 'B', 'C', 'D'];

/** Quiz Center topic of a grade 10 English theme, e.g. "B1 · Grade 10 · Family Life & Home" (level B1, like the grade's suggested level). */
export const grade10EnglishTopic = (theme: string) => `B1 · Grade 10 · ${theme}`;

export const PREP10_BY_SUBJECT: [QuizSubject, string, Prep10Seed[]][] = [
  ['Literature', 'literature', PREP10_LITERATURE],
  ['Mathematics', 'mathematics', PREP10_MATH],
  ['Physics', 'physics', PREP10_PHYSICS],
  ['Chemistry', 'chemistry', PREP10_CHEMISTRY],
  ['Biology', 'biology', PREP10_BIOLOGY],
  ['History', 'history', PREP10_HISTORY],
  ['Geography', 'geography', PREP10_GEOGRAPHY],
  ['Philosophy', 'philosophy', PREP10_PHILOSOPHY],
  ['Religion', 'religion', PREP10_RELIGION],
  ['English', 'english', PREP10_ENGLISH],
];

const topicOf = (subject: QuizSubject, topic: string) => (subject === 'English' ? grade10EnglishTopic(topic) : topic);

export const PREP_TEST_10: QuizQuestion[] = PREP10_BY_SUBJECT.flatMap(([subject, slug, seeds], subjectIndex) =>
  seeds.map((seed, index) => {
    const answerPosition = (index + subjectIndex + Math.floor(index / 10)) % OPTION_IDS.length;
    const [correct, ...distractors] = seed.options;
    distractors.splice(answerPosition, 0, correct);
    return {
      id: `10-${slug}-prep-${index + 1}`,
      grade: '10' as QuizGrade,
      subject,
      topic: topicOf(subject, seed.topic),
      difficulty: seed.difficulty as QuizDifficulty,
      prompt: seed.prompt,
      options: distractors.map((text, optionIndex) => ({ id: OPTION_IDS[optionIndex], text })),
      correctOptionId: OPTION_IDS[answerPosition],
      explanation: seed.explanation,
    };
  }),
);

/** Learning outcome of each grade 10 Test provası question by subject + prompt (English left out). */
export const PREP10_OUTCOMES: [string, string][] = PREP10_BY_SUBJECT.flatMap(([subject, , seeds]) =>
  seeds.filter((seed) => seed.outcome).map((seed) => [`10|${subject}|${seed.prompt}`, seed.outcome] as [string, string]),
);

/** Grade 10 English Test provası questions with their theme (for "Seviye B1 · <theme>"). */
export const PREP10_ENGLISH_FOCUS: [string, string][] = PREP10_ENGLISH.map((seed) => [seed.prompt, seed.topic]);

/** The theme's own Test provası questions, difficulties taken in turn (easy, medium, hard, easy …). */
export function prepTestPool10(subject: QuizSubject, topic: string): QuizQuestion[] {
  const saved = topicOf(subject, topic);
  const unit = PREP_TEST_10.filter((q) => q.subject === subject && q.topic === saved);
  const groups = (['easy', 'medium', 'hard'] as const).map((d) => unit.filter((q) => q.difficulty === d));
  const out: QuizQuestion[] = [];
  for (let i = 0; out.length < unit.length; i += 1) for (const g of groups) if (i < g.length) out.push(g[i]);
  return out;
}
