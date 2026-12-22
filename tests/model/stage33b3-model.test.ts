// Stage 33B-3: grade 11 open-ended "yazılı" questions for the Maarif programs (teacher chose 1A = all 33 Fizik outcomes;
// samples approved: TAR.11.1.3 (Lizbon / İstanbul), MAT.11.3.6, FEL.11.6.2, TDE2.3 "Bir Diyeceğim Var!"). Same rules as grades 9
// and 10: one question per learning outcome, TDE 5 per theme, keys of 10 or 15 points. No English (not in the ODSGM ortak yazılı).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { commonPaper, maarifThemes, OPEN_QUESTIONS_MAARIF, themeOfOutcome } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-maarif';
import { openQuestionsFor, pointsOf, prepTestQuestions } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-grade8';
import { getQuizTopics, type QuizSubject } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';

const PAGES = join(__dirname, '../../artifacts/ai-exam-survival/src/pages');
const DATA = join(__dirname, '../data');
type Outcome = { code: string; tema: string; cikti: string };
const MEB11 = JSON.parse(readFileSync(join(DATA, 'meb11-outcomes.json'), 'utf8')).subjects as Record<string, Outcome[]>;
const FEL_DKAB = JSON.parse(readFileSync(join(DATA, 'meb-fel-dkab-outcomes.json'), 'utf8')).subjects as Record<string, Outcome[]>;
const G11 = OPEN_QUESTIONS_MAARIF.filter((q) => q.grade === '11');
const OUTCOME_SUBJECTS: [QuizSubject, Outcome[]][] = [
  ['Mathematics', MEB11['MAT']],
  ['Physics', MEB11['FİZ']],
  ['Chemistry', MEB11['KİM']],
  ['Biology', MEB11['BİY']],
  ['History', MEB11['TAR']],
  ['Geography', MEB11['COĞ']],
  ['Philosophy', FEL_DKAB['FEL'].filter((o) => o.code.startsWith('FEL.11.'))],
  ['Religion', FEL_DKAB['DKAB'].filter((o) => o.code.startsWith('DKAB.11.'))],
];
const trFold = (s: string) => s.toLocaleLowerCase('tr-TR');

test('grade 11: exactly one question per learning outcome (MAT 15, FİZ 33, KİM 25, BİY 22, TAR 11, COĞ 19, FEL 12, DKAB 16), in program order', () => {
  const counts: Record<string, number> = {};
  for (const [subject, outcomes] of OUTCOME_SUBJECTS) {
    const codes = G11.filter((q) => q.subject === subject).map((q) => q.outcome);
    assert.deepEqual(codes, outcomes.map((o) => o.code), subject);
    counts[subject] = codes.length;
  }
  assert.deepEqual(counts, { Mathematics: 15, Physics: 33, Chemistry: 25, Biology: 22, History: 11, Geography: 19, Philosophy: 12, Religion: 16 });
});

test('themes come from the outcome code and are the grade 11 Quiz Center themes (same names and order)', () => {
  for (const [subject, outcomes] of OUTCOME_SUBJECTS) {
    for (const q of G11.filter((x) => x.subject === subject)) {
      const official = outcomes.find((o) => o.code === q.outcome)!;
      assert.equal(trFold(q.topic), trFold(themeOfOutcome(q.outcome!)!), q.id);
      assert.equal(trFold(q.topic), trFold(official.tema), `${q.id} theme = program theme`);
    }
    assert.deepEqual(maarifThemes('11', subject), getQuizTopics('11', subject), `${subject} themes = Quiz Center topics`);
  }
});

test('Türk Dili ve Edebiyatı: 5 questions per grade 11 theme, each skill code is one the program lists for that theme', () => {
  const lit = G11.filter((q) => q.subject === 'Literature');
  assert.equal(lit.length, 20);
  assert.deepEqual(maarifThemes('11', 'Literature'), getQuizTopics('11', 'Literature'));
  for (const theme of maarifThemes('11', 'Literature')) {
    const qs = lit.filter((q) => q.topic === theme);
    assert.equal(qs.length, 5, theme);
    for (const q of qs) {
      assert.ok(MEB11['TDE'].some((o) => o.code === q.outcome && trFold(o.tema) === trFold(theme)), `${q.id}: ${q.outcome} in ${theme}`);
    }
  }
});

test('no English for grade 11 (English 11 is not in the ODSGM ortak yazılı)', () => {
  assert.equal(G11.filter((q) => q.subject === 'English').length, 0);
  assert.deepEqual(maarifThemes('11', 'English'), []);
  assert.ok(G11.every((q) => q.outcome), 'every grade 11 question has an outcome code');
});

test('173 questions; ids yazili11-<subject>-<n> unique; context, prompt, answer and a key of 10 or 15 points', () => {
  assert.equal(G11.length, 173);
  assert.equal(new Set(G11.map((q) => q.id)).size, G11.length);
  const all = OPEN_QUESTIONS_MAARIF.map((q) => q.id);
  assert.equal(new Set(all).size, all.length, 'no id clash with grades 9 and 10');
  for (const q of G11) {
    assert.match(q.id, /^yazili11-[a-z]+-\d+$/);
    assert.ok(q.context.trim() && q.prompt.trim() && q.answer.trim(), q.id);
    assert.ok([10, 15].includes(pointsOf(q)), `${q.id}: ${pointsOf(q)} points`);
    assert.ok(q.rubric.length >= 2 && q.rubric.every(([text, p]) => text.trim() && p >= 1), q.id);
    assert.equal(new Set(q.rubric.map(([text]) => text)).size, q.rubric.length, `${q.id}: rubric items differ`);
    assert.ok(!/önceki soru/i.test(q.context + q.prompt), `${q.id} stands on its own (papers mix questions)`);
  }
  // No prompt is repeated inside a subject.
  for (const subject of new Set(G11.map((q) => q.subject))) {
    const prompts = G11.filter((q) => q.subject === subject).map((q) => q.context + q.prompt);
    assert.equal(new Set(prompts).size, prompts.length, subject);
  }
});

test('the approved samples are in the bank', () => {
  const find = (subject: QuizSubject, outcome: string) => G11.filter((q) => q.subject === subject && q.outcome === outcome);
  const tar = find('History', 'TAR.11.1.3')[0];
  assert.match(tar.context, /Lizbon/);
  assert.match(tar.context, /1766 İstanbul/);
  assert.equal(pointsOf(tar), 15);
  const mat = find('Mathematics', 'MAT.11.3.6')[0];
  assert.match(mat.answer, /500 · 2ᵗ/);
  assert.match(mat.answer, /t = 6 saat/);
  assert.equal(pointsOf(mat), 15);
  const fel = find('Philosophy', 'FEL.11.6.2')[0];
  assert.match(fel.prompt, /Yasal olan her zaman adil midir/);
  assert.equal(pointsOf(fel), 15);
  const tde = G11.find((q) => q.subject === 'Literature' && q.topic === 'Bir Diyeceğim Var!')!;
  assert.equal(tde.outcome, 'TDE2.3');
  assert.match(tde.context, /Şehrimizin parklarında/);
  assert.match(tde.prompt, /köşe yazısı/);
  assert.equal(pointsOf(tde), 10);
});

test('ortak yazılı provası and test provası work for grade 11', () => {
  for (const subject of ['Mathematics', 'Physics', 'Literature', 'Philosophy', 'Religion'] as QuizSubject[]) {
    const themes = maarifThemes('11', subject);
    const paper = commonPaper(openQuestionsFor(subject, themes, '11'), themes);
    assert.equal(paper.length, 7, subject);
    assert.equal(paper.reduce((s, q) => s + pointsOf(q), 0), 100, subject);
    assert.ok(paper.every((q) => q.grade === '11'));
  }
  const t = prepTestQuestions('Physics', ['Optik'], '11');
  assert.ok(t.length >= 5 && t.every((q) => q.grade === '11' && q.topic === 'Optik'));
  const f = prepTestQuestions('Philosophy', ['Hukuk ve Felsefe'], '11');
  assert.ok(f.length >= 1 && f.every((q) => q.grade === '11' && q.topic === 'Hukuk ve Felsefe'));
});

test('never "MEB onaylı"; nothing written to storage', () => {
  for (const f of readdirSync(PAGES).filter((name) => /^exam-prep-grade11-/.test(name))) {
    const text = readFileSync(join(PAGES, f), 'utf8');
    assert.ok(!/onaylı/i.test(text), f);
    assert.ok(!/localStorage/.test(text), f);
  }
});
