// Stage 41B: grade 9 "Test provası" (Yazılıya hazırlık) has its own questions, 10 per Maarif theme in all nine subjects
// (teacher chose 1A = English included, 2A = each question shows its learning outcome; 3 samples approved).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTION_BANK, type QuizSubject } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import { PREP_TEST_9, prepTestPool9 } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-test9';
import { PREP_TEST_8 } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-test8';
import { prepTestQuestions } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-grade8';
import { maarifThemes, themeOfOutcome } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-maarif';
import { mebOutcome } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-meb';
import { englishFocus } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-english';
import { grade9EnglishTopic } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-meb9-english-units';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

type Outcome = { code: string; grade?: string };
const DATA = join(__dirname, '../data');
const read = (f: string) => JSON.parse(readFileSync(join(DATA, f), 'utf8')).subjects;

const SUBJECTS: [QuizSubject, number][] = [
  ['Mathematics', 70], ['Physics', 40], ['Chemistry', 30], ['Biology', 20], ['History', 30],
  ['Geography', 70], ['Literature', 40], ['Religion', 50], ['English', 80],
];
const g9 = QUIZ_QUESTION_BANK.filter((q) => q.grade === '9');

test('430 questions: every grade 9 theme (43) has exactly 10, with 3 easy, 4 medium and 3 hard', () => {
  assert.equal(PREP_TEST_9.length, 430);
  let themes = 0;
  for (const [subject, total] of SUBJECTS) {
    assert.equal(PREP_TEST_9.filter((q) => q.subject === subject).length, total, subject);
    for (const theme of maarifThemes('9', subject)) {
      themes += 1;
      const items = prepTestPool9(subject, theme);
      assert.equal(items.length, 10, `${subject}: ${theme}`);
      const count = (d: string) => items.filter((q) => q.difficulty === d).length;
      assert.deepEqual([count('easy'), count('medium'), count('hard')], [3, 4, 3], `${subject}: ${theme}`);
    }
  }
  assert.equal(themes, 43);
  const topics = (subject: QuizSubject) => maarifThemes('9', subject).map((t) => (subject === 'English' ? grade9EnglishTopic(t) : t));
  assert.ok(PREP_TEST_9.every((q) => topics(q.subject).includes(q.topic)), 'every topic is a theme');
});

test('ids are new and unique; none of them is a Quiz Center question; Quiz Center is unchanged', () => {
  const ids = PREP_TEST_9.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.every((id) => /^9-(mathematics|physics|chemistry|biology|history|geography|literature|religion|english)-prep-\d+$/.test(id)), 'id shape');
  const bankIds = new Set(QUIZ_QUESTION_BANK.map((q) => q.id));
  assert.ok(ids.every((id) => !bankIds.has(id)), 'not in the Quiz Center bank');
  assert.ok(!ids.some((id) => PREP_TEST_8.some((q) => q.id === id)));
  assert.ok(QUIZ_QUESTION_BANK.every((q) => !q.id.includes('-prep-')), 'Quiz Center has no prep question');
});

test('format: 4 different options, correct answer kept, no letter in explanations, no "hepsi/hiçbiri", never "onaylı", answers spread over A–D', () => {
  const letters: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
  for (const q of PREP_TEST_9) {
    assert.equal(q.grade, '9');
    assert.equal(q.options.length, 4, q.id);
    assert.equal(new Set(q.options.map((o) => o.text)).size, 4, q.id);
    assert.ok(q.options.some((o) => o.id === q.correctOptionId), q.id);
    assert.ok(!/(^|\s)[A-D]\)|\b[A-D] seçene|seçenek [A-D]\b|\b[A-D] şıkk|\b[A-D] aynı/.test(q.explanation), `letter: ${q.id}`);
    assert.ok(q.options.every((o) => !/^(hepsi|hiçbiri|tümü)\.?$|yukarıdakiler|all of the above|none of the above/i.test(o.text.trim())), q.id);
    for (const text of [q.prompt, q.explanation, ...q.options.map((o) => o.text)]) assert.ok(!/onaylı/i.test(text), q.id);
    assert.ok(q.explanation.length > 30, q.id);
    letters[q.correctOptionId] += 1;
  }
  for (const [letter, n] of Object.entries(letters)) assert.ok(n >= 430 / 4 - 10, `answer ${letter} only ${n} times`);
  for (const [subject] of SUBJECTS) {
    for (const theme of maarifThemes('9', subject)) {
      assert.ok(new Set(prepTestPool9(subject, theme).map((q) => q.correctOptionId)).size >= 3, `${subject}: ${theme} answer letters`);
    }
  }
});

test('2A: every non-English question shows a real grade 9 outcome of its own theme; English shows "A2 · <theme>"', () => {
  const official = new Set<string>([
    ...(Object.values(read('meb9-outcomes.json')) as Outcome[][]).flat().map((o) => o.code),
    ...(read('meb-fel-dkab-outcomes.json').DKAB as Outcome[]).filter((o) => o.grade === '9').map((o) => o.code),
  ]);
  const skills = /^TDE[24]\.\d$/;
  for (const q of PREP_TEST_9) {
    if (q.subject === 'English') {
      const theme = q.topic.replace('A2 · Grade 9 · ', '');
      assert.deepEqual(englishFocus(q), { level: 'A2', focus: theme }, q.id);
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
  for (const q of PREP_TEST_9.filter((x) => x.subject === 'English')) {
    // names such as Ayşe or Gül are left out (capitalised words)
    const text = (q.prompt + ' ' + q.options.map((o) => o.text).join(' ')).replace(/[\p{Lu}][\p{L}’']*/gu, '');
    assert.ok(!/[çğışöü]/.test(text), `English text: ${q.id}`);
    assert.ok(/[çğışöü]/i.test(q.explanation), `Turkish explanation: ${q.id}`);
  }
});

test('the approved samples are in the bank with their correct answers', () => {
  const find = (start: string) => PREP_TEST_9.find((q) => q.prompt.startsWith(start));
  const correct = (q: (typeof PREP_TEST_9)[number] | undefined) => q?.options.find((o) => o.id === q.correctOptionId)?.text;
  const math = find('Bir laboratuvarda bir bakteri kolonisi her 20 dakikada bir ikiye katlanıyor.');
  assert.equal(math?.topic, 'Sayılar');
  assert.equal(math?.difficulty, 'medium');
  assert.equal(correct(math), '3 · 2¹⁰');
  const physics = find('Su dolu bir pet şişenin yan yüzüne');
  assert.equal(physics?.topic, 'Akışkanlar');
  assert.equal(physics?.difficulty, 'medium');
  assert.equal(correct(physics), 'M; çünkü en derindeki delikte sıvı basıncı en büyüktür.');
  const history = find('Bir müze rehberi şöyle diyor: “Bu kil tabletlerdeki çivi biçimli işaretler');
  assert.equal(history?.topic, 'Eski Çağ Medeniyetleri');
  assert.equal(history?.difficulty, 'easy');
  assert.equal(correct(history), 'Sümerler');
});

const words = (text: string) => new Set(text.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter((w) => w.length > 3));
const similarity = (a: Set<string>, b: Set<string>) => {
  let shared = 0;
  for (const w of a) if (b.has(w)) shared += 1;
  return shared / Math.min(a.size, b.size);
};
// The standard English instruction line ("Which option best completes the sentence?") is a stem, like the Türkçe ones.
const stem = (prompt: string) => prompt.replace(/\n\nWhich option best completes the (sentence|dialogue)\?/, '');
const full = (s: { prompt: string; options: readonly { text: string }[] }) => `${stem(s.prompt)} ${s.options.map((o) => o.text).join(' ')}`;

test('no repeated or look-alike question: different from every grade 9 Quiz Center question and each other', () => {
  const prompts = PREP_TEST_9.map((q) => q.prompt);
  assert.equal(new Set(prompts).size, prompts.length, 'duplicate prompt');
  const oldPrompts = new Set(g9.map((q) => q.prompt));
  for (const q of PREP_TEST_9) assert.ok(!oldPrompts.has(q.prompt), `same prompt as Quiz Center: ${q.id}`);
  const others = g9.map(full).map(words).filter((w) => w.size >= 8);
  const fresh = PREP_TEST_9.map((q) => words(full(q)));
  fresh.forEach((a, i) => {
    if (a.size < 8) return;
    for (const b of others) assert.ok(similarity(a, b) < 0.7, `look-alike with a Quiz Center question: ${PREP_TEST_9[i].id}`);
    fresh.forEach((b, j) => {
      if (j !== i && b.size >= 8) assert.ok(similarity(a, b) < 0.7, `look-alike: ${PREP_TEST_9[i].id} ${PREP_TEST_9[j].id}`);
    });
  });
});

test('Test provası grade 9 uses only the new questions: one theme → its 10 (mixed), several → 20 in turn; grade 10 unchanged', () => {
  const one = prepTestQuestions('Physics', ['Akışkanlar'], '9');
  assert.equal(one.length, 10);
  assert.ok(one.every((q) => q.id.startsWith('9-physics-prep-') && q.topic === 'Akışkanlar'));
  assert.deepEqual(one.slice(0, 3).map((q) => q.difficulty), ['easy', 'medium', 'hard']);
  for (const [subject] of SUBJECTS) {
    const themes = maarifThemes('9', subject);
    const all = prepTestQuestions(subject, themes, '9');
    assert.equal(all.length, themes.length > 1 ? 20 : 10, subject);
    assert.ok(all.every((q) => q.id.includes('-prep-') && q.grade === '9'), subject);
    assert.equal(new Set(all.map((q) => q.difficulty)).size, 3, `${subject}: mixed difficulty`);
  }
  const english = prepTestQuestions('English', ['Family Life'], '9');
  assert.equal(english.length, 10);
  assert.ok(english.every((q) => q.id.startsWith('9-english-prep-') && q.topic === grade9EnglishTopic('Family Life')));
  const two = prepTestQuestions('History', ['Eski Çağ Medeniyetleri', 'Orta Çağ Medeniyetleri'], '9');
  assert.deepEqual(two.slice(0, 2).map((q) => q.topic), ['Eski Çağ Medeniyetleri', 'Orta Çağ Medeniyetleri']);
  const ten = prepTestQuestions('Chemistry', ['Etkileşim'], '10');
  assert.ok(ten.length > 0 && ten.every((q) => q.id.startsWith('10-chemistry-prep-')), 'grade 10 has its own since 41C');
});
