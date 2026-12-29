// Stage 41D: grade 11 "Test provası" (Yazılıya hazırlık) has its own questions, 10 per Maarif theme in all nine subjects
// (teacher chose 1A = Felsefe included; grade 11 has no English in Yazılıya hazırlık; 2A = each question shows its learning outcome; 3 samples approved).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTION_BANK, type QuizSubject } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import { PREP_TEST_11, prepTestPool11 } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-test11';
import { PREP_TEST_10 } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-test10';
import { PREP_TEST_9 } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-test9';
import { PREP_TEST_8 } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-test8';
import { prepTestQuestions } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-grade8';
import { maarifThemes, themeOfOutcome } from '../../artifacts/ai-exam-survival/src/pages/exam-prep-maarif';
import { TDE11_THEMES } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-meb11';
import { mebOutcome } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-meb';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

type Outcome = { code: string; grade?: string };
const DATA = join(__dirname, '../data');
const PAGES = join(__dirname, '../../artifacts/ai-exam-survival/src/pages');
const read = (f: string) => JSON.parse(readFileSync(join(DATA, f), 'utf8')).subjects;

const SUBJECTS: [QuizSubject, number][] = [
  ['Mathematics', 30], ['Physics', 30], ['Chemistry', 30], ['Biology', 20], ['History', 30],
  ['Geography', 70], ['Literature', 40], ['Philosophy', 60], ['Religion', 50],
];
const g11 = QUIZ_QUESTION_BANK.filter((q) => q.grade === '11');

test('360 questions: every grade 11 theme (36) has exactly 10, with 3 easy, 4 medium and 3 hard; no English', () => {
  assert.equal(PREP_TEST_11.length, 360);
  let themes = 0;
  for (const [subject, total] of SUBJECTS) {
    assert.equal(PREP_TEST_11.filter((q) => q.subject === subject).length, total, subject);
    assert.equal(maarifThemes('11', subject).length * 10, total, `${subject}: 10 per theme`);
    for (const theme of maarifThemes('11', subject)) {
      themes += 1;
      const items = prepTestPool11(subject, theme);
      assert.equal(items.length, 10, `${subject}: ${theme}`);
      const count = (d: string) => items.filter((q) => q.difficulty === d).length;
      assert.deepEqual([count('easy'), count('medium'), count('hard')], [3, 4, 3], `${subject}: ${theme}`);
    }
  }
  assert.equal(themes, 36);
  assert.ok(PREP_TEST_11.every((q) => maarifThemes('11', q.subject).includes(q.topic)), 'every topic is a theme');
  assert.ok(!PREP_TEST_11.some((q) => q.subject === 'English'));
  assert.equal(maarifThemes('11', 'English').length, 0, 'grade 11 still has no English in Yazılıya hazırlık');
});

test('ids are new and unique; none of them is a Quiz Center question; Quiz Center is unchanged', () => {
  const ids = PREP_TEST_11.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.every((id) => /^11-(mathematics|physics|chemistry|biology|history|geography|literature|philosophy|religion)-prep-\d+$/.test(id)), 'id shape');
  const bankIds = new Set(QUIZ_QUESTION_BANK.map((q) => q.id));
  assert.ok(ids.every((id) => !bankIds.has(id)), 'not in the Quiz Center bank');
  assert.ok(QUIZ_QUESTION_BANK.every((q) => !q.id.includes('-prep-')), 'Quiz Center has no prep question');
});

test('format: 4 different options, correct answer kept, no letter in explanations, no "hepsi/hiçbiri", never "onaylı", answers spread over A–D', () => {
  const letters: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
  for (const q of PREP_TEST_11) {
    assert.equal(q.grade, '11');
    assert.equal(q.options.length, 4, q.id);
    assert.equal(new Set(q.options.map((o) => o.text)).size, 4, q.id);
    assert.ok(q.options.some((o) => o.id === q.correctOptionId), q.id);
    assert.ok(!/(^|\s)[A-D]\)|\b[A-D] seçene|seçenek [A-D]\b|\b[A-D] şıkk|\b[A-D] aynı/.test(q.explanation), `letter: ${q.id}`);
    assert.ok(q.options.every((o) => !/^(hepsi|hiçbiri|tümü)\.?$|yukarıdakiler/i.test(o.text.trim())), q.id);
    for (const text of [q.prompt, q.explanation, ...q.options.map((o) => o.text)]) assert.ok(!/onaylı/i.test(text), q.id);
    assert.ok(q.explanation.length > 30, q.id);
    letters[q.correctOptionId] += 1;
  }
  for (const [letter, n] of Object.entries(letters)) assert.ok(n >= 360 / 4 - 10, `answer ${letter} only ${n} times`);
  for (const [subject] of SUBJECTS) {
    for (const theme of maarifThemes('11', subject)) {
      assert.ok(new Set(prepTestPool11(subject, theme).map((q) => q.correctOptionId)).size >= 3, `${subject}: ${theme} answer letters`);
    }
  }
});

test('2A: every question shows a real grade 11 outcome of its own theme (Edebiyat: the theme’s skill codes)', () => {
  const official = new Set<string>([
    ...(Object.entries(read('meb11-outcomes.json')) as [string, Outcome[]][]).filter(([k]) => k !== 'TDE').flatMap(([, v]) => v).map((o) => o.code),
    ...(read('meb-fel-dkab-outcomes.json').DKAB as Outcome[]).filter((o) => o.grade === '11').map((o) => o.code),
    ...(read('meb-fel-dkab-outcomes.json').FEL as Outcome[]).filter((o) => o.grade === '11').map((o) => o.code),
  ]);
  for (const q of PREP_TEST_11) {
    const code = mebOutcome(q);
    assert.ok(code, `no outcome: ${q.id}`);
    if (q.subject === 'Literature') {
      assert.ok(/^TDE[24]\.[1-4]$/.test(code!), `${q.id} ${code}`);
      assert.ok((TDE11_THEMES as readonly string[]).includes(q.topic), q.id);
      continue;
    }
    assert.ok(official.has(code!), `not an official outcome: ${q.id} ${code}`);
    assert.equal(themeOfOutcome(code!), q.topic, `${q.id} ${code} theme`);
  }
});

test('the approved samples are in the bank with their correct answers', () => {
  const find = (start: string) => PREP_TEST_11.find((q) => q.prompt.startsWith(start));
  const correct = (q: (typeof PREP_TEST_11)[number] | undefined) => q?.options.find((o) => o.id === q.correctOptionId)?.text;
  const math = find('Bir deneyde bakteriler her saat ikiye bölünerek çoğalıyor; ilk ölçümde 500 bakteri sayılıyor.');
  assert.equal(math?.topic, 'Nicelikler ve Değişimler');
  assert.equal(math?.difficulty, 'medium');
  assert.equal(mebOutcome(math!), 'MAT.11.3.6');
  assert.equal(correct(math), '5');
  const physics = find('Bir havuzun gerçek derinliği 2 m’dir. Suyun kırma indisi 4/3’tür.');
  assert.equal(physics?.topic, 'Optik');
  assert.equal(physics?.difficulty, 'medium');
  assert.equal(mebOutcome(physics!), 'FİZ.11.3.6');
  assert.equal(correct(physics), '1,5');
  const history = find('Fransız İhtilali’nin yaydığı fikirlerden hangisi, birçok milleti bir arada yöneten Osmanlı Devleti’ni');
  assert.equal(history?.topic, 'Dönüşüm Sürecinde Osmanlı (1789-1908)');
  assert.equal(history?.difficulty, 'easy');
  assert.equal(mebOutcome(history!), 'TAR.11.2.1');
  assert.equal(correct(history), 'Milliyetçilik');
});

const words = (text: string) => new Set(text.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter((w) => w.length > 3));
const similarity = (a: Set<string>, b: Set<string>) => {
  let shared = 0;
  for (const w of a) if (b.has(w)) shared += 1;
  return shared / Math.min(a.size, b.size);
};
const full = (s: { prompt: string; options: readonly { text: string }[] }) => `${s.prompt} ${s.options.map((o) => o.text).join(' ')}`;

test('no repeated or look-alike question: different from every grade 11 Quiz Center question and each other; every prompt unique across the banks', () => {
  const prompts = PREP_TEST_11.map((q) => q.prompt);
  assert.equal(new Set(prompts).size, prompts.length, 'duplicate prompt');
  const otherPrompts = new Set([...QUIZ_QUESTION_BANK, ...PREP_TEST_8, ...PREP_TEST_9, ...PREP_TEST_10].map((q) => q.prompt));
  for (const q of PREP_TEST_11) assert.ok(!otherPrompts.has(q.prompt), `same prompt as another question: ${q.id}`);
  const others = g11.map(full).map(words).filter((w) => w.size >= 8);
  const fresh = PREP_TEST_11.map((q) => words(full(q)));
  fresh.forEach((a, i) => {
    if (a.size < 8) return;
    for (const b of others) assert.ok(similarity(a, b) < 0.7, `look-alike with a Quiz Center question: ${PREP_TEST_11[i].id}`);
    fresh.forEach((b, j) => {
      if (j !== i && b.size >= 8) assert.ok(similarity(a, b) < 0.7, `look-alike: ${PREP_TEST_11[i].id} ${PREP_TEST_11[j].id}`);
    });
  });
});

test('Test provası grade 11 uses only the new questions: one theme → its 10 (mixed), several → 20 in turn', () => {
  const one = prepTestQuestions('Physics', ['Optik'], '11');
  assert.equal(one.length, 10);
  assert.ok(one.every((q) => q.id.startsWith('11-physics-prep-') && q.topic === 'Optik'));
  assert.deepEqual(one.slice(0, 3).map((q) => q.difficulty), ['easy', 'medium', 'hard']);
  for (const [subject] of SUBJECTS) {
    const themes = maarifThemes('11', subject);
    const all = prepTestQuestions(subject, themes, '11');
    assert.equal(all.length, themes.length > 1 ? 20 : 10, subject);
    assert.ok(all.every((q) => q.id.includes('-prep-') && q.grade === '11'), subject);
    assert.equal(new Set(all.map((q) => q.difficulty)).size, 3, `${subject}: mixed difficulty`);
  }
  const two = prepTestQuestions('Philosophy', ['Hukuk ve Felsefe', 'Hayatın Anlamı'], '11');
  assert.deepEqual(two.slice(0, 2).map((q) => q.topic), ['Hukuk ve Felsefe', 'Hayatın Anlamı']);
});

test('the data files write nothing', () => {
  for (const f of readdirSync(PAGES).filter((name) => /^exam-prep-test11/.test(name))) {
    assert.ok(!/localStorage/.test(readFileSync(join(PAGES, f), 'utf8')), f);
  }
});
