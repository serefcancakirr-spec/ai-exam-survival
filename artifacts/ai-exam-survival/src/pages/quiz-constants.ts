// Stage 36B: the Quiz Center grades, subjects and quiz lengths, kept apart from the question bank so pages that only need
// these lists (home page streak, Progress Tracker readers, Menti chat) do not download every question. quiz-question-bank.ts re-exports them.

// Stage 27A: grade 8 (LGS-style questions only; no shared high-school samples).
export const QUIZ_GRADES = ['8', '9', '10', '11', '12'] as const;

export const QUIZ_SUBJECTS = [
  'English',
  'Mathematics',
  'Biology',
  'Chemistry',
  'Physics',
  'History',
  'Geography',
  'Literature',
  // Stage 22B-2b (MEB questions only; Felsefe in grades 10–11, Din Kültürü in grades 9–12)
  'Philosophy',
  'Religion',
  // Stage 27A (grade 8 LGS questions only): Türkçe, Fen Bilimleri, T.C. İnkılap Tarihi ve Atatürkçülük
  'Turkish',
  'Science',
  'Revolution History',
] as const;

export type QuizGrade = (typeof QUIZ_GRADES)[number];
export type QuizSubject = (typeof QUIZ_SUBJECTS)[number];

export const QUIZ_QUESTION_COUNTS = [5, 10, 20] as const;
export type QuizQuestionCount = (typeof QUIZ_QUESTION_COUNTS)[number];
