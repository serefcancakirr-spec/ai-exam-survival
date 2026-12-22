// Stage 34: written exam schedule from a photo (teacher chose 1A = on-device reading, 2A = Exam Calendar + Study Planner plan,
// 1B = box on Exam Calendar + link on Study Planner, 2 = dates like 05.01.2027, 5/1/2027, 5 Ocak 2027, 3A = choose the class).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  examsFromRows,
  findDate,
  findSlot,
  fold,
  parseSchedule,
  planFromExams,
  splitSlot,
  subjectsIn,
  type ScanRow,
} from '../../artifacts/ai-exam-survival/src/pages/exam-scan-model';
import { adaptiveThreshold, cleanSchedule, removeLines } from '../../artifacts/ai-exam-survival/src/pages/exam-scan-image';
import { isSavedExamCalendarData, type Exam } from '../../artifacts/ai-exam-survival/src/pages/exam-calendar-model';
import { getStudyPlannerIssues, isSavedStudyPlannerData } from '../../artifacts/ai-exam-survival/src/pages/study-planner-model';
import { EN } from '../../artifacts/ai-exam-survival/src/i18n/translations-en';
import { TR } from '../../artifacts/ai-exam-survival/src/i18n/translations-tr';

const SRC = join(__dirname, '../../artifacts/ai-exam-survival/src');
const TODAY = '2026-12-22';

// Text as Tesseract read it from a school schedule photo (Stage 34 test photo).
const ONE_CLASS = `ATATÜRK ORTAOKULU
2026-2027 EĞİTİM ÖĞRETİM YILI 1. DÖNEM 2. YAZILI SINAV TAKVİMİ

8. SINIFLAR
TARİH               GÜN                DERS                                                           SAAT
05.01.2027            Salı                 Türkçe                                                           2. ders
06.01.2027        Çarşamba       Matematik                                    3. ders
07.01.2027         Perşembe         Fen Bilimleri                                          2. ders
08.01.2027            Cuma                T.C. İnkılap Tarihi ve Atatürkçülük                              4. ders
11.01.2027           Pazartesi           İngilizce                                                     10:30
12.01.2027            Salı                  Din Kültürü ve Ahlak Bilgisi                                    1. ders

Okul Müdürlüğü`;

// A tilted, shadowed photo with two grade columns: the reader put the dates in a block of their own.
const TWO_CLASSES_SPLIT = `l      TARİH
| 4 Ocak 2027
| 5 Ocak 2027
| 6 Ocak 2027
| 7 Ocak 2027

| 8 Ocak 2027

ŞEHİT AHMET ORTAOKULU
2026-2027 1. DÖNEM 2. ORTAK YAZILI SINAV PROGRAMI

Gün |       7. SINIF                 8. SINIF
Pazartesi         Sosyal Bilgiler         Türkçe
Salı               Matematik             Fen Bilimleri
Çarşamba        Türkçe                  Matematik
Perşembe        İngilizce                İngilizce
| Cuma             Fen Bilimleri          | Din Kültürü ve Ahlak Bilgisi`;

const brief = (rows: ScanRow[]) => rows.map((r) => [r.date, r.subject || '?', r.slot, r.group && `[${r.group}]`, r.label && `"${r.label}"`, r.unsure.length ? `!${r.unsure.join(',')}` : ''].filter(Boolean).join(' '));

// Text Tesseract read from a real school schedule photo the teacher sent (school name and logo not read): short month names
// ("5.Oca.26", "12.0ca.26" with a zero), the year 26 written for January 2027, electives ("SEÇ."), class labels 8A–8D on every row,
// and one date that could not be read ("4 60326").
const REAL_SCHOOL = `2026-2027 EĞİTİM-ÖĞRETİM YILI
1. DÖNEM 2. YAZILI SINAV TAKVİMİ

8. SINIFLAR

DERS                              SINAV TARİHİ              GÜN                                 SINAV OLACAK GRUP
SEÇ.KÜLTÜR VE MEDENİYETİMİZE YÖN — 4 60326 PAZARTESİ SA    sB    sc    s0
TÜRKÇE                                5.Oca.26                 SALI                   BA                8B                8c                8D
MATEMATİK                             6.Oca.26           ÇARŞAMBA            SA                8B                8c                8D
SOSYAL BİLGİLER                     8.Oca.26              CUMA               BA              8B              8c              8D
FEN BİLİMLERİ                    11.Oca.26        PAZARTESİ          BA             8B             8c             8D
TEKNOLOJİ VE TASARIM                  12.Oca.26                SALI                   SA                8B                8c                8D
SEÇ. YABANCI DİL                       12.0ca.26                SALI                   BA                8B                8c                8D
YABANCI DİL                           13.Oca.26          ÇARŞAMBA            BA                8B                sc                8D
SEÇ. MASALLAR VE DESTANLARIMIZ        14.Oca.26          PERŞEMBE             BA                8B                sc                8D

DİN KÜLTÜRÜ VE AHLAK BİLGİSİ          15.0ca.26    |        CUMA               BA              8B              8C              8D`;

test('real school schedule: short month names, the wrong year fixed by the day names, electives as "Other", unreadable date guessed', () => {
  assert.equal(findDate('5.Oca.26', TODAY)?.date, '2026-01-05');
  assert.equal(findDate('12.0ca.26', TODAY)?.date, '2026-01-12', 'zero read for the letter O');
  assert.equal(findDate('3 Şub 2027', TODAY)?.date, '2027-02-03');
  const result = parseSchedule(REAL_SCHOOL, TODAY);
  assert.deepEqual(result.fixedYear, { from: 2026, to: 2027 });
  assert.equal(result.grade, '8');
  assert.equal(result.round, '2');
  assert.deepEqual(result.groups, [], 'every row is for all four classes');
  assert.deepEqual(brief(result.rows), [
    '2027-01-04 Other "Seç.Kültür ve Medeniyetimize Yön" !date',
    '2027-01-05 Turkish',
    '2027-01-06 Mathematics',
    '2027-01-08 Other "Sosyal Bilgiler"',
    '2027-01-11 Science',
    '2027-01-12 Other "Teknoloji ve Tasarım"',
    '2027-01-12 Other "Seç. Yabancı Dil"',
    '2027-01-13 English',
    '2027-01-14 Other "Seç. Masallar ve Destanlarımız"',
    '2027-01-15 Religion',
  ]);
  // The same table read as two blocks (all lessons first, then all dates): paired in order, sure because the counts match.
  const lessons = REAL_SCHOOL.split('\n').filter((l) => /^[A-ZÇĞİÖŞÜ]/.test(l) && !/SINAV|EĞİTİM|DÖNEM/.test(l)).map((l) => l.split(/\s{2,}| — /)[0]);
  const dates = ['4.Oca.26 PAZARTESİ BA', '5.Oca.26 SALI BA', '6.Oca.26 ÇARŞAMBA', '8.Oca.26 CUMA', '11.Oca.26 PAZARTESİ', '12.0ca.26 SALI',
    '12.0ca.26 SALI', '13.0Oca.26 ÇARŞAMBA', '14.0ca.26 PERŞEMBE', '15.0ca.26 CUMA'];
  const blocks = parseSchedule(`DERS\n${lessons.join('\n')}\n8. SINIFLAR\nSINAV TARİHİ GÜN\n${dates.join('\n')}`, TODAY);
  assert.deepEqual(brief(blocks.rows).map((r) => r.replace(/ ".*"/, '')), [
    '2027-01-04 Other', '2027-01-05 Turkish', '2027-01-06 Mathematics', '2027-01-08 Other', '2027-01-11 Science',
    '2027-01-12 Other', '2027-01-12 Other', '2027-01-13 English', '2027-01-14 Other', '2027-01-15 Religion',
  ]);
  const short = parseSchedule(`TÜRKÇE\nMATEMATİK\n5.Oca.27 SALI`, TODAY);
  assert.deepEqual(brief(short.rows), ['2027-01-05 Turkish !date', 'Mathematics !date'], 'fewer dates than lessons → orange');
  // Two "Other" exams on the same day stay two exams (their titles differ).
  let n = 0;
  const { added } = examsFromRows(result.rows, '8', [], (subject, label) => label || subject, () => `e${(n += 1)}`, 'now');
  assert.equal(added.length, 10);
});

test('the three approved date formats and a date without a year', () => {
  assert.equal(findDate('05.01.2027 Salı Türkçe', TODAY)?.date, '2027-01-05');
  assert.equal(findDate('5/1/2027 Matematik', TODAY)?.date, '2027-01-05');
  assert.equal(findDate('5 Ocak 2027 Fen Bilimleri', TODAY)?.date, '2027-01-05');
  assert.equal(findDate('5 OCAK 2027 PAZARTESİ', TODAY)?.date, '2027-01-05');
  assert.equal(findDate('05-01-27', TODAY)?.date, '2027-01-05');
  assert.equal(findDate('14 Şubat Kimya', TODAY)?.date, '2027-02-14', 'no year: the next one in the school year');
  assert.equal(findDate('28.12 Tarih', TODAY)?.date, '2026-12-28');
  assert.equal(findDate('31.02.2027', TODAY), null, 'not a real day');
  assert.equal(findDate('Matematik 10:30', TODAY), null, 'a time is not a date');
  assert.equal(findDate('10.30 ders', TODAY), null);
});

test('subjects, times and lesson numbers are recognised', () => {
  const one = (text: string) => subjectsIn(text).map((s) => s.subject);
  assert.deepEqual(one('T.C. İnkılap Tarihi ve Atatürkçülük'), ['Revolution History']);
  assert.deepEqual(one('Din Kültürü ve Ahlak Bilgisi'), ['Religion']);
  assert.deepEqual(one('TÜRK DİLİ VE EDEBİYATI'), ['Literature']);
  assert.deepEqual(one('FEN BİLİMLERİ'), ['Science']);
  assert.deepEqual(one('Türkçe'), ['Turkish']);
  assert.deepEqual(one('Tarih'), ['History']);
  assert.deepEqual(one('Sağlık Bilgisi ve Trafik Kültürü'), ['Health']);
  assert.deepEqual(one('Sosyal Bilgiler'), ['Other']);
  assert.deepEqual(one('Fizik Kimya Biyoloji Coğrafya Felsefe İngilizce Matematik'), ['Physics', 'Chemistry', 'Biology', 'Geography', 'Philosophy', 'English', 'Mathematics']);
  assert.equal(fold('İNKILAP ŞÖĞÜÇ'), 'inkilap soguc');
  assert.equal(findSlot('05.01.2027 Türkçe 2. ders'), '2. ders');
  assert.equal(findSlot('Türkçe 2.ders'), '2. ders');
  assert.equal(findSlot('İngilizce 10:30'), '10:30');
  assert.equal(findSlot('İngilizce 9.40'), '09:40');
  assert.deepEqual(splitSlot('10:30'), { time: '10:30', notes: '' });
  assert.deepEqual(splitSlot('9.40'), { time: '09:40', notes: '' });
  assert.deepEqual(splitSlot('2. ders'), { time: '', notes: '2. ders' });
  assert.deepEqual(splitSlot(''), { time: '', notes: '' });
});

test('one-class schedule: six rows, grade 8 and the 2nd written exam from the title', () => {
  const result = parseSchedule(ONE_CLASS, TODAY);
  assert.deepEqual(brief(result.rows), [
    '2027-01-05 Turkish 2. ders',
    '2027-01-06 Mathematics 3. ders',
    '2027-01-07 Science 2. ders',
    '2027-01-08 Revolution History 4. ders',
    '2027-01-11 English 10:30',
    '2027-01-12 Religion 1. ders',
  ]);
  assert.deepEqual(result.groups, []);
  assert.equal(result.grade, '8');
  assert.equal(result.round, '2');
});

test('two grade columns (3A): each lesson goes to its column; dates read as a block are matched in order', () => {
  const result = parseSchedule(TWO_CLASSES_SPLIT, TODAY);
  assert.deepEqual(result.groups, ['7', '8']);
  assert.equal(result.round, '2');
  assert.deepEqual(brief(result.rows.filter((r) => r.group === '8')), [
    '2027-01-04 Turkish [8]',
    '2027-01-05 Science [8]',
    '2027-01-06 Mathematics [8]',
    '2027-01-07 English [8]',
    '2027-01-08 Religion [8]',
  ], 'the day names match the dates, so they are not orange');
  assert.equal(brief(result.rows.filter((r) => r.group === '7'))[0], '2027-01-04 Other [7] "Sosyal Bilgiler"');
  // Single spaces between the cells.
  const tight = parseSchedule('TARİH 7. SINIF 8. SINIF\n05.01.2027 Matematik Türkçe\n06.01.2027 Fen Bilimleri Matematik', TODAY);
  assert.deepEqual(brief(tight.rows), ['2027-01-05 Mathematics [7]', '2027-01-05 Turkish [8]', '2027-01-06 Science [7]', '2027-01-06 Mathematics [8]']);
});

test('branches (8-A, 8-B), lessons under a date line, unknown lessons and unsure dates', () => {
  const branches = parseSchedule('8-A 05/01/2027 Matematik\n8-B 06/01/2027 Matematik\n8-A 07/01/27 Fen Bilimleri', TODAY);
  assert.deepEqual(branches.groups, ['8-A', '8-B']);
  assert.deepEqual(brief(branches.rows), ['2027-01-05 Mathematics [8-A]', '2027-01-06 Mathematics [8-B]', '2027-01-07 Science [8-A]']);

  const lines = parseSchedule('9. sınıf yazılı takvimi\n5 Ocak 2027 Salı\nTürk Dili ve Edebiyatı 09:50\nKimya 3.ders\n8 Ocak Cuma Görsel Sanatlar', TODAY);
  assert.equal(lines.grade, '9');
  assert.deepEqual(brief(lines.rows), [
    '2027-01-05 Literature 09:50 !date',
    '2027-01-05 Chemistry 3. ders !date',
    '2027-01-08 Other "Görsel Sanatlar"',
  ]);

  const odd = parseSchedule('06.01.2027 Pazartesi Matematik\n07.01.2027 Robotik Kodlama', TODAY);
  assert.deepEqual(brief(odd.rows), ['2027-01-06 Mathematics !date', '2027-01-07 ? "Robotik Kodlama" !subject'], 'wrong day name → orange date; unknown lesson → orange subject');

  assert.deepEqual(parseSchedule('', TODAY).rows, []);
  assert.deepEqual(parseSchedule('Okul Müdürlüğü\nİmza', TODAY).rows, []);
});

test('rows become ordinary calendar exams (same saved shape, no duplicates)', () => {
  const rows = parseSchedule(ONE_CLASS, TODAY).rows;
  const existing: Exam[] = [{ id: 'exam-old', subject: 'Mathematics', grade: '8', title: 'Mat', date: '2027-01-06', time: '', notes: '', createdAt: '2026-12-01T00:00:00.000Z' }];
  let n = 0;
  const { added, skipped } = examsFromRows(
    [...rows, { id: 'x', date: '', subject: 'Physics', slot: '', label: '', group: '', unsure: [] }],
    '8',
    existing,
    (subject) => `${subject} 2. yazılı`,
    () => `exam-${(n += 1)}`,
    '2026-12-22T10:00:00.000Z',
  );
  assert.equal(added.length, 5, 'the row without a date is left out');
  assert.equal(skipped, 1, 'Mathematics on 6 January is already in the calendar');
  assert.ok(isSavedExamCalendarData({ version: 1, exams: [...existing, ...added] }));
  assert.deepEqual(added[0], { id: 'exam-1', subject: 'Turkish', grade: '8', title: 'Turkish 2. yazılı', date: '2027-01-05', time: '', notes: '2. ders', createdAt: '2026-12-22T10:00:00.000Z' });
  assert.equal(added.find((e) => e.subject === 'English')?.time, '10:30');
  assert.equal(examsFromRows(rows, '8', [...existing, ...added], (s) => s, () => 'id', 'now').added.length, 0, 'adding the same photo twice adds nothing');
});

test('the Study Planner plan is made with the planner’s own rule and passes its checks', () => {
  const rows = parseSchedule(ONE_CLASS, TODAY).rows;
  let n = 0;
  const { added } = examsFromRows(rows, '8', [], (s) => s, () => `exam-${(n += 1)}`, 'now');
  const past: Exam = { ...added[0], id: 'past', subject: 'Physics', date: '2026-12-20' };
  const plan = planFromExams([...added, past], '8', 60, TODAY, 'Yazılı konularını tekrar et', () => `subject-${(n += 1)}`, '2026-12-22T10:00:00.000Z');
  assert.ok(plan);
  assert.ok(isSavedStudyPlannerData(plan));
  assert.deepEqual(getStudyPlannerIssues(plan, TODAY), []);
  assert.deepEqual(plan.subjects.map((s) => s.name), ['Turkish', 'Mathematics', 'Science', 'Revolution History', 'English', 'Religion'], 'past exams are left out');
  assert.equal(plan.weekStart, TODAY);
  assert.ok(plan.tasks.some((t) => t.kind === 'study'));
  assert.ok(plan.tasks.every((t) => t.date >= TODAY));
  assert.equal(planFromExams([past], '8', 60, TODAY, 'x', () => 'id', 'now'), null, 'no exam from tomorrow on → no plan');
  assert.equal(planFromExams(added, '8', 999, TODAY, 'x', () => `s${(n += 1)}`, 'now')?.dailyMinutes, 60, 'minutes outside 30–180 → 60');
});

test('photo cleaning: shadows become white, table lines are removed, letters stay', () => {
  const w = 120;
  const h = 40;
  const gray = new Uint8Array(w * h);
  for (let y = 0; y < h; y += 1) for (let x = 0; x < w; x += 1) gray[y * w + x] = 120 + Math.round((x / w) * 120); // dark → light shadow
  for (let x = 0; x < w; x += 1) gray[5 * w + x] = 20; // a table line
  for (let y = 15; y < 25; y += 1) for (let x = 30; x < 34; x += 1) gray[y * w + x] = 20; // a letter stroke
  const ink = adaptiveThreshold(gray, w, h, 10);
  assert.equal(ink[30 * w + 5], 0, 'shadowed paper is paper');
  assert.equal(ink[5 * w + 60], 1);
  const clean = removeLines(ink, w, h, 40);
  assert.equal(clean[5 * w + 60], 0, 'the line is gone');
  assert.equal(clean[20 * w + 31], 1, 'the letter stays');
  const rgba = new Uint8ClampedArray(w * h * 4).fill(255);
  assert.equal(cleanSchedule(rgba, w, h).length, w * h * 4);
});

test('privacy and saving: the photo is read on the device, only the site’s own files, nothing new is stored', () => {
  const ocr = readFileSync(join(SRC, 'pages/exam-scan-ocr.ts'), 'utf8');
  assert.match(ocr, /workerPath: ocrUrl\(/);
  assert.match(ocr, /corePath: ocrUrl\(/);
  assert.match(ocr, /langPath: ocrUrl\(/);
  assert.match(ocr, /cacheMethod: 'none'/, 'nothing is kept in IndexedDB');
  assert.doesNotMatch(ocr, /https?:\/\//, 'no outside address');
  assert.doesNotMatch(ocr, /fetch\(|XMLHttpRequest|localStorage\.|indexedDB\./);
  const ui = readFileSync(join(SRC, 'pages/exam-scan.tsx'), 'utf8');
  assert.equal((ui.match(/localStorage\.setItem/g) ?? []).length, 1, 'only the Study Planner plan, after the student says yes');
  assert.match(ui, /setItem\(STUDY_PLANNER_STORAGE_KEY/);
  assert.match(ui, /readPlannerState\(\)\.status === 'unreadable'/, 'never writes over a plan it cannot read');
  assert.doesNotMatch(ui, /fetch\(|sessionStorage|indexedDB/);
  for (const key of ['about.privacy7', 'scan.privacy', 'scan.replace', 'scan.heading'] as const) {
    assert.ok(EN[key] && TR[key], key);
  }
  for (const key of Object.keys(EN).filter((k) => k.startsWith('scan.'))) assert.ok(key in TR, `${key} in Turkish`);
  assert.match(TR['scan.privacy'], /yalnızca bu cihazda/);
  const plugin = readFileSync(join(SRC, '../pwa/vite-plugin.ts'), 'utf8');
  assert.match(plugin, /startsWith\('ocr\/'\)/, 'the 6 MB reading files are not precached');
  const sw = readFileSync(join(SRC, '../pwa/service-worker.js'), 'utf8');
  assert.match(sw, /OCR_CACHE/);
});
