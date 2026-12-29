// Stage 41B (teacher's plan 1A 2A): "Test provası" in Yazılıya hazırlık has its OWN multiple-choice questions for grade 9,
// 10 per Maarif theme (3 easy, 4 medium, 3 hard) in all nine subjects (English included), like grade 8 in Stage 41A.
// They are not in QUIZ_QUESTION_BANK: Quiz Center and its counts are unchanged. Saved like any quiz (the attempt keeps the
// whole question, same saved shape). 2A: each question shows its learning outcome ("Öğrenme çıktısı: MAT.9.1.3") the same way
// as the Quiz Center questions (`mebOutcome`, found by the question text); English shows "Seviye A2 · <theme>".
// Ids "9-<subject>-prep-<n>". Original questions written for the app; not approved by MEB. Explanations never name an
// option by its letter (options move). In each source question the FIRST option is the correct one.
import type { QuizDifficulty, QuizGrade, QuizOptionId, QuizQuestion, QuizSubject } from './quiz-question-bank';
import { grade9EnglishTopic } from './quiz-bank-meb9-english-units';
import type { Prep9Seed } from './exam-prep-test9-seed';
import { PREP9_MATH } from './exam-prep-test9-math';
import { PREP9_PHYSICS } from './exam-prep-test9-physics';
import { PREP9_CHEMISTRY } from './exam-prep-test9-chemistry';
import { PREP9_BIOLOGY } from './exam-prep-test9-biology';
import { PREP9_HISTORY } from './exam-prep-test9-history';
import { PREP9_GEOGRAPHY } from './exam-prep-test9-geography';
import { PREP9_LITERATURE } from './exam-prep-test9-literature';
import { PREP9_RELIGION } from './exam-prep-test9-religion';
import { PREP9_ENGLISH } from './exam-prep-test9-english';

const OPTION_IDS: QuizOptionId[] = ['A', 'B', 'C', 'D'];

export const PREP9_BY_SUBJECT: [QuizSubject, string, Prep9Seed[]][] = [
  ['Literature', 'literature', PREP9_LITERATURE],
  ['Mathematics', 'mathematics', PREP9_MATH],
  ['Physics', 'physics', PREP9_PHYSICS],
  ['Chemistry', 'chemistry', PREP9_CHEMISTRY],
  ['Biology', 'biology', PREP9_BIOLOGY],
  ['History', 'history', PREP9_HISTORY],
  ['Geography', 'geography', PREP9_GEOGRAPHY],
  ['Religion', 'religion', PREP9_RELIGION],
  ['English', 'english', PREP9_ENGLISH],
];

/** English seeds name the theme ("School Life"); the saved topic is the Quiz Center theme topic ("A2 · Grade 9 · School Life"). */
const topicOf = (subject: QuizSubject, topic: string) => (subject === 'English' ? grade9EnglishTopic(topic) : topic);

export const PREP_TEST_9: QuizQuestion[] = PREP9_BY_SUBJECT.flatMap(([subject, slug, seeds], subjectIndex) =>
  seeds.map((seed, index) => {
    const answerPosition = (index + subjectIndex + Math.floor(index / 10)) % OPTION_IDS.length;
    const [correct, ...distractors] = seed.options;
    distractors.splice(answerPosition, 0, correct);
    return {
      id: `9-${slug}-prep-${index + 1}`,
      grade: '9' as QuizGrade,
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

/** Learning outcome of each grade 9 Test provası question by subject + prompt (English and empty codes left out). */
export const PREP9_OUTCOMES: [string, string][] = PREP9_BY_SUBJECT.flatMap(([subject, , seeds]) =>
  seeds.filter((seed) => seed.outcome).map((seed) => [`9|${subject}|${seed.prompt}`, seed.outcome] as [string, string]),
);

/** Grade 9 English Test provası questions with their theme (for "Seviye A2 · <theme>"). */
export const PREP9_ENGLISH_FOCUS: [string, string][] = PREP9_ENGLISH.map((seed) => [seed.prompt, seed.topic]);

/** The theme's own Test provası questions, difficulties taken in turn (easy, medium, hard, easy …).
 *  `topic` is the theme as Yazılıya hazırlık names it (English: the plain theme name). */
export function prepTestPool9(subject: QuizSubject, topic: string): QuizQuestion[] {
  const saved = topicOf(subject, topic);
  const unit = PREP_TEST_9.filter((q) => q.subject === subject && q.topic === saved);
  const groups = (['easy', 'medium', 'hard'] as const).map((d) => unit.filter((q) => q.difficulty === d));
  const out: QuizQuestion[] = [];
  for (let i = 0; out.length < unit.length; i += 1) for (const g of groups) if (i < g.length) out.push(g[i]);
  return out;
}
