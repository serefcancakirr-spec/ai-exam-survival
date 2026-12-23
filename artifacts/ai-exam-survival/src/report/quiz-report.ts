// Stage 36D: a Quiz Center question (already shown in the language in use) as the "Hata bildir" input.
import type { QuizQuestion } from '@/pages/quiz-question-bank';
import { mebOutcome } from '@/pages/quiz-bank-meb';
import { splitYksPrompt } from '@/pages/quiz-bank-yks12';
import type { ReportPlace, ReportQuestion } from './report-model';

export function quizReportQuestion(
  question: QuizQuestion,
  chosen: string | null | undefined,
  place: ReportPlace,
  labels: { subject: string; topic: string },
): ReportQuestion {
  const split = splitYksPrompt(question);
  return {
    id: question.id,
    place,
    grade: question.grade,
    subject: labels.subject,
    topic: labels.topic,
    outcome: mebOutcome(question) ?? undefined,
    passage: split.passage ?? undefined,
    prompt: split.prompt,
    options: question.options.map((o) => ({ letter: o.id, text: o.text })),
    answer: question.correctOptionId,
    chosen: chosen ?? undefined,
  };
}
