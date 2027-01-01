// Stage 45 (teacher chose 1A = two new full AYT practice exams from the Stage 44 topic questions, 2A = balanced over topics and
// levels, easy → hard, like the TYT in Stage 43): three full AYT sets. Set 1 = the 160 questions of Stages 22B-1 and 22B-2a
// (unchanged order); sets 2 and 3 = new questions written for the AYT topic pages of Stage 44 (ayt-<subject>-x<n>), each used in
// exactly one set. Real AYT distribution per set: Edebiyat 24, Tarih-1 10, Coğrafya-1 6 | Tarih-2 11, Coğrafya-2 11, Felsefe,
// Mantık, Psikoloji, Sosyoloji 3 each, Din 6 | Matematik 40 | Fizik 14, Kimya 13, Biyoloji 13. Inside a subject a set goes from
// easy to hard. Not made or approved by ÖSYM. No new storage key: a saved exam keeps its question ids, which `EXAM_BY_ID` finds.
import { AYT_QUESTIONS } from './ayt-bank';
import { AYT_SOZEL_QUESTIONS } from './ayt-sozel-bank';
import type { TytQuestion, TytSubject } from './tyt-bank';
import { twoNewSets, type Place } from './tyt-sets';
import { AYT_MAT_EXTRA, AYT_MAT_EXTRA_PLACE } from './yks-ayt-matematik';
import { AYT_FIZIK_EXTRA, AYT_FIZIK_EXTRA_PLACE } from './yks-ayt-fizik';
import { AYT_KIMYA_EXTRA, AYT_KIMYA_EXTRA_PLACE } from './yks-ayt-kimya';
import { AYT_BIYOLOJI_EXTRA, AYT_BIYOLOJI_EXTRA_PLACE } from './yks-ayt-biyoloji';
import { AYT_EDEBIYAT_EXTRA, AYT_EDEBIYAT_EXTRA_PLACE } from './yks-ayt-edebiyat';
import { AYT_TARIH_EXTRA, AYT_TARIH_EXTRA_PLACE } from './yks-ayt-tarih';
import { AYT_COGRAFYA_EXTRA, AYT_COGRAFYA_EXTRA_PLACE } from './yks-ayt-cografya';
import { AYT_FELSEFE_EXTRA, AYT_FELSEFE_EXTRA_PLACE } from './yks-ayt-felsefe';
import { AYT_DIN_EXTRA, AYT_DIN_EXTRA_PLACE } from './yks-ayt-din';

/** The AYT subjects in the booklet order: Edebiyat–Sosyal Bilimler-1, Sosyal Bilimler-2, Matematik, Fen Bilimleri. */
export const AYT_SUBJECTS = [
  'aytedebiyat', 'ayttarih1', 'aytcografya1',
  'ayttarih2', 'aytcografya2', 'aytfelsefe', 'aytmantik', 'aytpsikoloji', 'aytsosyoloji', 'aytdin',
  'aytmatematik',
  'aytfizik', 'aytkimya', 'aytbiyoloji',
] as const satisfies readonly TytSubject[];
export type AytSetSubject = (typeof AYT_SUBJECTS)[number];
export const AYT_SET_COUNTS: Record<AytSetSubject, number> = {
  aytedebiyat: 24, ayttarih1: 10, aytcografya1: 6,
  ayttarih2: 11, aytcografya2: 11, aytfelsefe: 3, aytmantik: 3, aytpsikoloji: 3, aytsosyoloji: 3, aytdin: 6,
  aytmatematik: 40,
  aytfizik: 14, aytkimya: 13, aytbiyoloji: 13,
};
export const AYT_SET_COUNT = 3;

/** The four AYT tests. */
export const AYT_TESTS = {
  tde: ['aytedebiyat', 'ayttarih1', 'aytcografya1'],
  sos2: ['ayttarih2', 'aytcografya2', 'aytfelsefe', 'aytmantik', 'aytpsikoloji', 'aytsosyoloji', 'aytdin'],
  mat: ['aytmatematik'],
  fen: ['aytfizik', 'aytkimya', 'aytbiyoloji'],
} as const satisfies Record<string, readonly AytSetSubject[]>;

/** Every Stage 44 topic question (exam format, five options): they join the practice-exam bank. */
export const AYT_EXTRA_QUESTIONS: TytQuestion[] = [
  ...AYT_EDEBIYAT_EXTRA, ...AYT_TARIH_EXTRA, ...AYT_COGRAFYA_EXTRA, ...AYT_FELSEFE_EXTRA, ...AYT_DIN_EXTRA,
  ...AYT_MAT_EXTRA, ...AYT_FIZIK_EXTRA, ...AYT_KIMYA_EXTRA, ...AYT_BIYOLOJI_EXTRA,
];
const PLACE: Place = {
  ...AYT_EDEBIYAT_EXTRA_PLACE, ...AYT_TARIH_EXTRA_PLACE, ...AYT_COGRAFYA_EXTRA_PLACE, ...AYT_FELSEFE_EXTRA_PLACE, ...AYT_DIN_EXTRA_PLACE,
  ...AYT_MAT_EXTRA_PLACE, ...AYT_FIZIK_EXTRA_PLACE, ...AYT_KIMYA_EXTRA_PLACE, ...AYT_BIYOLOJI_EXTRA_PLACE,
};

const SET1 = [...AYT_SOZEL_QUESTIONS, ...AYT_QUESTIONS];
const NEW_PARTS = Object.fromEntries(AYT_SUBJECTS.map((subject) => [
  subject,
  twoNewSets(AYT_EXTRA_QUESTIONS.filter((q) => q.subject === subject), PLACE, AYT_SET_COUNTS[subject]),
])) as Record<AytSetSubject, [TytQuestion[], TytQuestion[]]>;

/** The question ids of AYT set 1, 2 or 3 per subject (booklet order). */
export const AYT_SETS: Record<AytSetSubject, string[]>[] = [1, 2, 3].map((set) =>
  Object.fromEntries(AYT_SUBJECTS.map((subject) => [
    subject,
    (set === 1 ? SET1.filter((q) => q.subject === subject) : NEW_PARTS[subject][set - 2]).map((q) => q.id),
  ])) as Record<AytSetSubject, string[]>,
);

/** The ids of some tests of a set (index 0, 1, 2), in the booklet order. */
export function aytSetIds(set: number, subjects: readonly AytSetSubject[] = AYT_SUBJECTS): string[] {
  return AYT_SUBJECTS.filter((subject) => subjects.includes(subject)).flatMap((subject) => AYT_SETS[set][subject]);
}

/**
 * Half of some tests of a set, for the 40-question minis: question i of a subject goes to half (i + shift) mod 2, so each half
 * has easy and hard questions. Edebiyat 12, Tarih-1 5, Coğrafya-1 3; Tarih-2 6/5 and Coğrafya-2 5/6; Felsefe and Psikoloji 2/1,
 * Mantık and Sosyoloji 1/2 (6 each half); Din 3; Matematik 20; Fizik 7, Kimya 7/6, Biyoloji 6/7 (20 each half).
 */
const SHIFT: Record<AytSetSubject, number> = {
  aytedebiyat: 0, ayttarih1: 0, aytcografya1: 0,
  ayttarih2: 0, aytcografya2: 1, aytfelsefe: 0, aytmantik: 1, aytpsikoloji: 0, aytsosyoloji: 1, aytdin: 0,
  aytmatematik: 0,
  aytfizik: 0, aytkimya: 0, aytbiyoloji: 1,
};
export function aytHalfIds(set: number, half: number, subjects: readonly AytSetSubject[]): string[] {
  return AYT_SUBJECTS.filter((subject) => subjects.includes(subject))
    .flatMap((subject) => AYT_SETS[set][subject].filter((_, i) => (i + SHIFT[subject]) % 2 === half));
}
