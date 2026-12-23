// Stage 36D: "Hata bildir" (teacher chose 1A = after answering, 2A = e-mail app + "Metni kopyala", 3A = ready kinds + optional note).
// Pure helpers: the ready e-mail (subject + body) for one question. Nothing is saved and nothing is sent by the site:
// the student's own e-mail app opens with the text, and the student taps "Gönder" there.
import { CONTACT_EMAIL } from '@/pages/about-shared';

export const REPORT_KINDS = ['answer', 'explanation', 'typo', 'unclear', 'other'] as const;
export type ReportKind = (typeof REPORT_KINDS)[number];

/** Where the button was tapped (shown in the e-mail so the teacher knows the screen). */
export type ReportPlace = 'quiz' | 'notebook' | 'exam' | 'prep';

export type ReportQuestion = {
  /** The question's own id (the teacher finds it in the code by this). */
  id: string;
  place: ReportPlace;
  grade?: string;
  /** Subject name as shown on the screen. */
  subject: string;
  topic: string;
  outcome?: string;
  passage?: string;
  prompt: string;
  options?: readonly { letter: string; text: string }[];
  /** Letter of the right answer in the app. */
  answer?: string;
  /** Letter the student chose (none = blank). */
  chosen?: string;
  /** Open-ended questions: the model answer. */
  modelAnswer?: string;
};

/** The e-mail is for the teacher, so its labels are always Turkish. */
export const KIND_TR: Record<ReportKind, string> = {
  answer: 'Cevap yanlış',
  explanation: 'Açıklama hatalı',
  typo: 'Yazım/dil hatası',
  unclear: 'Soru anlaşılmıyor',
  other: 'Diğer',
};

const PLACE_TR: Record<ReportPlace, string> = {
  quiz: 'Test Merkezi · inceleme',
  notebook: 'Yanlış defterim',
  exam: 'Deneme sınavı · inceleme',
  prep: 'Yazılıya hazırlık · açık uçlu',
};

export const NOTE_MAX = 500;
const LIMITS = { passage: 500, prompt: 800, option: 200, model: 400 };

/** Shortens long texts so the e-mail link stays short enough for every e-mail app. */
export function cut(text: string, max: number): string {
  const clean = text.replace(/\s+\n/g, '\n').trim();
  return clean.length <= max ? clean : `${clean.slice(0, max - 1).trimEnd()}…`;
}

function dateTr(iso: string): string {
  const [y, m, d] = iso.slice(0, 10).split('-');
  return `${d}.${m}.${y}`;
}

export type Report = { to: string; subject: string; body: string };

export function buildReport(q: ReportQuestion, kind: ReportKind, note: string, todayIso: string, site = 'aiexamsurvival.com.tr'): Report {
  const lines: string[] = [`Hata türü: ${KIND_TR[kind]}`];
  const n = cut(note, NOTE_MAX);
  lines.push(`Not: ${n || '(yok)'}`, '');
  lines.push(`Soru kimliği: ${q.id}`);
  lines.push([q.grade ? `Sınıf: ${q.grade}` : '', `Ders: ${q.subject}`, q.topic ? `Konu: ${q.topic}` : ''].filter(Boolean).join(' · '));
  if (q.outcome) lines.push(`Öğrenme çıktısı: ${q.outcome}`);
  lines.push(`Bölüm: ${PLACE_TR[q.place]}`, '');
  if (q.passage) lines.push(`Metin: ${cut(q.passage, LIMITS.passage)}`, '');
  lines.push(`Soru: ${cut(q.prompt, LIMITS.prompt)}`);
  if (q.options?.length) for (const o of q.options) lines.push(`${o.letter}) ${cut(o.text, LIMITS.option)}`);
  if (q.answer && q.options) {
    const right = q.options.find((o) => o.letter === q.answer);
    lines.push(`Uygulamadaki doğru cevap: ${q.answer}) ${right ? cut(right.text, LIMITS.option) : ''}`.trimEnd());
    const mine = q.chosen ? q.options.find((o) => o.letter === q.chosen) : undefined;
    lines.push(`Öğrencinin cevabı: ${mine ? `${mine.letter}) ${cut(mine.text, LIMITS.option)}` : 'boş'}`);
  }
  if (q.modelAnswer) lines.push(`Örnek cevap: ${cut(q.modelAnswer, LIMITS.model)}`);
  lines.push('', `Site: ${site} · ${dateTr(todayIso)}`);
  return { to: CONTACT_EMAIL, subject: `Hata bildirimi · ${q.id} · ${KIND_TR[kind]}`, body: lines.join('\n') };
}

/** mailto: link with the ready text (line breaks as CRLF, as the mailto standard asks). */
export function mailtoHref(r: Report): string {
  return `mailto:${r.to}?subject=${encodeURIComponent(r.subject)}&body=${encodeURIComponent(r.body.replace(/\n/g, '\r\n'))}`;
}

/** The text for "Metni kopyala": address and subject on top, so it can be pasted anywhere. */
export function copyText(r: Report): string {
  return `Kime: ${r.to}\nKonu: ${r.subject}\n\n${r.body}`;
}
