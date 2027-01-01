// Stage 43: three full TYT practice exams (teacher chose 1A = two new sets from the Stage 42 topic questions, 2A = balanced over
// topics and levels, easy → hard inside a subject). Set 1 = Stage 22A unchanged; minis take the quarters of the sets in turn.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TYT_QUESTIONS, SECTION_OF } from '../../artifacts/ai-exam-survival/src/pages/tyt-bank';
import { EXAM_BY_ID } from '../../artifacts/ai-exam-survival/src/pages/exam-bank';
import { TYT_EXTRA_QUESTIONS, TYT_SETS, TYT_SET_COUNTS, TYT_SUBJECTS, levelTargets, tytQuarterIds, tytSetIds } from '../../artifacts/ai-exam-survival/src/pages/tyt-sets';
import { buildExam, EXAM_PLAN, readExamData, roundFor, scoreExam, startExam, type ExamResult } from '../../artifacts/ai-exam-survival/src/pages/exam-mode-model';
import { YKS12_BANK, examIdOf } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-yks12';
import * as M from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-math';
import * as T from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-turkce';
import * as F from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-fizik';
import * as K from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-kimya';
import * as B from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-biyoloji';
import * as Ta from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-tarih';
import * as C from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-cografya';
import * as Fe from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-felsefe';
import * as D from '../../artifacts/ai-exam-survival/src/pages/yks-tyt-din';

const PLACE: Record<string, [number, string]> = Object.assign({}, M.TYT_MATH_EXTRA_PLACE, T.TYT_TURKCE_EXTRA_PLACE, F.TYT_FIZIK_EXTRA_PLACE,
  K.TYT_KIMYA_EXTRA_PLACE, B.TYT_BIYOLOJI_EXTRA_PLACE, Ta.TYT_TARIH_EXTRA_PLACE, C.TYT_COGRAFYA_EXTRA_PLACE, Fe.TYT_FELSEFE_EXTRA_PLACE, D.TYT_DIN_EXTRA_PLACE);
const KONU: Record<string, readonly string[]> = { turkce: T.TYT_TURKCE_KONU, tarih: Ta.TYT_TARIH_KONU, cografya: C.TYT_COGRAFYA_KONU, felsefe: Fe.TYT_FELSEFE_KONU,
  din: D.TYT_DIN_KONU, matematik: M.TYT_MATH_KONU, fizik: F.TYT_FIZIK_KONU, kimya: K.TYT_KIMYA_KONU, biyoloji: B.TYT_BIYOLOJI_KONU };
const LEVEL = ['easy', 'medium', 'hard'];

test('three sets of 120 in the real TYT distribution; set 1 is the Stage 22A exam unchanged', () => {
  assert.deepEqual(tytSetIds(0), TYT_QUESTIONS.map((q) => q.id));
  assert.deepEqual(buildExam('tyt-full', 0), TYT_QUESTIONS.map((q) => q.id), 'the first full exam is the same as before');
  for (let set = 0; set < 3; set += 1) {
    const ids = tytSetIds(set);
    assert.equal(ids.length, 120);
    assert.equal(new Set(ids).size, 120);
    for (const subject of TYT_SUBJECTS) assert.equal(ids.filter((id) => EXAM_BY_ID.get(id)!.subject === subject).length, TYT_SET_COUNTS[subject], `${set} ${subject}`);
    const order = ids.map((id) => ['turkce', 'sosyal', 'matematik', 'fen'].indexOf(SECTION_OF[EXAM_BY_ID.get(id)!.subject]));
    assert.deepEqual(order, [...order].sort((a, b) => a - b), 'booklet order');
  }
  assert.equal(new Set([0, 1, 2].flatMap(tytSetIds)).size, 360, 'every question in one set only');
  assert.equal(EXAM_PLAN['tyt-full'].minutes, 165);
});

test('sets 2 and 3 use only Stage 42 topic questions, have the same level mix, go from easy to hard and share the topics out', () => {
  for (const set of [1, 2]) {
    for (const subject of TYT_SUBJECTS) {
      const ids = TYT_SETS[set][subject];
      assert.ok(ids.every((id) => /-x\d+$/.test(id) && PLACE[id]), `${set} ${subject}`);
      const levels = ids.map((id) => LEVEL.indexOf(PLACE[id][1]));
      assert.deepEqual(levels, [...levels].sort((a, b) => a - b), `${subject}: easy → hard`);
      assert.ok(levels.includes(0) && levels.includes(1) && levels.includes(2), `${subject}: all levels`);
      const topics = new Set(ids.map((id) => PLACE[id][0]));
      assert.equal(topics.size, Math.min(ids.length, KONU[subject].length), `${set} ${subject}: different topics`);
    }
  }
  for (const subject of TYT_SUBJECTS) {
    const mix = (set: number) => LEVEL.map((l) => TYT_SETS[set][subject].filter((id) => PLACE[id][1] === l).length);
    assert.deepEqual(mix(1), mix(2), `${subject}: same level mix`);
    const both = new Set([...TYT_SETS[1][subject], ...TYT_SETS[2][subject]].map((id) => PLACE[id][0]));
    assert.equal(both.size, Math.min(2 * TYT_SET_COUNTS[subject], KONU[subject].length), `${subject}: the two sets cover the topics`);
    if (subject === 'turkce' || subject === 'matematik') {
      for (const set of [1, 2]) {
        const per = KONU[subject].map((_, i) => TYT_SETS[set][subject].filter((id) => PLACE[id][0] === i + 1).length);
        assert.ok(Math.min(...per) >= 1 && Math.max(...per) <= 5, `${subject}: ${per}`);
      }
    }
  }
  assert.deepEqual(levelTargets(5, [20, 20, 20]), [2, 2, 1]);
  assert.deepEqual(levelTargets(7, [20, 20, 20]), [2, 3, 2]);
  assert.deepEqual(levelTargets(40, [100, 100, 100]), [13, 14, 13]);
  assert.deepEqual(levelTargets(40, [18, 50, 40]), [9, 18, 13], 'few easy ones left: both sets get half');
});

test('answers spread over A–E in every set; the new questions are in the exam bank with five options', () => {
  for (const set of [1, 2]) {
    const ids = tytSetIds(set);
    const letters = ['A', 'B', 'C', 'D', 'E'].map((l) => ids.filter((id) => EXAM_BY_ID.get(id)!.answer === l).length);
    assert.ok(Math.min(...letters) >= 15 && Math.max(...letters) <= 35, String(letters));
  }
  for (const q of TYT_EXTRA_QUESTIONS) {
    assert.equal(EXAM_BY_ID.get(q.id), q);
    assert.equal(q.options.length, 5);
  }
  assert.equal(TYT_EXTRA_QUESTIONS.length, 720);
});

test('full exams take the sets in turn; minis take the quarters in turn (12 minis show all 360 questions)', () => {
  assert.deepEqual([0, 1, 2, 3].map((r) => buildExam('tyt-full', r)[0]), [tytSetIds(0)[0], tytSetIds(1)[0], tytSetIds(2)[0], tytSetIds(0)[0]]);
  const minis = Array.from({ length: 12 }, (_, r) => buildExam('tyt-mini', r));
  for (const [r, ids] of minis.entries()) {
    assert.equal(ids.length, 30);
    assert.deepEqual(ids, tytQuarterIds(Math.floor(r / 4), r % 4));
    const count = (section: string) => ids.filter((id) => SECTION_OF[EXAM_BY_ID.get(id)!.subject] === section).length;
    assert.deepEqual(['turkce', 'sosyal', 'matematik', 'fen'].map(count), [10, 5, 10, 5], `mini ${r}`);
    for (const subject of TYT_SUBJECTS) assert.ok(ids.some((id) => EXAM_BY_ID.get(id)!.subject === subject), `mini ${r}: ${subject}`);
    assert.ok(ids.every((id) => tytSetIds(Math.floor(r / 4)).includes(id)), 'one set per mini');
  }
  assert.equal(new Set(minis.flat()).size, 360);
  assert.deepEqual(buildExam('tyt-mini', 12), minis[0], 'then it starts again');
});

test('a new-set exam is saved and scored in the same shape; old results stay readable', () => {
  const exam = startExam('tyt-full', 1, new Date('2026-11-05T10:00:00Z'));
  assert.deepEqual(exam.questionIds, tytSetIds(1));
  for (const id of exam.questionIds.slice(0, 50)) exam.answers[id] = EXAM_BY_ID.get(id)!.answer;
  const result: ExamResult = scoreExam(exam, new Date('2026-11-05T12:00:00Z'), false);
  assert.equal(result.sections.reduce((n, s) => n + s.correct, 0), 50);
  assert.equal(result.sections.reduce((n, s) => n + s.blank, 0), 70);
  assert.equal(result.totalNet, 50);
  const { data: back, canSave } = readExamData(JSON.stringify({ version: 1, results: [result], current: null }));
  assert.ok(canSave);
  assert.equal(back.results.length, 1);
  assert.equal(roundFor(back, 'tyt-full'), 1);
});

test('Quiz Center is unchanged: the same questions on the topic pages', () => {
  assert.equal(YKS12_BANK.length, 2070); // Stage 44A: + 360 AYT Sayısal, 44B: + 248 AYT Edebiyat, Tarih, Coğrafya, 44C: + 222 Felsefe grubu, Din topic questions
  for (const q of TYT_EXTRA_QUESTIONS) assert.ok(YKS12_BANK.some((x) => examIdOf(x.id) === q.id), q.id);
});
