// Stage 27B: LGS practice exams (grade 8). Two full LGS sets of 90 questions in the real distribution:
// set 1 = 90 new questions written for the exam mode (lgs-set1.ts), set 2 = the 90 grade 8 questions of Quiz Center
// (quiz-bank-lgs8.ts, Stage 27A). Four options (A–D) like LGS. Original questions; not approved by MEB.
// Ids "lgs-<set>-<subject>-<n>" (e.g. "lgs-1-turkce-3"); they never change meaning, so saved exams can be reviewed.
// In the sources the FIRST option is the correct one: options that are all numbers are shown from smallest to largest,
// the others are rotated so the answers spread over A–D.
import { LGS8_SEEDS } from './quiz-bank-lgs8';
import { LGS_SET_1, type LgsSeed } from './lgs-set1';
import { numericValue, TYT_LETTERS, type LgsSubject, type TytQuestion } from './tyt-bank';

/** The booklet order: Sözel (Türkçe, İnkılap Tarihi, Din Kültürü, İngilizce), then Sayısal (Matematik, Fen Bilimleri). */
export const LGS_SOZEL: LgsSubject[] = ['lgsturkce', 'lgsinkilap', 'lgsdin', 'lgsingilizce'];
export const LGS_SAYISAL: LgsSubject[] = ['lgsmatematik', 'lgsfen'];
export const LGS_COUNTS: Record<LgsSubject, number> = { lgsturkce: 20, lgsinkilap: 10, lgsdin: 10, lgsingilizce: 10, lgsmatematik: 20, lgsfen: 20 };
export const LGS_SET_COUNT = 2;

const FROM_QUIZ: [LgsSubject, keyof typeof LGS8_SEEDS][] = [
  ['lgsturkce', 'Turkish'], ['lgsinkilap', 'Revolution History'], ['lgsdin', 'Religion'], ['lgsingilizce', 'English'],
  ['lgsmatematik', 'Mathematics'], ['lgsfen', 'Science'],
];

/** Set 2: the Quiz Center grade 8 questions (their context is part of the prompt; the English topic is shown as "A2"). */
const SET_2: LgsSeed[] = FROM_QUIZ.flatMap(([subject, quizSubject]) =>
  (LGS8_SEEDS[quizSubject] ?? []).map((seed) => ({
    subject,
    topic: subject === 'lgsingilizce' ? 'A2' : seed.topic,
    passage: '',
    prompt: seed.prompt,
    options: seed.options,
    explanation: seed.explanation,
  })),
);

function placeLgsOptions(seed: LgsSeed, index: number) {
  const correct = seed.options[0];
  const values = seed.options.map(numericValue);
  let options: string[];
  if (values.every((v) => v !== null)) {
    options = seed.options.map((text, i) => ({ text, v: values[i] as number })).sort((a, b) => a.v - b.v).map((o) => o.text);
  } else {
    const position = (index * 3 + Math.floor(index / 4)) % 4;
    const rest = seed.options.slice(1);
    rest.splice(position, 0, correct);
    options = rest;
  }
  return { options, answer: TYT_LETTERS[options.indexOf(correct)] };
}

function buildSet(set: number, seeds: LgsSeed[]): TytQuestion[] {
  const counters: Record<string, number> = {};
  const ordered = [...LGS_SOZEL, ...LGS_SAYISAL].flatMap((subject) => seeds.filter((seed) => seed.subject === subject));
  return ordered.map((seed, index) => {
    counters[seed.subject] = (counters[seed.subject] ?? 0) + 1;
    const { options, answer } = placeLgsOptions(seed, index + set);
    return { ...seed, id: `lgs-${set}-${seed.subject.replace(/^lgs/, '')}-${counters[seed.subject]}`, options, answer };
  });
}

/** The two sets, each in the booklet order. */
export const LGS_SETS: TytQuestion[][] = [buildSet(1, LGS_SET_1), buildSet(2, SET_2)];
export const LGS_QUESTIONS: TytQuestion[] = LGS_SETS.flat();

/**
 * Question ids of one set (0 or 1) for the given subjects, in the booklet order.
 * half undefined = every question; 0 / 1 = the first or second half of each subject (a mini exam).
 */
export function lgsIds(set: number, subjects: LgsSubject[], half?: 0 | 1): string[] {
  return subjects.flatMap((subject) => {
    const list = LGS_SETS[set].filter((q) => q.subject === subject);
    if (half === undefined) return list.map((q) => q.id);
    const middle = Math.ceil(list.length / 2);
    return (half === 0 ? list.slice(0, middle) : list.slice(middle)).map((q) => q.id);
  });
}
