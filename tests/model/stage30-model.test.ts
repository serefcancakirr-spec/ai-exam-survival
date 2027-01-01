// Stage 30: grade 12 in Quiz Center from the practice-exam questions (TYT, AYT, YDT).
// Teacher's choices: 1A (they replace the shared samples in grade 12), 2A (4 options), YDT as an English level.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_QUIZ_TOPICS,
  GENERAL_LEVEL,
  QUIZ_QUESTION_BANK,
  getQuizLevels,
  getQuizQuestionPool,
  getQuizSubjects,
  getQuizTopics,
} from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import {
  YDT_LEVEL,
  YKS12_BANK,
  examIdOf,
  fourOptions,
  mentions,
  splitYksPrompt,
  usesYks,
  yksSource,
} from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-yks12';
import { TYT_QUESTIONS, numericValue } from '../../artifacts/ai-exam-survival/src/pages/tyt-bank';
import { AYT_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/ayt-bank';
import { AYT_SOZEL_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/ayt-sozel-bank';
import { YDT_ALL_QUESTIONS, YDT_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/ydt-bank';
import { EXAM_BY_ID } from '../../artifacts/ai-exam-survival/src/pages/exam-bank';
import { localizeQuestion } from '../../artifacts/ai-exam-survival/src/i18n/content';
import { EN } from '../../artifacts/ai-exam-survival/src/i18n/translations-en';
import { TYT_MATH_EXTRA } from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-math';
import { TYT_FIZIK_EXTRA } from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-fizik';
import { TYT_KIMYA_EXTRA } from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-kimya';
import { TYT_BIYOLOJI_EXTRA } from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-biyoloji';
import { TYT_TARIH_EXTRA, TYT_TARIH_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-tarih';
import { TYT_COGRAFYA_EXTRA, TYT_COGRAFYA_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-cografya';
import { TYT_FELSEFE_EXTRA, TYT_FELSEFE_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-felsefe';
import { TYT_DIN_EXTRA, TYT_DIN_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-din';
import { AYT_MAT_EXTRA, AYT_MAT_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-matematik';
import { AYT_FIZIK_EXTRA } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-fizik';
import { AYT_KIMYA_EXTRA } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-kimya';
import { AYT_BIYOLOJI_EXTRA } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-biyoloji';
import { AYT_EDEBIYAT_EXTRA, AYT_EDEBIYAT_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-edebiyat';
import { AYT_TARIH_EXTRA, AYT_TARIH_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-tarih';
import { AYT_COGRAFYA_EXTRA, AYT_COGRAFYA_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-cografya';
import { AYT_FELSEFE_EXTRA, AYT_FELSEFE_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-felsefe';
import { AYT_DIN_EXTRA, AYT_DIN_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-din';
import { TYT_TURKCE_EXTRA, TYT_TURKCE_KONU } from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-turkce';
import { TR } from '../../artifacts/ai-exam-survival/src/i18n/translations-tr';

// Stage 42A–42C: the new TYT Temel Matematik, Türkçe and Fizik questions are not in a practice exam (yet)
const EXTRA_BY_ID = new Map([...TYT_MATH_EXTRA, ...TYT_TURKCE_EXTRA, ...TYT_FIZIK_EXTRA, ...TYT_KIMYA_EXTRA, ...TYT_BIYOLOJI_EXTRA, ...TYT_TARIH_EXTRA, ...TYT_COGRAFYA_EXTRA, ...TYT_FELSEFE_EXTRA, ...TYT_DIN_EXTRA, ...AYT_MAT_EXTRA, ...AYT_FIZIK_EXTRA, ...AYT_KIMYA_EXTRA, ...AYT_BIYOLOJI_EXTRA, ...AYT_EDEBIYAT_EXTRA, ...AYT_TARIH_EXTRA, ...AYT_COGRAFYA_EXTRA, ...AYT_FELSEFE_EXTRA, ...AYT_DIN_EXTRA].map((q) => [q.id, q])); // + Stage 44A AYT Sayısal, 44B AYT Edebiyat, Tarih, Coğrafya, 44C Felsefe grubu, Din
const g12 = QUIZ_QUESTION_BANK.filter((q) => q.grade === '12');
const yks = g12.filter((q) => yksSource(q));
const EXAMS = [...TYT_QUESTIONS, ...AYT_QUESTIONS, ...AYT_SOZEL_QUESTIONS, ...YDT_QUESTIONS];

test('every TYT, AYT and active YDT question is in grade 12 exactly once (520, + 120 new TYT Matematik since Stage 42A, + 90 new TYT Türkçe since 42B, + 83 new TYT Fizik since 42C-1, … + 360 new AYT Sayısal since 44A, + 248 new AYT Edebiyat, Tarih and Coğrafya since 44B); no LGS and no retired YDT question', () => {
  assert.equal(YKS12_BANK.length, 2070);
  assert.equal(yks.length, 2070);
  const ids = yks.map((q) => examIdOf(q.id));
  assert.equal(new Set(ids).size, 2070);
  assert.deepEqual([...ids].filter((id) => !/^(tyt-(matematik|turkce|fizik|kimya|biyoloji|tarih|cografya|felsefe|din)|ayt-(matematik|fizik|kimya|biyoloji|edebiyat|tarih[12]|cografya[12]|felsefe|mantik|psikoloji|sosyoloji|din))-x\d+$/.test(id!)).sort(), EXAMS.map((q) => q.id).sort());
  const active = new Set(YDT_QUESTIONS.map((q) => q.id));
  for (const retired of YDT_ALL_QUESTIONS.filter((q) => !active.has(q.id))) assert.ok(!ids.includes(retired.id), retired.id);
  for (const q of yks) assert.match(q.id, /^12-(turkish|mathematics|physics|chemistry|biology|literature|history|geography|philosophy|religion|english)-yks-(tyt|ayt|ydt)-[a-z0-9-]+$/);
  assert.ok(QUIZ_QUESTION_BANK.filter((q) => q.grade !== '12').every((q) => !q.id.includes('-yks-')), 'other grades unchanged');
});

test('grade 12 subjects and question counts (shared samples replaced; Din Kültürü keeps its 20 Maarif questions)', () => {
  assert.deepEqual(getQuizSubjects('12'), ['English', 'Mathematics', 'Biology', 'Chemistry', 'Physics', 'History', 'Geography', 'Literature', 'Philosophy', 'Religion', 'Turkish']);
  const count = (subject: string) => yks.filter((q) => q.subject === subject).length;
  assert.deepEqual(
    ['Turkish', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Literature', 'History', 'Geography', 'Philosophy', 'Religion', 'English'].map(count),
    [130, 320, 190, 170, 170, 120, 180, 170, 260, 120, 240],
  );
  // no shared sample is left in grade 12: everything is YKS, an English level question or Din Kültürü MEB
  for (const q of g12.filter((x) => !yksSource(x))) assert.ok(q.subject === 'English' ? /^[ABC][12] · /.test(q.topic) : q.id.startsWith('12-religion-meb-'), q.id);
  assert.equal(g12.filter((q) => q.id.startsWith('12-religion-meb-')).length, 20);
});

test('4 options: the exam options without one wrong option; the right answer stays right', () => {
  for (const q of yks) {
    const exam = (EXAM_BY_ID.get(examIdOf(q.id)!) ?? EXTRA_BY_ID.get(examIdOf(q.id)!))!;
    const correct = exam.options['ABCDE'.indexOf(exam.answer)];
    assert.equal(q.options.length, 4, q.id);
    assert.deepEqual(q.options.map((o) => o.id), ['A', 'B', 'C', 'D']);
    assert.equal(q.options.find((o) => o.id === q.correctOptionId)!.text, correct, `${q.id}: right answer`);
    const left = exam.options.filter((text) => !q.options.some((o) => o.text === text));
    assert.equal(left.length, 1, q.id);
    assert.notEqual(left[0], correct);
    // the left-out option is one the explanation does not talk about, unless the explanation explains every option
    const { mentioned } = fourOptions(exam);
    if (mentions(exam.explanation, left[0])) assert.ok(mentioned, `${q.id}: explanation talks about the missing option "${left[0]}"`);
    // number answers (and I–V) stay in increasing order like ÖSYM
    if (exam.options.every((text) => numericValue(text) !== null)) {
      const values = q.options.map((o) => numericValue(o.text) as number);
      assert.deepEqual(values, [...values].sort((a, b) => a - b), q.id);
    }
  }
  // the explanation explains every option in only a few questions (it stays true without the missing one)
  assert.ok(EXAMS.filter((q) => fourOptions(q).mentioned).length <= 5);
});

test('answers are spread over A–D in every subject (the right letter cannot be guessed)', () => {
  for (const subject of getQuizSubjects('12')) {
    const list = yks.filter((q) => q.subject === subject);
    if (!list.length) continue;
    const letters = ['A', 'B', 'C', 'D'].map((l) => list.filter((q) => q.correctOptionId === l).length);
    assert.ok(letters.every((n) => n >= 1), `${subject}: ${letters}`);
    assert.ok(Math.max(...letters) <= list.length * 0.4, `${subject}: ${letters}`);
  }
});

test('topics: the exam tests (TYT / AYT), Türkçe in three, YDT by question type; every topic has at least 5 questions', () => {
  // Stage 42A: TYT Temel Matematik by topic (16), AYT still one topic
  assert.equal(getQuizTopics('12', 'Mathematics').length, 32); // Stage 44A: 16 TYT + 16 AYT topics
  assert.deepEqual(getQuizTopics('12', 'Mathematics').slice(16), AYT_MAT_KONU.map((konu) => `AYT · ${konu}`));
  assert.deepEqual(getQuizTopics('12', 'Turkish'), TYT_TURKCE_KONU.map((k) => `TYT · ${k}`));
  assert.deepEqual(getQuizTopics('12', 'History'), [...TYT_TARIH_KONU, ...AYT_TARIH_KONU].map((konu, i) => `${i < 8 ? 'TYT' : 'AYT'} · ${konu}`)); // Stage 44B
  assert.deepEqual(getQuizTopics('12', 'Geography'), [...TYT_COGRAFYA_KONU, ...AYT_COGRAFYA_KONU].map((konu, i) => `${i < 8 ? 'TYT' : 'AYT'} · ${konu}`));
  assert.deepEqual(getQuizTopics('12', 'Literature'), AYT_EDEBIYAT_KONU.map((konu) => `AYT · ${konu}`));
  assert.deepEqual(getQuizTopics('12', 'Philosophy'), [...TYT_FELSEFE_KONU.map((konu) => `TYT · ${konu}`), ...AYT_FELSEFE_KONU.map((konu) => `AYT · ${konu}`)]); // Stage 44C
  // Stage 42D-4: TYT Din Kültürü by topic (6), after the 5 Maarif themes
  assert.deepEqual(getQuizTopics('12', 'Religion').filter((t) => /^(TYT|AYT) · /.test(t)), [...TYT_DIN_KONU.map((konu) => `TYT · ${konu}`), ...AYT_DIN_KONU.map((konu) => `AYT · ${konu}`)]);
  assert.equal(getQuizTopics('12', 'English', YDT_LEVEL).length, 12);
  for (const subject of getQuizSubjects('12')) {
    // (Din Kültürü's Maarif themes are older and checked in stage22b2b-model)
    for (const topic of getQuizTopics('12', subject, subject === 'English' ? YDT_LEVEL : undefined).filter((t) => /^(TYT|AYT|YDT) · /.test(t))) {
      assert.ok(getQuizQuestionPool('12', subject, topic, 'medium', subject === 'English' ? YDT_LEVEL : undefined).length >= 5, `${subject} ${topic}`);
    }
  }
  for (const q of yks) assert.ok(['easy', 'medium', 'hard'].includes(q.difficulty));
});

test('English levels: YDT only in grade 12, the general samples no longer in grade 12', () => {
  assert.deepEqual(getQuizLevels('12'), ['A1', 'A2', 'B1', 'B2', 'C1', 'YDT']);
  assert.deepEqual(getQuizLevels('11'), ['A1', 'A2', 'B1', 'B2', 'C1', 'general']);
  assert.deepEqual(getQuizLevels('8'), ['A1', 'A2', 'B1', 'B2', 'C1']);
  assert.equal(getQuizQuestionPool('12', 'English', ALL_QUIZ_TOPICS, 'medium', YDT_LEVEL).length, 240);
  assert.equal(getQuizQuestionPool('12', 'English', ALL_QUIZ_TOPICS, 'medium', GENERAL_LEVEL).length, 0);
  assert.ok(getQuizQuestionPool('12', 'English', ALL_QUIZ_TOPICS, 'medium', 'B2').every((q) => !yksSource(q)));
  assert.equal(getQuizQuestionPool('11', 'English', ALL_QUIZ_TOPICS, 'medium', YDT_LEVEL).length, 0);
});

test('the source line and the reading text are found from the id, also in a saved result; nothing new is saved', () => {
  const math = yks.find((q) => q.id === '12-mathematics-yks-tyt-matematik-1')!;
  assert.match(yksSource(JSON.parse(JSON.stringify(math)))!, /^TYT · Temel Matematik · /);
  assert.equal(yksSource({ id: '12-mathematics-1' }), null, 'an old shared sample has no source line');
  assert.equal(yksSource({ id: '9-physics-meb-1' }), null);
  const reading = yks.find((q) => q.topic === 'YDT · Okuma')!;
  const exam = EXAM_BY_ID.get(examIdOf(reading.id)!)!;
  assert.deepEqual(splitYksPrompt(JSON.parse(JSON.stringify(reading))), { passage: exam.passage, prompt: exam.prompt });
  assert.deepEqual(splitYksPrompt(math), { passage: null, prompt: math.prompt });
  assert.deepEqual(splitYksPrompt({ id: '9-physics-meb-1', prompt: 'A\n\nB' }), { passage: null, prompt: 'A\n\nB' });
  // Turkish content (and English YDT) is shown as written in both languages
  for (const q of yks.slice(0, 50)) {
    assert.equal(localizeQuestion(q, 'tr'), q);
    assert.equal(localizeQuestion(q, 'en'), q);
  }
});

test('the grade 12 note and source texts exist in both languages; never "ÖSYM onaylı"', () => {
  assert.ok(usesYks('12', 'Mathematics') && usesYks('12', 'English') && !usesYks('11', 'Mathematics'));
  for (const dict of [EN, TR] as Record<string, string>[]) {
    assert.ok(dict['quiz.yksNote'] && dict['quiz.yksSource'].includes('{source}'));
  }
  assert.match(TR['quiz.yksNote'], /4 seçenek/);
  assert.match(TR['quiz.yksNote'], /onaylanmış değildir/);
  assert.ok(!/ÖSYM onaylı|MEB onaylı/.test(TR['quiz.yksNote'] + EN['quiz.yksNote']));
});
