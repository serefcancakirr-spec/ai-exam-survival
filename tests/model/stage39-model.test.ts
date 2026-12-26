// Stage 39A: fixes before promoting the site outside the school (teacher chose 1B = "Çalışma Koçu"; samples approved).
import { test } from 'node:test';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { EN } from '../../artifacts/ai-exam-survival/src/i18n/translations-en';
import { TR } from '../../artifacts/ai-exam-survival/src/i18n/translations-tr';
import { TR_PHRASES } from '../../artifacts/ai-exam-survival/src/i18n/phrases-tr';

const APP = join(__dirname, '../../artifacts/ai-exam-survival');
const files = (dir: string): string[] => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? files(p) : /\.(tsx?|css)$/.test(f) ? [p] : [];
});

test('1. the coach is called "Çalışma Koçu" / "Study Coach" everywhere it is shown', () => {
  assert.equal(TR['nav.aiStudyCoach'], 'Çalışma Koçu');
  assert.equal(EN['nav.aiStudyCoach'], 'Study Coach');
  assert.equal(TR_PHRASES['Study Coach'], 'Çalışma Koçu');
  for (const f of files(join(APP, 'src'))) {
    const code = readFileSync(f, 'utf8').split('\n').filter((l) => !/^\s*(\/\/|\*|\/\*)/.test(l)).join('\n');
    assert.ok(!/Yapay Zekâ Çalışma Koçu|AI Çalışma Koçu|tx\('AI Study Coach|Tell the AI Study Coach|The AI Study Coach/.test(code), f);
  }
});

test('2. Quiz Center no longer calls its questions "örnek" / "sample"', () => {
  for (const k of ['quiz.curated', 'quiz.poolInfo', 'quiz.sampleNote', 'quiz.start', 'quiz.sampleQuiz', 'quiz.sidebarNote', 'quiz.adjusted', 'quiz.notEnoughError', 'quiz.ready', 'quiz.curatedNote', 'quiz.footer']) {
    assert.ok(!/örnek/i.test(TR[k]), `TR ${k}: ${TR[k]}`);
    assert.ok(!/sample|curated/i.test(EN[k]), `EN ${k}: ${EN[k]}`);
  }
  assert.equal(TR['quiz.start'], 'Testi başlat');
  assert.equal(EN['quiz.start'], 'Start quiz');
  assert.ok(TR['quiz.sidebarNote'].includes(TR['bug.button']));
  assert.ok(EN['quiz.sidebarNote'].includes(EN['bug.button']));
});

test('3. middle school is named, the school is not "ours", no made-up user avatars', () => {
  assert.match(TR['home.badge'], /^Ortaokul ve lise/);
  assert.match(EN['home.badge'], /middle and high school/);
  assert.ok(!/okulumuz/.test(TR['about.whatText']) && /8–12/.test(TR['about.whatText']));
  assert.ok(!/our school/.test(EN['about.whatText']) && /8–12/.test(EN['about.whatText']));
  assert.match(JSON.parse(readFileSync(join(APP, 'public/manifest.webmanifest'), 'utf8')).description, /^Ortaokul ve lise/);
  assert.ok(!readFileSync(join(APP, 'src/App.tsx'), 'utf8').includes("['M', 'J', 'A']"));
});

test('4. no text smaller than 12px', () => {
  for (const f of files(join(APP, 'src'))) assert.ok(!/text-\[(\d|1[01])px\]/.test(readFileSync(f, 'utf8')), f);
});
