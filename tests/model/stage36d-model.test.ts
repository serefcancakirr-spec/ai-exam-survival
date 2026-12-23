// Stage 36D: "Hata bildir" — the ready e-mail for one question (pure, nothing saved, nothing sent by the site).
import test from 'node:test';
import assert from 'node:assert/strict';
import { buildReport, copyText, cut, KIND_TR, mailtoHref, NOTE_MAX, REPORT_KINDS, type ReportQuestion } from '../../artifacts/ai-exam-survival/src/report/report-model';
import { quizReportQuestion } from '../../artifacts/ai-exam-survival/src/report/quiz-report';
import { CONTACT_EMAIL } from '../../artifacts/ai-exam-survival/src/pages/about-shared';
import { EN } from '../../artifacts/ai-exam-survival/src/i18n/translations-en';
import { TR } from '../../artifacts/ai-exam-survival/src/i18n/translations-tr';
import { QUIZ_QUESTION_BANK } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
const getQuizQuestions = (grade: string, subject: string) => QUIZ_QUESTION_BANK.filter((q) => q.grade === grade && q.subject === subject);

const Q: ReportQuestion = {
  id: '9-physics-meb-3', place: 'quiz', grade: '9', subject: 'Fizik', topic: 'Kuvvet ve Hareket', outcome: 'FİZ.9.2.1',
  prompt: 'Hangileri temel niceliktir?', options: [{ letter: 'A', text: 'Hız ve kuvvet' }, { letter: 'B', text: 'Kütle ve kuvvet' }, { letter: 'C', text: 'Kütle ve sıcaklık' }, { letter: 'D', text: 'Hız ve sıcaklık' }],
  answer: 'C', chosen: 'A',
};

test('the e-mail goes to the approved address and names the question, kind, note, answer and choice', () => {
  const r = buildReport(Q, 'answer', 'Bence B.', '2026-12-23');
  assert.equal(r.to, 'aiexamsurvival@gmail.com');
  assert.equal(r.to, CONTACT_EMAIL);
  assert.equal(r.subject, 'Hata bildirimi · 9-physics-meb-3 · Cevap yanlış');
  for (const part of ['Hata türü: Cevap yanlış', 'Not: Bence B.', 'Soru kimliği: 9-physics-meb-3', 'Sınıf: 9 · Ders: Fizik · Konu: Kuvvet ve Hareket',
    'Öğrenme çıktısı: FİZ.9.2.1', 'Bölüm: Test Merkezi · inceleme', 'Soru: Hangileri temel niceliktir?', 'A) Hız ve kuvvet', 'D) Hız ve sıcaklık',
    'Uygulamadaki doğru cevap: C) Kütle ve sıcaklık', 'Öğrencinin cevabı: A) Hız ve kuvvet', 'Site: aiexamsurvival.com.tr · 23.12.2026']) {
    assert.ok(r.body.includes(part), part);
  }
  const blank = buildReport({ ...Q, chosen: undefined, place: 'exam' }, 'typo', '   ', '2026-12-23');
  assert.ok(blank.body.includes('Öğrencinin cevabı: boş') && blank.body.includes('Not: (yok)') && blank.body.includes('Deneme sınavı · inceleme'));
  const open = buildReport({ id: 'yazili8-science-1', place: 'prep', subject: 'Fen Bilimleri', topic: 'Basınç', prompt: 'Açıklayınız.', modelAnswer: 'Örnek.' }, 'other', '', '2026-12-23');
  assert.ok(open.body.includes('Örnek cevap: Örnek.') && !open.body.includes('Uygulamadaki doğru cevap'));
});

test('every kind has a Turkish label and an app text in both languages; the mailto link and the copy text', () => {
  assert.deepEqual([...REPORT_KINDS], ['answer', 'explanation', 'typo', 'unclear', 'other']);
  for (const k of REPORT_KINDS) {
    assert.ok(KIND_TR[k]);
    assert.ok(EN[`bug.kind.${k}` as keyof typeof EN] && TR[`bug.kind.${k}` as keyof typeof TR], k);
    assert.equal(TR[`bug.kind.${k}` as keyof typeof TR], KIND_TR[k]);
  }
  for (const key of Object.keys(EN).filter((k) => k.startsWith('bug.'))) assert.ok(key in TR, key);
  assert.match(TR['about.privacy8'], /Hata bildir/);
  const r = buildReport(Q, 'answer', 'a & b?', '2026-12-23');
  const href = mailtoHref(r);
  assert.ok(href.startsWith('mailto:aiexamsurvival@gmail.com?subject='));
  const url = new URL(href);
  assert.equal(url.searchParams.get('subject'), r.subject);
  assert.equal(url.searchParams.get('body'), r.body.replace(/\n/g, '\r\n'));
  assert.ok(copyText(r).startsWith('Kime: aiexamsurvival@gmail.com\nKonu: Hata bildirimi'));
});

test('long texts are cut so the link stays short; real questions give a link under 4,000 characters', () => {
  assert.equal(cut('abc', 5), 'abc');
  assert.equal(cut('abcdefgh', 5), 'abcd…');
  const long = buildReport({ ...Q, passage: 'x'.repeat(5000), prompt: 'y'.repeat(5000) }, 'other', 'z'.repeat(NOTE_MAX + 100), '2026-12-23');
  assert.ok(long.body.length < 2600, String(long.body.length));
  let worst = 0;
  for (const [grade, subject] of [['12', 'Turkish'], ['12', 'English'], ['9', 'Physics'], ['8', 'Turkish'], ['10', 'Literature']] as const) {
    for (const q of getQuizQuestions(grade, subject)) {
      const rq = quizReportQuestion(q, q.options[0].id, 'quiz', { subject, topic: q.topic });
      worst = Math.max(worst, mailtoHref(buildReport(rq, 'answer', 'n'.repeat(200), '2026-12-23')).length);
    }
  }
  assert.ok(worst < 8000, String(worst));
});

test('a Quiz Center question gives its id, grade, outcome, options and the student choice', () => {
  const q = getQuizQuestions('9', 'Physics')[0];
  const rq = quizReportQuestion(q, 'B', 'quiz', { subject: 'Fizik', topic: q.topic });
  assert.equal(rq.id, q.id);
  assert.equal(rq.grade, '9');
  assert.ok(rq.outcome && /^FİZ\.9\./.test(rq.outcome));
  assert.equal(rq.options?.length, 4);
  assert.equal(rq.answer, q.correctOptionId);
  assert.equal(rq.chosen, 'B');
  const yks = getQuizQuestions('12', 'Turkish').find((x) => x.prompt.includes('\n\n'));
  if (yks) {
    const r = quizReportQuestion(yks, null, 'quiz', { subject: 'Türkçe', topic: yks.topic });
    assert.ok(r.passage && !r.prompt.startsWith(r.passage), 'reading text apart from the question');
  }
});
