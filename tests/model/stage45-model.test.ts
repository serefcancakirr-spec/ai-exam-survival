// Stage 45: three full AYT practice exams (teacher chose 1A = two new sets from the Stage 44 topic questions, 2A = balanced over
// topics and levels, easy → hard inside a subject). Set 1 = the Stage 22B exam unchanged; single tests take the sets in turn,
// the 40-question minis take the halves of the sets in turn.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SECTION_OF } from '../../artifacts/ai-exam-survival/src/pages/tyt-bank';
import { AYT_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/ayt-bank';
import { AYT_SOZEL_QUESTIONS } from '../../artifacts/ai-exam-survival/src/pages/ayt-sozel-bank';
import { EXAM_BY_ID } from '../../artifacts/ai-exam-survival/src/pages/exam-bank';
import { AYT_EXTRA_QUESTIONS, AYT_SETS, AYT_SET_COUNTS, AYT_SUBJECTS, AYT_TESTS, aytHalfIds, aytSetIds } from '../../artifacts/ai-exam-survival/src/pages/ayt-sets';
import { buildExam, EXAM_PLAN, readExamData, roundFor, scoreExam, startExam, type ExamKind } from '../../artifacts/ai-exam-survival/src/pages/exam-mode-model';
import { YKS12_BANK, examIdOf } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-yks12';
import * as M from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-matematik';
import * as F from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-fizik';
import * as K from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-kimya';
import * as B from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-biyoloji';
import * as E from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-edebiyat';
import * as T from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-tarih';
import * as C from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-cografya';
import * as Fe from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-felsefe';
import * as D from '../../artifacts/ai-exam-survival/src/pages/yks-ayt-din';

const PLACE: Record<string, [number, string]> = Object.assign({}, M.AYT_MAT_EXTRA_PLACE, F.AYT_FIZIK_EXTRA_PLACE, K.AYT_KIMYA_EXTRA_PLACE,
  B.AYT_BIYOLOJI_EXTRA_PLACE, E.AYT_EDEBIYAT_EXTRA_PLACE, T.AYT_TARIH_EXTRA_PLACE, C.AYT_COGRAFYA_EXTRA_PLACE, Fe.AYT_FELSEFE_EXTRA_PLACE, D.AYT_DIN_EXTRA_PLACE);
const LEVEL = ['easy', 'medium', 'hard'];
const SET1 = [...AYT_SOZEL_QUESTIONS, ...AYT_QUESTIONS].map((q) => q.id);
const SECTIONS = ['ayttde', 'aytsos2', 'aytmatematik', 'aytfen'];
const sectionOf = (id: string) => SECTION_OF[EXAM_BY_ID.get(id)!.subject];
const subjectOf = (id: string) => EXAM_BY_ID.get(id)!.subject;
/** The topics a subject's new questions belong to (Tarih and Coğrafya topics belong to one of the two tests). */
const topicsOf = (subject: string) => new Set(AYT_EXTRA_QUESTIONS.filter((q) => q.subject === subject).map((q) => PLACE[q.id][0]));

test('three sets of 160 in the real AYT distribution; set 1 is the earlier exam unchanged', () => {
  assert.deepEqual(aytSetIds(0), SET1, 'set 1 = the 160 questions of Stages 22B-1 and 22B-2a in the booklet order');
  assert.deepEqual(buildExam('ayt-full', 0), SET1, 'the first full exam is the same as before');
  for (let set = 0; set < 3; set += 1) {
    const ids = aytSetIds(set);
    assert.equal(ids.length, 160);
    assert.equal(new Set(ids).size, 160);
    for (const subject of AYT_SUBJECTS) assert.equal(ids.filter((id) => subjectOf(id) === subject).length, AYT_SET_COUNTS[subject], `${set} ${subject}`);
    for (const section of SECTIONS) assert.equal(ids.filter((id) => sectionOf(id) === section).length, 40, `${set} ${section}`);
    const order = ids.map((id) => SECTIONS.indexOf(sectionOf(id)));
    assert.deepEqual(order, [...order].sort((a, b) => a - b), 'booklet order');
  }
  assert.equal(new Set([0, 1, 2].flatMap((s) => aytSetIds(s))).size, 480, 'every question in one set only');
  assert.equal(EXAM_PLAN['ayt-full'].minutes, 180);
});

test('sets 2 and 3 use only Stage 44 topic questions, have the same level mix, go from easy to hard and share the topics out', () => {
  for (const subject of AYT_SUBJECTS) {
    const topics = topicsOf(subject);
    for (const set of [1, 2]) {
      const ids = AYT_SETS[set][subject];
      assert.ok(ids.every((id) => /^ayt-[a-z0-9]+-x\d+$/.test(id) && PLACE[id]), `${set} ${subject}`);
      const levels = ids.map((id) => LEVEL.indexOf(PLACE[id][1]));
      assert.deepEqual(levels, [...levels].sort((a, b) => a - b), `${subject}: easy → hard`);
      assert.ok(levels.includes(0) && levels.includes(1) && levels.includes(2), `${subject}: all levels`);
      assert.equal(new Set(ids.map((id) => PLACE[id][0])).size, Math.min(ids.length, topics.size), `${set} ${subject}: different topics`);
    }
    const mix = (set: number) => LEVEL.map((l) => AYT_SETS[set][subject].filter((id) => PLACE[id][1] === l).length);
    assert.deepEqual(mix(1), mix(2), `${subject}: same level mix`);
    const both = new Set([...AYT_SETS[1][subject], ...AYT_SETS[2][subject]].map((id) => PLACE[id][0]));
    assert.equal(both.size, Math.min(2 * AYT_SET_COUNTS[subject], topics.size), `${subject}: the two sets cover the topics`);
  }
  for (const [subject, konu] of [['aytmatematik', M.AYT_MAT_KONU], ['aytedebiyat', E.AYT_EDEBIYAT_KONU], ['aytfizik', F.AYT_FIZIK_KONU]] as const) {
    for (const set of [1, 2]) {
      const per = konu.map((_, i) => AYT_SETS[set][subject].filter((id) => PLACE[id][0] === i + 1).length);
      assert.ok(Math.min(...per) >= 1 && Math.max(...per) <= 4, `${subject}: ${per}`);
    }
  }
});

test('every Stage 44 topic is in a new set; answers spread over A–E; the new questions are in the exam bank with five options', () => {
  const used = new Set([1, 2].flatMap((s) => aytSetIds(s)));
  const konu: [string, readonly string[], string[]][] = [
    ['matematik', M.AYT_MAT_KONU, ['aytmatematik']], ['fizik', F.AYT_FIZIK_KONU, ['aytfizik']], ['kimya', K.AYT_KIMYA_KONU, ['aytkimya']],
    ['biyoloji', B.AYT_BIYOLOJI_KONU, ['aytbiyoloji']], ['edebiyat', E.AYT_EDEBIYAT_KONU, ['aytedebiyat']], ['tarih', T.AYT_TARIH_KONU, ['ayttarih1', 'ayttarih2']],
    ['cografya', C.AYT_COGRAFYA_KONU, ['aytcografya1', 'aytcografya2']], ['felsefe', Fe.AYT_FELSEFE_KONU, ['aytfelsefe', 'aytmantik', 'aytpsikoloji', 'aytsosyoloji']],
    ['din', D.AYT_DIN_KONU, ['aytdin']],
  ];
  for (const [name, list, subjects] of konu) {
    const topics = new Set([...used].filter((id) => subjects.includes(subjectOf(id))).map((id) => PLACE[id][0]));
    assert.equal(topics.size, list.length, `${name}: every topic in set 2 or 3`);
  }
  for (const set of [1, 2]) {
    const ids = aytSetIds(set);
    const letters = ['A', 'B', 'C', 'D', 'E'].map((l) => ids.filter((id) => EXAM_BY_ID.get(id)!.answer === l).length);
    assert.ok(Math.min(...letters) >= 20 && Math.max(...letters) <= 45, String(letters));
  }
  for (const q of AYT_EXTRA_QUESTIONS) {
    assert.equal(EXAM_BY_ID.get(q.id), q);
    assert.equal(q.options.length, 5);
  }
  assert.equal(AYT_EXTRA_QUESTIONS.length, 830);
});

test('full exams and single tests take the sets in turn', () => {
  const tests: [ExamKind, readonly string[]][] = [['ayt-full', AYT_SUBJECTS], ['ayt-mat', AYT_TESTS.mat], ['ayt-fen', AYT_TESTS.fen], ['ayt-tde', AYT_TESTS.tde], ['ayt-sos2', AYT_TESTS.sos2]];
  for (const [kind, subjects] of tests) {
    const rounds = [0, 1, 2, 3].map((r) => buildExam(kind, r));
    for (const [r, ids] of rounds.entries()) {
      assert.equal(ids.length, EXAM_PLAN[kind].questions, `${kind} ${r}`);
      assert.deepEqual(ids, aytSetIds(r % 3, subjects as never), `${kind} ${r}`);
    }
    assert.equal(new Set(rounds.slice(0, 3).flat()).size, 3 * EXAM_PLAN[kind].questions, `${kind}: three different exams`);
  }
});

test('minis take the halves in turn (6 minis show every question of their tests); every subject in each half', () => {
  const minis: [ExamKind, string[], Record<string, number>][] = [
    ['ayt-say-mini', [...AYT_TESTS.mat, ...AYT_TESTS.fen], { aytmatematik: 20, aytfen: 20 }],
    ['ayt-soz-mini', [...AYT_TESTS.tde, ...AYT_TESTS.sos2], { ayttde: 20, aytsos2: 20 }],
    ['ayt-ea-mini', [...AYT_TESTS.tde, ...AYT_TESTS.mat], { ayttde: 20, aytmatematik: 20 }],
  ];
  for (const [kind, subjects, sections] of minis) {
    const rounds = Array.from({ length: 6 }, (_, r) => buildExam(kind, r));
    for (const [r, ids] of rounds.entries()) {
      assert.equal(ids.length, 40, `${kind} ${r}`);
      assert.deepEqual(ids, aytHalfIds(Math.floor(r / 2), r % 2, subjects as never));
      for (const [section, n] of Object.entries(sections)) assert.equal(ids.filter((id) => sectionOf(id) === section).length, n, `${kind} ${r} ${section}`);
      for (const subject of subjects) assert.ok(ids.some((id) => subjectOf(id) === subject), `${kind} ${r}: ${subject}`);
      assert.ok(ids.every((id) => aytSetIds(Math.floor(r / 2)).includes(id)), 'one set per mini');
      const order = ids.map((id) => SECTIONS.indexOf(sectionOf(id)));
      assert.deepEqual(order, [...order].sort((a, b) => a - b), 'booklet order');
    }
    assert.equal(new Set(rounds.flat()).size, 240, `${kind}: six minis = three sets`);
    assert.deepEqual(buildExam(kind, 6), rounds[0], 'then it starts again');
  }
  const fen = [0, 1].map((h) => ['aytfizik', 'aytkimya', 'aytbiyoloji'].map((s) => aytHalfIds(1, h, AYT_TESTS.fen).filter((id) => subjectOf(id) === s).length));
  assert.deepEqual(fen, [[7, 7, 6], [7, 6, 7]]);
});

test('a new-set exam is saved and scored in the same shape; old results stay readable', () => {
  const exam = startExam('ayt-full', 2, new Date('2026-11-05T10:00:00Z'));
  assert.deepEqual(exam.questionIds, aytSetIds(2));
  for (const id of exam.questionIds.slice(0, 40)) exam.answers[id] = EXAM_BY_ID.get(id)!.answer;
  const result = scoreExam(exam, new Date('2026-11-05T12:00:00Z'), false);
  assert.deepEqual(result.sections.map((s) => [s.section, s.total, s.correct]), [['ayttde', 40, 40], ['aytsos2', 40, 0], ['aytmatematik', 40, 0], ['aytfen', 40, 0]]);
  assert.equal(result.totalNet, 40);
  const old = { ...result, id: 'exam-old', kind: 'ayt-say-mini' as const, questionIds: ['ayt-matematik-1', 'ayt-fizik-1'], answers: {} };
  const { data: back, canSave } = readExamData(JSON.stringify({ version: 1, results: [result, old], current: null }));
  assert.ok(canSave);
  assert.equal(back.results.length, 2);
  assert.equal(roundFor(back, 'ayt-full'), 1);
});

test('Quiz Center is unchanged: the same questions on the topic pages', () => {
  assert.equal(YKS12_BANK.length, 2070);
  for (const q of AYT_EXTRA_QUESTIONS) assert.ok(YKS12_BANK.some((x) => examIdOf(x.id) === q.id), q.id);
});
