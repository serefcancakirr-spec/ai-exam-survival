// Stage 33B-1: grade 9 open-ended "yazılı" questions for the Maarif programs (teacher chose 1A = one stage per grade,
// 2A = one question per learning outcome, TDE 5 per theme, 3A = 7-question / 40-minute / 100-point "ortak yazılı provası",
// 4A = English 2 per theme). Data: exam-prep-grade9-*.ts, model: exam-prep-maarif.ts.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import {
  commonPaper,
  maarifThemes,
  OPEN_QUESTIONS_MAARIF,
  paperPoints,
  scaleRubric,
  themeOfOutcome,
} from '../../artifacts/ai-exam-survival/src/pages/exam-prep-maarif';
import { OPEN_QUESTIONS_8, openQuestionsFor, pointsOf, prepTestQuestions } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-grade8';
import { getQuizTopics, type QuizSubject } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import { ENGLISH_GRADE_THEMES } from '../../artifacts/ai-exam-survival/src/pages/flashcards-grade-english';

const PAGES = join(__dirname, '../../artifacts/ai-exam-survival/src/pages');
const DATA = join(__dirname, '../data');
type Outcome = { code: string; tema: string; cikti: string };
const MEB9 = JSON.parse(readFileSync(join(DATA, 'meb9-outcomes.json'), 'utf8')).subjects as Record<string, Outcome[]>;
const DKAB9 = (JSON.parse(readFileSync(join(DATA, 'meb-fel-dkab-outcomes.json'), 'utf8')).subjects.DKAB as Outcome[]).filter((o) =>
  o.code.startsWith('DKAB.9.'),
);
const G9 = OPEN_QUESTIONS_MAARIF.filter((q) => q.grade === '9');
const OUTCOME_SUBJECTS: [QuizSubject, Outcome[]][] = [
  ['Mathematics', MEB9['MAT']],
  ['Physics', MEB9['FİZ']],
  ['Chemistry', MEB9['KİM']],
  ['Biology', MEB9['BİY']],
  ['History', MEB9['TAR']],
  ['Geography', MEB9['COĞ']],
  ['Religion', DKAB9],
];
const trFold = (s: string) => s.toLocaleLowerCase('tr-TR');

test('grade 9: exactly one question per learning outcome (MAT 20, FİZ 24, KİM 23, BİY 14, TAR 13, COĞ 19, DKAB 20), in program order', () => {
  for (const [subject, outcomes] of OUTCOME_SUBJECTS) {
    const codes = G9.filter((q) => q.subject === subject).map((q) => q.outcome);
    assert.deepEqual(codes, outcomes.map((o) => o.code), subject);
  }
  assert.equal(G9.filter((q) => q.subject === 'Mathematics').length, 20);
  assert.equal(G9.filter((q) => q.subject === 'Religion').length, 20);
});

test('themes come from the outcome code and are the Quiz Center themes of the subject (same names and order)', () => {
  for (const [subject, outcomes] of OUTCOME_SUBJECTS) {
    for (const q of G9.filter((x) => x.subject === subject)) {
      const official = outcomes.find((o) => o.code === q.outcome)!;
      assert.equal(trFold(q.topic), trFold(themeOfOutcome(q.outcome!)!), q.id);
      assert.equal(trFold(q.topic), trFold(official.tema), `${q.id} theme = program theme`);
    }
    assert.deepEqual(maarifThemes('9', subject), getQuizTopics('9', subject), `${subject} themes = Quiz Center topics`);
  }
});

test('Türk Dili ve Edebiyatı: 5 questions per theme, each skill code is one the program lists for that theme', () => {
  const lit = G9.filter((q) => q.subject === 'Literature');
  assert.equal(lit.length, 20);
  assert.deepEqual(maarifThemes('9', 'Literature'), getQuizTopics('9', 'Literature'));
  for (const theme of maarifThemes('9', 'Literature')) {
    const qs = lit.filter((q) => q.topic === theme);
    assert.equal(qs.length, 5, theme);
    for (const q of qs) {
      assert.ok(MEB9['TDE'].some((o) => o.code === q.outcome && trFold(o.tema) === trFold(theme)), `${q.id}: ${q.outcome} in ${theme}`);
    }
  }
});

test('English: 2 questions for each of the 8 grade 9 themes of the MEB English program; no outcome code shown', () => {
  const eng = G9.filter((q) => q.subject === 'English');
  assert.equal(eng.length, 16);
  assert.deepEqual(maarifThemes('9', 'English'), ENGLISH_GRADE_THEMES['9'].map((t) => t.en));
  for (const theme of ENGLISH_GRADE_THEMES['9']) assert.equal(eng.filter((q) => q.topic === theme.en).length, 2, theme.en);
  for (const q of eng) assert.equal(q.outcome, undefined);
});

test('ids yazili9-<subject>-<n> are unique; every question has a context, a prompt, an answer and a key of 10 or 15 points', () => {
  assert.equal(G9.length, 20 + 24 + 23 + 14 + 13 + 19 + 20 + 20 + 16);
  assert.equal(new Set(G9.map((q) => q.id)).size, G9.length);
  for (const q of G9) {
    assert.match(q.id, /^yazili9-[a-z]+-\d+$/);
    assert.ok(q.context.trim() && q.prompt.trim() && q.answer.trim(), q.id);
    assert.ok([10, 15].includes(pointsOf(q)), `${q.id}: ${pointsOf(q)} points`);
    assert.ok(q.rubric.length >= 2 && q.rubric.every(([text, p]) => text.trim() && p >= 1), q.id);
    assert.equal(new Set(q.rubric.map(([text]) => text)).size, q.rubric.length, `${q.id}: rubric items differ`);
    assert.ok(!/önceki soru/i.test(q.context + q.prompt), `${q.id} stands on its own (papers mix questions)`);
  }
});

test('ortak yazılı provası: 7 questions, 100 points (10 + 6 × 15 like the ODSGM papers), taken in turn from the chosen themes', () => {
  assert.deepEqual(paperPoints(7), [10, 15, 15, 15, 15, 15, 15]);
  for (let n = 1; n <= 7; n += 1) assert.equal(paperPoints(n).reduce((a, b) => a + b, 0), 100, `n = ${n}`);
  for (const rubric of G9.map((q) => q.rubric)) {
    for (const total of [10, 15, 20, 25]) {
      const scaled = scaleRubric(rubric, total);
      assert.equal(scaled.reduce((s, [, p]) => s + p, 0), total);
      assert.ok(scaled.every(([, p]) => Number.isInteger(p) && p >= 1));
    }
  }
  const themes = maarifThemes('9', 'Physics');
  const open = openQuestionsFor('Physics', themes, '9');
  const paper = commonPaper(open, themes);
  assert.equal(paper.length, 7);
  assert.equal(paper.reduce((s, q) => s + pointsOf(q), 0), 100);
  assert.equal(new Set(paper.map((q) => q.id)).size, 7);
  for (const theme of themes) assert.ok(paper.some((q) => q.topic === theme), `every chosen theme is on the paper: ${theme}`);
  const other = commonPaper(open, themes, 1);
  assert.notDeepEqual(other.map((q) => q.id), paper.map((q) => q.id), '"Başka kâğıt" gives other questions');
  // One small theme: all its questions, points still 100.
  const bio = commonPaper(openQuestionsFor('Biology', ['Organizasyon'], '9'), ['Organizasyon']);
  assert.equal(bio.length, 6);
  assert.equal(bio.reduce((s, q) => s + pointsOf(q), 0), 100);
});

test('test provası: Quiz Center questions of the theme; English uses the theme’s own questions (Stage 35A); grade 8 is unchanged', () => {
  const t = prepTestQuestions('Chemistry', ['Çeşitlilik'], '9');
  assert.ok(t.length >= 5 && t.every((q) => q.grade === '9' && q.topic === 'Çeşitlilik'));
  const e = prepTestQuestions('English', ['School Life'], '9');
  assert.equal(e.length, 10);
  assert.ok(e.every((q) => q.grade === '9' && q.topic === 'A2 · Grade 9 · School Life'));
  assert.equal(OPEN_QUESTIONS_8.length, 156);
  assert.equal(openQuestionsFor('Mathematics', ['Çarpanlar ve Katlar']).length, 3);
});

test('never "MEB onaylı" or "ÖSYM"; the card shows grade 9 only for subjects with questions; nothing is written to storage', () => {
  for (const f of readdirSync(PAGES).filter((name) => /^exam-prep-(grade9-|maarif)/.test(name))) {
    const text = readFileSync(join(PAGES, f), 'utf8');
    assert.ok(!/onaylı/i.test(text), f);
    assert.ok(!/localStorage/.test(text), f);
  }
  const ui = readFileSync(join(PAGES, 'exam-prep.tsx'), 'utf8');
  assert.ok(!/localStorage|sessionStorage|indexedDB/.test(ui));
  for (const subject of ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'History', 'Geography', 'Literature', 'Religion', 'English'] as QuizSubject[]) {
    assert.ok(maarifThemes('9', subject).length > 0, subject);
  }
  assert.deepEqual(maarifThemes('12', 'Mathematics'), [], 'no Maarif written exam prep for grade 12');
});
