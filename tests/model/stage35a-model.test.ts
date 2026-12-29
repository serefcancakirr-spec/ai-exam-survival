// Stage 35A: grade 9 English per theme in Quiz Center (teacher chose 1A = under level A2, 2A = 10 per theme,
// 3A = the written exam prep "Test provası" uses the theme's questions; 3 samples approved).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { MEB9_ENGLISH_THEMES, MEB9_ENGLISH_UNITS, grade9EnglishTopic } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-meb9-english-units';
import { QUIZ_QUESTION_BANK, getQuizLevels, getQuizQuestionPool, getQuizTopics } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import { ENGLISH_GRADE_THEMES } from '../../artifacts/ai-exam-survival/src/pages/flashcards-grade-english';
import { prepTestQuestions } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-grade8';
import { englishFocus } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-english';
import { TOPICS_TR } from '../../artifacts/ai-exam-survival/src/i18n/quiz-questions-tr';

const PAGES = join(__dirname, '../../artifacts/ai-exam-survival/src/pages');
const G9 = QUIZ_QUESTION_BANK.filter((q) => q.grade === '9' && q.subject === 'English' && q.id.startsWith('9-english-meb-'));

test('the 8 themes are the grade 9 themes of the MEB English program (same names and order as the grade 9 decks)', () => {
  assert.deepEqual([...MEB9_ENGLISH_THEMES], ENGLISH_GRADE_THEMES['9'].map((t) => t.en));
  const program = JSON.parse(readFileSync(join(__dirname, '../data/meb-english-target-vocabulary.json'), 'utf8')).themes
    .filter((t: { grade: string }) => String(t.grade) === '9');
  assert.equal(program.length, 8);
});

test('80 questions, 10 per theme with easy, medium and hard ones; ids 9-english-meb-1…80; topics "A2 · Grade 9 · <theme>"', () => {
  assert.equal(MEB9_ENGLISH_UNITS.length, 80);
  assert.equal(G9.length, 80);
  assert.deepEqual(G9.map((q) => q.id), MEB9_ENGLISH_UNITS.map((_, i) => `9-english-meb-${i + 1}`));
  for (const theme of MEB9_ENGLISH_THEMES) {
    const qs = MEB9_ENGLISH_UNITS.filter((q) => q.topic === grade9EnglishTopic(theme));
    assert.equal(qs.length, 10, theme);
    for (const d of ['easy', 'medium', 'hard']) assert.ok(qs.some((q) => q.difficulty === d), `${theme} ${d}`);
  }
  assert.ok(QUIZ_QUESTION_BANK.filter((q) => q.grade !== '9').every((q) => !q.topic.startsWith('A2 · Grade 9')), 'grade 9 only');
});

test('every question: 4 different options, the correct one spread over A–D, Turkish explanation that never names a letter', () => {
  const letters = new Map<string, number>();
  for (const q of G9) {
    const seed = MEB9_ENGLISH_UNITS[Number(q.id.split('-').pop()) - 1];
    assert.equal(q.options.find((o) => o.id === q.correctOptionId)!.text, seed.options[0], q.id);
    assert.equal(new Set(q.options.map((o) => o.text)).size, 4, q.id);
    letters.set(q.correctOptionId, (letters.get(q.correctOptionId) ?? 0) + 1);
    assert.ok(!/\b(şık|seçenek|cevap) [A-D]\b|\b[A-D] (şıkkı|seçeneği)\b|“[A-D]”/.test(q.explanation), `${q.id}: names a letter`);
    assert.match(q.explanation, /[çğıöşüÇĞİÖŞÜ]/, `${q.id}: Turkish explanation`);
  }
  for (const id of ['A', 'B', 'C', 'D']) assert.ok((letters.get(id) ?? 0) >= 15, `${id}: ${letters.get(id)}`);
  const all = QUIZ_QUESTION_BANK.filter((q) => q.grade === '9' && q.subject === 'English').map((q) => q.prompt);
  assert.equal(new Set(all).size, all.length, 'no prompt repeats a grade 9 English question');
});

test('Quiz Center: the themes show under level A2 (first), with Turkish names; other levels unchanged', () => {
  const a2 = getQuizTopics('9', 'English', 'A2');
  assert.deepEqual(a2.slice(0, 8), MEB9_ENGLISH_THEMES.map(grade9EnglishTopic));
  assert.ok(a2.includes('A2 · Grammar') && a2.includes('A2 · Vocabulary'));
  assert.ok(!getQuizTopics('9', 'English', 'B1').some((t) => t.includes('Grade 9')));
  assert.ok(!getQuizTopics('10', 'English', 'A2').some((t) => t.includes('Grade 9')));
  assert.deepEqual(getQuizLevels('9'), ['A1', 'A2', 'B1', 'B2', 'C1', 'general']);
  assert.equal(TOPICS_TR[grade9EnglishTopic('School Life')], 'A2 · 9. sınıf · Okul Hayatı');
  for (const theme of MEB9_ENGLISH_THEMES) assert.ok(TOPICS_TR[grade9EnglishTopic(theme)]?.startsWith('A2 · 9. sınıf · '), theme);
  assert.equal(getQuizQuestionPool('9', 'English', grade9EnglishTopic('Family Life'), 'medium', 'A2').length, 10);
});

test('the approved samples are in the bank', () => {
  const find = (re: RegExp) => MEB9_ENGLISH_UNITS.find((q) => re.test(q.prompt))!;
  const s1 = find(/^Ayumi ___ from Japan/);
  assert.equal(s1.topic, grade9EnglishTopic('School Life'));
  assert.equal(s1.options[0], 'is / can');
  const s2 = find(/^Emre wants to join the basketball team/);
  assert.equal(s2.options[0], 'tall enough');
  assert.equal(s2.difficulty, 'medium');
  const s3 = find(/^Fifty years ago, there ___ thousands of sea turtles/);
  assert.equal(s3.topic, grade9EnglishTopic('Life in the World & Nature'));
  assert.equal(s3.options[0], 'were / shouldn’t');
  assert.equal(s3.difficulty, 'hard');
  assert.deepEqual(englishFocus({ subject: 'English', prompt: s1.prompt }), { level: 'A2', focus: 'School Life' });
});

test('written exam prep (3A): grade 9 English test provası uses the theme (own prep questions since Stage 41B); grade 10 per theme too since 41C', () => {
  const one = prepTestQuestions('English', ['Family Life'], '9');
  assert.equal(one.length, 10);
  assert.ok(one.every((q) => q.topic === grade9EnglishTopic('Family Life') && q.id.startsWith('9-english-prep-')));
  const two = prepTestQuestions('English', ['School Life', 'Classroom Life'], '9');
  assert.equal(two.length, 20);
  assert.deepEqual(new Set(two.map((q) => q.topic)), new Set(['School Life', 'Classroom Life'].map(grade9EnglishTopic)));
  const ten = prepTestQuestions('English', ['School Life & Education'], '10');
  assert.ok(ten.length === 10 && ten.every((q) => q.topic === 'B1 · Grade 10 · School Life & Education'));
});

test('never "MEB onaylı"; the file writes nothing', () => {
  const text = readFileSync(join(PAGES, 'quiz-bank-meb9-english-units.ts'), 'utf8');
  for (const q of MEB9_ENGLISH_UNITS) assert.ok(!/onaylı/i.test(q.prompt + q.explanation + q.options.join(' ')));
  assert.ok(!/localStorage/.test(text));
});
