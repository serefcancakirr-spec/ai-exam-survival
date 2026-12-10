// Stage 27B: LGS practice exams (grade 8): two full sets of 90 questions, Sözel 50 / 75 min, Sayısal 40 / 80 min,
// minis = half of each subject, four options, net = correct − wrong ÷ 3.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LGS_SETS, LGS_QUESTIONS, LGS_COUNTS, LGS_SOZEL, LGS_SAYISAL } from '../../artifacts/ai-exam-survival/src/pages/lgs-bank';
import { LGS_SET_1 } from '../../artifacts/ai-exam-survival/src/pages/lgs-set1';
import { LGS8_SEEDS } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-lgs8';
import { EXAM_BY_ID } from '../../artifacts/ai-exam-survival/src/pages/exam-bank';
import { EXAM_PLAN, buildExam, readExamData, scoreExam, startExam, isLgsKind } from '../../artifacts/ai-exam-survival/src/pages/exam-mode-model';
import { TR } from '../../artifacts/ai-exam-survival/src/i18n/translations-tr';
import { EN } from '../../artifacts/ai-exam-survival/src/i18n/translations-en';

test('two full LGS sets in the real distribution and booklet order; four different options; ids unique', () => {
  assert.equal(LGS_SETS.length, 2);
  const order = [...LGS_SOZEL, ...LGS_SAYISAL];
  for (const set of LGS_SETS) {
    assert.equal(set.length, 90);
    for (const subject of order) assert.equal(set.filter((q) => q.subject === subject).length, LGS_COUNTS[subject], subject);
    const firstIndex = order.map((subject) => set.findIndex((q) => q.subject === subject));
    assert.deepEqual([...firstIndex].sort((a, b) => a - b), firstIndex, 'booklet order');
  }
  for (const q of LGS_QUESTIONS) {
    assert.equal(q.options.length, 4, q.id);
    assert.equal(new Set(q.options).size, 4, q.id);
    assert.ok(['A', 'B', 'C', 'D'].includes(q.answer), q.id);
    assert.ok(q.explanation.length > 25, q.id);
    assert.ok(q.options.every((o) => !/^(hepsi|hiçbiri|tümü)\.?$|yukarıdakiler/i.test(o.trim())), q.id);
    assert.equal(EXAM_BY_ID.get(q.id), q);
  }
  assert.equal(new Set(LGS_QUESTIONS.map((q) => q.id)).size, 180);
});

test('set 1 is new (not the Quiz Center questions); set 2 is the Quiz Center grade 8 questions with their answers', () => {
  const quizPrompts = new Set(Object.values(LGS8_SEEDS).flat().map((s) => s!.prompt));
  assert.equal(LGS_SET_1.length, 90);
  for (const seed of LGS_SET_1) assert.ok(!quizPrompts.has(seed.prompt), seed.prompt.slice(0, 50));
  assert.equal(new Set(LGS_SET_1.map((s) => s.passage + s.prompt)).size, 90, 'no repeated question in set 1');
  const correctOf = new Map(Object.values(LGS8_SEEDS).flat().map((s) => [s!.prompt, s!.options[0]]));
  for (const q of LGS_SETS[1]) assert.equal(q.options['ABCD'.indexOf(q.answer)], correctOf.get(q.prompt), q.id);
  for (const q of LGS_SETS[0]) {
    const seed = LGS_SET_1.find((s) => s.prompt === q.prompt && s.passage === q.passage)!;
    assert.equal(q.options['ABCD'.indexOf(q.answer)], seed.options[0], q.id);
  }
});

test('answers spread over A–D; number options from smallest to largest', () => {
  for (const set of LGS_SETS) {
    const counts = ['A', 'B', 'C', 'D'].map((l) => set.filter((q) => q.answer === l).length);
    for (const n of counts) assert.ok(n >= 12, `answer letters ${counts}`);
  }
  for (const q of LGS_QUESTIONS) {
    if (q.options.every((o) => /^[−-]?\d+(,\d+)?$/.test(o))) {
      const v = q.options.map((o) => Number(o.replace('−', '-').replace(',', '.')));
      assert.deepEqual([...v].sort((a, b) => a - b), v, q.id);
    }
  }
});

test('exam plans and rounds: full sections take the two sets in turn, minis the halves; every question is used', () => {
  assert.deepEqual([EXAM_PLAN['lgs-soz'].questions, EXAM_PLAN['lgs-soz'].minutes], [50, 75]);
  assert.deepEqual([EXAM_PLAN['lgs-say'].questions, EXAM_PLAN['lgs-say'].minutes], [40, 80]);
  assert.deepEqual([EXAM_PLAN['lgs-soz-mini'].questions, EXAM_PLAN['lgs-say-mini'].questions], [25, 20]);
  for (const kind of ['lgs-soz', 'lgs-say', 'lgs-soz-mini', 'lgs-say-mini'] as const) {
    const per = kind.includes('mini') ? 4 : 2;
    const seen = new Set<string>();
    for (let round = 0; round < per; round += 1) {
      const ids = buildExam(kind, round);
      assert.equal(ids.length, EXAM_PLAN[kind].questions, `${kind} ${round}`);
      ids.forEach((id) => seen.add(id));
    }
    assert.equal(seen.size, EXAM_PLAN[kind].questions * per, `${kind}: no repeats before every question was shown`);
    assert.deepEqual(buildExam(kind, per), buildExam(kind, 0), `${kind}: starts again`);
  }
  assert.ok(buildExam('lgs-soz', 0).every((id) => id.startsWith('lgs-1-')));
  assert.ok(buildExam('lgs-say', 1).every((id) => id.startsWith('lgs-2-')));
});

test('net = correct − wrong ÷ 3 for LGS (YKS stays ÷ 4); results are saved in the same shape; texts never say MEB onaylı', () => {
  const now = new Date('2026-11-05T10:00:00+03:00');
  const exam = startExam('lgs-say-mini', 0, now);
  assert.equal(new Date(exam.endsAt).getTime() - now.getTime(), 40 * 60_000);
  const qs = exam.questionIds.map((id) => EXAM_BY_ID.get(id)!);
  const wrong = (q: (typeof qs)[number]) => (['A', 'B', 'C', 'D'] as const).find((l) => l !== q.answer)!;
  // Matematik: 7 correct, 3 wrong; Fen: 9 correct, 1 blank
  qs.forEach((q, i) => {
    if (i < 7 || (i >= 10 && i < 19)) exam.answers[q.id] = q.answer;
    else if (i < 10) exam.answers[q.id] = wrong(q);
  });
  const result = scoreExam(exam, now);
  assert.deepEqual(result.sections.map((s) => [s.section, s.correct, s.wrong, s.blank, s.net]), [['lgsmatematik', 7, 3, 0, 6], ['lgsfen', 9, 0, 1, 9]]);
  assert.equal(result.totalNet, 15);
  assert.ok(isLgsKind('lgs-soz') && !isLgsKind('tyt-mini'));
  const tyt = startExam('tyt-mini', 0, now);
  const first = EXAM_BY_ID.get(tyt.questionIds[0])!;
  tyt.answers[first.id] = (['A', 'B', 'C', 'D', 'E'] as const).find((l) => l !== first.answer)!;
  assert.equal(scoreExam(tyt, now).totalNet, -0.25);
  const saved = JSON.stringify({ version: 1, results: [result], current: null });
  assert.equal(readExamData(saved).canSave, true);
  for (const dict of [TR, EN]) {
    for (const [key, text] of Object.entries(dict)) if (key.startsWith('exam.')) assert.ok(!/MEB onaylı|ÖSYM onaylı/.test(text), key);
  }
  assert.match(TR['exam.lgsNote'], /onaylanmış değildir/);
  assert.match(TR['exam.lgsNetNote'], /÷ 3/);
});
