// Stage 41D (teacher's plan 1A 2A): "Test provası" in Yazılıya hazırlık has its OWN multiple-choice questions for grade 11,
// 10 per Maarif theme (3 easy, 4 medium, 3 hard) in all nine subjects (Felsefe included; grade 11 has no English in Yazılıya hazırlık),
// like grades 9 and 10 in Stages 41B and 41C. They are not in QUIZ_QUESTION_BANK: Quiz Center and its counts are unchanged.
// Saved like any quiz (same saved shape). 2A: each question shows its learning outcome ("Öğrenme çıktısı: MAT.11.3.6") like the
// Quiz Center questions (`mebOutcome`, found by the question text). Ids "11-<subject>-prep-<n>".
// Original questions written for the app; not approved by MEB. Explanations never name an option by its letter (options move).
// In each source question the FIRST option is the correct one.
import type { QuizDifficulty, QuizGrade, QuizOptionId, QuizQuestion, QuizSubject } from './quiz-question-bank';
import type { Prep11Seed } from './exam-prep-test11-seed';
import { PREP11_MATH } from './exam-prep-test11-math';
import { PREP11_PHYSICS } from './exam-prep-test11-physics';
import { PREP11_CHEMISTRY } from './exam-prep-test11-chemistry';
import { PREP11_BIOLOGY } from './exam-prep-test11-biology';
import { PREP11_HISTORY } from './exam-prep-test11-history';
import { PREP11_GEOGRAPHY } from './exam-prep-test11-geography';
import { PREP11_LITERATURE } from './exam-prep-test11-literature';
import { PREP11_PHILOSOPHY } from './exam-prep-test11-philosophy';
import { PREP11_RELIGION } from './exam-prep-test11-religion';

const OPTION_IDS: QuizOptionId[] = ['A', 'B', 'C', 'D'];

export const PREP11_BY_SUBJECT: [QuizSubject, string, Prep11Seed[]][] = [
  ['Literature', 'literature', PREP11_LITERATURE],
  ['Mathematics', 'mathematics', PREP11_MATH],
  ['Physics', 'physics', PREP11_PHYSICS],
  ['Chemistry', 'chemistry', PREP11_CHEMISTRY],
  ['Biology', 'biology', PREP11_BIOLOGY],
  ['History', 'history', PREP11_HISTORY],
  ['Geography', 'geography', PREP11_GEOGRAPHY],
  ['Philosophy', 'philosophy', PREP11_PHILOSOPHY],
  ['Religion', 'religion', PREP11_RELIGION],
];

export const PREP_TEST_11: QuizQuestion[] = PREP11_BY_SUBJECT.flatMap(([subject, slug, seeds], subjectIndex) =>
  seeds.map((seed, index) => {
    const answerPosition = (index + subjectIndex + Math.floor(index / 10)) % OPTION_IDS.length;
    const [correct, ...distractors] = seed.options;
    distractors.splice(answerPosition, 0, correct);
    return {
      id: `11-${slug}-prep-${index + 1}`,
      grade: '11' as QuizGrade,
      subject,
      topic: seed.topic,
      difficulty: seed.difficulty as QuizDifficulty,
      prompt: seed.prompt,
      options: distractors.map((text, optionIndex) => ({ id: OPTION_IDS[optionIndex], text })),
      correctOptionId: OPTION_IDS[answerPosition],
      explanation: seed.explanation,
    };
  }),
);

/** Learning outcome of each grade 11 Test provası question by subject + prompt. */
export const PREP11_OUTCOMES: [string, string][] = PREP11_BY_SUBJECT.flatMap(([subject, , seeds]) =>
  seeds.map((seed) => [`11|${subject}|${seed.prompt}`, seed.outcome] as [string, string]),
);

/** The theme's own Test provası questions, difficulties taken in turn (easy, medium, hard, easy …). */
export function prepTestPool11(subject: QuizSubject, topic: string): QuizQuestion[] {
  const unit = PREP_TEST_11.filter((q) => q.subject === subject && q.topic === topic);
  const groups = (['easy', 'medium', 'hard'] as const).map((d) => unit.filter((q) => q.difficulty === d));
  const out: QuizQuestion[] = [];
  for (let i = 0; out.length < unit.length; i += 1) for (const g of groups) if (i < g.length) out.push(g[i]);
  return out;
}
