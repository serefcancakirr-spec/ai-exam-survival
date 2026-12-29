// Stage 41C: grade 10 "Test provası" (Yazılıya hazırlık) has its own questions, 10 per Maarif theme in all ten subjects
// (teacher chose 1A = Felsefe and English included, 2A = each question shows its learning outcome; 3 samples approved).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTION_BANK, type QuizSubject } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import { PREP_TEST_10, prepTestPool10, grade10EnglishTopic } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-test10';
import { PREP_TEST_9 } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-test9';
import { PREP_TEST_8 } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-test8';
import { prepTestQuestions } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-grade8';
import { maarifThemes, themeOfOutcome } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-maarif';
import { mebOutcome } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-meb';
import { englishFocus } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-english';
import { TOPICS_TR } from '../../artifacts/ai-exam-survival/src/i18n/quiz-questions-tr';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

type Outcome = { code: string; grade?: string };
const DATA = join(__dirname, '../data');
const read = (f: string) => JSON.parse(readFileSync(join(DATA, f), 'utf8')).subjects;

const SUBJECTS: [QuizSubject, number][] = [
  ['Mathematics', 70], ['Physics', 40], ['Chemistry', 30], ['Biology', 20], ['History', 30],
  ['Geography', 70], ['Literature', 40], ['Philosophy', 90], ['Religion', 50], ['English', 80],
];
const g10 = QUIZ_QUESTION_BANK.filter((q) => q.grade === '10');

test('520 questions: every grade 10 theme (52) has exactly 10, with 3 easy, 4 medium and 3 hard', () => {
  assert.equal(PREP_TEST_10.length, 520);
  let themes = 0;
  for (const [subject, total] of SUBJECTS) {
    assert.equal(PREP_TEST_10.filter((q) => q.subject === subject).length, total, subject);
    for (const theme of maarifThemes('10', subject)) {
      themes += 1;
      const items = prepTestPool10(subject, theme);
      assert.equal(items.length, 10, `${subject}: ${theme}`);
      const count = (d: string) => items.filter((q) => q.difficulty === d).length;
      assert.deepEqual([count('easy'), count('medium'), count('hard')], [3, 4, 3], `${subject}: ${theme}`);
    }
  }
  assert.equal(themes, 52);
  const topics = (subject: QuizSubject) => maarifThemes('10', subject).map((t) => (subject === 'English' ? grade10EnglishTopic(t) : t));
  assert.ok(PREP_TEST_10.every((q) => topics(q.subject).includes(q.topic)), 'every topic is a theme');
  for (const theme of maarifThemes('10', 'English')) assert.ok(TOPICS_TR[grade10EnglishTopic(theme)], `Turkish name: ${theme}`);
});

test('ids are new and unique; none of them is a Quiz Center question; Quiz Center is unchanged', () => {
  const ids = PREP_TEST_10.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.every((id) => /^10-(mathematics|physics|chemistry|biology|history|geography|literature|philosophy|religion|english)-prep-\d+$/.test(id)), 'id shape');
  const bankIds = new Set(QUIZ_QUESTION_BANK.map((q) => q.id));
  assert.ok(ids.every((id) => !bankIds.has(id)), 'not in the Quiz Center bank');
  const older = new Set([...PREP_TEST_8, ...PREP_TEST_9].map((q) => q.id));
  assert.ok(ids.every((id) => !older.has(id)));
  assert.ok(QUIZ_QUESTION_BANK.every((q) => !q.id.includes('-prep-')), 'Quiz Center has no prep question');
});

test('format: 4 different options, correct answer kept, no letter in explanations, no "hepsi/hiçbiri", never "onaylı", answers spread over A–D', () => {
  const letters: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
  for (const q of PREP_TEST_10) {
    assert.equal(q.grade, '10');
    assert.equal(q.options.length, 4, q.id);
    assert.equal(new Set(q.options.map((o) => o.text)).size, 4, q.id);
    assert.ok(q.options.some((o) => o.id === q.correctOptionId), q.id);
    assert.ok(!/(^|\s)[A-D]\)|\b[A-D] seçene|seçenek [A-D]\b|\b[A-D] şıkk|\b[A-D] aynı/.test(q.explanation), `letter: ${q.id}`);
    assert.ok(q.options.every((o) => !/^(hepsi|hiçbiri|tümü)\.?$|yukarıdakiler|all of the above|none of the above/i.test(o.text.trim())), q.id);
    for (const text of [q.prompt, q.explanation, ...q.options.map((o) => o.text)]) assert.ok(!/onaylı/i.test(text), q.id);
    assert.ok(q.explanation.length > 30, q.id);
    letters[q.correctOptionId] += 1;
  }
  for (const [letter, n] of Object.entries(letters)) assert.ok(n >= 520 / 4 - 10, `answer ${letter} only ${n} times`);
  for (const [subject] of SUBJECTS) {
    for (const theme of maarifThemes('10', subject)) {
      assert.ok(new Set(prepTestPool10(subject, theme).map((q) => q.correctOptionId)).size >= 3, `${subject}: ${theme} answer letters`);
    }
  }
});

test('2A: every non-English question shows a real grade 10 outcome of its own theme; English shows "B1 · <theme>"', () => {
  const official = new Set<string>([
    ...(Object.values(read('meb10-outcomes.json')) as Outcome[][]).flat().map((o) => o.code),
    ...(read('meb-fel-dkab-outcomes.json').DKAB as Outcome[]).filter((o) => o.grade === '10').map((o) => o.code),
    ...(read('meb-fel-dkab-outcomes.json').FEL as Outcome[]).filter((o) => o.grade === '10').map((o) => o.code),
  ]);
  const skills = /^TDE[24]\.\d$/;
  for (const q of PREP_TEST_10) {
    if (q.subject === 'English') {
      const theme = q.topic.replace('B1 · Grade 10 · ', '');
      assert.deepEqual(englishFocus(q), { level: 'B1', focus: theme }, q.id);
      continue;
    }
    const code = mebOutcome(q);
    assert.ok(code, `no outcome: ${q.id}`);
    if (q.subject === 'Literature') { assert.ok(skills.test(code!), `${q.id} ${code}`); continue; }
    assert.ok(official.has(code!), `not an official outcome: ${q.id} ${code}`);
    assert.equal(themeOfOutcome(code!), q.topic, `${q.id} ${code} theme`);
  }
});

test('English: questions in English, explanations in Turkish', () => {
  for (const q of PREP_TEST_10.filter((x) => x.subject === 'English')) {
    const text = (q.prompt + ' ' + q.options.map((o) => o.text).join(' ')).replace(/[\p{Lu}][\p{L}’']*/gu, '');
    assert.ok(!/[çğışöü]/.test(text), `English text: ${q.id}`);
    assert.ok(/[çğışöü]/i.test(q.explanation), `Turkish explanation: ${q.id}`);
  }
});

test('the approved samples are in the bank with their correct answers', () => {
  const find = (start: string) => PREP_TEST_10.find((q) => q.prompt.startsWith(start));
  const correct = (q: (typeof PREP_TEST_10)[number] | undefined) => q?.options.find((o) => o.id === q.correctOptionId)?.text;
  const physics = find('Bir oyuncak devresinde 2 Ω ve 4 Ω’luk iki direnç seri bağlanmış');
  assert.equal(physics?.topic, 'Elektrik');
  assert.equal(physics?.difficulty, 'medium');
  assert.equal(mebOutcome(physics!), 'FİZ.10.3.4');
  assert.equal(correct(physics), '2');
  const philosophy = find('Bir öğrenci arkadaşına soruyor: “Kimse görmese bile yalan söylemek yanlış mıdır?”');
  assert.equal(philosophy?.topic, 'Ahlak Felsefesi');
  assert.equal(philosophy?.difficulty, 'easy');
  assert.equal(correct(philosophy), 'Ahlak felsefesi');
  const english = find('Ece: Do you live with your grandparents?');
  assert.equal(english?.topic, grade10EnglishTopic('Family Life & Home'));
  assert.equal(english?.difficulty, 'easy');
  assert.equal(correct(english), 'nuclear');
});

const words = (text: string) => new Set(text.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter((w) => w.length > 3));
const similarity = (a: Set<string>, b: Set<string>) => {
  let shared = 0;
  for (const w of a) if (b.has(w)) shared += 1;
  return shared / Math.min(a.size, b.size);
};
const stem = (prompt: string) => prompt.replace(/\n\nWhich option best completes the (sentence|dialogue)\?/, '');
const full = (s: { prompt: string; options: readonly { text: string }[] }) => `${stem(s.prompt)} ${s.options.map((o) => o.text).join(' ')}`;

test('no repeated or look-alike question: different from every grade 10 Quiz Center question and each other', () => {
  const prompts = PREP_TEST_10.map((q) => q.prompt);
  assert.equal(new Set(prompts).size, prompts.length, 'duplicate prompt');
  const otherPrompts = new Set([...g10, ...PREP_TEST_9].map((q) => q.prompt));
  for (const q of PREP_TEST_10) assert.ok(!otherPrompts.has(q.prompt), `same prompt as another question: ${q.id}`);
  const others = g10.map(full).map(words).filter((w) => w.size >= 8);
  const fresh = PREP_TEST_10.map((q) => words(full(q)));
  fresh.forEach((a, i) => {
    if (a.size < 8) return;
    for (const b of others) assert.ok(similarity(a, b) < 0.7, `look-alike with a Quiz Center question: ${PREP_TEST_10[i].id}`);
    fresh.forEach((b, j) => {
      if (j !== i && b.size >= 8) assert.ok(similarity(a, b) < 0.7, `look-alike: ${PREP_TEST_10[i].id} ${PREP_TEST_10[j].id}`);
    });
  });
});

test('Test provası grade 10 uses only the new questions: one theme → its 10 (mixed), several → 20 in turn; grade 11 has its own since 41D', () => {
  const one = prepTestQuestions('Physics', ['Elektrik'], '10');
  assert.equal(one.length, 10);
  assert.ok(one.every((q) => q.id.startsWith('10-physics-prep-') && q.topic === 'Elektrik'));
  assert.deepEqual(one.slice(0, 3).map((q) => q.difficulty), ['easy', 'medium', 'hard']);
  for (const [subject] of SUBJECTS) {
    const themes = maarifThemes('10', subject);
    const all = prepTestQuestions(subject, themes, '10');
    assert.equal(all.length, themes.length > 1 ? 20 : 10, subject);
    assert.ok(all.every((q) => q.id.includes('-prep-') && q.grade === '10'), subject);
    assert.equal(new Set(all.map((q) => q.difficulty)).size, 3, `${subject}: mixed difficulty`);
  }
  const english = prepTestQuestions('English', ['Family Life & Home'], '10');
  assert.equal(english.length, 10);
  assert.ok(english.every((q) => q.id.startsWith('10-english-prep-') && q.topic === grade10EnglishTopic('Family Life & Home')));
  const two = prepTestQuestions('Philosophy', ['Ahlak Felsefesi', 'Bilim Felsefesi'], '10');
  assert.deepEqual(two.slice(0, 2).map((q) => q.topic), ['Ahlak Felsefesi', 'Bilim Felsefesi']);
  const eleven = prepTestQuestions('Chemistry', ['Etkileşim'], '11');
  assert.ok(eleven.length === 10 && eleven.every((q) => q.id.startsWith('11-chemistry-prep-')), 'grade 11 has its own since 41D');
});
