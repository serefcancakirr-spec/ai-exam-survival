// Stage 34: reading a school written-exam schedule from the text of a photo (pure, tested).
// The photo is read on the device (Tesseract, see exam-scan-ocr.ts); this file turns the text lines into rows
// (date, subject, time) for the check screen, and turns the checked rows into Exam Calendar exams and a Study Planner plan.
// Nothing here reads or writes saved data.
import { EXAM_GRADES, isDateKey, isTimeValue, type Exam, type ExamGrade, type ExamSubject } from './exam-calendar-model';
import {
  createStudyInputSnapshot,
  daysBetweenDateKeys,
  generateWeeklyStudyTasks,
  type PlannerSubject,
  type StudyPlannerData,
} from './study-planner-model';

/** One row of the check screen. `date` is YYYY-MM-DD or ''; `subject` '' = not recognised (the student chooses). */
export type ScanRow = {
  id: string;
  date: string;
  subject: ExamSubject | '';
  /** "10:30" or "2. ders" or ''. */
  slot: string;
  /** Text of the subject cell as read (shown when the subject is not recognised). */
  label: string;
  /** Grade group of the row ('8', '8-A' …) when the photo has more than one; '' otherwise. */
  group: string;
  /** Fields the reader is not sure about (shown orange). */
  unsure: Array<'date' | 'subject'>;
};

export type ScanResult = {
  rows: ScanRow[];
  /** Grade groups found (e.g. ['7', '8'] or ['8-A', '8-B']); empty when there is only one. */
  groups: string[];
  /** Grade read from the title ("8. SINIFLAR") or the only group; '' when not found. */
  grade: ExamGrade | '';
  /** "2" when the title says "2. YAZILI"; '' otherwise. */
  round: string;
  /** Years written wrongly and set by the day names (e.g. 2026 → 2027); null when none. */
  fixedYear: { from: number; to: number } | null;
};

/** Lower case, Turkish letters folded to plain Latin, common OCR mix-ups smoothed. */
export function fold(text: string) {
  return text
    .replace(/İ/g, 'i')
    .replace(/I/g, 'ı')
    .toLowerCase()
    .replace(/[ıİ]/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[âà]/g, 'a')
    .replace(/[îì]/g, 'i')
    .replace(/[ûù]/g, 'u')
    .replace(/\s+/g, ' ')
    .trim();
}

// Subject names as they appear on school schedules (folded). Longer, more specific names first.
const SUBJECT_ALIASES: Array<[RegExp, ExamSubject]> = [
  // Electives ("SEÇ. YABANCI DİL", "Seçmeli Matematik Uygulamaları"): their own lesson, saved as "Other" with the name read.
  [/\bsec(?:meli\b|\.)\s?[a-z][^\d|]*/, 'Other'],
  [/\b(t\.?\s?c\.?\s*)?inkilap\b|\bataturkculuk\b|\binkilap tarihi\b/, 'Revolution History'],
  [/\bturk dili( ve edebiyati)?\b|\bedebiyat\b|\btde\b/, 'Literature'],
  [/\bdin kulturu\b|\bdin kult\b|\bahlak bilgisi\b|\bdkab\b/, 'Religion'],
  [/\bsaglik bilgisi\b|\btrafik kulturu\b/, 'Health'],
  [/\bfen bilimleri\b|\bfen bil\b|^fen$|\bfen\b(?! lisesi)/, 'Science'],
  [/\bturkce\b/, 'Turkish'],
  [/\bmatematik\b|\bmat\.?\b/, 'Mathematics'],
  [/\bfizik\b/, 'Physics'],
  [/\bkimya\b/, 'Chemistry'],
  [/\bbiyoloji\b/, 'Biology'],
  [/\bcografya\b/, 'Geography'],
  [/\bfelsefe\b|\bmantik\b|\bpsikoloji\b|\bsosyoloji\b/, 'Philosophy'],
  [/\bingilizce\b|\byabanci dil\b|\benglish\b/, 'English'],
  [/\btarih\b/, 'History'],
  // Lessons the app has no subject for: saved as "Other" with the name read from the photo as the title.
  [/\bsosyal bilgiler\b|\bgorsel sanatlar\b|\bmuzik\b|\bbeden egitimi\b|\bteknoloji ve tasarim\b|\bbilisim teknolojileri\b|\bkuran.?i kerim\b|\bpeygamberimizin hayati\b|\btemel dini bilgiler\b|\bastronomi\b|\bbilim uygulamalari\b|\bmatematik uygulamalari\b|\bsecmeli\b/, 'Other'],
];

/** Subjects found in a piece of text, in reading order. */
export function subjectsIn(text: string): Array<{ subject: ExamSubject; at: number; end: number }> {
  const folded = fold(text);
  const found: Array<{ subject: ExamSubject; at: number; end: number }> = [];
  for (const [pattern, subject] of SUBJECT_ALIASES) {
    const re = new RegExp(pattern.source, 'g');
    for (let m = re.exec(folded); m; m = re.exec(folded)) {
      if (m[0] === '') { re.lastIndex += 1; continue; }
      const at = m.index;
      const end = at + m[0].length;
      // "İnkılap Tarihi" is one subject: skip "tarih" inside a place already taken.
      if (found.some((f) => at < f.end && end > f.at)) continue;
      found.push({ subject, at, end });
    }
  }
  found.sort((a, b) => a.at - b.at);
  // One long name ("T.C. İnkılap Tarihi ve Atatürkçülük", "Din Kültürü ve Ahlak Bilgisi") is one subject.
  return found.filter((f, i) => i === 0 || f.subject !== found[i - 1].subject || f.at - found[i - 1].end > 12);
}

const MONTHS = ['ocak', 'subat', 'mart', 'nisan', 'mayis', 'haziran', 'temmuz', 'agustos', 'eylul', 'ekim', 'kasim', 'aralik'];
const DAYS = ['pazar', 'pazartesi', 'sali', 'carsamba', 'persembe', 'cuma', 'cumartesi'];

const DAY_WORDS = /(?<!\p{L})(pazartes[iİ]|sal[ıIi]|çarşamba|carsamba|perşembe|persembe|cumartes[iİ]|cuma|pazar|pzt|çrş|prş|cmt)(?!\p{L})/giu;
const MONTH_DATE = /\d{1,2}\s+(ocak|şubat|subat|mart|nisan|mayıs|mayis|haziran|temmuz|ağustos|agustos|eylül|eylul|ekim|kasım|kasim|aralık|aralik)(\s+\d{4})?/gi;

/** The text of a line or cell without its date, day name and time: what is left is the lesson name. */
function lessonText(text: string, date: { at: number; end: number } | null) {
  const withoutDate = date && date.at >= 0 ? text.slice(0, date.at) + ' ' + text.slice(date.end) : text;
  return cleanLabel(
    withoutDate
      .replace(MONTH_DATE, ' ')
      .replace(/\b\d{1,2}\s?[./-]\s?\d{1,2}([./-]\d{2,4})?\b/g, ' ')
      .replace(/\b(\d{1,2})\s?\.\s?ders\b/gi, ' ')
      .replace(/\b\d{1,2}[:.]\d{2}\b/g, ' ')
      .replace(DAY_WORDS, ' ')
      .replace(/(?<![\p{L}\d])\d{1,2}\s?[-/]?\s?\p{L}(?!\p{L})/gu, ' ') // class labels such as 8A, 8-B
      .replace(/(?<![\p{L}\d.])\d[\d\s]*(?![\p{L}\d.])/gu, ' ') // numbers left from a date that could not be read
      .replace(/^[^\p{L}]+|[^\p{L}.)]+$/gu, '')
      .replace(/(\s+\S{1,2})+$/u, ''), // stray marks at the end ("BA", "sc")
  );
}

/** The words of a line where a subject was found (same positions after `fold`, which keeps one letter per letter). */
function subjectsLabel(line: string, found: { at: number; end: number }) {
  return cleanLabel(line.replace(/\s+/g, ' ').trim().slice(found.at, found.end));
}

function addDays(date: string, days: number) {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

const pad = (n: number) => String(n).padStart(2, '0');
const key = (y: number, m: number, d: number) => `${y}-${pad(m)}-${pad(d)}`;

function validDay(y: number, m: number, d: number) {
  if (m < 1 || m > 12 || d < 1 || d > 31) return false;
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

/** A year for a date written without one: the first one on or after a month before today. */
function guessYear(m: number, d: number, today: string) {
  const year = Number(today.slice(0, 4));
  for (const y of [year, year + 1]) {
    if (validDay(y, m, d) && daysBetweenDateKeys(today, key(y, m, d)) >= -31) return y;
  }
  return year + 1;
}

/** The first date in a line: 05.01.2027, 5/1/2027, 05-01-27, 5.1 (year guessed), 5 Ocak 2027, 5 Ocak. */
export function findDate(line: string, today: string): { date: string; at: number; end: number } | null {
  const numeric = /(?<![\d:])(\d{1,2})\s?[./-]\s?(\d{1,2})(?:\s?[./-]\s?(\d{4}|\d{2}))?(?![\d:])/g;
  for (let m = numeric.exec(line); m; m = numeric.exec(line)) {
    const d = Number(m[1]);
    const mo = Number(m[2]);
    // Without a year, "10.30" is a time, not a date.
    if (!m[3] && /[:.]/.test(m[0]) && /^\s*(ders|saat)/i.test(line.slice(m.index + m[0].length))) continue;
    let y = m[3] ? Number(m[3]) : guessYear(mo, d, today);
    if (y < 100) y += 2000;
    if (validDay(y, mo, d)) return { date: key(y, mo, d), at: m.index, end: m.index + m[0].length };
  }
  // Month names, also short ones with dots ("5 Ocak 2027", "5.Oca.26"); a zero read for the letter O ("0ca") is accepted.
  // One letter in, one letter out, so the positions match the line.
  const folded = [...line].map((c) => fold(c) || ' ').join('').replace(/(?<=\d\s?[.\-/ ]\s?)0(?=o[a-z])/g, ' ').replace(/(?<=\d\s?[.\-/ ]\s?)0(?=[a-z]{2})/g, 'o');
  const named = /(?<!\d)(\d{1,2})\s?[.\-/ ]\s?([a-z]{3,})(?:\s?[.\-/ ]\s?(\d{4}|\d{2})(?!\d))?/g;
  for (let m = named.exec(folded); m; m = named.exec(folded)) {
    const word = m[2];
    const mo = MONTHS.findIndex((name) => (word.length === 3 ? name.startsWith(word) : word.startsWith(name.slice(0, 3)) && name.startsWith(word.slice(0, 3)) && Math.abs(name.length - word.length) <= 2)) + 1;
    if (!mo) continue;
    const d = Number(m[1]);
    let y = m[3] ? Number(m[3]) : guessYear(mo, d, today);
    if (y < 100) y += 2000;
    if (validDay(y, mo, d)) return { date: key(y, mo, d), at: m.index, end: m.index + m[0].length };
  }
  return null;
}

/** Day name written in the line (0 = Sunday … 6 = Saturday), or -1. */
export function dayNameIn(line: string) {
  const words = fold(line).split(/[^a-z]+/);
  for (const word of words) {
    if (word.length < 3) continue;
    // Longer names first so "pazartesi" is not read as "pazar".
    const order = [1, 6, 0, 2, 3, 4, 5];
    for (const i of order) if (word === DAYS[i] || (word.length >= 5 && DAYS[i].startsWith(word))) return i;
  }
  return -1;
}

/** "10:30", "10.30" (as a time) or "2. ders" / "2.ders"; '' when there is none. */
export function findSlot(line: string, dateSpan?: { at: number; end: number } | null) {
  const rest = dateSpan && dateSpan.at >= 0 ? line.slice(0, dateSpan.at) + ' '.repeat(dateSpan.end - dateSpan.at) + line.slice(dateSpan.end) : line;
  const lesson = /(\d{1,2})\s?\.\s?(ders|saat)\b/i.exec(rest);
  if (lesson) return `${Number(lesson[1])}. ders`;
  const time = /(?<![\d.])([01]?\d|2[0-3])\s?[:.]\s?([0-5]\d)(?![\d.])/.exec(rest);
  if (time) return `${pad(Number(time[1]))}:${time[2]}`;
  return '';
}

/** Grade labels in a line: "8. SINIF", "8-A", "8/B", "8A" (5–12). */
export function gradeLabelsIn(line: string): string[] {
  const out: string[] = [];
  const re = /(?<![\d.:/-])(1[0-2]|[5-9])\s?(?:\.\s?(?:sinif|sınıf|SINIF|SINIFLAR|Sınıf|sınıflar)|\s?[-/]\s?([A-Za-zÇĞİÖŞÜçğıöşü])(?![A-Za-zÇĞİÖŞÜçğıöşü])|([A-HJ-Z])(?![A-Za-zÇĞİÖŞÜçğıöşü]))/g;
  for (let m = re.exec(line); m; m = re.exec(line)) {
    const branch = (m[2] || m[3] || '').toLocaleUpperCase('tr-TR');
    out.push(branch ? `${m[1]}-${branch}` : m[1]);
  }
  return out;
}

const gradeOf = (group: string): ExamGrade | '' => {
  const g = group.split('-')[0];
  return (EXAM_GRADES as readonly string[]).includes(g) ? (g as ExamGrade) : '';
};

function cleanLabel(text: string) {
  const plain = text.replace(/[|_[\]{}<>~=—–]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);
  // "SEÇ. YABANCI DİL" → "Seç. Yabancı Dil" (school lists are often in capitals).
  if (plain === plain.toLocaleUpperCase('tr-TR') && /\p{L}{3}/u.test(plain)) {
    return plain.toLocaleLowerCase('tr-TR').replace(/(^|[\s.])(\p{L})/gu, (_, a: string, b: string) => a + b.toLocaleUpperCase('tr-TR')).replace(/\b(Ve|İle)\b/g, (w) => w.toLocaleLowerCase('tr-TR'));
  }
  return plain;
}

/**
 * Turns the text read from a schedule photo into rows.
 * - A line with a date and one subject → one row; a line with a date and no known subject → a row with an unknown subject.
 * - A table with one column per grade ("7. SINIF  8. SINIF" header): each subject of a row goes to its column's grade.
 * - A line with a subject but no date takes the date of the line above (marked as unsure).
 */
export function parseSchedule(text: string, today: string): ScanResult {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const rows: ScanRow[] = [];
  let columns: string[] = [];
  let columnAt: number[] = [];
  let titleGrade: ExamGrade | '' = '';
  let round = '';
  let fixedYear: ScanResult['fixedYear'] = null;
  const dayOf = new Map<string, number>();
  const waiting: ScanRow[] = []; // lessons read before any date
  const paired: ScanRow[] = []; // … and the dates given to them in order
  let lastDate = '';
  // Dates read as a column of their own (the reader sometimes splits a table): used in order by the lesson lines after them.
  const dateQueue: string[] = [];
  let currentGroup = '';
  let n = 0;
  const push = (row: Omit<ScanRow, 'id'>) => rows.push({ ...row, id: `scan-${(n += 1)}` });
  const setColumns = (line: string, labels: string[]) => {
    columns = labels;
    let from = 0;
    columnAt = labels.map((label) => {
      const at = line.indexOf(label.split('-')[0], from);
      from = at >= 0 ? at + 1 : from;
      return at;
    });
  };

  for (const line of lines) {
    const folded = fold(line);
    const found = findDate(line, today);
    if (found) {
      // A year written wrongly (a 2026 schedule template used for January 2027): the day name on the line decides.
      const named = dayNameIn(line);
      const weekdayOf = (d: string) => new Date(`${d}T12:00:00Z`).getUTCDay();
      if (named >= 0 && weekdayOf(found.date) !== named) {
        for (const shift of [1, -1]) {
          const year = Number(found.date.slice(0, 4));
          const other = `${year + shift}${found.date.slice(4)}`;
          if (isDateKey(other) && weekdayOf(other) === named) {
            fixedYear = { from: year, to: year + shift };
            found.date = other;
            break;
          }
        }
      }
    }
    const subjects = subjectsIn(line);
    const labels = gradeLabelsIn(line);

    const r = /(\d)\s?\.\s?(ortak )?(yazili|sinav)/.exec(folded);
    if (r && !round) round = r[1];

    // A lone column title ("Tarih", "Gün", "Ders") before any date is a header, not the History exam.
    const bare = folded.replace(/[^a-z ]/g, ' ').split(' ').filter((w) => w.length > 2).join(' '); // stray marks such as "l" or "|" left out
    if (!found && !lastDate && !dateQueue.length && /^(sinav )?(tarih|tarihi|tarik|gun|ders|dersler|saat|ders saati)$/.test(bare)) continue;
    const headerWords = (folded.replace(/\d\s?\.\s?ders/g, ' ').match(/\b(tarih|gun|ders|saat|sinif|siniflar|sube|sinav|subeler)\b/g) || []).length;
    const header = !found && headerWords >= 2 && subjects.every((s) => s.subject === 'History');
    if (!found && (subjects.length === 0 || header)) {
      // Title or header line.
      if (labels.length >= 2) setColumns(line, labels);
      else if (labels.length === 1) {
        if (/sinif|sube/.test(folded) && !titleGrade && !columns.length) titleGrade = gradeOf(labels[0]);
        currentGroup = labels[0].includes('-') || columns.length ? labels[0] : currentGroup;
      }
      continue;
    }

    if (found && subjects.length === 0 && lessonText(line, found).length < 3) {
      // A date on its own: for the first lesson read before it without a date (the reader split the table), or for the lessons after it.
      const waitingRow = waiting.shift();
      if (waitingRow) {
        waitingRow.date = found.date;
        paired.push(waitingRow);
      } else dateQueue.push(found.date);
      lastDate = found.date;
      continue;
    }
    if (found) dateQueue.length = 0;
    const date = found?.date ?? dateQueue.shift() ?? lastDate;
    const unsure: ScanRow['unsure'] = [];
    const day = dayNameIn(line);
    const weekday = date ? new Date(`${date}T12:00:00Z`).getUTCDay() : -1;
    // A date taken from another line is sure only when the day name on this line matches it.
    if (!found ? !(day >= 0 && day === weekday) : day >= 0 && day !== weekday) unsure.push('date');
    else if (found && (daysBetweenDateKeys(today, found.date) < -31 || daysBetweenDateKeys(today, found.date) > 400)) unsure.push('date');
    const slot = findSlot(line, found);
    const rowGroup = labels.length === 1 ? labels[0] : '';
    const before = rows.length;

    if (columns.length >= 2 && (found || subjects.length)) {
      // One column per grade: split the line into cells (Tesseract keeps the wide gaps between them).
      const cells: Array<{ text: string; at: number }> = [];
      const re = /[^|\s(][^|]*?(?=\s{2,}|\s*\||$)/g;
      for (let m = re.exec(line); m; m = re.exec(line)) {
        const text = lessonText(m[0], found && found.at >= m.index && found.end <= m.index + m[0].length ? { at: found.at - m.index, end: found.end - m.index } : null);
        if (text.length >= 3 && !/^\d/.test(text)) cells.push({ text, at: m.index });
      }
      if (cells.length < columns.length && subjects.length > cells.length) {
        // Cells written with single spaces: the known subjects in reading order, one per column.
        cells.splice(0, cells.length, ...subjects.slice(-columns.length).map((x) => ({ text: subjectsLabel(line, x), at: -1 })));
      }
      const picked = cells.length >= columns.length ? cells.slice(-columns.length).map((cell, i) => ({ cell, col: i })) : cells.map((cell) => {
        let col = 0;
        columnAt.forEach((at, i) => { if (at >= 0 && Math.abs(at - cell.at) < Math.abs(columnAt[col] - cell.at)) col = i; });
        return { cell, col };
      });
      for (const { cell, col } of picked) {
        const known = subjectsIn(cell.text)[0];
        push({
          date,
          subject: known?.subject ?? '',
          slot,
          label: !known || known.subject === 'Other' ? cell.text : '',
          group: columns[col],
          unsure: known ? unsure : [...unsure, 'subject'],
        });
      }
    } else if (subjects.length === 0) {
      const label = lessonText(line, found);
      if (!label || label.length < 3) continue;
      push({ date, subject: '', slot, label, group: rowGroup || currentGroup, unsure: [...unsure, 'subject'] });
    } else {
      const label = subjects.some((x) => x.subject === 'Other') ? lessonText(line, found) : '';
      for (const x of subjects) push({ date, subject: x.subject, slot, label: x.subject === 'Other' ? label : '', group: rowGroup || currentGroup, unsure });
    }
    if (!date && day >= 0) for (const row of rows.slice(before)) dayOf.set(row.id, day);
    if (!date && day < 0) waiting.push(...rows.slice(before));
    lastDate = date;
  }

  // Lessons and dates read as two blocks: sure only when there were exactly as many dates as lessons.
  if (paired.length && !waiting.length && !dateQueue.length) for (const row of paired) row.unsure = row.unsure.filter((u) => u !== 'date');

  // A date that could not be read but has its day name: the same weekday in the 6 days before the next row's date (stays orange).
  rows.forEach((row, i) => {
    const day = dayOf.get(row.id);
    const next = rows.slice(i + 1).find((r) => r.date && !dayOf.has(r.id));
    if (day === undefined || row.date || !next) return;
    for (let back = 1; back <= 7; back += 1) {
      const candidate = addDays(next.date, -back);
      if (new Date(`${candidate}T12:00:00Z`).getUTCDay() === day) {
        row.date = candidate;
        break;
      }
    }
  });

  const groups = [...new Set(rows.map((row) => row.group).filter(Boolean))];
  if (groups.length <= 1) rows.forEach((row) => { row.group = ''; });
  const grade = titleGrade || (groups.length === 1 ? gradeOf(groups[0]) : '');
  return { rows: rows.filter((row) => row.date || row.subject), groups: groups.length > 1 ? groups : [], grade, round, fixedYear };
}

export const isRowReady = (row: ScanRow) => isDateKey(row.date) && row.subject !== '';

/** Saved time ("HH:MM") and note ("2. ders") from the slot field. */
export function splitSlot(slot: string): { time: string; notes: string } {
  const value = slot.trim();
  const time = /^([01]?\d|2[0-3])[:.]([0-5]\d)$/.exec(value);
  if (time) {
    const t = `${pad(Number(time[1]))}:${time[2]}`;
    if (isTimeValue(t)) return { time: t, notes: '' };
  }
  return { time: '', notes: value.slice(0, 300) };
}

/**
 * Exams to add from the checked rows (ready rows only). A row whose subject and date are already in the calendar
 * for the same grade is skipped. `title(subject, label)` gives the title in the language in use.
 */
export function examsFromRows(
  rows: readonly ScanRow[],
  grade: ExamGrade,
  existing: readonly Exam[],
  title: (subject: ExamSubject, label: string) => string,
  makeId: () => string,
  now: string,
): { added: Exam[]; skipped: number } {
  const added: Exam[] = [];
  let skipped = 0;
  // "Other" lessons are told apart by their title (two electives can be on the same day).
  const keyOf = (grade: string, subject: string, date: string, title: string) =>
    `${grade}|${subject}|${date}${subject === 'Other' ? `|${title.trim().toLocaleLowerCase('tr-TR')}` : ''}`;
  const seen = new Set(existing.map((e) => keyOf(e.grade, e.subject, e.date, e.title)));
  for (const row of rows) {
    if (!isRowReady(row)) continue;
    const examTitle = title(row.subject as ExamSubject, row.label).slice(0, 80);
    const id = keyOf(grade, row.subject, row.date, examTitle);
    if (seen.has(id)) { skipped += 1; continue; }
    seen.add(id);
    const { time, notes } = splitSlot(row.slot);
    added.push({
      id: makeId(),
      subject: row.subject as ExamSubject,
      grade,
      title: examTitle,
      date: row.date,
      time,
      notes,
      createdAt: now,
    });
  }
  return { added, skipped };
}

/**
 * A new Study Planner plan from exams: one planner subject per subject (its first exam from tomorrow on),
 * the planner's own rule (`generateWeeklyStudyTasks`) for the week from today. null when no exam is tomorrow or later.
 * `topics` = the topics text written in the language in use; `ids` makes subject ids.
 */
export function planFromExams(
  exams: readonly Exam[],
  grade: ExamGrade,
  dailyMinutes: number,
  today: string,
  topics: string,
  ids: () => string,
  now: string,
): StudyPlannerData | null {
  const first = new Map<string, Exam>();
  for (const exam of [...exams].sort((a, b) => a.date.localeCompare(b.date))) {
    if (daysBetweenDateKeys(today, exam.date) < 1) continue;
    if (!first.has(exam.subject)) first.set(exam.subject, exam);
  }
  if (first.size === 0) return null;
  const minutes = Number.isInteger(dailyMinutes) && dailyMinutes >= 30 && dailyMinutes <= 180 ? dailyMinutes : 60;
  const subjects: PlannerSubject[] = [...first.values()].map((exam) => ({
    id: ids(),
    name: exam.subject,
    examDate: exam.date,
    topics,
    difficulty: 'medium',
  }));
  const plan: StudyPlannerData = {
    version: 1,
    grade,
    dailyMinutes: minutes,
    subjects,
    tasks: generateWeeklyStudyTasks(subjects, minutes, today),
    weekStart: today,
    generatedAt: now,
    inputSnapshot: null,
  };
  plan.inputSnapshot = createStudyInputSnapshot(plan);
  return plan;
}
