// Stage 35C: focus mode (teacher chose 1B = focus timer + Quiz Center + practice exam, 2A = nothing saved, 3A = pinning steps in the box).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { INITIAL_FOCUS_MODE, PINNING_STEPS, focusModeReducer, summaryMessage, type FocusEvent, type FocusModeState } from '../../artifacts/ai-exam-survival/src/focus/focus-mode-model';
import { EN } from '../../artifacts/ai-exam-survival/src/i18n/translations-en';
import { TR } from '../../artifacts/ai-exam-survival/src/i18n/translations-tr';

const SRC = join(__dirname, '../../artifacts/ai-exam-survival/src');
const run = (events: FocusEvent[], from: FocusModeState = INITIAL_FOCUS_MODE) => events.reduce(focusModeReducer, from);

test('leaving the page is counted only while focus mode is on; "Tekrar hoş geldin!" after coming back', () => {
  assert.deepEqual(run([{ type: 'hidden' }, { type: 'visible' }]), INITIAL_FOCUS_MODE);
  let s = run([{ type: 'start', source: 'timer' }]);
  assert.deepEqual(s, { active: true, source: 'timer', leaves: 0, welcomeBack: false, summary: null });
  s = run([{ type: 'visible' }], s);
  assert.equal(s.welcomeBack, false, 'no welcome without leaving');
  s = run([{ type: 'hidden' }, { type: 'visible' }], s);
  assert.equal(s.leaves, 1);
  assert.equal(s.welcomeBack, true);
  s = run([{ type: 'continue' }, { type: 'hidden' }, { type: 'visible' }], s);
  assert.equal(s.leaves, 2);
  assert.equal(run([{ type: 'start', source: 'quiz' }], s), s, 'a second start changes nothing');
});

test('a block, quiz or exam ends only the focus mode it started; "Odaktan çık" always ends it', () => {
  const quiz = run([{ type: 'start', source: 'quiz' }, { type: 'hidden' }, { type: 'visible' }]);
  assert.equal(run([{ type: 'stop', end: 'timer', minutes: 25 }], quiz), quiz);
  assert.equal(run([{ type: 'stop', end: 'exam' }], quiz), quiz);
  const ended = run([{ type: 'stop', end: 'quiz' }], quiz);
  assert.deepEqual(ended, { active: false, source: null, leaves: 0, welcomeBack: false, summary: { end: 'quiz', leaves: 1 } });
  assert.deepEqual(run([{ type: 'closeSummary' }], ended), INITIAL_FOCUS_MODE);
  const manual = run([{ type: 'start', source: 'exam' }, { type: 'stop', end: 'manual' }]);
  assert.deepEqual(manual.summary, { end: 'manual', leaves: 0 });
  assert.equal(run([{ type: 'stop', end: 'manual' }]), INITIAL_FOCUS_MODE, 'nothing to stop');
  const timer = run([{ type: 'start', source: 'timer' }, { type: 'stop', end: 'timer', minutes: 25 }]);
  assert.deepEqual(timer.summary, { end: 'timer', leaves: 0, minutes: 25 });
});

test('end messages (approved samples) in Turkish and English; 0 times = "Harika!"', () => {
  const fill = (text: string, vars: Record<string, number>) => text.replace(/\{(\w+)\}/g, (_, k) => String(vars[k]));
  const say = (summary: NonNullable<FocusModeState['summary']>, dict: Record<string, string>) => {
    const m = summaryMessage(summary);
    return `${fill(dict[m.key], m.vars)}${m.great ? ` ${dict['focusMode.great']}` : ''}`;
  };
  assert.equal(say({ end: 'timer', leaves: 0, minutes: 25 }, TR), '25 dakikalık odak bloğu bitti. Bu blokta odaktan 0 kez çıktın. Harika!');
  assert.equal(say({ end: 'quiz', leaves: 2 }, TR), 'Test bitti. Bu testte odaktan 2 kez çıktın.');
  assert.equal(say({ end: 'exam', leaves: 1 }, TR), 'Deneme bitti. Bu denemede odaktan 1 kez çıktın.');
  assert.equal(say({ end: 'timer', leaves: 3 }, TR), 'Odak modu kapandı. Odaktan 3 kez çıktın.', 'left the page before the block ended');
  assert.equal(say({ end: 'timer', leaves: 0, minutes: 45 }, EN), 'Your 45-minute focus block is over. You left focus 0 times in this block. Great!');
  assert.equal(fill(TR['focusMode.returnText'], { count: 1 }), 'Odaktan 1 kez çıktın. Kaldığın yerden devam edelim.');
  assert.equal(TR['focusMode.returnTitle'], 'Tekrar hoş geldin!');
  assert.equal(TR['focusMode.start'], 'Odak modunu başlat');
});

test('the screen pinning steps (Android) say honestly that a website cannot lock the tablet', () => {
  assert.equal(PINNING_STEPS.length, 4);
  for (const key of PINNING_STEPS) assert.ok(TR[key] && EN[key]);
  assert.match(TR['focusMode.pinIntro'], /Bir web sitesi tableti kilitleyemez/);
  assert.match(TR['focusMode.pin1'], /Ayarlar → Güvenlik/);
  assert.match(TR['focusMode.pin3'], /Sabitle/);
  assert.match(TR['focusMode.pin4'], /Geri ve Genel bakış/);
  assert.match(TR['focusMode.pinNote'], /markasına göre/);
});

test('nothing is saved; full screen and the screen lock only after a tap; shown in the timer, quiz and exam', () => {
  const code = readFileSync(join(SRC, 'focus/focus-mode.tsx'), 'utf8') + readFileSync(join(SRC, 'focus/focus-mode-model.ts'), 'utf8');
  assert.ok(!/localStorage|sessionStorage|indexedDB/.test(code));
  assert.match(code, /requestFullscreen/);
  assert.match(code, /wakeLock/);
  assert.match(readFileSync(join(SRC, 'pages/focus-timer.tsx'), 'utf8'), /<FocusModeBox\s+source="timer"/);
  assert.match(readFileSync(join(SRC, 'pages/quiz-center-page.tsx'), 'utf8'), /<FocusModeBox source="quiz" compact \/>/);
  assert.match(readFileSync(join(SRC, 'pages/exam-mode.tsx'), 'utf8'), /<FocusModeBox source="exam" compact \/>/);
  assert.match(readFileSync(join(SRC, 'App.tsx'), 'utf8'), /<FocusModeProvider>/);
});
