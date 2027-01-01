// Stage 43 (teacher chose 1A = two new full TYT practice exams from the Stage 42 topic questions, 2A = balanced over topics, easy → hard):
// three full TYT sets. Set 1 = the 120 questions of Stage 22A (unchanged order); sets 2 and 3 = new questions written for the topic
// pages of Stage 42 (tyt-<subject>-x<n>), each used in exactly one set. Real TYT distribution per set: Türkçe 40, Tarih, Coğrafya,
// Felsefe, Din Kültürü 5 each, Temel Matematik 40, Fizik 7, Kimya 7, Biyoloji 6. Inside a subject a set goes from easy to hard
// (ÖSYM booklets do too); sets 2 and 3 get the same mix of levels, and the topics take turns, so both sets together cover every topic.
// Not made or approved by ÖSYM. No new storage key: a saved exam keeps its question ids, which `EXAM_BY_ID` finds.
import { TYT_QUESTIONS, type TytQuestion, type TytSubject } from './tyt-bank';
import type { QuizDifficulty } from './quiz-question-bank';
import { TYT_MATH_EXTRA, TYT_MATH_EXTRA_PLACE } from './yks-tyt-math';
import { TYT_TURKCE_EXTRA, TYT_TURKCE_EXTRA_PLACE } from './yks-tyt-turkce';
import { TYT_FIZIK_EXTRA, TYT_FIZIK_EXTRA_PLACE } from './yks-tyt-fizik';
import { TYT_KIMYA_EXTRA, TYT_KIMYA_EXTRA_PLACE } from './yks-tyt-kimya';
import { TYT_BIYOLOJI_EXTRA, TYT_BIYOLOJI_EXTRA_PLACE } from './yks-tyt-biyoloji';
import { TYT_TARIH_EXTRA, TYT_TARIH_EXTRA_PLACE } from './yks-tyt-tarih';
import { TYT_COGRAFYA_EXTRA, TYT_COGRAFYA_EXTRA_PLACE } from './yks-tyt-cografya';
import { TYT_FELSEFE_EXTRA, TYT_FELSEFE_EXTRA_PLACE } from './yks-tyt-felsefe';
import { TYT_DIN_EXTRA, TYT_DIN_EXTRA_PLACE } from './yks-tyt-din';

/** The TYT subjects in the booklet order: Türkçe, Sosyal (Tarih, Coğrafya, Felsefe, Din), Temel Matematik, Fen. */
export const TYT_SUBJECTS = ['turkce', 'tarih', 'cografya', 'felsefe', 'din', 'matematik', 'fizik', 'kimya', 'biyoloji'] as const satisfies readonly TytSubject[];
export type TytSetSubject = (typeof TYT_SUBJECTS)[number];
export const TYT_SET_COUNTS: Record<TytSetSubject, number> = { turkce: 40, tarih: 5, cografya: 5, felsefe: 5, din: 5, matematik: 40, fizik: 7, kimya: 7, biyoloji: 6 };
export const TYT_SET_COUNT = 3;

export type Place = Record<string, [number, QuizDifficulty]>;
const EXTRA: Record<TytSetSubject, [TytQuestion[], Place]> = {
  turkce: [TYT_TURKCE_EXTRA, TYT_TURKCE_EXTRA_PLACE],
  tarih: [TYT_TARIH_EXTRA, TYT_TARIH_EXTRA_PLACE],
  cografya: [TYT_COGRAFYA_EXTRA, TYT_COGRAFYA_EXTRA_PLACE],
  felsefe: [TYT_FELSEFE_EXTRA, TYT_FELSEFE_EXTRA_PLACE],
  din: [TYT_DIN_EXTRA, TYT_DIN_EXTRA_PLACE],
  matematik: [TYT_MATH_EXTRA, TYT_MATH_EXTRA_PLACE],
  fizik: [TYT_FIZIK_EXTRA, TYT_FIZIK_EXTRA_PLACE],
  kimya: [TYT_KIMYA_EXTRA, TYT_KIMYA_EXTRA_PLACE],
  biyoloji: [TYT_BIYOLOJI_EXTRA, TYT_BIYOLOJI_EXTRA_PLACE],
};

/** Every Stage 42 topic question (exam format, five options): they join the practice-exam bank. */
export const TYT_EXTRA_QUESTIONS: TytQuestion[] = TYT_SUBJECTS.flatMap((subject) => EXTRA[subject][0]);

const LEVELS: QuizDifficulty[] = ['easy', 'medium', 'hard'];

/**
 * How many easy, medium and hard questions each new set takes of a subject: about a third each (n = 5 → 2/2/1, 7 → 2/3/2,
 * 6 → 2/2/2, 40 → 13/14/13), never more of a level than half of what there is, so sets 2 and 3 get the same mix.
 */
export function levelTargets(n: number, available: number[]): number[] {
  let easy = Math.floor(n / 3);
  if (n - 3 * easy >= 2) easy += 1;
  const base = [easy, n - easy - Math.floor(n / 3), Math.floor(n / 3)];
  const caps = available.map((a) => Math.floor(a / 2));
  const target = base.map((b, i) => Math.min(b, caps[i]));
  for (const level of [1, 2, 0]) {
    const add = Math.min(n - target.reduce((x, y) => x + y, 0), caps[level] - target[level]);
    if (add > 0) target[level] += add;
  }
  return target;
}

/**
 * Two new sets of one subject from its topic questions (Stage 43; Stage 45 uses it for the AYT too). Each set takes its share
 * of every level; each question goes to the topic that has the fewest questions in this set so far (then the fewest in both
 * sets, then the topic order), so the topics take turns and the second set starts with the topics the first left out.
 * Inside a set: from easy to hard (same level: topic order).
 */
export function twoNewSets(list: TytQuestion[], place: Place, n: number): [TytQuestion[], TytQuestion[]] {
  const topicOf = (q: TytQuestion) => place[q.id][0];
  const topics = [...new Set(list.map(topicOf))].sort((a, b) => a - b);
  const left = LEVELS.map((level) => list.filter((q) => place[q.id][1] === level));
  const target = levelTargets(n, left.map((l) => l.length));
  const total = new Map(topics.map((t) => [t, 0]));
  const sets = [0, 1].map(() => {
    const inSet = new Map(topics.map((t) => [t, 0]));
    const chosen: TytQuestion[] = [];
    LEVELS.forEach((_, level) => {
      for (let k = 0; k < target[level]; k += 1) {
        const pool = left[level];
        const best = [...new Set(pool.map(topicOf))]
          .sort((a, b) => inSet.get(a)! - inSet.get(b)! || total.get(a)! - total.get(b)! || a - b)[0];
        const question = pool.splice(pool.findIndex((q) => topicOf(q) === best), 1)[0];
        chosen.push(question);
        inSet.set(best, inSet.get(best)! + 1);
        total.set(best, total.get(best)! + 1);
      }
    });
    const rank = (q: TytQuestion) => LEVELS.indexOf(place[q.id][1]) * 1000 + topicOf(q);
    return chosen.sort((a, b) => rank(a) - rank(b));
  });
  return [sets[0], sets[1]];
}

function newSetParts(subject: TytSetSubject): [TytQuestion[], TytQuestion[]] {
  const [list, place] = EXTRA[subject];
  return twoNewSets(list, place, TYT_SET_COUNTS[subject]);
}

const NEW_PARTS = Object.fromEntries(TYT_SUBJECTS.map((subject) => [subject, newSetParts(subject)])) as Record<TytSetSubject, [TytQuestion[], TytQuestion[]]>;

/** The question ids of TYT set 1, 2 or 3 per subject (booklet order). */
export const TYT_SETS: Record<TytSetSubject, string[]>[] = [1, 2, 3].map((set) =>
  Object.fromEntries(TYT_SUBJECTS.map((subject) => [
    subject,
    (set === 1 ? TYT_QUESTIONS.filter((q) => q.subject === subject) : NEW_PARTS[subject][set - 2]).map((q) => q.id),
  ])) as Record<TytSetSubject, string[]>,
);

/** All 120 ids of a full TYT set (index 0, 1, 2), in the real order. */
export function tytSetIds(set: number): string[] {
  return TYT_SUBJECTS.flatMap((subject) => TYT_SETS[set][subject]);
}

/**
 * A mini TYT (30 questions) = one quarter of a set: question i of a subject goes to quarter (i + shift) mod 4,
 * so each quarter has questions from the start, middle and end of every subject (easy and hard ones).
 * Türkçe and Matematik 10 each; Sosyal 5 (one subject gives 2, in turns); Fen 5 (Fizik 2-2-2-1, Kimya 2-2-1-2, Biyoloji 1-1-2-2).
 */
const SHIFT: Record<TytSetSubject, number> = { turkce: 0, tarih: 0, cografya: 3, felsefe: 2, din: 1, matematik: 0, fizik: 0, kimya: 3, biyoloji: 2 };
export function tytQuarterIds(set: number, quarter: number): string[] {
  return TYT_SUBJECTS.flatMap((subject) => TYT_SETS[set][subject].filter((_, i) => (i + SHIFT[subject]) % 4 === quarter));
}
