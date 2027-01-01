// Stage 30: grade 12 in Quiz Center from the practice-exam questions (TYT, AYT, YDT). Teacher chose 1A (they replace the
// old shared samples in grade 12; Din Kültürü keeps its 20 Maarif questions too), 2A (4 options like the rest of Quiz Center:
// one wrong option is left out, never one the explanation talks about) and YDT as a level in the English level picker.
// No new questions and no saved-data change: ids name the exam question, so the source is found from a saved result too.
import type { TytQuestion, TytSubject } from './tyt-bank';
import { TYT_QUESTIONS, numericValue } from './tyt-bank';
import { AYT_QUESTIONS } from './ayt-bank';
import { AYT_SOZEL_QUESTIONS } from './ayt-sozel-bank';
import { YDT_QUESTIONS } from './ydt-bank';
import type { QuizDifficulty, QuizOptionId, QuizQuestion, QuizSubject } from './quiz-question-bank';
import { TYT_MATH_EXISTING, TYT_MATH_EXTRA, TYT_MATH_EXTRA_PLACE, TYT_MATH_KONU, tytMathTopic } from './yks-tyt-math';
import { TYT_FIZIK_EXISTING, TYT_FIZIK_EXTRA, TYT_FIZIK_EXTRA_PLACE, TYT_FIZIK_KONU } from './yks-tyt-fizik';
import { TYT_KIMYA_EXISTING, TYT_KIMYA_EXTRA, TYT_KIMYA_EXTRA_PLACE, TYT_KIMYA_KONU } from './yks-tyt-kimya';
import { TYT_BIYOLOJI_EXISTING, TYT_BIYOLOJI_EXTRA, TYT_BIYOLOJI_EXTRA_PLACE, TYT_BIYOLOJI_KONU } from './yks-tyt-biyoloji';
import { TYT_TARIH_EXISTING, TYT_TARIH_EXTRA, TYT_TARIH_EXTRA_PLACE, TYT_TARIH_KONU } from './yks-tyt-tarih';
import { TYT_COGRAFYA_EXISTING, TYT_COGRAFYA_EXTRA, TYT_COGRAFYA_EXTRA_PLACE, TYT_COGRAFYA_KONU } from './yks-tyt-cografya';
import { TYT_FELSEFE_EXISTING, TYT_FELSEFE_EXTRA, TYT_FELSEFE_EXTRA_PLACE, TYT_FELSEFE_KONU } from './yks-tyt-felsefe';
import { TYT_DIN_EXISTING, TYT_DIN_EXTRA, TYT_DIN_EXTRA_PLACE, TYT_DIN_KONU } from './yks-tyt-din';
import { TYT_TURKCE_EXISTING, TYT_TURKCE_EXTRA, TYT_TURKCE_EXTRA_PLACE, TYT_TURKCE_KONU } from './yks-tyt-turkce';
import { AYT_MAT_EXISTING, AYT_MAT_EXTRA, AYT_MAT_EXTRA_PLACE, AYT_MAT_KONU } from './yks-ayt-matematik';
import { AYT_FIZIK_EXISTING, AYT_FIZIK_EXTRA, AYT_FIZIK_EXTRA_PLACE, AYT_FIZIK_KONU } from './yks-ayt-fizik';
import { AYT_KIMYA_EXISTING, AYT_KIMYA_EXTRA, AYT_KIMYA_EXTRA_PLACE, AYT_KIMYA_KONU } from './yks-ayt-kimya';
import { AYT_BIYOLOJI_EXISTING, AYT_BIYOLOJI_EXTRA, AYT_BIYOLOJI_EXTRA_PLACE, AYT_BIYOLOJI_KONU } from './yks-ayt-biyoloji';
import { AYT_EDEBIYAT_EXISTING, AYT_EDEBIYAT_EXTRA, AYT_EDEBIYAT_EXTRA_PLACE, AYT_EDEBIYAT_KONU } from './yks-ayt-edebiyat';
import { AYT_TARIH_EXISTING, AYT_TARIH_EXTRA, AYT_TARIH_EXTRA_PLACE, AYT_TARIH_KONU } from './yks-ayt-tarih';
import { AYT_COGRAFYA_EXISTING, AYT_COGRAFYA_EXTRA, AYT_COGRAFYA_EXTRA_PLACE, AYT_COGRAFYA_KONU } from './yks-ayt-cografya';
import { AYT_FELSEFE_EXISTING, AYT_FELSEFE_EXTRA, AYT_FELSEFE_EXTRA_PLACE, AYT_FELSEFE_KONU } from './yks-ayt-felsefe';
import { AYT_DIN_EXISTING, AYT_DIN_EXTRA, AYT_DIN_EXTRA_PLACE, AYT_DIN_KONU } from './yks-ayt-din';

/** The English level picker value for the YDT questions (grade 12 only). Saved as the topic of a whole-YDT quiz. */
export const YDT_LEVEL = 'YDT';
export const YDT_TOPIC_PREFIX = 'YDT · ';
export const isYdtTopic = (topic: string) => topic.startsWith(YDT_TOPIC_PREFIX);

const SUBJECT: Record<Exclude<TytSubject, `lgs${string}`>, QuizSubject> = {
  turkce: 'Turkish',
  tarih: 'History',
  cografya: 'Geography',
  felsefe: 'Philosophy',
  din: 'Religion',
  matematik: 'Mathematics',
  fizik: 'Physics',
  kimya: 'Chemistry',
  biyoloji: 'Biology',
  aytmatematik: 'Mathematics',
  aytfizik: 'Physics',
  aytkimya: 'Chemistry',
  aytbiyoloji: 'Biology',
  aytedebiyat: 'Literature',
  ayttarih1: 'History',
  aytcografya1: 'Geography',
  ayttarih2: 'History',
  aytcografya2: 'Geography',
  aytfelsefe: 'Philosophy',
  aytmantik: 'Philosophy',
  aytpsikoloji: 'Philosophy',
  aytsosyoloji: 'Philosophy',
  aytdin: 'Religion',
  ydt: 'English',
};

/** Where a question comes from, shown under it ("TYT · Temel Matematik"). Turkish in both languages, like the questions. */
const SOURCE_NAME: Record<keyof typeof SUBJECT, string> = {
  turkce: 'TYT · Türkçe',
  tarih: 'TYT · Tarih',
  cografya: 'TYT · Coğrafya',
  felsefe: 'TYT · Felsefe',
  din: 'TYT · Din Kültürü ve Ahlak Bilgisi',
  matematik: 'TYT · Temel Matematik',
  fizik: 'TYT · Fizik',
  kimya: 'TYT · Kimya',
  biyoloji: 'TYT · Biyoloji',
  aytmatematik: 'AYT · Matematik',
  aytfizik: 'AYT · Fizik',
  aytkimya: 'AYT · Kimya',
  aytbiyoloji: 'AYT · Biyoloji',
  aytedebiyat: 'AYT · Türk Dili ve Edebiyatı',
  ayttarih1: 'AYT · Tarih-1',
  aytcografya1: 'AYT · Coğrafya-1',
  ayttarih2: 'AYT · Tarih-2',
  aytcografya2: 'AYT · Coğrafya-2',
  aytfelsefe: 'AYT · Felsefe',
  aytmantik: 'AYT · Mantık',
  aytpsikoloji: 'AYT · Psikoloji',
  aytsosyoloji: 'AYT · Sosyoloji',
  aytdin: 'AYT · Din Kültürü ve Ahlak Bilgisi',
  ydt: 'YDT · İngilizce',
};

const LETTERS: QuizOptionId[] = ['A', 'B', 'C', 'D'];
const DIFFICULTY: QuizDifficulty[] = ['easy', 'medium', 'hard'];

const fold = (text: string) => text.toLocaleLowerCase('tr').replace(/[“”"‘’']/g, '').replace(/\s+/g, ' ').trim();
/** True when the explanation talks about this option (its whole text, not as part of a longer word or number). */
export function mentions(explanation: string, option: string) {
  const text = fold(option);
  const body = fold(explanation);
  if (!text) return false;
  let from = body.indexOf(text);
  while (from >= 0) {
    const before = body[from - 1] ?? ' ';
    const after = body[from + text.length] ?? ' ';
    if (!/[\p{L}\p{N}]/u.test(before) && !/[\p{L}\p{N}]/u.test(after)) return true;
    from = body.indexOf(text, from + 1);
  }
  return false;
}

/**
 * The 4 options shown in Quiz Center: the exam's 5 without one wrong option. The left-out option is the last wrong one the
 * explanation does not talk about (when the explanation explains every option, the last wrong one: it stays true).
 * Number answers (and I–V) keep their increasing order like ÖSYM; other answers are moved over A–D by `index`, as in the
 * rest of Quiz Center, so the right letter cannot be guessed.
 */
export function fourOptions(question: Pick<TytQuestion, 'options' | 'answer' | 'explanation'>, index = 0) {
  const correct = question.options['ABCDE'.indexOf(question.answer)];
  const wrong = question.options.filter((text) => text !== correct);
  const free = wrong.filter((text) => !mentions(question.explanation, text));
  const dropped = free.length ? free[free.length - 1] : wrong[wrong.length - 1];
  let options = question.options.filter((text) => text !== dropped);
  if (!question.options.every((text) => numericValue(text) !== null)) {
    const rest = wrong.filter((text) => text !== dropped);
    rest.splice(index % 4, 0, correct);
    options = rest;
  }
  return { options, answer: LETTERS[options.indexOf(correct)], dropped, mentioned: free.length === 0 };
}

const slug = (subject: QuizSubject) => subject.toLowerCase().replaceAll(' ', '-');

/** The exam id inside a grade 12 quiz id ("12-mathematics-yks-tyt-matematik-3" → "tyt-matematik-3"), or null. */
export function examIdOf(quizId: string) {
  const m = /^12-[a-z-]+?-yks-((?:tyt|ayt|ydt)-.+)$/.exec(quizId);
  return m ? m[1] : null;
}

const SOURCE_BY_EXAM_ID = new Map<string, string>();
const PASSAGE_BY_EXAM_ID = new Map<string, string>();

/**
 * The Quiz Center topic: the exam test the question comes from ("TYT · Temel Matematik", "AYT · Tarih-2"), so every topic has
 * at least 5 questions (the exam topics have 1–3). TYT Türkçe is split in three; the AYT philosophy group is one topic;
 * YDT questions by question type ("YDT · Okuma"). The exam's own topic is shown in the source line under the question.
 */
export function quizTopic(question: Pick<TytQuestion, 'subject' | 'topic'>) {
  const key = question.subject as keyof typeof SUBJECT;
  if (key === 'ydt') return `${YDT_TOPIC_PREFIX}${question.topic}`;
  if (key === 'turkce') {
    if (/^(Sözcükte|Cümlede) anlam/.test(question.topic)) return 'TYT · Sözcük ve cümlede anlam';
    if (/^Paragraf/.test(question.topic)) return 'TYT · Paragraf';
    return 'TYT · Dil bilgisi';
  }
  if (/^ayt(felsefe|mantik|psikoloji|sosyoloji)$/.test(key)) return 'AYT · Felsefe grubu';
  return SOURCE_NAME[key];
}

/** Stage 42 (konu konu): Quiz Center topic and difficulty of a TYT Temel Matematik (42A), Türkçe (42B), Fizik (42C-1), Kimya (42C-2) or Biyoloji (42C-3) question, or undefined. */
type Place = { order: number; topic: string; difficulty: QuizDifficulty };
function placeOf(examId: string): Place | undefined {
  const math = TYT_MATH_EXISTING[examId] ?? TYT_MATH_EXTRA_PLACE[examId];
  if (math) return { order: 100 + math[0], topic: tytMathTopic(TYT_MATH_KONU[math[0] - 1]), difficulty: math[1] };
  const turkce = TYT_TURKCE_EXISTING[examId] ?? TYT_TURKCE_EXTRA_PLACE[examId];
  if (turkce) return { order: turkce[0], topic: `TYT · ${TYT_TURKCE_KONU[turkce[0] - 1]}`, difficulty: turkce[1] };
  const fizik = TYT_FIZIK_EXISTING[examId] ?? TYT_FIZIK_EXTRA_PLACE[examId];
  if (fizik) return { order: 200 + fizik[0], topic: `TYT · ${TYT_FIZIK_KONU[fizik[0] - 1]}`, difficulty: fizik[1] };
  const kimya = TYT_KIMYA_EXISTING[examId] ?? TYT_KIMYA_EXTRA_PLACE[examId];
  if (kimya) return { order: 300 + kimya[0], topic: `TYT · ${TYT_KIMYA_KONU[kimya[0] - 1]}`, difficulty: kimya[1] };
  const biyoloji = TYT_BIYOLOJI_EXISTING[examId] ?? TYT_BIYOLOJI_EXTRA_PLACE[examId];
  if (biyoloji) return { order: 400 + biyoloji[0], topic: `TYT · ${TYT_BIYOLOJI_KONU[biyoloji[0] - 1]}`, difficulty: biyoloji[1] };
  const tarih = TYT_TARIH_EXISTING[examId] ?? TYT_TARIH_EXTRA_PLACE[examId];
  if (tarih) return { order: 500 + tarih[0], topic: `TYT · ${TYT_TARIH_KONU[tarih[0] - 1]}`, difficulty: tarih[1] };
  const cografya = TYT_COGRAFYA_EXISTING[examId] ?? TYT_COGRAFYA_EXTRA_PLACE[examId];
  if (cografya) return { order: 600 + cografya[0], topic: `TYT · ${TYT_COGRAFYA_KONU[cografya[0] - 1]}`, difficulty: cografya[1] };
  const felsefe = TYT_FELSEFE_EXISTING[examId] ?? TYT_FELSEFE_EXTRA_PLACE[examId];
  if (felsefe) return { order: 700 + felsefe[0], topic: `TYT · ${TYT_FELSEFE_KONU[felsefe[0] - 1]}`, difficulty: felsefe[1] };
  const din = TYT_DIN_EXISTING[examId] ?? TYT_DIN_EXTRA_PLACE[examId];
  if (din) return { order: 800 + din[0], topic: `TYT · ${TYT_DIN_KONU[din[0] - 1]}`, difficulty: din[1] };
  // Stage 44A: AYT Sayısal by topic.
  const aytMat = AYT_MAT_EXISTING[examId] ?? AYT_MAT_EXTRA_PLACE[examId];
  if (aytMat) return { order: 900 + aytMat[0], topic: `AYT · ${AYT_MAT_KONU[aytMat[0] - 1]}`, difficulty: aytMat[1] };
  const aytFizik = AYT_FIZIK_EXISTING[examId] ?? AYT_FIZIK_EXTRA_PLACE[examId];
  if (aytFizik) return { order: 1000 + aytFizik[0], topic: `AYT · ${AYT_FIZIK_KONU[aytFizik[0] - 1]}`, difficulty: aytFizik[1] };
  const aytKimya = AYT_KIMYA_EXISTING[examId] ?? AYT_KIMYA_EXTRA_PLACE[examId];
  if (aytKimya) return { order: 1100 + aytKimya[0], topic: `AYT · ${AYT_KIMYA_KONU[aytKimya[0] - 1]}`, difficulty: aytKimya[1] };
  const aytBiyoloji = AYT_BIYOLOJI_EXISTING[examId] ?? AYT_BIYOLOJI_EXTRA_PLACE[examId];
  if (aytBiyoloji) return { order: 1200 + aytBiyoloji[0], topic: `AYT · ${AYT_BIYOLOJI_KONU[aytBiyoloji[0] - 1]}`, difficulty: aytBiyoloji[1] };
  // Stage 44B: AYT Edebiyat, Tarih and Coğrafya by topic.
  const aytEdebiyat = AYT_EDEBIYAT_EXISTING[examId] ?? AYT_EDEBIYAT_EXTRA_PLACE[examId];
  if (aytEdebiyat) return { order: 1300 + aytEdebiyat[0], topic: `AYT · ${AYT_EDEBIYAT_KONU[aytEdebiyat[0] - 1]}`, difficulty: aytEdebiyat[1] };
  const aytTarih = AYT_TARIH_EXISTING[examId] ?? AYT_TARIH_EXTRA_PLACE[examId];
  if (aytTarih) return { order: 1400 + aytTarih[0], topic: `AYT · ${AYT_TARIH_KONU[aytTarih[0] - 1]}`, difficulty: aytTarih[1] };
  const aytCografya = AYT_COGRAFYA_EXISTING[examId] ?? AYT_COGRAFYA_EXTRA_PLACE[examId];
  if (aytCografya) return { order: 1500 + aytCografya[0], topic: `AYT · ${AYT_COGRAFYA_KONU[aytCografya[0] - 1]}`, difficulty: aytCografya[1] };
  // Stage 44C: AYT Felsefe grubu (Felsefe, Mantık, Psikoloji, Sosyoloji: topics 1–18) and Din Kültürü by topic.
  const aytFelsefe = AYT_FELSEFE_EXISTING[examId] ?? AYT_FELSEFE_EXTRA_PLACE[examId];
  if (aytFelsefe) return { order: 1600 + aytFelsefe[0], topic: `AYT · ${AYT_FELSEFE_KONU[aytFelsefe[0] - 1]}`, difficulty: aytFelsefe[1] };
  const aytDin = AYT_DIN_EXISTING[examId] ?? AYT_DIN_EXTRA_PLACE[examId];
  if (aytDin) return { order: 1700 + aytDin[0], topic: `AYT · ${AYT_DIN_KONU[aytDin[0] - 1]}`, difficulty: aytDin[1] };
  return undefined;
}

function convert(list: TytQuestion[]): QuizQuestion[] {
  // difficulty by position inside each exam subject (ÖSYM booklets go from easier to harder): first third easy, …
  const groups = new Map<string, TytQuestion[]>();
  for (const question of list) {
    const key = `${question.id.slice(0, 3)}|${question.subject}`;
    groups.set(key, [...(groups.get(key) ?? []), question]);
  }
  return list.map((question) => {
    const group = groups.get(`${question.id.slice(0, 3)}|${question.subject}`) as TytQuestion[];
    const difficulty = DIFFICULTY[Math.min(2, Math.floor((group.indexOf(question) * 3) / group.length))];
    const key = question.subject as keyof typeof SUBJECT;
    const subject = SUBJECT[key];
    const { options, answer } = fourOptions(question, group.indexOf(question));
    // Stage 42: TYT Temel Matematik and Türkçe by topic ("TYT · Oran ve Orantı"), each with its own difficulty.
    const place = placeOf(question.id);
    if (question.passage) PASSAGE_BY_EXAM_ID.set(question.id, question.passage);
    SOURCE_BY_EXAM_ID.set(question.id, `${SOURCE_NAME[key]} · ${question.topic}`);
    return {
      id: `12-${slug(subject)}-yks-${question.id}`,
      grade: '12',
      subject,
      topic: place ? place.topic : quizTopic(question),
      difficulty: place ? place.difficulty : difficulty,
      prompt: question.passage ? `${question.passage}\n\n${question.prompt}` : question.prompt,
      options: options.map((text, i) => ({ id: LETTERS[i], text })),
      correctOptionId: answer,
      explanation: question.explanation,
    };
  });
}

/** Stage 42: the TYT questions with the new Temel Matematik (120, 42A), Türkçe (90, 42B), Fizik (83, 42C-1), Kimya (73, 42C-2) and Biyoloji (74, 42C-3) questions; those subjects in topic order (Quiz Center lists topics in bank order). */
function tytBank(): QuizQuestion[] {
  const all = convert([...TYT_QUESTIONS, ...TYT_MATH_EXTRA, ...TYT_TURKCE_EXTRA, ...TYT_FIZIK_EXTRA, ...TYT_KIMYA_EXTRA, ...TYT_BIYOLOJI_EXTRA, ...TYT_TARIH_EXTRA, ...TYT_COGRAFYA_EXTRA, ...TYT_FELSEFE_EXTRA, ...TYT_DIN_EXTRA]);
  const konu = (q: QuizQuestion) => placeOf(examIdOf(q.id) ?? '')?.order ?? 0;
  return [...all.filter((q) => !konu(q)), ...all.filter((q) => konu(q)).sort((a, b) => konu(a) - konu(b))];
}

/** Stage 44A: the AYT Sayısal questions with the 360 new topic questions (Matematik 120, Fizik 86, Kimya 77, Biyoloji 77), in topic order. */
function aytBank(): QuizQuestion[] {
  const all = convert([...AYT_QUESTIONS, ...AYT_MAT_EXTRA, ...AYT_FIZIK_EXTRA, ...AYT_KIMYA_EXTRA, ...AYT_BIYOLOJI_EXTRA]);
  const konu = (q: QuizQuestion) => placeOf(examIdOf(q.id) ?? '')?.order ?? 0;
  return [...all.filter((q) => !konu(q)), ...all.filter((q) => konu(q)).sort((a, b) => konu(a) - konu(b))];
}

/** Stage 44B/44C: the AYT Sözel questions with the 248 new topic questions of 44B (Edebiyat 96, Tarih 79, Coğrafya 73) and the 222 of 44C
 * (Felsefe grubu 168, Din 54); every subject in topic order. */
function aytSozelBank(): QuizQuestion[] {
  const all = convert([...AYT_SOZEL_QUESTIONS, ...AYT_EDEBIYAT_EXTRA, ...AYT_TARIH_EXTRA, ...AYT_COGRAFYA_EXTRA, ...AYT_FELSEFE_EXTRA, ...AYT_DIN_EXTRA]);
  const konu = (q: QuizQuestion) => placeOf(examIdOf(q.id) ?? '')?.order ?? 0;
  return [...all.filter((q) => !konu(q)), ...all.filter((q) => konu(q)).sort((a, b) => konu(a) - konu(b))];
}

/** All grade 12 YKS questions for Quiz Center: TYT 120 + 120 new Temel Matematik (Stage 42A), AYT 160, YDT 240 (the three active sets). */
export const YKS12_BANK: QuizQuestion[] = [
  ...tytBank(),
  ...aytBank(),
  ...aytSozelBank(),
  ...convert(YDT_QUESTIONS),
];

/** "TYT · Temel Matematik · Problemler" for a grade 12 YKS question (also for saved results), otherwise null. */
export function yksSource(question: { id: string }) {
  const id = examIdOf(question.id);
  return id ? (SOURCE_BY_EXAM_ID.get(id) ?? null) : null;
}

/** True when this grade and subject shows the YKS note in Quiz Center. */
export function usesYks(grade: string, subject: string) {
  return grade === '12' && YKS12_BANK.some((question) => question.subject === subject);
}

/**
 * A grade 12 question's text split for display: the exam's reading text (shown as normal text) and the question itself.
 * Saved results keep the joined prompt, so the split is found again from the id; anything else is just the prompt.
 */
export function splitYksPrompt(question: { id: string; prompt: string }) {
  const id = examIdOf(question.id);
  const passage = id ? PASSAGE_BY_EXAM_ID.get(id) : undefined;
  if (passage && question.prompt.startsWith(`${passage}\n\n`)) return { passage, prompt: question.prompt.slice(passage.length + 2) };
  return { passage: null, prompt: question.prompt };
}
