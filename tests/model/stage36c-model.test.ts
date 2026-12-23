// Stage 36C: Quiz Center tabs (teacher chose 1A = one row that scrolls sideways, 2B = the tab is in the address, 3B = "Deneme sınavı" second).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hashOf, initialTab, isQuizTab, QUIZ_TABS, shownTab, visibleTabs } from '../../artifacts/ai-exam-survival/src/pages/quiz-tabs-model';
import { EN } from '../../artifacts/ai-exam-survival/src/i18n/translations-en';
import { TR } from '../../artifacts/ai-exam-survival/src/i18n/translations-tr';

test('six tabs in the approved order; exam prep and unit report only when the grade and subject have them', () => {
  assert.deepEqual([...QUIZ_TABS], ['test', 'deneme', 'yazili', 'karne', 'defter', 'gecmis']);
  assert.deepEqual(visibleTabs({ prep: true, report: true }), [...QUIZ_TABS]);
  assert.deepEqual(visibleTabs({ prep: true, report: false }), ['test', 'deneme', 'yazili', 'defter', 'gecmis']);
  assert.deepEqual(visibleTabs({ prep: false, report: false }), ['test', 'deneme', 'defter', 'gecmis']);
  assert.equal(shownTab('karne', visibleTabs({ prep: true, report: false })), 'test');
  assert.equal(shownTab('defter', visibleTabs({ prep: false, report: false })), 'defter');
});

test('the address names the tab; an unfinished practice exam opens "Deneme sınavı"', () => {
  assert.equal(initialTab('', false), 'test');
  assert.equal(initialTab('#deneme', false), 'deneme');
  assert.equal(initialTab('#DEFTER', false), 'defter');
  assert.equal(initialTab('#all-tools', false), 'test');
  assert.equal(initialTab('#gecmis', true), 'deneme');
  assert.equal(hashOf('test'), '');
  assert.equal(hashOf('karne'), '#karne');
  assert.ok(isQuizTab('yazili') && !isQuizTab('scan'));
});

test('tab names in Turkish and English', () => {
  assert.deepEqual(QUIZ_TABS.map((k) => TR[`quiz.tab.${k}`]), ['Test çöz', 'Deneme sınavı', 'Yazılıya hazırlık', 'Ünite karnem', 'Yanlış defterim', 'Geçmiş']);
  assert.deepEqual(QUIZ_TABS.map((k) => EN[`quiz.tab.${k}`]), ['Take a quiz', 'Practice exam', 'Written exam prep', 'My unit report', 'Wrong-answer notebook', 'History']);
});
