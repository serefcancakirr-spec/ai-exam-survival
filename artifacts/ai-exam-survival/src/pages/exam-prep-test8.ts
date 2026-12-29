// Stage 41A (teacher's plan 1A 2A 3A): "Test provası" in Yazılıya hazırlık has its OWN multiple-choice questions for grade 8,
// 10 per unit (3 easy, 4 medium, 3 hard), so a student never meets the Quiz Center questions again there. They are not in
// QUIZ_QUESTION_BANK (Quiz Center, LGS exams and their counts are unchanged). Saved like any quiz: the attempt keeps the
// whole question (same saved shape), the unit report counts it by its topic (= the unit), the notebook finds it in the attempt.
// Ids "8-<subject>-prep-<n>". Original questions written for the app; not approved by MEB. Explanations never name an
// option by its letter (options move). In each source question the FIRST option is the correct one.
import type { QuizGrade, QuizOptionId, QuizQuestion, QuizSubject } from './quiz-question-bank';
import type { Lgs8Seed } from './quiz-bank-lgs8';
import { lgsEnglishUnitTopic, LGS8_ENGLISH_UNITS } from './quiz-bank-lgs8-units-english';
import { PREP8_TURKISH } from './exam-prep-test8-turkish';
import { PREP8_MATH } from './exam-prep-test8-math';
import { PREP8_SCIENCE } from './exam-prep-test8-science';
import { PREP8_HISTORY } from './exam-prep-test8-history';
import { PREP8_RELIGION } from './exam-prep-test8-religion';
import { PREP8_ENGLISH } from './exam-prep-test8-english';

export type PrepSeed = Lgs8Seed;

const OPTION_IDS: QuizOptionId[] = ['A', 'B', 'C', 'D'];

const BY_SUBJECT: [QuizSubject, string, PrepSeed[]][] = [
  ['Turkish', 'turkish', PREP8_TURKISH],
  ['Mathematics', 'mathematics', PREP8_MATH],
  ['Science', 'science', PREP8_SCIENCE],
  ['Revolution History', 'revolution-history', PREP8_HISTORY],
  ['Religion', 'religion', PREP8_RELIGION],
  ['English', 'english', PREP8_ENGLISH],
];

/** English seeds name the unit ("Friendship"); the saved topic is the Quiz Center unit topic ("A2 · LGS · Friendship"). */
const topicOf = (subject: QuizSubject, topic: string) =>
  subject === 'English' ? lgsEnglishUnitTopic(topic as (typeof LGS8_ENGLISH_UNITS)[number]) : topic;

export const PREP_TEST_8: QuizQuestion[] = BY_SUBJECT.flatMap(([subject, slug, seeds], subjectIndex) =>
  seeds.map((seed, index) => {
    const answerPosition = (index + subjectIndex + Math.floor(index / 10)) % OPTION_IDS.length;
    const [correct, ...distractors] = seed.options;
    distractors.splice(answerPosition, 0, correct);
    return {
      id: `8-${slug}-prep-${index + 1}`,
      grade: '8' as QuizGrade,
      subject,
      topic: topicOf(subject, seed.topic),
      difficulty: seed.difficulty,
      prompt: seed.prompt,
      options: distractors.map((text, optionIndex) => ({ id: OPTION_IDS[optionIndex], text })),
      correctOptionId: OPTION_IDS[answerPosition],
      explanation: seed.explanation,
    };
  }),
);

/** The unit's own Test provası questions, difficulties taken in turn (easy, medium, hard, easy …), so a test of several
 *  units that uses only part of each unit still has easy, medium and hard questions. */
export function prepTestPool8(subject: QuizSubject, topic: string): QuizQuestion[] {
  const unit = PREP_TEST_8.filter((q) => q.subject === subject && q.topic === topic);
  const groups = (['easy', 'medium', 'hard'] as const).map((d) => unit.filter((q) => q.difficulty === d));
  const out: QuizQuestion[] = [];
  for (let i = 0; out.length < unit.length; i += 1) for (const g of groups) if (i < g.length) out.push(g[i]);
  return out;
}
