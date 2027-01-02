// Stage 46A: grade 9 "1. dönem 2. yazılı çalışma kâğıdı" (teacher chose 1A = original questions in the MEB booklet layout,
// 2B = two papers per subject). Data: exam-prep-term9-*.ts, model: exam-prep-term9.ts.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  hasTermPapers,
  MEB_BOOKLETS_URL,
  TERM9_QUESTIONS,
  TERM9_SLOTS,
  termPaper,
  termTestQuestions,
  termThemes,
  termTopics,
} from '../../artifacts/ai-exam-survival/src/pages/exam-prep-term9';
import { maarifThemes, OPEN_QUESTIONS_MAARIF, themeOfOutcome } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-maarif';
import { pointsOf } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-grade8';
import { PREP_TEST_9, PREP9_OUTCOMES } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-test9';

const DATA = join(__dirname, '../data');
type Outcome = { code: string };
const MEB9 = JSON.parse(readFileSync(join(DATA, 'meb9-outcomes.json'), 'utf8')).subjects as Record<string, Outcome[]>;
const CODES = new Set(Object.values(MEB9).flat().map((o) => o.code));
const words = (s: string) => new Set(s.toLocaleLowerCase('tr-TR').split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 2));
const overlap = (a: string, b: string) => {
  const x = words(a);
  const y = words(b);
  let same = 0;
  for (const w of x) if (y.has(w)) same += 1;
  return same / Math.max(1, Math.min(x.size, y.size));
};

test('eight subjects, two papers each, in the MEB booklet layout (same outcome and points per question number, 100 points)', () => {
  assert.deepEqual(TERM9_SLOTS.map(([s]) => s), ['Literature', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'History', 'Geography', 'English']);
  for (const [subject, , slots] of TERM9_SLOTS) {
    assert.equal(slots.reduce((s, [, p]) => s + p, 0), 100, subject);
    for (const n of [1, 2]) {
      const paper = termPaper('9', subject, n);
      assert.equal(paper.length, slots.length, `${subject} ${n}`);
      paper.forEach((q, i) => {
        assert.equal(q.outcome ?? '', slots[i][0], `${q.id} outcome`);
        assert.equal(pointsOf(q), slots[i][1], `${q.id} points`);
        assert.equal(q.topic, slots[i][2] ?? themeOfOutcome(slots[i][0]), `${q.id} theme`);
        assert.ok(maarifThemes('9', subject).includes(q.topic), `${q.id} theme is a Yazılıya hazırlık theme`);
        assert.ok(q.rubric.every(([text, p]) => text.length > 5 && p > 0), q.id);
      });
    }
  }
  assert.equal(TERM9_QUESTIONS.length, 2 * TERM9_SLOTS.reduce((s, [, , slots]) => s + slots.length, 0));
  assert.equal(TERM9_QUESTIONS.length, 112);
});

test('outcome codes are official grade 9 Maarif codes (TDE skill codes and English themes given)', () => {
  for (const [subject, , slots] of TERM9_SLOTS) {
    for (const [code, , topic] of slots) {
      if (subject === 'Literature') assert.ok(/^TDE[24]\.\d$/.test(code) && topic, code);
      else if (subject === 'English') assert.ok(code === '' && topic);
      else assert.ok(CODES.has(code), code);
    }
  }
});

test('every question is complete, unique and not a copy of another grade 9 open question', () => {
  const ids = new Set(TERM9_QUESTIONS.map((q) => q.id));
  assert.equal(ids.size, TERM9_QUESTIONS.length);
  const prompts = new Set(TERM9_QUESTIONS.map((q) => q.context + q.prompt));
  assert.equal(prompts.size, TERM9_QUESTIONS.length);
  const others = OPEN_QUESTIONS_MAARIF.filter((q) => q.grade === '9');
  for (const q of TERM9_QUESTIONS) {
    assert.ok(q.context && q.prompt && q.answer.length > 20, q.id);
    assert.ok(!/onayl/i.test(q.context + q.prompt + q.answer), q.id);
    for (const o of others) assert.ok(overlap(q.context + ' ' + q.prompt, o.context + ' ' + o.prompt) < 0.7, `${q.id} ~ ${o.id}`);
  }
});

test('approved samples: Tarih paper 1 Q5 (Mısır and Persler), Matematik paper 1 Q3 (candle h(t) = −3t + 27)', () => {
  const history = termPaper('9', 'History', 1)[4];
  assert.equal(history.outcome, 'TAR.9.2.2');
  assert.equal(pointsOf(history), 15);
  assert.match(history.context, /Ahura Mazda/);
  assert.match(history.context, /satraplık/);
  const math = termPaper('9', 'Mathematics', 1)[2];
  assert.equal(math.outcome, 'MAT.9.2.1');
  assert.deepEqual(math.rubric.map(([, p]) => p), [2, 2, 3, 2, 1, 2, 2]);
  assert.match(math.answer, /h\(t\) = −3t \+ 27/);
  assert.match(math.answer, /\[0, 9\]/);
  assert.match(math.answer, /t = 4 saat/);
});

test('topics, themes and the Test provası (grade 9 prep questions of the same outcomes)', () => {
  const outcomes = new Map(PREP9_OUTCOMES);
  for (const [subject] of TERM9_SLOTS) {
    assert.ok(hasTermPapers('9', subject));
    assert.ok(!hasTermPapers('10', subject) && !hasTermPapers('11', subject));
    const topics = termTopics('9', subject);
    assert.ok(topics.length >= 3, subject);
    const tests = termTestQuestions('9', subject);
    assert.ok(tests.length >= 5 && tests.length <= 20, `${subject}: ${tests.length}`);
    for (const q of tests) {
      assert.ok(PREP_TEST_9.includes(q), q.id);
      if (subject !== 'Literature' && subject !== 'English') {
        assert.ok(topics.some((t) => t.outcome === outcomes.get(`9|${subject}|${q.prompt}`)), q.id);
      }
    }
    assert.deepEqual(termThemes('9', subject), [...new Set(topics.map((t) => t.topic))]);
  }
  assert.equal(termPaper('9', 'Religion', 1).length, 0);
  assert.equal(MEB_BOOKLETS_URL, 'https://ogmmateryal.eba.gov.tr/yaziliya-hazirlaniyorum');
});
