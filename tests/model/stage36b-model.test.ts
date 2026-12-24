// Stage 36B: faster first load. Pages, the Menti chat and the question banks are loaded only when needed; the light lists
// (quiz grades/subjects, saved practice-exam data, saved-data keys) live in small files that the home page can use.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as constants from '../../artifacts/ai-exam-survival/src/pages/quiz-constants';
import * as bank from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import * as examData from '../../artifacts/ai-exam-survival/src/pages/exam-mode-data';
import * as examModel from '../../artifacts/ai-exam-survival/src/pages/exam-mode-model';
import * as aboutShared from '../../artifacts/ai-exam-survival/src/pages/about-shared';
import * as aboutPage from '../../artifacts/ai-exam-survival/src/pages/about-page';
import { EN } from '../../artifacts/ai-exam-survival/src/i18n/translations-en';
import { TR } from '../../artifacts/ai-exam-survival/src/i18n/translations-tr';

const SRC = join(__dirname, '../../artifacts/ai-exam-survival/src');
const read = (f: string) => readFileSync(join(SRC, f), 'utf8');

test('the light files hold the same lists as before (re-exported where they used to be)', () => {
  assert.equal(bank.QUIZ_GRADES, constants.QUIZ_GRADES);
  assert.equal(bank.QUIZ_SUBJECTS, constants.QUIZ_SUBJECTS);
  assert.deepEqual([...constants.QUIZ_GRADES], ['8', '9', '10', '11', '12']);
  assert.equal(constants.QUIZ_SUBJECTS.length, 13);
  assert.deepEqual([...constants.QUIZ_QUESTION_COUNTS], [5, 10, 20]);
  assert.equal(examModel.readExamData, examData.readExamData);
  assert.equal(examData.EXAM_STORAGE_KEY, 'ai-exam-survival:exam-mode:v1');
  assert.equal(examData.EXAM_KINDS.length, 16);
  assert.equal(aboutPage.APP_STORAGE_KEYS, aboutShared.APP_STORAGE_KEYS);
  assert.equal(aboutShared.APP_STORAGE_KEYS.length, 14); // Stage 37 added the New Year theme choice, Stage 38 the reminder setting
});

test('saved practice-exam data is read exactly as before (unreadable data is never overwritten)', () => {
  assert.deepEqual(examData.readExamData(null), { data: { version: 1, results: [], current: null }, canSave: true });
  assert.equal(examData.readExamData('{oops').canSave, false);
  assert.equal(examData.readExamData(JSON.stringify({ version: 1, results: [{ id: 'x' }], current: null })).canSave, false);
  const result = {
    id: 'r1', kind: 'tyt-mini', questionIds: ['tyt-turkce-1'], answers: { 'tyt-turkce-1': 'E' },
    startedAt: '2026-11-05T09:00:00.000Z', finishedAt: '2026-11-05T09:30:00.000Z', timedOut: false,
    sections: [{ section: 'turkce', total: 1, correct: 0, wrong: 1, blank: 0, net: -0.25 }], totalNet: -0.25,
  };
  assert.equal(examData.readExamData(JSON.stringify({ version: 1, results: [result], current: null })).canSave, true);
  assert.equal(examData.readExamData(JSON.stringify({ version: 1, results: [{ ...result, answers: { a: 'F' } }], current: null })).canSave, false);
});

test('pages and the chat are loaded only when needed; the home page does not import the question banks', () => {
  const app = read('App.tsx');
  assert.match(app, /<Suspense fallback=\{<PageLoading \/>\}>/);
  assert.match(app, /<MentiChatLauncher \/>/);
  assert.ok(!/from '@\/pages\/(quiz-center-page|about-page|dictionary-page|study-planner-page)'/.test(app));
  assert.ok(!/from '@\/components\/menti-chat'/.test(app));
  const pages = read('pages/study-tool-pages.tsx');
  for (const page of ['study-planner', 'quiz-center', 'smart-flashcards', 'ai-study-coach', 'progress-tracker', 'exam-calendar', 'about', 'dictionary']) {
    assert.match(pages, new RegExp(`lazy\\(\\(\\) => import\\('\\./${page}-page'\\)\\)`), page);
  }
  assert.match(read('components/menti-chat-launcher.tsx'), /lazy\(\(\) => import\('\.\/menti-chat'\)/);
  for (const f of ['pages/home-today-model.ts', 'pages/progress-tracker-model.ts', 'pages/flashcards-model.ts', 'backup/backup-model.ts']) {
    assert.ok(!/quiz-question-bank|exam-mode-model'|about-page'/.test(read(f)), f);
  }
  assert.equal(TR['common.loading'], 'Yükleniyor…');
  assert.equal(EN['common.loading'], 'Loading…');
});
