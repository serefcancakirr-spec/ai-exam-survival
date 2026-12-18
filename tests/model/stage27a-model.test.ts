// Stage 27A: grade 8 in every tool and 90 original LGS-style questions in Quiz Center.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_GRADES, QUIZ_SUBJECTS, QUIZ_QUESTION_BANK, getQuizSubjects, getQuizTopics } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import { LGS8_SEEDS, LGS_ENGLISH_TOPIC, usesLgs } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-lgs8';
import { SUGGESTED_LEVEL } from '../../artifacts/ai-exam-survival/src/pages/quiz-bank-english';
import { EXAM_GRADES, EXAM_SUBJECT_CHOICES } from '../../artifacts/ai-exam-survival/src/pages/exam-calendar-model';
import { COACH_GRADES } from '../../artifacts/ai-exam-survival/src/pages/study-coach-model';
import { GRADE_TIPS } from '../../artifacts/ai-exam-survival/src/pages/study-coach-content';
import { FLASHCARD_GRADES } from '../../artifacts/ai-exam-survival/src/pages/flashcards-model';
import { PLANNER_SUBJECT_OPTIONS } from '../../artifacts/ai-exam-survival/src/pages/study-planner-model';
import { SUBJECT_ROWS } from '../../artifacts/ai-exam-survival/src/pages/progress-tracker-model';
import { TR } from '../../artifacts/ai-exam-survival/src/i18n/translations-tr';
import { EN } from '../../artifacts/ai-exam-survival/src/i18n/translations-en';

const OLD_SUBJECTS = ['English', 'Mathematics', 'Biology', 'Chemistry', 'Physics', 'History', 'Geography', 'Literature', 'Philosophy', 'Religion'];
const g8 = QUIZ_QUESTION_BANK.filter((item) => item.grade === '8');

test('grade 8 is a grade everywhere; the older subjects keep their order (answer letters of older questions unchanged)', () => {
  assert.deepEqual([...QUIZ_GRADES], ['8', '9', '10', '11', '12']);
  assert.deepEqual(QUIZ_SUBJECTS.slice(0, 10), OLD_SUBJECTS);
  assert.deepEqual(QUIZ_SUBJECTS.slice(10), ['Turkish', 'Science', 'Revolution History']);
  for (const list of [EXAM_GRADES, COACH_GRADES, FLASHCARD_GRADES]) assert.equal(list[0], '8');
  assert.equal(SUGGESTED_LEVEL['8'], 'A2');
  assert.ok(GRADE_TIPS['8'].includes('LGS'));
  assert.equal(usesLgs('8'), true);
  assert.equal(usesLgs('9'), false);
});

test('grade 8 subjects are exactly the LGS subjects; no high-school subject or shared sample shows for grade 8', () => {
  assert.deepEqual(getQuizSubjects('8'), ['English', 'Mathematics', 'Religion', 'Turkish', 'Science', 'Revolution History']);
  for (const s of ['Turkish', 'Science', 'Revolution History']) {
    for (const grade of ['9', '10', '11', '12'] as const) {
      if (grade === '12' && s === 'Turkish') continue; // Stage 30: grade 12 Türkçe = the TYT Türkçe questions (stage30-model)
      assert.ok(!getQuizSubjects(grade).includes(s as never), `${s} in grade ${grade}`);
    }
  }
});

test('90 LGS questions in the real distribution, ids 8-<subject>-lgs-<n>, English under level A2', () => {
  // Stage 31B added unit questions after these (same id pattern, higher numbers): count only the Stage 27A ones here.
  const first = new Set(Object.values(LGS8_SEEDS).flat().map((s) => s!.prompt));
  const lgs = g8.filter((item) => item.id.includes('-lgs-') && first.has(item.prompt));
  const count = (subject: string) => lgs.filter((item) => item.subject === subject).length;
  assert.equal(lgs.length, 90);
  assert.deepEqual([count('Turkish'), count('Mathematics'), count('Science'), count('Revolution History'), count('Religion'), count('English')], [20, 20, 20, 10, 10, 10]);
  for (const item of lgs) assert.match(item.id, /^8-(turkish|mathematics|science|revolution-history|religion|english)-lgs-\d+$/);
  assert.equal(new Set(lgs.map((item) => item.id)).size, 90);
  // Stage 31B-3: in Quiz Center the English ones show under their unit ("A2 · LGS · Friendship" …), still under level A2;
  // the source (and the LGS exam) keeps "A2 · LGS".
  assert.ok(LGS8_SEEDS.English!.every((seed) => seed.topic === LGS_ENGLISH_TOPIC));
  const englishTopics = lgs.filter((item) => item.subject === 'English').map((item) => item.topic);
  assert.ok(englishTopics.every((topic) => topic.startsWith(`${LGS_ENGLISH_TOPIC} · `)), englishTopics.join(', '));
  for (const topic of englishTopics) assert.ok(getQuizTopics('8', 'English', 'A2').includes(topic), topic);
  // grade 8 English also gets the A1–C1 level questions and texts (like every grade), but not the older advanced samples
  assert.ok(g8.some((item) => item.id.startsWith('8-english-b1-')));
  assert.equal(getQuizTopics('8', 'English', 'general').length, 0);
});

test('each question: 4 different options, the source answer is kept, no option letter in explanations, never "onaylı"', () => {
  const letters = { A: 0, B: 0, C: 0, D: 0 } as Record<string, number>;
  for (const [subject, seeds] of Object.entries(LGS8_SEEDS)) {
    for (const seed of seeds ?? []) {
      assert.equal(new Set(seed.options).size, 4, `${subject}: ${seed.prompt.slice(0, 40)}`);
      assert.ok(!/(^|\s)[A-D]\)|\b[A-D] seçene|seçenek [A-D]\b|\b[A-D] şıkk/.test(seed.explanation), `letter in explanation: ${seed.explanation.slice(0, 60)}`);
      for (const text of [seed.prompt, seed.explanation, ...seed.options]) assert.ok(!/onaylı/i.test(text));
      const item = g8.find((x) => x.subject === subject && x.prompt === seed.prompt)!;
      assert.equal(item.options.find((o) => o.id === item.correctOptionId)!.text, seed.options[0]);
      letters[item.correctOptionId] += 1;
    }
  }
  for (const [letter, n] of Object.entries(letters)) assert.ok(n >= 15, `answer ${letter} only ${n} times`);
  const prompts = Object.values(LGS8_SEEDS).flat().map((s) => s!.prompt);
  assert.equal(new Set(prompts).size, prompts.length, 'duplicate question');
});

test('Türkçe and Fen Bilimleri in the planner, calendar and Progress Tracker; texts say 8–12 and name grade 8', () => {
  for (const list of [PLANNER_SUBJECT_OPTIONS, [...EXAM_SUBJECT_CHOICES]]) assert.ok(list.includes('Turkish') && list.includes('Science'));
  for (const s of ['Turkish', 'Science', 'Revolution History']) assert.equal(SUBJECT_ROWS.find((r) => r.quizName === s)?.plannerName, s);
  assert.equal(TR['subject.Turkish'], 'Türkçe');
  assert.equal(TR['subject.Science'], 'Fen Bilimleri');
  assert.match(TR['home.forGrades'], /^8–12\./);
  assert.match(EN['home.forGrades'], /grades 8–12/);
  assert.match(TR['about.content1'], /^8\. sınıf soruları LGS/);
  assert.match(TR['quiz.lgsNote'], /MEB tarafından onaylanmış değildir/);
});
