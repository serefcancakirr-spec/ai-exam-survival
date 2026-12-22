// Stage 33B-2: grade 10 open-ended "yazılı" questions for the Maarif programs (teacher chose 1A = Felsefe included;
// samples approved: FİZ.10.1.3, TDE2.2 "Sözün Ezgisi", FEL.10.1.1, DKAB.10.3.3, English theme 1). Same rules as grade 9:
// one question per learning outcome, TDE 5 per theme, English 2 per theme, keys of 10 or 15 points.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { commonPaper, maarifThemes, OPEN_QUESTIONS_MAARIF, themeOfOutcome } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-maarif';
import { openQuestionsFor, pointsOf, prepTestQuestions } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-grade8';
import { getQuizTopics, type QuizSubject } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import { ENGLISH_GRADE_THEMES } from '../../artifacts/ai-exam-survival/src/pages/flashcards-grade-english';

const PAGES = join(__dirname, '../../artifacts/ai-exam-survival/src/pages');
const DATA = join(__dirname, '../data');
type Outcome = { code: string; tema: string; cikti: string };
const MEB10 = JSON.parse(readFileSync(join(DATA, 'meb10-outcomes.json'), 'utf8')).subjects as Record<string, Outcome[]>;
const FEL_DKAB = JSON.parse(readFileSync(join(DATA, 'meb-fel-dkab-outcomes.json'), 'utf8')).subjects as Record<string, Outcome[]>;
const G10 = OPEN_QUESTIONS_MAARIF.filter((q) => q.grade === '10');
const OUTCOME_SUBJECTS: [QuizSubject, Outcome[]][] = [
  ['Mathematics', MEB10['MAT']],
  ['Physics', MEB10['FİZ']],
  ['Chemistry', MEB10['KİM']],
  ['Biology', MEB10['BİY']],
  ['History', MEB10['TAR']],
  ['Geography', MEB10['COĞ']],
  ['Philosophy', FEL_DKAB['FEL'].filter((o) => o.code.startsWith('FEL.10.'))],
  ['Religion', FEL_DKAB['DKAB'].filter((o) => o.code.startsWith('DKAB.10.'))],
];
const trFold = (s: string) => s.toLocaleLowerCase('tr-TR');

test('grade 10: exactly one question per learning outcome (MAT 21, FİZ 22, KİM 21, BİY 19, TAR 14, COĞ 18, FEL 10, DKAB 17), in program order', () => {
  const counts: Record<string, number> = {};
  for (const [subject, outcomes] of OUTCOME_SUBJECTS) {
    const codes = G10.filter((q) => q.subject === subject).map((q) => q.outcome);
    assert.deepEqual(codes, outcomes.map((o) => o.code), subject);
    counts[subject] = codes.length;
  }
  assert.deepEqual(counts, { Mathematics: 21, Physics: 22, Chemistry: 21, Biology: 19, History: 14, Geography: 18, Philosophy: 10, Religion: 17 });
});

test('themes come from the outcome code and are the grade 10 Quiz Center themes (same names and order)', () => {
  for (const [subject, outcomes] of OUTCOME_SUBJECTS) {
    for (const q of G10.filter((x) => x.subject === subject)) {
      const official = outcomes.find((o) => o.code === q.outcome)!;
      assert.equal(trFold(q.topic), trFold(themeOfOutcome(q.outcome!)!), q.id);
      assert.equal(trFold(q.topic), trFold(official.tema), `${q.id} theme = program theme`);
    }
    assert.deepEqual(maarifThemes('10', subject), getQuizTopics('10', subject), `${subject} themes = Quiz Center topics`);
  }
});

test('Türk Dili ve Edebiyatı: 5 questions per grade 10 theme, each skill code is one the program lists for that theme', () => {
  const lit = G10.filter((q) => q.subject === 'Literature');
  assert.equal(lit.length, 20);
  assert.deepEqual(maarifThemes('10', 'Literature'), getQuizTopics('10', 'Literature'));
  for (const theme of maarifThemes('10', 'Literature')) {
    const qs = lit.filter((q) => q.topic === theme);
    assert.equal(qs.length, 5, theme);
    for (const q of qs) {
      assert.ok(MEB10['TDE'].some((o) => o.code === q.outcome && trFold(o.tema) === trFold(theme)), `${q.id}: ${q.outcome} in ${theme}`);
    }
  }
});

test('English: 2 questions for each of the 8 grade 10 themes of the MEB English program; no outcome code shown', () => {
  const eng = G10.filter((q) => q.subject === 'English');
  assert.equal(eng.length, 16);
  assert.deepEqual(maarifThemes('10', 'English'), ENGLISH_GRADE_THEMES['10'].map((t) => t.en));
  for (const theme of ENGLISH_GRADE_THEMES['10']) assert.equal(eng.filter((q) => q.topic === theme.en).length, 2, theme.en);
  for (const q of eng) assert.equal(q.outcome, undefined);
});

test('178 questions; ids yazili10-<subject>-<n> unique; context, prompt, answer and a key of 10 or 15 points', () => {
  assert.equal(G10.length, 178);
  assert.equal(new Set(G10.map((q) => q.id)).size, G10.length);
  const all = OPEN_QUESTIONS_MAARIF.map((q) => q.id);
  assert.equal(new Set(all).size, all.length, 'no id clash with grade 9');
  for (const q of G10) {
    assert.match(q.id, /^yazili10-[a-z]+-\d+$/);
    assert.ok(q.context.trim() && q.prompt.trim() && q.answer.trim(), q.id);
    assert.ok([10, 15].includes(pointsOf(q)), `${q.id}: ${pointsOf(q)} points`);
    assert.ok(q.rubric.length >= 2 && q.rubric.every(([text, p]) => text.trim() && p >= 1), q.id);
    assert.equal(new Set(q.rubric.map(([text]) => text)).size, q.rubric.length, `${q.id}: rubric items differ`);
    assert.ok(!/önceki soru/i.test(q.context + q.prompt), `${q.id} stands on its own (papers mix questions)`);
  }
  // No prompt is repeated inside a subject.
  for (const subject of new Set(G10.map((q) => q.subject))) {
    const prompts = G10.filter((q) => q.subject === subject).map((q) => q.context + q.prompt);
    assert.equal(new Set(prompts).size, prompts.length, subject);
  }
});

test('the approved samples are in the bank', () => {
  const find = (subject: QuizSubject, outcome: string) => G10.filter((q) => q.subject === subject && q.outcome === outcome);
  const fiz = find('Physics', 'FİZ.10.1.3')[0];
  assert.match(fiz.answer, /3 m\/s²/);
  assert.match(fiz.answer, /96 m/);
  assert.equal(pointsOf(fiz), 15);
  const tde = G10.find((q) => q.subject === 'Literature' && q.topic === 'Sözün Ezgisi' && /kulak asmadı/.test(q.context))!;
  assert.equal(tde.outcome, 'TDE2.2');
  assert.match(tde.context, /içini ısıttı/);
  assert.equal(pointsOf(tde), 10);
  assert.match(find('Philosophy', 'FEL.10.1.1')[0].answer, /bilgelik sevgisi/);
  assert.match(find('Religion', 'DKAB.10.3.3')[0].answer, /silm/);
  assert.match(G10.find((q) => q.subject === 'English')!.context, /boarding school/);
});

test('ortak yazılı provası and test provası work for grade 10', () => {
  for (const subject of ['Mathematics', 'Physics', 'Literature', 'Philosophy', 'English'] as QuizSubject[]) {
    const themes = maarifThemes('10', subject);
    const paper = commonPaper(openQuestionsFor(subject, themes, '10'), themes);
    assert.equal(paper.length, 7, subject);
    assert.equal(paper.reduce((s, q) => s + pointsOf(q), 0), 100, subject);
    assert.ok(paper.every((q) => q.grade === '10'));
  }
  const t = prepTestQuestions('Physics', ['Elektrik'], '10');
  assert.ok(t.length >= 5 && t.every((q) => q.grade === '10' && q.topic === 'Elektrik'));
  const f = prepTestQuestions('Philosophy', ['Bilgi Felsefesi'], '10');
  assert.ok(f.length >= 1 && f.every((q) => q.grade === '10' && q.topic === 'Bilgi Felsefesi'));
  const e = prepTestQuestions('English', ['School Life & Education'], '10');
  assert.equal(e.length, 10);
  assert.ok(e.every((q) => q.grade === '10' && /^B1 · (Grammar|Vocabulary)$/.test(q.topic)));
});

test('never "MEB onaylı"; nothing written to storage; grade 11 still has no open questions', () => {
  for (const f of readdirSync(PAGES).filter((name) => /^exam-prep-grade10-/.test(name))) {
    const text = readFileSync(join(PAGES, f), 'utf8');
    assert.ok(!/onaylı/i.test(text), f);
    assert.ok(!/localStorage/.test(text), f);
  }
  assert.equal(OPEN_QUESTIONS_MAARIF.filter((q) => q.grade === '11').length, 0);
});
